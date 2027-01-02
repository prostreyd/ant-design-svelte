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
/** The open panels: in the page, or in the frame of the playground. */
const panels = (scope) => scope.locator('.ads-picker-popup:visible');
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
own('v-readonly-cross', 'inputReadOnly (api)', 'readonly, no-items', 'The cross of a read-only time and of a read-only range is pressed', 'three empty inputs, no cross left, no panel open', code(`${T('inputReadOnly')}|||<TimeRangePicker aria-label="F" inputReadOnly value={[at(9), at(10)]} />`, { script: S, run: async ({ section, scope }) => {
  const fields = section.locator('.cell .ads-picker');
  for (const n of [0, 1]) await fields.nth(n).locator('.ads-picker-clear').click();
  await pause(section);
  same(await fields.locator('input').evaluateAll((all) => all.map((one) => one.value)), ['', '', '']);
  same(await fields.locator('.ads-picker-clear-hidden').count(), 2);
  same(await scope.locator('[role=dialog]:visible').count(), 0);
} }));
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
p('open', (v) => T(`open={${v} as never}`), { values: ['undefined', 'null'], attacks: 'wrong-value', live: ['true', 'false'], run: async () => {}, liveRun: async ({ section, scope }) => { await pause(section, 400); same(await panels(scope).count(), 0); await turn(section); await pause(section, 400); same(await panels(scope).count(), 1); } });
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
own('v-presets-long', 'presets (range)', 'long-text, no-spaces', 'A sentence and a word of 90 letters as names', 'each name is whole, on as many lines as it takes', code(R('presets={[{ label: LONG, value: [at(9), at(10)] }, { label: WORD, value: [at(9), at(10)] }]}'), { script: S, run: async (c) => { await openOne(c); same(await panels(c.scope).locator('.ads-picker-preset').evaluateAll((all) => all.map((one) => one.scrollWidth > one.clientWidth || one.scrollHeight > one.clientHeight || one.getClientRects()[0].height < 30)), [false, false]); } }));
r('id', (v) => R(`id={${v} as never}`), { values: ['{}', "{ start: '', end: '' }"], attacks: 'empty, no-items', live: ["{ start: 'a' }", 'undefined'] });
r('inputLabels', (v) => R(`inputLabels={${v} as never}`), { values: ["['', '']", '[LONG, LONG]'], attacks: 'empty, long-text', live: ["['a', 'b']", 'undefined'] });
// The browser blocks `autofocus` of a field that is put into the frame of the playground, so it is switched on in a field that is shown.
const pressTurn = async (section) => {
  await section.locator('[data-turn]').click();
  await section.locator('[data-turn]').click();
  await section.locator('[data-turn]').evaluate((one) => one.blur());
  await turn(section);
};
const focusedField = (scope) => scope.evaluate(() => [...document.querySelectorAll('.ads-picker input')].indexOf(document.activeElement));
own('v-range-autofocus', 'autofocus (range)', 'keyboard-only', 'The value `false` in one range, switched to `true` in another', 'the start of the second range has the focus', code(`${R('autofocus={false}')}${R('autofocus={!on}')}`, { script: S, run: async ({ section, scope }) => { await pressTurn(section); same(await focusedField(scope), 2); } }));
own('v-range-autofocus-live', 'autofocus (range)', 'live-change, rapid', 'Changed five times in a row while it is shown', 'the field keeps its look, no error', code(R('autofocus={!on}'), { script: S, run: async ({ section }) => { await pressTurn(section); await turn(section, 4); } }));
add('m-typical', 'typical', ['focus (method)', 'blur (method)'], 'Focus by the method, then blur', 'the outline comes and goes', code('<TimePicker aria-label="F" bind:this={one} /><button type="button" data-f onclick={() => one?.focus()}>focus</button><button type="button" data-b onclick={() => one?.blur()}>blur</button>', { script: '  let one = $state<TimePicker>();\n', run: async ({ section }) => { const input = section.locator('.cell input'); await section.locator('[data-f]').evaluate((e) => e.click()); must(await input.evaluate((e) => e === document.activeElement), 'no focus'); await section.locator('[data-b]').evaluate((e) => e.click()); must(await input.evaluate((e) => e !== document.activeElement), 'still focused'); } }));
for (const m of ['focus', 'blur']) for (const [k, attack, attrs, times] of [['disabled', 'disabled-mix', 'disabled', 1], ['rapid', 'rapid', '', 10]])
  own(`m-${m}-${k}`, `${m} (method)`, attack, k === 'rapid' ? 'Called ten times at once' : 'On a disabled one', 'no error', code(`<TimePicker aria-label="F" bind:this={one} ${attrs} /><button type="button" data-f onclick={() => { for (let i = 0; i < ${times}; i++) one?.${m}(); }}>go</button>`, { script: '  let one = $state<TimePicker>();\n', run: async ({ section }) => section.locator('[data-f]').click() }));
