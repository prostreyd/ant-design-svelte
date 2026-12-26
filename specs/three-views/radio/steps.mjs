// The steps of the scenarios of Radio (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'Radio, RadioButton, RadioGroup';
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
  for (const [block, { covers = [], use = pressAll, check = async () => {}, rest = 'every part in its place, nothing cut', done = 'it does what it says', views = PRESSED }] of Object.entries(map)) {
    const all = [block, ...covers];
    add(`${block}-1`, 'typical', all, 'Look at the example', rest, look(block, check));
    add(`${block}-2`, 'typical', all, 'Use the example as it is meant', done, look(block, use, views));
    add(`${block}-3`, 'middle', [block], 'Change the theme of the site after that', 'every part takes the colors of the other theme', look(block, async (c) => { await use(c); await flip(c.scope); }));
    add(`${block}-4`, 'edge [rtl]', all, 'The page in `dir="rtl"`, used', 'the parts go from the right, nothing is cut', look(block, async (c) => { await c.scope.evaluate(() => document.documentElement.setAttribute('dir', 'rtl')); await pause(c.demo); await use(c); }));
    add(`${block}-5`, 'edge [forced-colors, keyboard-only, tab-back]', [block], 'Tab through the example in forced colors and back', 'every stop has an outline', look(block, (c) => tabThrough(c)));
    add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), used', 'nothing is cut', look(block, async (c) => { await half(c.scope); await pause(c.demo); await use(c); }));
    add(`${block}-7`, 'edge [double-click, rapid]', [block], 'Every button pressed twice at once', 'no error', look(block, async ({ demo }) => { for (const one of await demo.locator('button:not([disabled])').all()) if (await one.count()) await one.evaluate((e) => { e.click(); e.click(); }).catch(() => {}); await pause(demo, 600); }));
  }
};
/** The component in places that are not its own: a flex row, a narrow column, a line of text, a low box. */
const places = (block, draw) => add('places', 'edge [long-item, long-text]', [block], 'In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid', 'it keeps to its place', code([
  `<div style="display: flex; gap: 8px">${draw}<span style="min-width: 0; overflow-wrap: anywhere">{LONG}</span></div>`,
  `<div style="width: 90px">${draw}</div>`,
  `<p style="margin: 0">Before ${draw} after, {LONG}</p>`,
  `<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">${draw}${draw}${draw}</div>`
].join('|||')));

