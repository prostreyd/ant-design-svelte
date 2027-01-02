// The steps of the scenarios of Pagination (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'Pagination', POPUP = '.ads-select-popup';
const TWO = ['320-dark', '1440-light'];
const PRESSED = ['320-dark', '390-light', '768-light', '1440-light'];
const VALUES = ['320-light', '1440-dark'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const pause = (section, time = 350) => section.page().waitForTimeout(time);
const flip = (scope) => scope.evaluate(() => { const root = document.documentElement; root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; });
const half = async (scope) => { const size = scope.viewportSize(); await scope.setViewportSize({ width: Math.max(320, Math.round(size.width / 2)), height: size.height }); };

/** What must hold: the page does not scroll sideways, nothing is past its place, no text is over another one. */
const sound = async (scope, selector) => {
  const faults = await scope.evaluate(({ where, popup }) => {
    const out = [];
    const page = document.documentElement;
    if (page.scrollWidth > page.clientWidth) out.push(`the page is ${page.scrollWidth} px wide`);
    /** The part of a box that its ancestors let be seen; null when they hide it. */
    const seen = (element, rect, root) => {
      let { left, right, top, bottom } = rect;
      for (let one = element; one; one = one.parentElement) {
        const style = getComputedStyle(one);
        if (style.visibility === 'hidden' || style.opacity === '0' || style.display === 'none') return null;
        if (one !== element || element.childElementCount === 0) {
          const r = one.getBoundingClientRect();
          if (style.overflowX !== 'visible') { left = Math.max(left, r.left); right = Math.min(right, r.right); }
          if (style.overflowY !== 'visible') { top = Math.max(top, r.top); bottom = Math.min(bottom, r.bottom); }
          if (style.clipPath !== 'none' || style.clip !== 'auto') return null;
        }
        if (one === root || style.position === 'fixed') break;
      }
      return right - left > 1 && bottom - top > 1 ? { left, right, top, bottom } : null;
    };
    for (const root of document.querySelectorAll(where)) {
      const edge = root.getBoundingClientRect();
      const texts = [];
      for (const one of root.querySelectorAll('*')) {
        if (one instanceof SVGElement && one.tagName !== 'svg') continue;
        if (one.closest('dialog[open], [data-free], .ads-spin-fullscreen, [aria-hidden="true"] [aria-hidden="true"]') || (popup && one.closest(popup))) continue;
        const rect = seen(one, one.getBoundingClientRect(), root);
        if (!rect) continue;
        const name = one.className?.baseVal ?? (String(one.className).split(' ').find((part) => part.startsWith('ads-')) || one.tagName.toLowerCase());
        if (rect.right > edge.right + 1.5 || rect.left < edge.left - 1.5) out.push(`${name} is past its place by ${Math.round(Math.max(rect.right - edge.right, edge.left - rect.left))} px`);
        for (const node of one.childNodes) {
          if (node.nodeType !== 3 || !node.data.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const line of range.getClientRects()) { const r = seen(one, line, root); if (r) texts.push({ r, one, name, text: node.data.trim().slice(0, 16) }); }
        }
      }
      for (let i = 0; i < Math.min(texts.length, 220); i++) for (let j = i + 1; j < Math.min(texts.length, 220); j++) {
        const a = texts[i], b = texts[j];
        if (a.one === b.one) continue;
        const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
        const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        if (w > 2 && h > 5) out.push(`"${a.text}" is over "${b.text}"`);
      }
    }
    for (const one of popup ? document.querySelectorAll(popup) : []) {
      const c = one.getBoundingClientRect();
      const style = getComputedStyle(one);
      /** A drawer that another one pushed away is past the edge by design. */
      if (one.matches('.ads-drawer-wrapper') && Math.abs(new DOMMatrix(style.transform).m41) > 1) continue;
      if (c.width < 2 || c.height < 2 || style.visibility === 'hidden' || style.display === 'none') continue;
      const about = one.textContent.trim().slice(0, 14);
      if (c.left < -1 || c.right > innerWidth + 1) out.push(`the popup "${about}" is past the screen (${Math.round(c.left)} to ${Math.round(c.right)})`);
      const texts = [];
      const walk = document.createTreeWalker(one, NodeFilter.SHOW_TEXT);
      for (let node = walk.nextNode(); node; node = walk.nextNode()) {
        if (!node.data.trim() || node.parentElement.closest(popup) !== one) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const line of range.getClientRects()) {
          const r = seen(node.parentElement, line, one);
          if (!r) continue;
          if (r.right > c.right + 1 || r.left < c.left - 1 || r.bottom > c.bottom + 2) out.push(`"${node.data.trim().slice(0, 14)}" is out of its popup`);
          texts.push({ r, one: node.parentElement, text: node.data.trim().slice(0, 14) });
        }
      }
      for (let i = 0; i < Math.min(texts.length, 120); i++) for (let j = i + 1; j < Math.min(texts.length, 120); j++) {
        const a = texts[i], b = texts[j];
        if (a.one !== b.one && Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 2 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 5) out.push(`"${a.text}" is over "${b.text}" in the popup`);
      }
    }
    return [...new Set(out)].slice(0, 6);
  }, { where: selector, popup: typeof POPUP === 'undefined' ? null : POPUP });
  same(faults, []);
};
const look = (block, run = async () => {}, views = TWO) => ({
  block,
  views,
  run: async (context) => {
    const demo = context.section.locator('.demo-pre');
    await run({ ...context, demo });
    await pause(demo);
    await sound(context.scope, '[data-three-views-current] .demo-pre');
  }
});
/** An example of the scenario's own: every part between `|||` stands in a place of its own. */
const code = (markup, { script = '', run = async () => {}, views = VALUES, snippets = '' } = {}) => ({
  code: `<script lang="ts">
  import { ${IMPORTS} } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit on any phone and goes on, word after word, to the next line';
  const WORD = 'W'.repeat(90);
  let on = $state(true);
${script}</script>

{#snippet long()}{LONG}{/snippet}
{#snippet word()}{WORD}{/snippet}
{#snippet none()}{/snippet}
{#snippet mark()}<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" /></svg>{/snippet}
{#snippet big()}<svg width="100" height="100" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg>{/snippet}
${snippets}
<div class="list">
${markup.split('|||').map((one) => `<div class="cell">${one}</div>`).join('\n')}
</div>
<button type="button" data-turn onclick={() => (on = !on)}>turn<span hidden>{[LONG, WORD, long, word, none, mark, big, ${IMPORTS}].length}</span></button>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; width: 100%; }
</style>`,
  views,
  run: async (context) => {
    await run(context);
    await pause(context.section);
    await sound(context.scope, '.list > .cell');
  }
});
const turn = async (section, times = 1) => { await section.locator('[data-turn]').evaluate((one, n) => { for (let i = 0; i < n; i++) one.click(); }, times); await pause(section); };
const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const names = (list, table = 'api') => list.map((one) => `${one} (${table})`);

