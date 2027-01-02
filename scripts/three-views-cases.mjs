// Runs the scenarios of the check by eye (specs/three-views/<component>/cases.md, steps in steps.mjs) in the built site:
// each scenario in the ten views (or the views its steps name), in an example of the page or with a code of its own in
// the playground, a picture after the steps in each view, the pictures of a scenario packed on one sheet, and what a
// machine sees: content past the screen or past the box of the example, neighbours that moved during the steps, the
// focused element, errors of the page.
//
// A scenario passes when its steps throw nothing and the page reports no error. Then the script writes `ok` (the number of
// a fault stays) and the code it passed on into cases.md; nobody writes them by hand, and `check:docs` fails when the code
// has changed since. The sheets are still looked at by eye: the script names the ones that differ from the last run.
//
//   npm run build                                           the site, after every change of the component or its page
//   npm run three-views:cases -- <component> [id...]        all the scenarios, or the ones named
//
// Output: test-results/three-views/<component>/cases/<id>.png (the sheets) and report.md.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { FILES, loadPage, loadSteps, parseCases, recordRuns, RECORDS, runKeys, stepsSource } from './three-views.mjs';
import { freePort, requireFreshBuild, serve, VIEWS } from './three-views-shots.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));

/** Scenarios at the same time. Measured on 2026-12-26 with the 240 of Select on 8 threads: 6 take 3:11 and 3 take 6:02, and none fails. */
const AT_ONCE = 6;

/** What a machine sees in the live part of an example, or in the frame of the playground, run in the page. */
function seenInPage({ width, before, selector }) {
  const describe = (element) => `${element.tagName.toLowerCase()}${element.classList[0] ? `.${element.classList[0]}` : ''}`;
  const pre = document.querySelector(selector);
  const box = pre.getBoundingClientRect();
  const notes = [];
  const all = [...pre.querySelectorAll('*')];
  for (const element of all) {
    const style = getComputedStyle(element);
    if (style.position === 'absolute' || style.position === 'fixed' || style.display === 'none') continue;
    const own = element.getBoundingClientRect();
    if (!own.width) continue;
    if (own.right > width + 1) notes.push(`past the screen by ${Math.round(own.right - width)} px: ${describe(element)}`);
    else if (own.right > box.right + 1 || own.left < box.left - 1) {
      // What scrolls or cuts on its own answers for what it holds.
      let cut = false;
      for (let parent = element.parentElement; parent && parent !== pre; parent = parent.parentElement) {
        if (getComputedStyle(parent).overflowX !== 'visible') cut = true;
      }
      if (!cut) notes.push(`past the box of the example: ${describe(element)}`);
    }
  }
  const positions = all.slice(0, 80).map((element) => {
    const own = element.getBoundingClientRect();
    return [Math.round(own.x), Math.round(own.y)];
  });
  const moved = before ? positions.some((point, index) => before[index] && (point[0] !== before[index][0] || point[1] !== before[index][1])) : false;
  const active = document.activeElement;
  const focus = active && active !== document.body ? describe(active) : 'nothing';
  return { notes: [...new Set(notes)].slice(0, 6), moved, positions, focus };
}

const EXAMPLE = '[data-three-views-current] .demo-pre';
const FRAME = '#app';
const FRAME_HEIGHT = 1800;
/** The window of the playground: the frame and the header of the page. */
const WINDOW_HEIGHT = 2400;

/** Opens the example of a scenario on the page of the component. */
async function openExample(tab, { origin, component, step }) {
  await tab.goto(`${origin}/components/${component}/`, { waitUntil: 'networkidle' });
  await tab.evaluate(() => document.fonts.ready);
  const section = tab.locator(`#example-${step.block}`);
  await section.evaluate((element) => element.setAttribute('data-three-views-current', ''));
  await section.scrollIntoViewIfNeeded();
  // An example loads when it comes near the window. A step that focuses a control before that gets no answer from it.
  await section.locator('.demo-pre[data-interactive]').waitFor({ timeout: 20000 });
  return { section, scope: tab, selector: EXAMPLE, picture: (file) => section.locator('.demo-pre').screenshot({ path: file }) };
}

