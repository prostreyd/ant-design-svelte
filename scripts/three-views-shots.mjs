// Pictures for the check by eye in three views (scripts/three-views.mjs keeps the record). Opens the page of a
// component in the built site at the six widths, the phone and the desktop in both themes, photographs every block of
// the page on its own at its natural size, and notes what a machine can see: content past the side of its block or of
// the screen, text cut by an ellipsis, the page scrolling sideways, errors of the page. It presses nothing and fills in
// nothing: what each block does and looks like stays a judgement of the eyes. It names the pictures that differ from the
// last run, so that after a small change the eyes go to them first.
//
//   npm run build                                       the site, after every change of the component or its page
//   npm run three-views:shots -- <component>            pictures and notes in test-results/three-views/<component>/
//
// DOCS_PORT chooses the port of the server; by default a free one in 4200-4399 is taken.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { loadPage, PAGES, sourceFolders } from './three-views.mjs';

/** Phone, tablet and desktop; the phone and the desktop in both themes. Touch on the phone and the tablet. */
export const VIEWS = [
  ...[320, 390].flatMap((width) => ['light', 'dark'].map((theme) => ({ width, theme, touch: true, height: 800 }))),
  ...[768, 1024].map((width) => ({ width, theme: 'light', touch: true, height: 900 })),
  ...[1100, 1440].flatMap((width) => ['light', 'dark'].map((theme) => ({ width, theme, touch: false, height: 900 })))
].map((view) => ({ ...view, name: `${view.width}-${view.theme}` }));

const root = fileURLToPath(new URL('..', import.meta.url));

function newest(path) {
  const full = join(root, path);
  if (!existsSync(full)) return 0;
  const stat = statSync(full);
  if (stat.isFile()) return stat.mtimeMs;
  return Math.max(0, ...readdirSync(full).map((name) => newest(`${path}/${name}`)));
}

export async function freePort() {
  if (process.env.DOCS_PORT) return Number(process.env.DOCS_PORT);
  const tryPort = (port) =>
    new Promise((resolve) => {
      const server = createServer();
      server.once('error', () => resolve(false));
      server.listen(port, '127.0.0.1', () => server.close(() => resolve(true)));
    });
  const start = 4200 + Math.floor(Math.random() * 200);
  for (let step = 0; step < 200; step++) {
    const port = 4200 + ((start - 4200 + step) % 200);
    if (await tryPort(port)) return port;
  }
  throw new Error('no free port in 4200-4399');
}

export async function serve(port) {
  const server = spawn(process.execPath, ['docs/scripts/serve-build.mjs'], {
    cwd: root,
    env: { ...process.env, PORT: String(port), BASE_PATH: '' },
    stdio: ['ignore', 'ignore', 'inherit']
  });
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      if ((await fetch(`http://localhost:${port}/`)).ok) return server;
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  server.kill();
  throw new Error(`the server of the site did not answer on port ${port}`);
}

/**
 * What a machine sees in a block, run in the page. `selector` is an example (`#example-<slug>`) or the `<h2>` of a
 * section, whose block runs to the next `<h2>` named in `stops` (an `<h2>` drawn in a loop belongs to the section).
 */