const HEBREW = "'טקסט בעברית'";
const TEXTS = ["''", "'   '", 'LONG', 'WORD', HEBREW, "'👩‍👩‍👧‍👦 ok'"];
const NUMBERS = ['0', '-5', '1000000', 'NaN'];
const TEXT_ATTACKS = 'empty, only-spaces, long-text, no-spaces, rtl, emoji';
const NUMBER_ATTACKS = 'zero, negative, huge, wrong-value';
const WORDS = { [TEXT_ATTACKS]: 'An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji', [NUMBER_ATTACKS]: '0, -5, 1000000 and not a number' };

/**
 * Two scenarios of a property's own: its hard values side by side, and a change while it is used, five times in a row.
 * `draw` gives the markup for a value; `live` is the pair it changes between (the first two values without it).
 */
const prop = (name, table, draw, { values, texts, numbers, attacks, words, expected = 'nothing is cut without an ellipsis, over another part or past its place', live, script = '', snippets = '', run, liveRun = async () => {}, id = `${table === 'api' ? '' : `${table}-`}${name.replace(/[^\w]+/g, '-').toLowerCase()}` } = {}) => {
  const list = values ?? (texts ? TEXTS : numbers ? NUMBERS : []);
  const kind = attacks ?? (texts ? TEXT_ATTACKS : numbers ? NUMBER_ATTACKS : 'wrong-value');
  own(`v-${id}`, `${name} (${table})`, kind, words ?? WORDS[kind] ?? `The values ${list.map((one) => `\`${one.replace(/\|/g, '/')}\``).join(', ')}`, expected, code(list.map(draw).join('|||'), { script, snippets, run }));
  const [one, two] = live ?? [list[0], list[1] ?? 'undefined'];
  own(`v-${id}-live`, `${name} (${table})`, 'live-change, rapid', 'Changed five times in a row while it is shown', 'the last value is drawn, no error', code(draw(`(on ? ${one} : ${two})`), { script, snippets, run: async (context) => { await turn(context.section, 5); await liveRun(context); } }));
};

/** Every control of an example that can be pressed, pressed once, as a finger or a mouse does. */
const pressAll = async ({ demo, scope }, selector = 'button, input, a[href], [role="button"], summary', times = 1) => {
  const all = demo.locator(selector);
  for (let i = 0; i < (await all.count()) && i < 40; i++) {
    const one = all.nth(i);
    if (!(await one.isVisible().catch(() => false)) || (await one.isDisabled().catch(() => true))) continue;
    const kind = await one.evaluate((e) => (e.tagName === 'A' ? 'link' : e.type || ''));
    if (kind === 'link') continue;
    for (let n = 0; n < times; n++) await one.click({ force: true, timeout: 3000 }).catch(() => {});
    if (['text', 'number', 'search'].includes(kind)) await scope.keyboard.press('Escape');
  }
};
/** Tab from the first control and back: every stop has a mark of the focus, in forced colors. */
const tabThrough = async ({ demo, scope }, stops = 6) => {
  await scope.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  const first = demo.locator('button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex="0"]').first();
  if (!(await first.count())) return;
  await scope.keyboard.press('Shift');
  await first.focus();
  for (const key of [...Array(stops).fill('Tab'), ...Array(stops - 1).fill('Shift+Tab')]) {
    const bare = await scope.evaluate(() => {
      const one = document.activeElement;
      if (one === document.body || !one.closest('[data-three-views-current] .demo-pre')) return null;
      const mark = (e, p) => { const s = getComputedStyle(e, p); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0; };
      const around = [one, one.parentElement, one.nextElementSibling, one.closest('label'), one.parentElement?.nextElementSibling, ...one.children, ...(one.parentElement?.children ?? [])].filter(Boolean);
      for (let up = one.parentElement; up && !up.matches('.demo-pre'); up = up.parentElement) around.push(up);
      return around.some((e) => mark(e) || mark(e, '::after') || mark(e, '::before')) ? null : one.outerHTML.slice(0, 90);
    });
    must(bare === null, `no outline: ${bare}`);
    await scope.keyboard.press(key);
    await pause(demo, 50);
  }
};

/** The seven scenarios of every example: `use` is what it is meant for, `check` what holds at rest. */
const examples = (map) => {
  for (const [block, { covers = [], use = pressAll, check = async () => {}, rest = 'every part in its place, nothing cut', done = 'it does what it says', views = PRESSED, after = async () => {} }] of Object.entries(map)) {
    const all = [block, ...covers];
    add(`${block}-1`, 'typical', all, 'Look at the example', rest, look(block, check));
    add(`${block}-2`, 'typical', all, 'Use the example as it is meant', done, look(block, use, views));
    add(`${block}-3`, 'middle', [block], 'Change the theme of the site after that', 'every part takes the colors of the other theme', look(block, async (c) => { await use(c); await flip(c.scope); }));
    add(`${block}-4`, 'edge [rtl]', all, 'The page in `dir="rtl"`, used', 'the parts go from the right, nothing is cut', look(block, async (c) => { await c.scope.evaluate(() => document.documentElement.setAttribute('dir', 'rtl')); await pause(c.demo); await use(c); }));
    add(`${block}-5`, 'edge [forced-colors, keyboard-only, tab-back]', [block], 'Tab through the example in forced colors and back', 'every stop has an outline', look(block, async (c) => { await tabThrough(c); await after(c); }));
    add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), used', 'nothing is cut', look(block, async (c) => { await half(c.scope); await pause(c.demo); await use(c); }));
    add(`${block}-7`, 'edge [double-click, rapid]', [block], 'Every button pressed twice at once', 'no error', look(block, async ({ demo }) => { for (const one of await demo.locator('button:not([disabled])').all()) if (await one.count()) await one.evaluate((e) => { e.click(); e.click(); }).catch(() => {}); await pause(demo, 600); }));
  }
};

const P = (attrs) => `<Pagination aria-label="Pages" ${attrs} />`;
const STYLE = { values: ["''", "'   '", "'direction: rtl'", "'font-size: 28px; content: \"' + LONG + '\"'"], attacks: 'empty, only-spaces, long-text, rtl, large-font', words: 'An empty style, spaces, `direction: rtl`, a long one with letters of 28 px', live: ["'opacity: 0.5'", "''"] };
const prp = (list) => names(list, 'prop');
const wide = (scope) => scope.viewportSize().width > 576;
/** The row never wraps (D2 B): what an application writes in it scrolls in its place. */
const CUT = (attrs) => `<div style="overflow-x: auto">${P(attrs)}</div>`;
examples({
  basic: { covers: prp(['current', 'total']), use: async ({ demo }) => { await demo.getByText('3', { exact: true }).first().click(); await pause(demo); must((await demo.locator('[role="status"]').innerText()).includes('Page 3'), 'not on page 3'); } },
  align: { covers: prp(['align']) },
  more: { covers: prp(['showLessItems', 'total', 'current']) },
  changer: { covers: prp(['showSizeChanger', 'pageSize', 'pageSizeOptions', 'totalBoundaryShowSizeChanger']), use: async ({ demo, scope }) => { if (!wide(scope)) return; await demo.getByRole('combobox').first().click(); await pause(demo); await scope.getByRole('option', { name: /50/ }).first().click(); await pause(demo); must((await demo.innerText()).includes('pageSize 50'), 'the size is not 50'); } },
  jumper: { covers: prp(['showQuickJumper']), use: async ({ demo, scope }) => { if (!wide(scope)) return; const one = demo.locator('.ads-pagination input[type="text"], .ads-pagination-quick-jumper input, .ads-pagination-options input').first(); await one.fill('7'); await scope.keyboard.press('Enter'); await pause(demo); must((await demo.innerText()).includes('Page 7'), 'not on page 7'); } },
  size: { covers: prp(['size', 'disabled']) },
  responsive: { covers: prp(['responsive']) },
  simple: { covers: prp(['simple']) },
  controlled: { covers: prp(['current', 'pageSize']) },
  total: { covers: prp(['showTotal']) },
  'single-page': { covers: prp(['hideOnSinglePage', 'showTitle']) },
  'item-render': { covers: prp(['itemRender']) },
  locale: { covers: prp(['locale']) },
  styling: { covers: prp(['class', 'style', 'classNames', 'styles']) }
});
add('places', 'edge [long-item, long-text]', ['basic'], 'In a flex row above a long text, in a column of 90 px and in a grid that scroll', 'nothing is over another part', code([`<p style="margin: 0">Before</p>${P('total={50}')}<p style="margin: 0">{LONG}</p>`, `<div style="width: 90px; overflow-x: auto">${P('total={500} current={20}')}</div>`, `<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">${P('total={20}')}${P('total={20}')}</div>`].join('|||')));
const own2 = (name, draw, more) => prop(name, 'prop', draw, { ...more, id: name.toLowerCase() });
own2('current', (v) => P(`total={100} current={${v}}`), { values: [...NUMBERS, '1.5', '11'], attacks: NUMBER_ATTACKS, words: '0, -5, 1000000, not a number, a fraction, one more than there are', live: ['1', '5'] });
own2('pageSize', (v) => P(`total={100} pageSize={${v}}`), { values: [...NUMBERS, '1.5'], attacks: NUMBER_ATTACKS, words: '0, -5, 1000000, not a number, a fraction', live: ['10', '5'] });
own2('total', (v) => CUT(`total={${v}} current={3}`), { values: [...NUMBERS, '1000000000000'], attacks: NUMBER_ATTACKS, words: '0, -5, 1000000, not a number, a million millions', live: ['100', '10'] });
own2('disabled', (v) => P(`total={500} current={5} disabled={${v}} showQuickJumper simple={false}`), { values: ['true', 'false'], attacks: 'disabled-mix' });
own2('size', (v) => CUT(`total={500} size={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'small'", "'large'"] });
own2('responsive', (v) => P(`total={500} current={20} responsive={${v}}`), { values: ['true', 'false'], attacks: 'many-items' });
own2('align', (v) => P(`total={500} align={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'center'", "'end'"] });
own2('hideOnSinglePage', (v) => P(`total={5} hideOnSinglePage={${v}}`), { values: ['true', 'false'], attacks: 'one-item' });
own2('showLessItems', (v) => P(`total={500} current={20} showLessItems={${v}}`), { values: ['true', 'false'], attacks: 'many-items' });
own2('showSizeChanger', (v) => CUT(`total={100} showSizeChanger={${v} as never}`), { values: ['{}', '{ options: [] }', '{ options: [{ value: 10, label: LONG }] }', '{ disabled: true }'], attacks: 'no-items, long-text, disabled-mix', live: ['true', 'false'] });
own2('totalBoundaryShowSizeChanger', (v) => P(`total={60} totalBoundaryShowSizeChanger={${v}}`), { numbers: true, live: ['10', '100'] });
own2('pageSizeOptions', (v) => P(`total={100} pageSizeOptions={${v} as never}`), { values: ['[]', "['x', '', 0, -5]", 'Array.from({ length: 200 }, (_, i) => i + 1)', '[1000000]'], attacks: 'no-items, wrong-value, zero, negative, huge, many-items', live: ['[10, 20]', '[5]'] });
own2('showQuickJumper', (v) => CUT(`total={500} showQuickJumper={${v} as never}`), { values: ['{}', '{ goButton: LONG }', '{ goButton: "" }', '{ goButton: word }', '{ goButton: big }'], attacks: 'long-text, empty, no-spaces, long-item', live: ['true', 'false'] });
own('v-jumper-typed', 'showQuickJumper (prop)', 'wrong-value, paste', 'Letters, -5 and 1000000 typed in the field', 'the page is one there is', code(P('total={500} showQuickJumper'), { run: async ({ section }) => { if (!(await section.locator('.ads-pagination-quick-jumper').first().isVisible())) return; const one = section.locator('.cell input[type="text"], .cell input:not([role])').last(); for (const text of ['abc', '-5', '1000000', '']) { await one.fill(text); await one.press('Enter'); await pause(section, 80); } same(await section.locator('.cell [aria-current="page"]').count(), 1); } }));
own2('simple', (v) => P(`total={500} simple={${v} as never}`), { values: ['{}', 'true', '{ readOnly: true }'], attacks: 'readonly, wrong-value', live: ['true', 'false'] });
own('v-simple-typed', 'simple (prop)', 'wrong-value, keyboard-only', 'Letters, -5 and 1000000 typed; the arrows', 'the page is one there is', code(P('total={500} simple'), { run: async ({ section }) => { const one = section.locator('.cell input').first(); for (const text of ['abc', '-5', '1000000', '']) { await one.fill(text); await one.press('Enter'); await pause(section, 80); } for (let i = 0; i < 4; i++) await one.press('ArrowUp'); must(Number(await one.inputValue()) >= 1 && Number(await one.inputValue()) <= 50, `page ${await one.inputValue()}`); } }));
own2('showTitle', (v) => P(`total={100} showTitle={${v}}`), { values: ['true', 'false'], attacks: 'wrong-value' });
own2('showTotal', (v) => P(`total={100} showTotal={${v} as never}`), { values: ['long', 'none', 'big'], attacks: 'long-text, no-items, long-item', live: ['long', 'undefined'] });
own2('itemRender', (v) => CUT(`total={100} itemRender={${v} as never}`), { values: ['none', 'long'], attacks: 'no-items, long-text', live: ['long', 'undefined'] });
own2('locale', (v) => CUT(`total={500} showQuickJumper={{ goButton: true }} locale={${v} as never}`), { values: ['{}', '{ jumpTo: LONG, jumpToUnit: LONG, itemsPerPage: LONG, jumpToConfirm: LONG }', "{ jumpTo: '', jumpToUnit: '', itemsPerPage: '' }", `{ jumpTo: ${HEBREW} }`], attacks: 'long-text, empty, rtl', live: ["{ jumpTo: 'Go' }", 'undefined'] });
own2('classNames', (v) => P(`total={50} classNames={${v} as never}`), { values: ['{ root: "", nope: "x" }', 'undefined'], attacks: 'empty, wrong-value', live: ['{ root: "x" }', '{ root: "y" }'] });
own2('styles', (v) => P(`total={50} styles={${v} as never}`), { values: ["{ item: { 'font-size': '28px' } }", '{}'], attacks: 'large-font, wrong-value', live: ["{ root: { opacity: '0.5' } }", 'undefined'] });
own2('style', (v) => P(`total={50} style={${v}}`), STYLE);

/** Loads the page again with its scripts held, does something in the example, lets the scripts come and waits until the example works. */
const early = async ({ page, section }, act) => {
  let release;
  const gate = new Promise((resolve) => (release = resolve));
  await page.route(/\.js(\?|$)/, async (route) => { await gate; await route.continue(); });
  await page.reload({ waitUntil: 'commit' });
  await section.locator('.demo-pre').scrollIntoViewIfNeeded();
  // The site blocks an example until its scripts come; an application does not.
  await section.locator('.demo-pre').evaluate((one) => one.removeAttribute('disabled'));
  await act();
  release();
  await page.locator('#svelte-announcer').waitFor({ state: 'attached' });
  await page.waitForLoadState('networkidle');
  await section.evaluate((one) => one.setAttribute('data-three-views-current', ''));
  await section.scrollIntoViewIfNeeded();
  await section.locator('[data-interactive]').first().waitFor({ state: 'attached' });
  await pause(section);
};
add('simple-early', 'edge [rapid]', ['simple', 'simple (prop)'], 'Type 4 into the field before the scripts of the page have come, then press Enter', '4 stays in the field; then the page is 4', look('simple', async ({ demo, page, section }) => {
  const field = demo.locator('input').first();
  await early({ page, section }, () => field.fill('4'));
  same(await field.inputValue(), '4');
  await field.press('Enter');
  await pause(demo);
  same([await field.inputValue(), await demo.getByRole('status').innerText()], ['4', 'Page 4']);
}));
add('jumper-early', 'edge [rapid]', ['jumper', 'showQuickJumper (prop)'], 'Type 3 into the field before the scripts of the page have come, then press Enter', '3 stays in the field; then the page is 3', look('jumper', async ({ demo, page, section }) => {
  const field = demo.locator('.ads-pagination-quick-jumper input').first();
  await early({ page, section }, async () => { await field.click(); await page.keyboard.type('3'); });
  same(await field.inputValue(), '3');
  await field.press('Enter');
  await pause(demo);
  same(await demo.getByRole('status').first().innerText(), 'Page 3');
}, ['768-light', '1440-dark']));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