/** Runs the code of a scenario in the playground, in place of an example of the page. */
async function openCode(tab, { origin, component, step, example, forced }) {
  await tab.goto(`${origin}/playground/?example=${component}/${example}`, { waitUntil: 'networkidle' });
  const iframe = tab.locator('.pl-preview iframe');
  const frame = iframe.contentFrame();
  await frame.locator(`${FRAME} > *`).first().waitFor({ state: 'attached', timeout: 20000 });
  // A phone shows one pane at a time. The preview is drawn beside the code before the code runs: a dialog that opens by
  // itself cannot take the focus in a frame that is not drawn, and a press on the tab would take the focus out of it.
  await tab.addStyleTag({ content: '.pl-grid .pl-preview { display: flex !important; }' });
  await tab.locator('.pl-editor .cm-content').click();
  await tab.keyboard.press('ControlOrMeta+A');
  // insertText: typed characters would meet the closing tags the editor adds by itself. The mark tells that this code runs.
  const mark = 'three-views-run';
  await tab.keyboard.insertText(`${step.code.trim()}\n<i id="${mark}" hidden></i>\n`);
  const problem = tab.locator('.pl-problem.shown');
  await Promise.any([frame.locator(`#${mark}`), problem].map((one) => one.waitFor({ state: 'attached', timeout: 20000 }))).catch(() => {});
  if (await problem.count()) throw new Error(`the code does not run: ${(await problem.textContent())?.split('\n')[0]}`);
  if (!(await frame.locator(`#${mark}`).count())) throw new Error('the code did not run in 20 s');
  // Give the preview the full test width and a stable height on every device.
  await tab.addStyleTag({ content: `
    .pl-grid { display: block !important; height: auto !important; }
    .pl-grid > :not(.pl-preview) { display: none !important; }
    .pl-preview .pl-stage { flex: none !important; height: ${FRAME_HEIGHT}px; }
  ` });
  await tab.waitForFunction(height => document.querySelector('.pl-preview iframe').clientHeight === height, FRAME_HEIGHT);
  if (forced) await tab.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await tab.mouse.move(0, 0);
  return {
    section: frame.locator(FRAME),
    scope: (await iframe.elementHandle().then((handle) => handle.contentFrame())),
    selector: FRAME,
    // As high as what is drawn: the frame itself is as high as the window.
    picture: async (file) => {
      await iframe.scrollIntoViewIfNeeded();
      const box = await iframe.boundingBox();
      if (box.y < 0 || box.y + box.height > WINDOW_HEIGHT) throw new Error('the frame of the playground does not fit in the window');
      const bottom = await frame.locator('body').evaluate((body) =>
        Math.max(40, ...[...body.querySelectorAll('#app *, body > :not(#app)')].map((one) => one.getBoundingClientRect().bottom))
      );
      // Not `fullPage`: such a picture is drawn without the forced colors. The window is high enough instead.
      await tab.screenshot({ path: file, clip: { x: box.x, y: box.y, width: box.width, height: Math.min(box.height, Math.ceil(bottom) + 16) } });
    }
  };
}

/** The views of a scenario: the ones it names or all ten, and the light ones in forced colors too when it asks. */
function viewsOf(step) {
  const views = Array.isArray(step.views) ? VIEWS.filter((view) => step.views.includes(view.name)) : VIEWS;
  if (!step.forced) return views;
  return [...views, ...views.filter((view) => view.theme === 'light').map((view) => ({ ...view, name: `${view.name}-forced`, forced: true }))];
}