add('v-range-autofocus-usual', 'typical', ['autofocus (range)'], 'Switched on in a range that is shown', 'its start has the focus and the outline', code(R('autofocus={!on}'), { script: S, run: async ({ section, scope }) => { await pressTurn(section); same(await focusedField(scope), 0); } }));
add('v-class-style-usual', 'typical', ['class / style (api)'], 'A width by the style', 'the field takes it', code(T('style="width: 200px" class="x"'), { script: S }));

// ---- What a user does in several steps: the exact result in the field and in the application ----
const DAY = `${S}  import { Input, Select } from 'svelte-ant-design';
  import ru from 'svelte-ant-design/locales/ru';
  import zhCn from 'svelte-ant-design/locales/zh-cn';
  const on10 = (hour: number, minute = 0, second = 0) => new Date(2020, 0, 10, hour, minute, second);
  const written = (time: Date | null | undefined) => (time ? \`\${time.getMonth() + 1}/\${time.getDate()}/\${time.getFullYear()} \${time.toTimeString().slice(0, 8)}\` : 'empty');
  const used = [Input, Select, ru, zhCn, on10, written, BAD].length;
  let time = $state<Date | null>(null);
  let range = $state<[Date | null, Date | null] | null>([on10(9), on10(17)]);
  let sent = $state(0);
`;
const OUT = '<p data-out>{written(time)}</p>', OUTS = "<p data-out>{range ? range.map(written).join(' / ') : 'empty'}</p>";
const story = (id, level, covers, words, expected, markup, run, more = {}) => add(id, level, covers, words, expected, code(`${markup}<span hidden>{used}</span>`, { script: DAY, run, ...more }));
const said = (section) => section.locator('[data-out]').innerText();
const at = (section, end = 0) => section.locator('.cell .ads-picker input').nth(end);
const number = (scope, column, value) => panels(scope).locator(`[data-ads-column="${column}"] [data-ads-value="${value}"]`);
const button = (scope, name) => panels(scope).getByRole('button', { name, exact: true });
const openAt = async (section, end = 0) => { await at(section, end).click(); await pause(section, 450); };
const choose = async ({ section, scope }, column, value) => { await number(scope, column, value).click(); await pause(section, 200); };
const key = async ({ section, page }, ...keys) => { for (const one of keys) { await page.keyboard.press(one); await pause(section, 120); } };
/** The number of the panel that has the focus. */
const focused = (scope) => scope.evaluate(() => `${document.activeElement?.closest('[data-ads-column]')?.dataset.adsColumn} ${document.activeElement?.dataset.adsValue}`);
/** The texts of the inputs that are longer than the room for them; `scrollWidth` is a whole number and misses a part of a pixel, which already brings the ellipsis. */
const cutFields = (section) => section.locator('.ads-picker input').evaluateAll((all) => all.filter((one) => {
  const style = getComputedStyle(one);
  const pen = document.createElement('canvas').getContext('2d');
  pen.font = style.font;
  const room = one.getBoundingClientRect().width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  return one.scrollWidth > one.clientWidth || pen.measureText(one.value || one.placeholder).width > room;
}).map((one) => one.value || one.placeholder));
/** Waits for a second that is not the zeroth: at zero nothing tells the seconds that are shown from the ones that are not. */
const pastZero = (scope) => scope.waitForFunction(() => new Date().getSeconds() > 0);
const today = () => { const now = new Date(); return `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()}`; };