export function notesInPage({ selector, kind, stops }) {
  const describe = (element) => {
    const name = element.tagName.toLowerCase() + (element.classList[0] ? `.${element.classList[0]}` : '');
    const words = (element.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return words ? `${name} "${words}"` : name;
  };
  const start = document.querySelector(selector);
  if (!start) return { missing: true, notes: [], box: null };
  let nodes = [start];
  if (kind === 'section') {
    nodes = [start];
    const ends = (element) => element.tagName === 'H2' && stops.includes(element.id);
    for (let next = start.nextElementSibling; next && !ends(next); next = next.nextElementSibling) nodes.push(next);
  }
  const notes = [];
  const width = document.documentElement.clientWidth;
  const frame = kind === 'example' ? start.querySelector('.demo-pre')?.getBoundingClientRect() : null;
  const visit = (element) => {
    const style = getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden') return;
    if (style.position === 'absolute' || style.position === 'fixed') return;
    const box = element.getBoundingClientRect();
    if (box.width > 0) {
      if (box.right > width + 1) notes.push(`past the right of the screen by ${Math.round(box.right - width)} px: ${describe(element)}`);
      else if (box.left < -1) notes.push(`past the left of the screen by ${Math.round(-box.left)} px: ${describe(element)}`);
      else if (frame && element.closest('.demo-pre') && element !== element.closest('.demo-pre')) {
        if (box.right > frame.right + 1 || box.left < frame.left - 1) notes.push(`past the side of its example: ${describe(element)}`);
      }
    }
    if (style.textOverflow === 'ellipsis' && element.scrollWidth > element.clientWidth + 1) {
      notes.push(`text cut by an ellipsis: ${describe(element)}`);
    }
    // What scrolls or cuts on its own answers for what it holds.
    if (style.overflowX === 'visible') for (const child of element.children) visit(child);
  };
  for (const node of nodes) visit(node);
  const first = nodes[0].getBoundingClientRect();
  const last = nodes[nodes.length - 1].getBoundingClientRect();
  const box = { y: first.top + window.scrollY, height: last.bottom - first.top };
  return { missing: false, notes: [...new Set(notes)].slice(0, 12), box };
}

/** Stops with a message when the site is not built, or was built before the last change of the component. */
export function requireFreshBuild(component) {
  const build = join(root, 'docs/build/index.html');
  if (!existsSync(build)) {
    console.error('No built site: run `npm run build` first.');
    process.exit(1);
  }
  const pageSource = readFileSync(join(root, PAGES, component, '+page.svelte'), 'utf8');
  const watched = [
    ...sourceFolders(pageSource),
    `${PAGES}/${component}`,
    `docs/src/docs/data/${component}.ts`,
    `docs/src/docs/examples/${component}`
  ];
  const changed = watched.filter((path) => newest(path) > statSync(build).mtimeMs);
  if (changed.length) {
    console.error(`The built site is older than ${changed.join(', ')}: run \`npm run build\` first.`);
    process.exit(1);
  }
}

async function main() {
  const component = process.argv[2];
  const pages = readdirSync(join(root, PAGES)).filter((name) => !name.startsWith('+'));
  if (!component || !pages.includes(component)) {
    console.error(`Name a component page: ${pages.join(', ')}`);
    process.exit(1);
  }
  requireFreshBuild(component);

  const { blocks: recorded, textSections, name, problems } = await loadPage(root, component);
  if (problems.length) {
    for (const message of problems) console.error(`  ${message}`);
    process.exit(1);
  }
  // The sections of plain text have no row in the record, but they are photographed too.
  const blocks = [...recorded, ...textSections];
  const stops = ['examples', ...blocks.filter((block) => block.kind === 'section').map((block) => block.key.slice(1))];
  const out = join(root, 'test-results/three-views', component);
  mkdirSync(out, { recursive: true });
  // The pictures of the last run, to name the ones that changed. The sheets of the scenarios (`cases`) stay.
  const before = new Map();
  for (const view of VIEWS) {
    const folder = join(out, view.name);
    if (!existsSync(folder)) continue;
    for (const picture of readdirSync(folder)) before.set(`${view.name}/${picture}`, readFileSync(join(folder, picture)));
    rmSync(folder, { recursive: true, force: true });
  }
  const changed = [];

  const port = await freePort();
  const server = await serve(port);
  const browser = await chromium.launch();
  const notes = [];
  const errors = [];
  const missing = new Set();
  let pictures = 0;
  try {
    for (const view of VIEWS) {
      // hasTouch without isMobile: with isMobile the pictures of tall elements come out shifted.
      const context = await browser.newContext({
        viewport: { width: view.width, height: view.height },
        hasTouch: view.touch,
        reducedMotion: 'reduce'
      });
      await context.addInitScript((theme) => localStorage.setItem('theme', theme), view.theme);
      const page = await context.newPage();
      page.on('pageerror', (error) => errors.push(`${view.name}: ${error.message}`));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`${view.name}: ${message.text()}`);
      });
      await page.goto(`http://localhost:${port}/components/${component}/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const sideways = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (sideways > 0) notes.push({ block: '(page)', view: view.name, note: `the page scrolls sideways by ${sideways} px` });
      mkdirSync(join(out, view.name), { recursive: true });
      for (const block of blocks) {
        const selector = block.kind === 'example' ? `#example-${escapeSelector(block.key)}` : `h2#${escapeSelector(block.key.slice(1))}`;
        const seen = await page.evaluate(notesInPage, { selector, kind: block.kind, stops });
        if (seen.missing) {
          missing.add(block.key);
          continue;
        }
        for (const note of seen.notes) notes.push({ block: block.key, view: view.name, note });
        const file = join(out, view.name, `${block.key.replace('#', 'section-')}.png`);
        if (block.kind === 'example') await page.locator(selector).screenshot({ path: file });
        else {
          await page.screenshot({
            path: file,
            fullPage: true,
            clip: { x: 0, y: Math.max(0, seen.box.y - 8), width: view.width, height: Math.max(1, seen.box.height + 16) }
          });
        }
        pictures++;
        const picture = `${view.name}/${block.key.replace('#', 'section-')}.png`;
        if (!before.get(picture)?.equals(readFileSync(file))) changed.push(picture);
      }
      await context.close();
    }
  } finally {
    await browser.close();
    server.kill();
  }

  const lines = [
    `# Three views: ${name}, pictures and what the machine saw`,
    '',
    `Made ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC. ${pictures} pictures, one per block and view:`,
    '`<view>/<block>.png` (a section is `section-<id>.png`). Nothing here is a verdict: look at every picture, press',
    'every control in a browser, and fill in `specs/three-views/' + component + '.md`.',
    ''
  ];
  lines.push(`New or different from the last run: ${changed.length ? changed.join(', ') : 'none'}.`, '');
  if (missing.size) lines.push(`**Not found on the page:** ${[...missing].join(', ')}.`, '');
  lines.push('## What the machine saw', '');
  if (notes.length) for (const { block, view, note } of notes) lines.push(`- \`${block}\` at ${view}: ${note}`);
  else lines.push('Nothing. That does not mean the blocks are right: it only sees what goes past a side.');
  lines.push('', '## Errors of the page', '');
  if (errors.length) for (const error of [...new Set(errors)]) lines.push(`- ${error}`);
  else lines.push('None.');
  writeFileSync(join(out, 'report.md'), `${lines.join('\n')}\n`);

  const report = join('test-results/three-views', component, 'report.md');
  console.log(`${name}: ${pictures} pictures in ${VIEWS.length} views, ${notes.length} machine note(s), ${errors.length} page error(s).`);
  console.log(`  ${report}`);
  console.log(changed.length ? `  New or different from the last run, look at them: ${changed.length} (named in the report).` : '  Every picture is the same as in the last run.');
  if (missing.size) console.log(`  Not found on the page: ${[...missing].join(', ')}.`);
}

/** CSS.escape is not in Node; slugs and ids of the site are plain words with dashes. */
function escapeSelector(value) {
  return value.replace(/[^\w-]/g, (character) => `\\${character}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