const R = (attrs, text = 'Apple') => `<Radio ${attrs}>${text}</Radio>`;
const RB = (attrs, text = 'Apple') => `<RadioButton ${attrs}>${text}</RadioButton>`;
const G = (attrs, options = "['Apple', 'Pear', 'Orange']") => `<RadioGroup aria-label="Fruits" options={${options} as never} ${attrs} />`;
const GB = (attrs, options) => G(`optionType="button" ${attrs}`, options);
const PARTS = ['classNames', 'styles', 'class', 'style'];
examples({
  basic: { covers: names(['checked', 'children']) },
  disabled: { covers: [...names(['disabled', 'checked']), 'disabled (group)', 'disabled (option)'] },
  group: { covers: [...names(['value', 'name', 'children'], 'group'), 'value (api)'] },
  options: { covers: [...names(['options', 'value'], 'group'), ...names(['label', 'value', 'disabled', 'title', 'id', 'required'], 'option')] },
  button: { covers: [...names(['optionType', 'buttonStyle', 'value'], 'group'), ...names(['value', 'children', 'disabled', 'checked'], 'button')] },
  size: { covers: ['size (group)'] },
  layout: { covers: names(['orientation', 'vertical', 'block', 'children'], 'group') },
  controlled: { covers: [...names(['checked']), 'value (group)'] },
  semantic: { covers: [...names(PARTS), ...names(PARTS, 'button'), ...names(PARTS, 'group'), ...names(['class', 'style'], 'option')] },
  labels: { covers: [...names(['title', 'native attributes'])] },
  native: { covers: [...names(['name', 'value']), 'name (group)', 'native attributes (group)'] },
  keyboard: { covers: ['value (group)'], use: async ({ demo, scope }) => { await demo.locator('input[type="radio"]').first().focus(); const next = (await scope.evaluate(() => document.documentElement.dir)) === 'rtl' ? 'ArrowLeft' : 'ArrowRight'; for (let i = 0; i < 4; i++) await scope.keyboard.press(next); must((await demo.locator('[role="status"]').innerText()).includes('Pear'), 'the arrows do nothing'); } }
});
places('basic', '<Radio>A long name of a choice</Radio>');
add('places-buttons', 'edge [long-item, no-spaces]', ['button'], 'Buttons in a flex row beside a long text and in a column of 90 px', 'they keep to their place', code([`<div style="display: flex; gap: 8px">${GB('')}<span style="min-width: 0; overflow-wrap: anywhere">{LONG}</span></div>`, `<div style="width: 90px">${GB('')}</div>`].join('|||')));
add('m-typical', 'typical', ['focus (method)', 'blur (method)'], 'Focus by the method, then blur', 'the outline comes and goes', code('<Radio bind:this={one}>Apple</Radio><button type="button" data-f onclick={() => one?.focus()}>focus</button><button type="button" data-b onclick={() => one?.blur()}>blur</button>', { script: '  let one = $state<Radio>();\n', run: async ({ section }) => { const input = section.locator('.cell input'); await section.locator('[data-f]').evaluate((e) => e.click()); must(await input.evaluate((e) => e === document.activeElement), 'no focus'); await section.locator('[data-b]').evaluate((e) => e.click()); must(await input.evaluate((e) => e !== document.activeElement), 'still focused'); } }));
for (const m of ['focus', 'blur']) for (const [k, attack, attrs, times] of [['disabled', 'disabled-mix', 'disabled', 1], ['rapid', 'rapid', '', 10]])
  own(`m-${m}-${k}`, `${m} (method)`, attack, k === 'rapid' ? 'Called ten times at once' : 'On a disabled one', 'no error', code(`<RadioButton bind:this={one} ${attrs}>Apple</RadioButton><button type="button" data-f onclick={() => { for (let i = 0; i < ${times}; i++) one?.${m}(); }}>go</button>`, { script: '  let one = $state<RadioButton>();\n', run: async ({ section }) => section.locator('[data-f]').click() }));