async function runScenario(browser, { row, step, component, example, origin, out }) {
  const pictures = [];
  const seen = [];
  for (const view of viewsOf(step)) {
    // hasTouch without isMobile: with isMobile the pictures of tall elements come out shifted.
    const viewport = { width: view.width, height: typeof step.code === 'string' ? WINDOW_HEIGHT : 900 };
    const context = await browser.newContext({ viewport, hasTouch: view.touch, reducedMotion: 'reduce' });
    await context.addInitScript((theme) => {
      // The sandbox receives its theme from the site and cannot access the site's storage.
      if (window === window.top) localStorage.setItem('theme', theme);
    }, view.theme);
    const tab = await context.newPage();
    const errors = [];
    tab.on('pageerror', (error) => errors.push(error.message));
    tab.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    const entry = { view: view.name, notes: [], moved: false, focus: 'nothing', errors, failed: null };
    seen.push(entry);
    try {
      const open = typeof step.code === 'string' ? openCode : openExample;
      const { section, scope, selector, picture } = await open(tab, { origin, component, step, example, forced: view.forced });
      const width = await scope.evaluate(() => document.documentElement.clientWidth);
      const { positions } = await scope.evaluate(seenInPage, { width, before: null, selector });
      const focus = async (locator) => {
        // A key press first: the browser then treats a focus from script as one from the keyboard (:focus-visible).
        await tab.keyboard.press('Shift');
        await locator.focus();
      };
      const paste = (text) =>
        scope.evaluate((value) => {
          const target = document.activeElement ?? document.body;
          const data = new DataTransfer();
          data.setData('text/plain', value);
          target.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
        }, text);
      try {
        await step.run({ page: tab, section, view, focus, paste, scope });
      } catch (error) {
        entry.failed = messageOf(error);
      }
      await tab.waitForTimeout(150);
      const { notes, moved, focus: focused } = await scope.evaluate(seenInPage, { width, before: positions, selector });
      Object.assign(entry, { notes, moved, focus: focused });
      const file = join(out, `${row.id}-${view.name}.png`);
      await picture(file);
      pictures.push({ view: view.name, file });
    } catch (error) {
      entry.failed ??= messageOf(error);
    }
    await context.close();
  }
  // One sheet per scenario, the pictures at their natural size.
  const context = await browser.newContext({ viewport: { width: 1560, height: 400 } });
  const sheet = await context.newPage();
  const figures = pictures
    .map(({ view, file }) => `<figure><figcaption>${view}</figcaption><img src="data:image/png;base64,${readFileSync(file).toString('base64')}"></figure>`)
    .join('');
  await sheet.setContent(
    '<style>body{margin:8px;font:12px sans-serif;background:#8a8a8a}div{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}' +
      'figure{margin:0;background:#fff;padding:4px}figcaption{font-weight:bold;margin-bottom:2px}img{display:block}</style>' +
      `<h3>${row.id} (${row.level}): ${escapeHtml(row.what)}</h3><p>Expected: ${escapeHtml(row.expected)}</p><div>${figures}</div>`
  );
  await sheet.screenshot({ path: join(out, `${row.id}.png`), fullPage: true });
  await context.close();
  for (const { file } of pictures) rmSync(file);
  return { row, seen };
}

const messageOf = (error) => (error instanceof Error ? error.message.split('\n')[0] : String(error));