story('s-choose', 'typical', names(['value', 'needConfirm']), 'Choose 14, 05 and 09 in the columns, then OK', 'before OK the application has nothing, after it 14:05:09; the panel is closed', `<TimePicker aria-label="F" bind:value={time} />${OUT}`, async (c) => {
  await openAt(c.section);
  for (const [column, value] of [['hour', 14], ['minute', 5], ['second', 9]]) await choose(c, column, value);
  same([await at(c.section).inputValue(), await said(c.section)], ['14:05:09', 'empty']);
  await button(c.scope, 'OK').click();
  await pause(c.section);
  same([await at(c.section).inputValue(), await said(c.section), await panels(c.scope).count()], ['14:05:09', `${today()} 14:05:09`, 0]);
}, { views: PRESSED });
story('s-now', 'typical', names(['showNow', 'format']), '"Now" with `HH:mm`, then OK', 'the application gets the minute that the field shows, with zero seconds', `<TimePicker aria-label="F" format="HH:mm" bind:value={time} />${OUT}`, async (c) => {
  await openAt(c.section);
  await pastZero(c.scope);
  await button(c.scope, 'Now').click();
  await button(c.scope, 'OK').click();
  await pause(c.section);
  same(await said(c.section), `${today()} ${await at(c.section).inputValue()}:00`);
});
story('s-given', 'edge [change-while-open]', names(['value']), 'Hour 11 waits for OK, a button of the application in the panel sets noon, then OK', 'the field shows 12:00:00 at once, and noon stays after OK', `<TimePicker aria-label="F" bind:value={time}>{#snippet extraFooter()}<Button size="small" onclick={() => (time = on10(12))}>Noon</Button>{/snippet}</TimePicker>${OUT}`, async (c) => {
  await openAt(c.section);
  await choose(c, 'hour', 11);
  same(await at(c.section).inputValue(), '11:00:00');
  await button(c.scope, 'Noon').click();
  await pause(c.section);
  same([await at(c.section).inputValue(), await said(c.section)], ['12:00:00', '1/10/2020 12:00:00']);
  await button(c.scope, 'OK').click({ force: true });
  await pause(c.section);
  same([await at(c.section).inputValue(), await said(c.section)], ['12:00:00', '1/10/2020 12:00:00']);
}, { views: ['320-dark', '1440-light'] });
story('s-unread', 'edge [wrong-value, keyboard-only]', names(['needConfirm']), 'Hour 11 waits for OK, "99" is typed over it, Enter; then hour 10 and OK', 'under "99" OK is off and nothing is taken; then 10:00:00 is', `<TimePicker aria-label="F" bind:value={time} />${OUT}`, async (c) => {
  await openAt(c.section);
  await choose(c, 'hour', 11);
  await at(c.section).fill('99');
  await pause(c.section);
  must(await button(c.scope, 'OK').isDisabled(), 'OK can be pressed under "99"');
  await key(c, 'Enter');
  same([await at(c.section).inputValue(), await said(c.section)], ['99', 'empty']);
  await choose(c, 'hour', 10);
  await button(c.scope, 'OK').click();
  await pause(c.section);
  same(await said(c.section), `${today()} 10:00:00`);
});
story('s-double', 'edge [double-click]', names(['value']), 'A double click on 12, then on minute 05, without OK', 'the numbers of the first clicks: 12:05:00', `<TimePicker aria-label="F" needConfirm={false} bind:value={time} />${OUT}`, async (c) => {
  await openAt(c.section);
  await number(c.scope, 'hour', 12).dblclick();
  await pause(c.section);
  await number(c.scope, 'minute', 5).dblclick();
  await pause(c.section);
  same([await at(c.section).inputValue(), await said(c.section)], ['12:05:00', `${today()} 12:05:00`]);
}, { views: PRESSED });
story('s-tab', 'edge [keyboard-only, escape-midway]', names(['needConfirm']), 'Without OK: type 11:22:33, Down, Tab out of the panel; then type 13:00:00, Down, Escape', 'Tab takes 11:22:33, Escape drops 13:00:00', `<TimePicker aria-label="F" needConfirm={false} bind:value={time} />${OUT}`, async (c) => {
  await openAt(c.section);
  await at(c.section).fill('11:22:33');
  await key(c, 'ArrowDown');
  same(await focused(c.scope), 'hour 11');
  for (let i = 0; i < 6 && (await panels(c.scope).count()); i++) await key(c, 'Tab');
  same([await panels(c.scope).count(), await said(c.section)], [0, `${today()} 11:22:33`]);
  await openAt(c.section);
  await at(c.section).fill('13:00:00');
  await key(c, 'ArrowDown', 'Escape');
  same([await at(c.section).inputValue(), await said(c.section)], ['11:22:33', `${today()} 11:22:33`]);
}, { views: ['1440-light', '1440-dark'] });
story('s-form', 'middle', names(['value']), 'Enter in the field of a form: closed, with "99", with 10:20:30; then the submit button', 'the form is sent once, by the button, with 10:20:30', `<form onsubmit={(event) => { event.preventDefault(); sent += 1; }}><TimePicker aria-label="F" needConfirm={false} bind:value={time} /> <button type="submit">Send</button></form>${OUT}<p data-sent>{sent}</p>`, async (c) => {
  const sent = () => c.section.locator('[data-sent]').innerText();
  await at(c.section).focus();
  await key(c, 'Enter');
  same([await panels(c.scope).count(), await sent()], [1, '0']);
  await at(c.section).fill('99');
  await key(c, 'Enter');
  same([await said(c.section), await sent()], ['empty', '0']);
  await at(c.section).fill('10:20:30');
  await key(c, 'Enter');
  same([await said(c.section), await sent()], [`${today()} 10:20:30`, '0']);
  await key(c, 'Escape');
  await c.section.getByRole('button', { name: 'Send' }).click();
  same(await sent(), '1');
}, { views: ['1440-light', '390-dark'] });
story('s-halves', 'middle', names(['use12Hours', 'locale']), 'With 12 hours in English, Russian and Chinese: 22:35:48 and 13:05:00 in a field of its own width; "1:05:00 дня" typed', 'every time is seen whole with its half of the day; the typed one is 13:05:00', `<div style="display: grid; justify-items: start; gap: 8px">{#each [undefined, ru, zhCn] as locale, i (i)}<TimePicker aria-label="F" use12Hours {locale} value={on10(22, 35, 48)} /><TimePicker aria-label="F" use12Hours {locale} value={on10(13, 5)} />{/each}<TimePicker aria-label="F" use12Hours locale={ru} bind:value={time} /></div>${OUT}`, async (c) => {
  same(await cutFields(c.section), []);
  const last = c.section.locator('.ads-picker input').last();
  await last.click();
  await last.fill('1:05:00 дня');
  await key(c, 'Enter');
  same(await said(c.section), `${today()} 13:05:00`);
}, { views: ['320-light', '390-dark', '1440-light'] });
story('s-limit', 'edge [live-change, touch-only]', names(['disabledTime']), 'The hours are scrolled to their top, then other hours are disabled', 'the column stays where it was scrolled', '<TimePicker aria-label="F" value={on10(9)} disabledTime={() => ({ disabledHours: () => (on ? [1] : [1, 2]) })} />', async (c) => {
  await openAt(c.section);
  const hours = panels(c.scope).locator('[data-ads-column="hour"]');
  const before = await hours.evaluate((one) => one.scrollTop);
  await hours.evaluate((one) => { one.scrollTop = 0; });
  await pause(c.section);
  must(before > 0, 'the column did not start from 9');
  await turn(c.section);
  must((await number(c.scope, 'hour', 2).getAttribute('aria-disabled')) === 'true', 'the hours that are disabled did not change');
  same(await hours.evaluate((one) => one.scrollTop), 0);
});
story('s-null', 'edge [wrong-value]', names(['prefix', 'extraFooter', 'allowClear']), '`null` in the props that are often filled later', 'the field is drawn with its time, the panel opens', '<TimePicker aria-label="F" value={on10(9)} format={null as never} prefix={null as never} extraFooter={null as never} allowClear={{ clearIcon: null as never }} />|||<TimeRangePicker aria-label="F" value={[on10(9), on10(17)]} presets={null as never} separator={null as never} allowEmpty={null as never} />', async (c) => {
  same(await c.section.locator('.ads-picker input').evaluateAll((all) => all.map((one) => one.value)), ['09:00:00', '09:00:00', '17:00:00']);
  await openAt(c.section);
  same(await panels(c.scope).count(), 1);
});
story('s-clear', 'middle', names(['allowClear', 'size']), 'The clear button in the three sizes, beside the one of an Input', 'the center of the button is 12 px or more from the text; it empties the field', "<div style=\"display: grid; justify-items: start; gap: 8px\">{#each ['large', 'medium', 'small'] as const as size (size)}<TimePicker aria-label=\"F\" {size} value={on10(9)} /><Input aria-label=\"I\" {size} allowClear value=\"Text\" />{/each}</div>", async (c) => {
  for (const root of await c.section.locator('.ads-picker').all()) {
    const away = await root.evaluate((one) => { const b = one.querySelector('button').getBoundingClientRect(); return b.x + b.width / 2 - one.querySelector('input').getBoundingClientRect().right; });
    must(away >= 11.95, `the center of the button is ${away} px from the text`);
  }
  await c.section.locator('.ads-picker').first().hover();
  await c.section.locator('.ads-picker button').first().click();
  same(await at(c.section).inputValue(), '');
}, { views: ['320-light', '1440-light', '1440-dark'] });
story('s-beside', 'middle', ['compact'], 'A time and a range beside a Select in a row that is not a block', 'the times and the value of the Select are seen whole', ['<TimePicker aria-label="F" value={on10(22, 35, 48)} />', '<TimeRangePicker aria-label="F" value={[on10(10, 35, 48), on10(22, 35, 48)]} />'].map((one) => `<SpaceCompact><Select aria-label="S" value="Departure" options={['Departure', 'Arrival']} />${one}</SpaceCompact>`).join('|||'), async (c) => {
  same(await cutFields(c.section), []);
  same(await c.section.locator('.ads-select-content').evaluateAll((all) => all.filter((one) => one.scrollWidth > one.clientWidth).length), 0);
}, { views: ['1100-light', '1440-dark'] });