for (const [table, D] of [['api', R], ['button', RB]]) {
  prop('checked', table, (v) => D(`checked={${v} as never}`), { values: ['null', "'x'", 'undefined'], attacks: 'wrong-value', live: ['true', 'false'] });
  prop('disabled', table, (v) => `${D(`disabled={${v}}`)} ${D(`disabled={${v}} checked`)}`, { values: ['true', 'false'], attacks: 'disabled-mix' });
  own(`v-${table}-children`, `children (${table})`, TEXT_ATTACKS, WORDS[TEXT_ATTACKS], 'the text wraps or is cut in its place', code(TEXTS.map((t) => D('', `{${t}}`)).join('|||')));
  own(`v-${table}-children-live`, `children (${table})`, 'live-change, long-item', 'A picture of 100 px; a text that goes', 'no error', code([D('', '{@render big()}'), D('', '{#if on}{LONG}{/if}')].join('|||'), { run: ({ section }) => turn(section) }));
  prop('title', table, (v) => D(`title={${v}}`), { texts: true });
}
for (const [table, D] of [['api', R], ['button', RB], ['group', G]]) {
  prop('classNames', table, (v) => D(`classNames={${v} as never}`), { values: ['{ root: "", nope: "x" }', 'undefined'], attacks: 'empty, wrong-value', live: ['{ root: "x" }', '{ root: "y" }'] });
  prop('styles', table, (v) => D(`styles={${v} as never}`), { values: [table === 'group' ? "{ itemLabel: { 'font-size': '28px' } }" : "{ label: { 'font-size': '28px' } }", '{}'], attacks: 'large-font, wrong-value', live: ["{ root: { opacity: '0.5' } }", 'undefined'] });
  prop('style', table, (v) => D(`style={${v}}`), { values: ["''", "'   '", "'direction: rtl'", "'font-size: 28px; content: \"' + LONG + '\"'"], attacks: 'empty, only-spaces, long-text, rtl, large-font', words: 'An empty style, spaces, `direction: rtl`, a long one with letters of 28 px', live: ["'opacity: 0.5'", "''"] });
}
prop('value', 'group', (v) => G(`value={${v} as never}`), { values: ["'nope'", 'null', 'undefined'], attacks: 'wrong-value', live: ["'Apple'", "'Pear'"], liveRun: async ({ section }) => same(await section.locator('.cell input:checked').count(), 1) });
const HARD = ['[]', "['One']", 'Array.from({ length: 40 }, (_, i) => `Option ${i}`)', `[LONG, WORD, '', '  ', ${HEBREW}]`, '[{ label: long, value: 1 }, { label: word, value: 2 }, { label: none, value: 3 }]'];
own('v-group-options', 'options (group)', 'no-items, one-item, many-items, long-text, no-spaces, empty, only-spaces, rtl', 'None, one, forty, long, a word of 90 letters, an empty one, spaces, Hebrew', 'they wrap', code(HARD.map((o) => G('', o)).join('|||')));
own('v-group-options-buttons', 'options (group)', 'many-items, long-text, no-spaces', 'The same as buttons, at rest, vertical and in the full width', 'they wrap, a long text is cut or wraps', code([...HARD.map((o) => GB('', o)), ...HARD.slice(2).map((o) => GB('vertical', o)), ...HARD.slice(2).map((o) => GB('block', o))].join('|||')));
own('v-group-options-live', 'options (group)', 'live-change, rapid', 'A chosen option goes and comes back', 'no error', code(G("value={'Pear'}", "on ? ['Apple', 'Pear'] : ['Apple']"), { run: ({ section }) => turn(section, 4) }));
prop('optionType', 'group', (v) => G(`optionType={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'button'", "'default'"] });
prop('buttonStyle', 'group', (v) => GB(`buttonStyle={${v} as never} value="Pear"`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'solid'", "'outline'"] });
prop('size', 'group', (v) => GB(`size={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'large'", "'small'"] });
prop('orientation', 'group', (v) => `${G(`orientation={${v} as never}`)} ${GB(`orientation={${v} as never}`)}`, { values: ["'x'", "'vertical'"], attacks: 'wrong-value', live: ["'vertical'", "'horizontal'"] });
prop('vertical', 'group', (v) => GB(`vertical={${v}}`, '[LONG, "Two"]'), { values: ['true', 'false'], attacks: 'long-text' });
prop('block', 'group', (v) => GB(`block={${v}}`, '[LONG, "Two", "Three"]'), { values: ['true', 'false'], attacks: 'long-text' });
prop('disabled', 'group', (v) => `${G(`disabled={${v}} value="Pear"`)} ${GB(`disabled={${v}} value="Pear" buttonStyle="solid"`)}`, { values: ['true', 'false'], attacks: 'disabled-mix' });
own('v-group-children', 'children (group)', 'long-item, long-text', 'Choices of the app in a flex row that does not wrap', 'their texts wrap', code('<RadioGroup aria-label="x"><div style="display: flex; gap: 8px"><Radio value="a">{LONG}</Radio><Radio value="b">Apple</Radio></div></RadioGroup>'));
own('v-group-children-live', 'children (group)', 'live-change, no-items', 'The chosen one goes', 'no error', code('<RadioGroup aria-label="x" value="a"><RadioButton value="b">B</RadioButton>{#if on}<RadioButton value="a">A</RadioButton>{/if}</RadioGroup>', { run: ({ section }) => turn(section) }));
const O = (fields) => G('', `[{ label: 'Apple', value: 'a', ${fields} }, 'Pear']`);
prop('label', 'option', (v) => G('', `[{ label: ${v}, value: 'a' }, 'Pear']`), { texts: true });
prop('value', 'option', (v) => G('', `[{ label: 'Apple', value: ${v} }, 'Pear']`), { values: [...TEXTS, ...NUMBERS], attacks: `${TEXT_ATTACKS}, zero, negative, huge`, words: 'Every text and number' });
prop('disabled', 'option', (v) => O(`disabled: ${v}`), { values: ['true', 'false'], attacks: 'disabled-mix' });
prop('title', 'option', (v) => O(`title: ${v}`), { texts: true });
prop('id', 'option', (v) => O(`id: ${v}`), { texts: true });
prop('required', 'option', (v) => O(`required: ${v}`), { values: ['true', 'false'], attacks: 'disabled-mix' });
prop('style', 'option', (v) => O(`style: ${v}`), { values: ["''", "'   '", "'direction: rtl'", "'font-size: 28px; content: \"' + LONG + '\"'"], attacks: 'empty, only-spaces, long-text, rtl, large-font', words: 'An empty style, spaces, `direction: rtl`, a long one with letters of 28 px', live: ["'opacity: 0.5'", "''"] });
add('v-button-title-usual', 'typical', ['title (button)'], 'A button with a `title`', 'the usual look', code('<RadioButton value="a" title="More about it">One</RadioButton>'));
own('v-group-value-texts', 'value (group)', 'empty, only-spaces, long-text, rtl', 'Texts that no option has', 'none is chosen', code(["''", "'   '", 'LONG', HEBREW].map((v) => G(`value={${v}}`)).join('|||')));
own('v-group-value-numbers', 'value (group)', 'zero, negative, huge', '0, -5 and 1000000', 'none is chosen', code(['0', '-5', '1000000'].map((v) => G(`value={${v} as never}`)).join('|||')));

// The marks at the end of the words (H harm, F how often, S silent or loud, R how easy to repeat) stand for the place.
/** Loads the page again with its scripts held, does something in the example, lets the scripts come and waits until the example works. */
const early = async ({ page, section }, act) => {
  let release;
  const gate = new Promise((resolve) => (release = resolve));
  await page.route(/\.js(\?|$)/, async (route) => { await gate; await route.continue(); });
  await page.reload({ waitUntil: 'commit' });
  await section.locator('.demo-pre').scrollIntoViewIfNeeded();
  await act();
  release();
  await page.locator('#svelte-announcer').waitFor({ state: 'attached' });
  await page.waitForLoadState('networkidle');
  await section.evaluate((one) => one.setAttribute('data-three-views-current', ''));
  await section.scrollIntoViewIfNeeded();
  await section.locator('[data-interactive]').first().waitFor({ state: 'attached' });
  await pause(section);
};
add('group-early', 'edge [rapid]', ['group', 'value (group)', 'onchange (group)'], 'Press Pear before the scripts of the page have come (H1 F2 S1 R2)', 'Pear stays chosen, alone, and the lines under the group name it', look('group', async ({ demo, page, section }) => {
  await early({ page, section }, () => demo.getByText('Pear', { exact: true }).click());
  same(await demo.locator('input').evaluateAll((all) => all.map((one) => one.checked)), [false, true, false]);
  same(await demo.locator('.stack > span').allInnerTexts(), ['The value is Pear', 'onchange(Pear)']);
}));
add('button-early', 'edge [rapid]', ['button', 'value (group)'], 'Press the second button before the scripts of the page have come (H1 F2 S1 R2)', 'it stays chosen and is drawn as chosen, the first one is not', look('button', async ({ demo, page, section }) => {
  const group = demo.locator('.ads-radio-group').first();
  const at = await group.locator('input').evaluateAll((all) => all.findIndex((one) => !one.checked && !one.disabled));
  await early({ page, section }, () => group.locator('label').nth(at).click());
  same(await group.locator('input').evaluateAll((all) => all.map((one, i) => (one.checked ? i : -1)).filter((i) => i >= 0)), [at]);
  same(await group.locator('label').evaluateAll((all) => all.map((one, i) => (/-checked/.test(one.className) ? i : -1)).filter((i) => i >= 0)), [at]);
}));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
