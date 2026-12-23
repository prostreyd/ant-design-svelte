// The steps of the scenarios of TimePicker (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'TimePicker, TimeRangePicker, SpaceCompact, Button', POPUP = '.ads-picker-popup';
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

const S = '  const at = (hour: number, minute = 0, second = 0) => new Date(2026, 0, 1, hour, minute, second);\n  const BAD = new Date(NaN);\n';
const T = (attrs) => `<TimePicker aria-label="F" value={at(14, 5, 9)} ${attrs} />`;
const R = (attrs) => `<TimeRangePicker aria-label="F" ${attrs} />`;
const field = (where) => where.locator('input:enabled').first();
const openOne = async ({ section }) => { await field(section.locator('.cell').first()).click(); await pause(section, 450); };
const live = (demo) => demo.page().locator('.ads-picker-popup:visible');
/** Every panel of an example opened, looked at, a time chosen in the first, closed by Escape. */
const openAll = async ({ demo, scope }) => {
  await pause(demo, 300);
  const all = demo.locator('.ads-picker');
  for (let i = 0; i < Math.min(await all.count(), 6); i++) {
    const one = field(all.nth(i));
    if (!(await one.count())) continue;
    await one.scrollIntoViewIfNeeded();
    await one.click();
    await pause(demo, 450);
    await sound(scope, '[data-three-views-current] .demo-pre');
    await scope.keyboard.press('ArrowDown');
    await scope.keyboard.press('Escape');
    await pause(demo, 300);
  }
};
const E = (covers, range = [], more = {}) => ({ covers: [...names(covers), ...names(range, 'range')], use: openAll, ...more });
examples({
  basic: E(['value'], [], { use: async ({ demo, scope }) => { await field(demo).fill('09:15:00'); await scope.keyboard.press('Enter'); await pause(demo, 400); must((await demo.innerText()).includes('09:15:00'), 'not taken'); } }),
  format: E(['format']),
  'twelve-hours': E(['use12Hours', 'format']),
  steps: E(['hourStep', 'minuteStep', 'secondStep']),
  'disabled-times': E(['disabledTime', 'hideDisabledOptions']),
  confirm: E(['needConfirm', 'showNow', 'defaultOpenValue']),
  'change-on-scroll': E(['changeOnScroll']),
  range: E([], ['value']),
  'range-ends': E([], ['order', 'separator', 'id', 'allowEmpty', 'placeholder', 'inputLabels', 'disabled', 'disabledTime']),
  'range-presets': E([], ['presets']),
  'field-states': E(['disabled', 'inputReadOnly', 'allowClear', 'placeholder']),
  sizes: E(['size']),
  variants: E(['variant']),
  status: E(['status']),
  icons: E(['prefix', 'suffix']),
  cells: E(['cellRender', 'extraFooter']),
  panel: E(['open', 'placement', 'container']),
  locale: E(['locale']),
  events: E([]),
  compact: E([]),
  semantic: E(['classNames', 'styles'])
});
add('places', 'edge [long-item, long-text]', ['basic'], 'In a flex row beside a long text, in a column of 90 px, beside a button', 'it keeps to its place', code([`<div style="display: flex; gap: 8px">${T('')}<span style="min-width: 0; overflow-wrap: anywhere">{LONG}</span></div>`, `<div style="width: 90px">${T('')}</div>`, `<SpaceCompact block>${T('')}<Button>Go</Button></SpaceCompact>`].join('|||'), { script: S }));
const p = (name, draw, more = {}) => prop(name, more.table ?? 'api', draw, { script: S, run: openOne, ...more });
p('value', (v) => `<TimePicker aria-label="F" value={${v} as never} />`, { values: ['BAD', 'null', 'undefined'], attacks: 'wrong-value', live: ['at(9)', 'at(10)'] });
p('format', (v) => T(`format={${v} as never}`), { values: ["''", "'   '", 'LONG', "'עוד HH:mm'", "'x'", '[]', "'[Time:] HH:mm:ss'"], attacks: 'empty, only-spaces, long-text, rtl, wrong-value, no-items', words: 'An empty format, spaces, a sentence, Hebrew, a letter, an empty list, words in brackets', live: ["'HH:mm'", "'HH'"] });
p('use12Hours', (v) => T(`use12Hours={${v}}`), { values: ['true', 'false'], attacks: 'wrong-value' });
for (const name of ['hourStep', 'minuteStep', 'secondStep']) p(name, (v) => T(`${name}={${v}}`), { values: [...NUMBERS, '1.5'], attacks: NUMBER_ATTACKS, words: '0, -5, 1000000, not a number, a fraction', live: ['2', '5'], expected: 'the column has times to choose' });
p('disabledTime', (v) => T(`disabledTime={${v} as never}`), { values: ['() => ({})', '() => undefined', '() => ({ disabledHours: () => Array.from({ length: 24 }, (_, i) => i) })'], attacks: 'no-items, wrong-value, disabled-mix', live: ['() => ({ disabledHours: () => [1, 2] })', 'undefined'] });
p('hideDisabledOptions', (v) => T(`hideDisabledOptions={${v}} disabledTime={() => ({ disabledHours: () => Array.from({ length: 24 }, (_, i) => i) })}`), { values: ['true', 'false'], attacks: 'no-items' });
p('defaultOpenValue', (v) => `<TimePicker aria-label="F" defaultOpenValue={${v} as never} />`, { values: ['BAD', 'null'], attacks: 'wrong-value', live: ['at(9)', 'at(20)'] });
for (const name of ['needConfirm', 'showNow', 'changeOnScroll', 'inputReadOnly']) p(name, (v) => T(`${name}={${v}}`), { values: ['true', 'false'], attacks: name === 'inputReadOnly' ? 'readonly' : 'wrong-value' });
p('disabled', (v) => T(`disabled={${v}} allowClear prefix="From"`), { values: ['true', 'false'], attacks: 'disabled-mix', run: async () => {} });
own('v-disabled-open', 'disabled (api)', 'change-while-open', 'Switched on while the panel is open', 'the panel closes', code(T('disabled={!on}'), { script: S, run: async (c) => { await openOne(c); await turn(c.section); } }));
p('cellRender', (v) => T(`cellRender={${v} as never}`), { values: ['long', 'none', 'big'], attacks: 'long-text, no-items, long-item', live: ['mark', 'undefined'], expected: 'each in its cell' });
own('v-cell-long', 'cellRender (api)', 'long-text', 'A sentence in every cell', 'cut in the cell', code(T('cellRender={long as never}'), { script: S, run: openOne }));
own('v-cell-big', 'cellRender (api)', 'long-item', 'A picture of 100 px in every cell', 'no error', code(T('cellRender={big as never}'), { script: S, run: openOne }));
const SNIP = { values: [...TEXTS, 'none', 'big'], attacks: `${TEXT_ATTACKS}, no-items, long-item`, words: 'Every text, an empty snippet, a picture', live: ["'One'", 'LONG'] };
for (const name of ['extraFooter', 'prefix', 'suffix']) p(name, (v) => T(`${name}={${v} as never}`), SNIP);
for (const [k, v] of [['long', 'LONG'], ['word', 'WORD'], ['big', 'big']]) own(`v-footer-${k}`, 'extraFooter (api)', k === 'long' ? 'long-text' : k === 'word' ? 'no-spaces' : 'long-item', 'In an open panel', 'it wraps in the panel', code(T(`extraFooter={${v}}`), { script: S, run: openOne }));
p('placeholder', (v) => `<TimePicker aria-label="F" placeholder={${v}} />`, { texts: true });
p('allowClear', (v) => T(`allowClear={${v} as never}`), { values: ['{}', '{ clearIcon: LONG }', "{ clearIcon: '' }", "{ label: '' }"], attacks: 'long-text, empty, wrong-value', live: ['true', 'false'], run: async ({ section }) => { await section.locator('.cell .ads-picker').nth(1).hover(); } });
p('size', (v) => T(`size={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'large'", "'small'"] });
p('variant', (v) => T(`variant={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'filled'", "'underlined'"] });
p('status', (v) => T(`status={${v} as never}`), { values: ["'x'", "''", "'error'"], attacks: 'wrong-value, empty', live: ["'error'", "'warning'"] });
p('open', (v) => T(`open={${v} as never}`), { values: ['undefined', 'null'], attacks: 'wrong-value', live: ['true', 'false'], run: async () => {}, liveRun: async ({ section }) => { await pause(section, 400); same(await live(section).count(), 0); } });
p('placement', (v) => T(`placement={${v} as never}`), { values: ["'x'", "'topRight'"], attacks: 'wrong-value', live: ["'topLeft'", "'bottomRight'"] });
p('container', (v) => T(`container={${v} as never}`), { values: ['undefined', '() => null'], attacks: 'wrong-value', live: ['undefined', '() => document.body'] });
p('locale', (v) => T(`locale={${v} as never}`), { values: ['undefined'], attacks: 'wrong-value', script: S + "  import ru from 'svelte-ant-design/locales/ru';\n", live: ['undefined', 'ru'] });
p('classNames', (v) => T(`classNames={${v} as never}`), { values: ['{ root: "", nope: "x" }', 'undefined'], attacks: 'empty, wrong-value', live: ['{ root: "x" }', '{ root: "y" }'] });
p('styles', (v) => T(`styles={${v} as never}`), { values: ["{ cell: { 'font-size': '28px' } }", '{}'], attacks: 'large-font, wrong-value', live: ["{ root: { opacity: '0.5' } }", 'undefined'] });
p('class / style', (v) => T(`style={${v}}`), { values: ["''", "'   '", "'direction: rtl'", "'font-size: 28px; content: \"' + LONG + '\"'"], attacks: 'empty, only-spaces, long-text, rtl, large-font', words: 'An empty style, spaces, `direction: rtl`, a long one with letters of 28 px', live: ["'opacity: 0.5'", "''"], run: async () => {} });
const r = (name, draw, more) => p(name, draw, { table: 'range', ...more });
r('value', (v) => R(`value={${v} as never}`), { values: ['[BAD, null]', 'null', '[at(18), at(9)]', '[]'], attacks: 'wrong-value, no-items', live: ['[at(9), at(10)]', 'null'] });
r('placeholder', (v) => R(`placeholder={${v} as never}`), { values: ["['', '']", "['   ', '   ']", '[LONG, WORD]', "['עוד', 'עוד']", '[]'], attacks: 'empty, only-spaces, long-text, no-spaces, rtl, no-items', words: 'Empty, spaces, long ones, Hebrew, an empty list', live: ["['a', 'b']", 'undefined'] });
r('disabled', (v) => R(`value={[at(9), at(18)]} disabled={${v} as never}`), { values: ['[true, false]', '[false, true]', 'true', '[]'], attacks: 'disabled-mix, wrong-value', live: ['true', 'false'], run: async () => {} });
r('allowEmpty', (v) => R(`allowEmpty={${v} as never}`), { values: ['[true, true]', '[]'], attacks: 'no-items', live: ['[true, true]', '[false, false]'] });
r('separator', (v) => R(`value={[at(9), at(18)]} separator={${v} as never}`), { ...SNIP, values: [...TEXTS, 'none', 'mark'], words: 'Every text, an empty snippet, a drawing' });
r('order', (v) => R(`value={[at(18), at(9)]} order={${v}}`), { values: ['true', 'false'], attacks: 'wrong-value' });
r('disabledTime', (v) => R(`disabledTime={${v} as never}`), { values: ['() => ({})', '() => undefined'], attacks: 'no-items, wrong-value', live: ['() => ({ disabledHours: () => [1, 2] })', 'undefined'] });
r('presets', (v) => R(`presets={${v} as never}`), { values: ['Array.from({ length: 40 }, (_, i) => ({ label: `Preset ${i}`, value: [at(9), at(10)] }))', '[]', '[{ label: LONG, value: [at(9), at(10)] }]', "[{ label: '', value: [BAD, BAD] }]"], attacks: 'many-items, no-items, long-text, wrong-value', words: 'Forty, none, a long name, a wrong time', live: ["[{ label: 'One', value: [at(9), at(10)] }]", '[]'], expected: 'the list scrolls beside the columns' });
own('v-presets-long', 'presets (range)', 'long-text, no-spaces', 'A sentence and a word of 90 letters as names', 'they are cut in the panel', code(R('presets={[{ label: LONG, value: [at(9), at(10)] }, { label: WORD, value: [at(9), at(10)] }]}'), { script: S, run: openOne }));
r('id', (v) => R(`id={${v} as never}`), { values: ['{}', "{ start: '', end: '' }"], attacks: 'empty, no-items', live: ["{ start: 'a' }", 'undefined'] });
r('inputLabels', (v) => R(`inputLabels={${v} as never}`), { values: ["['', '']", '[LONG, LONG]'], attacks: 'empty, long-text', live: ["['a', 'b']", 'undefined'] });
r('autofocus', (v) => R(`autofocus={${v}}`), { values: ['true', 'false'], attacks: 'keyboard-only', run: async () => {} });
add('m-typical', 'typical', ['focus (method)', 'blur (method)'], 'Focus by the method, then blur', 'the outline comes and goes', code('<TimePicker aria-label="F" bind:this={one} /><button type="button" data-f onclick={() => one?.focus()}>focus</button><button type="button" data-b onclick={() => one?.blur()}>blur</button>', { script: '  let one = $state<TimePicker>();\n', run: async ({ section }) => { const input = section.locator('.cell input'); await section.locator('[data-f]').evaluate((e) => e.click()); must(await input.evaluate((e) => e === document.activeElement), 'no focus'); await section.locator('[data-b]').evaluate((e) => e.click()); must(await input.evaluate((e) => e !== document.activeElement), 'still focused'); } }));
for (const m of ['focus', 'blur']) for (const [k, attack, attrs, times] of [['disabled', 'disabled-mix', 'disabled', 1], ['rapid', 'rapid', '', 10]])
  own(`m-${m}-${k}`, `${m} (method)`, attack, k === 'rapid' ? 'Called ten times at once' : 'On a disabled one', 'no error', code(`<TimePicker aria-label="F" bind:this={one} ${attrs} /><button type="button" data-f onclick={() => { for (let i = 0; i < ${times}; i++) one?.${m}(); }}>go</button>`, { script: '  let one = $state<TimePicker>();\n', run: async ({ section }) => section.locator('[data-f]').click() }));
add('v-range-autofocus-usual', 'typical', ['autofocus (range)'], 'A range that takes the focus', 'the usual look', code(R('autofocus'), { script: S }));
add('v-class-style-usual', 'typical', ['class / style (api)'], 'A width by the style', 'the field takes it', code(T('style="width: 200px" class="x"'), { script: S }));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