add('texts-range-ends', 'typical', ['range-ends', 'placeholder (range)'], 'Look at the texts of the fields', 'each can be read whole', look('range-ends', async ({ demo }) => same(await cutFields(demo), []), ['320-light', '390-dark', '768-light', '1024-light', '1100-light', '1440-dark']));
add('texts-locale', 'typical', ['locale', 'locale (api)'], 'Look at the texts of the fields', 'each can be read whole', look('locale', async ({ demo }) => same(await cutFields(demo), []), ['320-light', '390-dark', '768-light', '1024-light', '1100-light', '1440-dark']));

const SHIFT = (attrs = '') => `<TimeRangePicker aria-label="F" bind:value={range} ${attrs} />${OUTS}`;
const both = async (section) => [await at(section, 0).inputValue(), await at(section, 1).inputValue()];
story('r-swap', 'typical', names(['value', 'order'], 'range'), 'A range of 10 January 2020: the start is set to 20:00, the end to 19:00', 'the ends stand in order, 19:00 and 20:00, both still on that day', SHIFT(), async (c) => {
  await openAt(c.section);
  await at(c.section).fill('20:00:00');
  await key(c, 'Enter');
  await at(c.section, 1).fill('19:00:00');
  await key(c, 'Enter');
  await pause(c.section);
  same(await said(c.section), '1/10/2020 19:00:00 / 1/10/2020 20:00:00');
  same(await both(c.section), ['19:00:00', '20:00:00']);
}, { views: PRESSED });
story('r-now', 'typical', names(['value'], 'range'), 'A range of 10 January 2020: "Now" at the start without OK, with `order={false}`, then a press beside the field', 'the start is the present time on 10 January 2020, the end is not changed', SHIFT('needConfirm={false} order={false}'), async (c) => {
  await openAt(c.section);
  await button(c.scope, 'Now').click();
  // Without OK a range is taken when both ends are chosen, or when the field is left.
  const out = c.section.locator('[data-out]');
  const { width, height } = await out.boundingBox();
  await out.click({ position: { x: width - 4, y: height / 2 } });
  await pause(c.section);
  must((await at(c.section).inputValue()) !== '09:00:00', 'the start is still 9');
  same(await said(c.section), `1/10/2020 ${await at(c.section).inputValue()} / 1/10/2020 17:00:00`);
});
story('r-focus', 'edge [keyboard-only]', names(['value'], 'range'), 'With the keys: the start is changed to 10, then Down at the end', 'the focus stands on 17, the hour of the end', SHIFT(), async (c) => {
  await at(c.section).focus();
  await key(c, 'ArrowDown');
  same(await focused(c.scope), 'hour 9');
  await key(c, 'ArrowDown', 'Enter');
  await at(c.section, 1).focus();
  await key(c, 'ArrowDown');
  same(await focused(c.scope), 'hour 17');
}, { views: ['1440-light', '1440-dark'] });
story('r-preset', 'middle', names(['presets', 'disabled'], 'range'), 'The start 12:00 is disabled; the presets 8 to 11 and 13 to 16', 'the first cannot be pressed and empties nothing, the second gives the end 16:00', SHIFT("disabled={[true, false]} presets={[{ label: 'Early', value: [on10(8), on10(11)] }, { label: 'Late', value: [on10(13), on10(16)] }]}").replace('bind:value={range}', 'value={range} onchange={(next) => (range = next)}'), async (c) => {
  await openAt(c.section, 1);
  must(await button(c.scope, 'Early').isDisabled(), 'the preset that breaks the order can be pressed');
  same(await said(c.section), '1/10/2020 12:00:00 / 1/10/2020 17:00:00');
  await button(c.scope, 'Late').click();
  await pause(c.section);
  if (await panels(c.scope).count()) await button(c.scope, 'OK').click();
  await pause(c.section);
  same(await said(c.section), '1/10/2020 12:00:00 / 1/10/2020 16:00:00');
}, { script: DAY.replace('[on10(9), on10(17)]', '[on10(12), on10(17)]') });
story('r-scroll', 'edge [mid-animation, rapid]', names(['value'], 'range'), 'With `changeOnScroll`: the hours of the start are scrolled, and the end is pressed before they rest', 'both ends keep their times', SHIFT('changeOnScroll needConfirm={false}'), async (c) => {
  await openAt(c.section);
  await panels(c.scope).locator('[data-ads-column="hour"]').evaluate((one) => { one.scrollTop = 0; });
  await at(c.section, 1).click();
  await pause(c.section, 800);
  same(await both(c.section), ['09:00:00', '17:00:00']);
  same(await said(c.section), '1/10/2020 09:00:00 / 1/10/2020 17:00:00');
});

