// Runs the scenarios of the check by eye (specs/three-views/<component>/cases.md, steps in steps.mjs) in the built site:
// each scenario in the ten views (or the views its steps name), a picture of its example after the steps in each view,
// the pictures of a scenario packed on one sheet, and what a machine sees: content past the screen or past the box of
// the example, neighbours that moved during the steps, the focused element, errors of the page. The sheets are looked
// at by eye and the results written into cases.md; the script judges nothing.
//
//   npm run build                                           the site, after every change of the component or its page
//   npm run three-views:cases -- <component> [id...]        all the scenarios, or the ones named
//
// Output: test-results/three-views/<component>/cases/<id>.png (the sheets) and report.md.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { FILES, loadPage, loadSteps, parseCases, RECORDS } from './three-views.mjs';
import { freePort, requireFreshBuild, serve, VIEWS } from './three-views-shots.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));

/** What a machine sees in the live part of an example, run in the page. */
function seenInPage({ width, before }) {
  const describe = (element) => `${element.tagName.toLowerCase()}${element.classList[0] ? `.${element.classList[0]}` : ''}`;
  const pre = document.querySelector('[data-three-views-current] .demo-pre');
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

async function main() {
  const [component, ...only] = process.argv.slice(2);
  if (!component) {
    console.error('Name a component page, and optionally the ids of scenarios.');
    process.exit(1);
  }
  const folder = join(root, RECORDS, component);
  let markdown;
  try {
    markdown = readFileSync(join(folder, FILES.cases), 'utf8');
  } catch {
    console.error(`${RECORDS}/${component}/${FILES.cases} does not exist: run \`npm run three-views -- prepare ${component}\`.`);
    process.exit(1);
  }
  requireFreshBuild(component);
  const page = await loadPage(root, component);
  const steps = (await loadSteps(root, component)) ?? {};
  const cases = parseCases(markdown).rows.filter((row) => !only.length || only.includes(row.id));
  const unknown = only.filter((id) => !cases.some((row) => row.id === id));
  if (unknown.length) {
    console.error(`No such scenario: ${unknown.join(', ')}`);
    process.exit(1);
  }
  const out = join(root, 'test-results/three-views', component, 'cases');
  if (!only.length) rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  const port = await freePort();
  const server = await serve(port);
  const browser = await chromium.launch();
  const report = [];
  const started = Date.now();
  try {
    for (const row of cases) {
      const step = steps[row.id];
      if (!step) {
        report.push({ row, skipped: 'no steps in steps.mjs' });
        continue;
      }
      if (typeof step.manual === 'string') {
        report.push({ row, skipped: `by hand: ${step.manual}` });
        continue;
      }
      const views = Array.isArray(step.views) ? VIEWS.filter((view) => step.views.includes(view.name)) : VIEWS;
      const pictures = [];
      const seen = [];
      for (const view of views) {
        // hasTouch without isMobile: with isMobile the pictures of tall elements come out shifted.
        const context = await browser.newContext({ viewport: { width: view.width, height: 900 }, hasTouch: view.touch, reducedMotion: 'reduce' });
        await context.addInitScript((theme) => localStorage.setItem('theme', theme), view.theme);
        const tab = await context.newPage();
        const errors = [];
        tab.on('pageerror', (error) => errors.push(error.message));
        tab.on('console', (message) => {
          if (message.type() === 'error') errors.push(message.text());
        });
        await tab.goto(`http://localhost:${port}/components/${component}/`, { waitUntil: 'networkidle' });
        await tab.evaluate(() => document.fonts.ready);
        const section = tab.locator(`#example-${step.block}`);
        await section.evaluate((element) => element.setAttribute('data-three-views-current', ''));
        await section.scrollIntoViewIfNeeded();
        const { positions } = await tab.evaluate(seenInPage, { width: view.width, before: null });
        const focus = async (locator) => {
          // A key press first: the browser then treats a focus from script as one from the keyboard (:focus-visible).
          await tab.keyboard.press('Shift');
          await locator.focus();
        };
        const paste = (text) =>
          tab.evaluate((value) => {
            const target = document.activeElement ?? document.body;
            const data = new DataTransfer();
            data.setData('text/plain', value);
            target.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
          }, text);
        let failed = null;
        try {
          await step.run({ page: tab, section, view, focus, paste });
        } catch (error) {
          failed = error instanceof Error ? error.message.split('\n')[0] : String(error);
        }
        await tab.waitForTimeout(150);
        const after = await tab.evaluate(seenInPage, { width: view.width, before: positions });
        const file = join(out, `${row.id}-${view.name}.png`);
        await section.locator('.demo-pre').screenshot({ path: file });
        pictures.push({ view: view.name, file });
        seen.push({ view: view.name, ...after, errors, failed });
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
      report.push({ row, seen });
    }
  } finally {
    await browser.close();
    server.kill();
  }

  const lines = [
    `# Scenarios of ${page.name}: sheets and what the machine saw`,
    '',
    `Made ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC in ${Math.round((Date.now() - started) / 1000)} s. A sheet`,
    'per scenario, `<id>.png`. Nothing here is a verdict: look at every sheet against "Expected", then write the result',
    `into \`${RECORDS}/${component}/${FILES.cases}\`.`,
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
  const run = report.filter((entry) => entry.seen).length;
  console.log(`${page.name}: ${run} scenario(s) run, ${report.length - run} not run; sheets in test-results/three-views/${component}/cases/`);
  for (const { row, seen } of report) {
    if (!seen) continue;
    const flagged = seen.filter((entry) => entry.notes.length || entry.moved || entry.errors.length || entry.failed).length;
    if (flagged) console.log(`  ${row.id}: the machine noted something in ${flagged} view(s), see report.md`);
  }
}

function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