async function main() {
  const [component, ...only] = process.argv.slice(2);
  if (!component) {
    console.error('Name a component page, and optionally the ids of scenarios.');
    process.exit(1);
  }
  const casesFile = join(root, RECORDS, component, FILES.cases);
  let markdown;
  try {
    markdown = readFileSync(casesFile, 'utf8');
  } catch {
    console.error(`${RECORDS}/${component}/${FILES.cases} does not exist: run \`npm run three-views -- prepare ${component}\`.`);
    process.exit(1);
  }
  requireFreshBuild(component);
  const page = await loadPage(root, component);
  const steps = (await loadSteps(root, component)) ?? {};
  const { rows } = parseCases(markdown);
  const cases = rows.filter((row) => !only.length || only.includes(row.id));
  const unknown = only.filter((id) => !cases.some((row) => row.id === id));
  if (unknown.length) {
    console.error(`No such scenario: ${unknown.join(', ')}`);
    process.exit(1);
  }
  // The code the scenarios are run on, read before the run: a file changed meanwhile makes the record old again.
  const keys = runKeys(rows, { hashes: page.hashes, steps, source: stepsSource(root, component) ?? '' });
  const out = join(root, 'test-results/three-views', component, 'cases');
  mkdirSync(out, { recursive: true });
  const before = new Map(cases.map(({ id }) => [id, existsSync(join(out, `${id}.png`)) ? readFileSync(join(out, `${id}.png`)) : null]));
  if (!only.length) for (const file of readdirSync(out)) rmSync(join(out, file));

  const port = await freePort();
  const server = await serve(port);
  const browser = await chromium.launch();
  const report = [];
  const started = Date.now();
  try {
    const queue = [...cases.entries()];
    const work = async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        const [index, row] = next;
        const step = steps[row.id];
        if (typeof step?.run !== 'function') {
          report[index] = { row, skipped: 'no steps in steps.mjs' };
          continue;
        }
        report[index] = await runScenario(browser, { row, step, component, example: page.slugs[0], origin: `http://localhost:${port}`, out });
      }
    };
    await Promise.all(Array.from({ length: AT_ONCE }, work));
  } finally {
    await browser.close();
    server.kill();
  }
  const broken = ({ seen }) => !seen || seen.some((entry) => entry.failed || entry.errors.length);
  const failed = report.filter(broken).map(({ row }) => row.id);
  const passed = new Map(report.filter((entry) => !broken(entry)).map(({ row }) => [row.id, keys.get(row.id)]));
  writeFileSync(casesFile, recordRuns(readFileSync(casesFile, 'utf8'), { passed, failed }));
  const changed = report.filter(({ row, seen }) => seen && !before.get(row.id)?.equals(readFileSync(join(out, `${row.id}.png`)))).map(({ row }) => row.id);

  const lines = [
    `# Scenarios of ${page.name}: sheets and what the machine saw`,
    '',
    `Made ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC in ${Math.round((Date.now() - started) / 1000)} s. A sheet`,
    'per scenario, `<id>.png`. The steps that passed are no verdict on the look: look at every sheet against "Expected".',
    '',
    `Failed: ${failed.length ? failed.join(', ') : 'none'}.`,
    `Sheets that are new or differ from the last run: ${changed.length ? changed.join(', ') : 'none'}.`,
    ''
  ];
  for (const { row, seen, skipped } of report) {
    lines.push(`## ${row.id} (${row.level})`, '', `${row.what}. Expected: ${row.expected}.`, '');
    if (skipped) {
      lines.push(`Not run: ${skipped}.`, '');
      continue;
    }
    lines.push(`Sheet: \`${row.id}.png\`. Focus after the steps: ${[...new Set(seen.map((entry) => entry.focus))].join(', ')}.`, '');
    const notes = seen.flatMap((entry) => [
      ...entry.notes.map((note) => `- ${entry.view}: ${note}`),
      ...(entry.moved ? [`- ${entry.view}: something in the example moved during the steps`] : []),
      ...entry.errors.map((error) => `- ${entry.view}: error of the page: ${error}`),
      ...(entry.failed ? [`- ${entry.view}: the steps failed: ${entry.failed}`] : [])
    ]);
    lines.push(...(notes.length ? notes : ['The machine saw nothing.']), '');
  }
  writeFileSync(join(out, 'report.md'), `${lines.join('\n')}\n`);
  console.log(`${page.name}: ${passed.size} of ${report.length} scenario(s) passed; sheets in test-results/three-views/${component}/cases/`);
  for (const { row, seen, skipped } of report) {
    if (skipped) console.log(`  ${row.id}: ${skipped}`);
    for (const entry of seen ?? []) {
      if (entry.failed) console.log(`  ${row.id}: FAILED in ${entry.view}: ${entry.failed}`);
      for (const error of entry.errors) console.log(`  ${row.id}: FAILED in ${entry.view}, an error of the page: ${error}`);
    }
  }
  const noted = report.filter(({ seen }) => seen?.some((entry) => entry.notes.length || entry.moved)).map(({ row }) => row.id);
  if (noted.length) console.log(`  Noted by the machine, see report.md: ${noted.join(', ')}`);
  console.log(changed.length ? `  Look at the sheets that are new or changed: ${changed.join(', ')}` : '  Every sheet is the same as in the last run.');
  if (failed.length) process.exitCode = 1;
}

function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