// ---- The faults mended on 2026-12-29 and 2026-12-30: each scenario fails on the code before them ----
story('f-away', 'edge [change-while-open]', names(['value'], 'range'), '10:30:00 is typed over the start, another window takes the focus and gives it back', 'the text stays and the panel is open; the application keeps 9 o\'clock', SHIFT(), async (c) => {
  await openAt(c.section);
  await at(c.section).fill('10:30:00');
  for (const pair of [['blur', 'focusout'], ['focus', 'focusin']]) {
    await c.scope.evaluate((all) => all.forEach((name) => document.activeElement.dispatchEvent(new FocusEvent(name, { bubbles: name.length > 5 }))), pair);
    await pause(c.section, 100);
  }
  same([await both(c.section), await panels(c.scope).count()], [['10:30:00', '17:00:00'], 1]);
  same(await said(c.section), '1/10/2020 09:00:00 / 1/10/2020 17:00:00');
});
story('f-same', 'typical', names(['value', 'onchange']), 'Hour 9 of 09:00 is pressed again, then OK', 'no `onchange`, the application keeps the time', '<TimePicker aria-label="F" bind:value={time} onchange={() => (sent += 1)} /><p data-out>{sent} {written(time)}</p>', async (c) => {
  await openAt(c.section);
  await choose(c, 'hour', 9);
  await button(c.scope, 'OK').click();
  await pause(c.section);
  same(await said(c.section), '0 1/10/2020 09:00:00');
}, { script: DAY.replace('$state<Date | null>(null)', '$state<Date | null>(on10(9))'), views: PRESSED });
story('f-drawer', 'edge [zoom-200]', names(['value']), 'A time in a drawer, in a window of 260 px in height', 'the whole panel is in the window, OK and hour 9 in sight', '<Drawer open title="Booking" size={300}><TimePicker aria-label="F" value={on10(9)} /></Drawer>', async ({ page, section, scope }) => {
  await page.addStyleTag({ content: '.pl-preview .pl-stage { height: 260px !important; }' });
  await scope.waitForFunction(() => innerHeight === 260);
  await pause(section);
  await scope.locator('.ads-drawer-section .ads-picker input').click();
  await pause(section, 450);
  const sides = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; });
  for (const [name, one] of [['the panel', panels(scope)], ['OK', button(scope, 'OK')], ['hour 9', number(scope, 'hour', 9)]]) {
    const [top, bottom] = await sides(one);
    must(top >= 0 && bottom <= 260, `${name} stands at ${top} to ${bottom} of 260`);
  }
}, { script: DAY.replace('{ Input, Select }', '{ Input, Select, Drawer }'), views: ['320-light', '390-dark', '1440-dark'] });

const FORMS = DAY.replace('{ Input, Select }', '{ Input, Select, Form, FormItem }');
/** A native form is reset from the script, so the focus stays where it is. */
const resetForm = async (section) => { await section.locator('[data-reset]').evaluate((one) => one.reset()); await pause(section); };
story('f-reset', 'typical', [...names(['value']), 'value (range)'], 'A native form with a time and a range that the application holds is reset', 'every field still shows the time that is held', `<form data-reset><TimePicker aria-label="F" value={on10(9)} /> ${R('value={[on10(9), on10(17)]}')}</form>`, async ({ section }) => {
  const shown = () => section.locator('.ads-picker input').evaluateAll((all) => all.map((one) => one.value));
  same(await shown(), ['09:00:00', '09:00:00', '17:00:00']);
  await resetForm(section);
  same(await shown(), ['09:00:00', '09:00:00', '17:00:00']);
}, { views: PRESSED });
story('f-reset-typing', 'middle', names(['value']), 'The form is reset while 11:22:33 is being typed over 09:00, then Tab', 'the typed text goes, 9 o\'clock is shown and kept', `<form data-reset><TimePicker aria-label="F" bind:value={time} /></form>${OUT}`, async (c) => {
  await openAt(c.section);
  await at(c.section).fill('11:22:33');
  await resetForm(c.section);
  same(await at(c.section).inputValue(), '09:00:00');
  await key(c, 'Escape', 'Tab');
  await pause(c.section, 350);
  same([await at(c.section).inputValue(), await said(c.section)], ['09:00:00', '1/10/2020 09:00:00']);
}, { script: DAY.replace('$state<Date | null>(null)', '$state<Date | null>(on10(9))'), views: ['1440-light', '1440-dark'] });
story('f-label', 'typical', [...names(['value'], 'range'), 'id (range)'], 'The label of a range in a form is pressed', 'the start has the focus', '<Form initialValues={{}}><FormItem name="shift" label="Shift">{#snippet children(field)}<TimeRangePicker {...field.attrs as object} bind:value={field.value as never} />{/snippet}</FormItem></Form>', async ({ section }) => {
  await section.locator('label').first().click();
  await pause(section, 350);
  same(await section.locator('.ads-picker input').evaluateAll((all) => all.map((one) => one === document.activeElement)), [true, false]);
}, { script: FORMS });

// The status of the item around the field (specs/form.md, Revision S).
own('v-status-item', 'status (api)', 'empty, live-change', 'In an item with an error: no status, `status=""` and a warning; then the error goes', 'red, plain, yellow; then plain, plain, yellow', code(`  <Form><FormItem label="A" validateStatus={on ? 'error' : undefined} help="Help"><TimePicker aria-label="1" /><TimePicker aria-label="2" status="" /><TimePicker aria-label="3" status="warning" /></FormItem></Form>`, { script: "  import { Form, FormItem } from 'svelte-ant-design';\n" + '', run: async ({ section }) => {
  const seen = () => section.locator('.ads-picker').evaluateAll((all) => all.map((one) => /ads-picker-status-(\w+)/.exec(one.className)?.[1] ?? ''));
  same(await seen(), ['error', '', 'warning']);
  await section.locator('[data-turn]').click();
  same(await seen(), ['', '', 'warning']);
} }));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
