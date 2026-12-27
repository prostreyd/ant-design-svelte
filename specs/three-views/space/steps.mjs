// The steps of the scenarios of Space (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'Space, SpaceItem, SpaceCompact, SpaceAddon, Button, Input, Select';
const TWO = ['320-dark', '1440-light'];
const PRESSED = ['320-dark', '390-light', '768-light', '1440-light'];
const VALUES = ['320-light', '1440-dark'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const pause = (section, time = 350) => section.page().waitForTimeout(time);
const box = (locator) => locator.evaluate((one) => { const r = one.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; });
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

const TWO_B = '<Button>One</Button><Button>Two</Button>';
const P = (attrs, inner = TWO_B) => `<Space ${attrs}>${inner}</Space>`;
const I = (attrs, inner = '<SpaceItem>One</SpaceItem><SpaceItem>Two</SpaceItem>') => `<Space ${attrs}>${inner}</Space>`;
const X = (attrs, inner = '<Input aria-label="x" /><Button>Go</Button>') => `<SpaceCompact ${attrs}>${inner}</SpaceCompact>`;
const STYLE = { values: ["''", "'   '", "'direction: rtl'", "'font-size: 28px; content: \"' + LONG + '\"'"], attacks: 'empty, only-spaces, long-text, rtl, large-font', words: 'An empty style, spaces, `direction: rtl`, a long one with letters of 28 px', live: ["'opacity: 0.5'", "''"] };
const row = async (demo) => { for (const one of await demo.locator('.ads-space-compact:visible').all()) { const kids = await one.evaluate((e) => [...e.querySelectorAll('.ads-btn, .ads-input-wrapper, .ads-select, .ads-space-addon')].map((k) => Math.round(k.getBoundingClientRect().height))); must(new Set(kids).size <= 1, `heights ${kids}`); } };
examples({
  basic: { covers: names(['children', 'size']) },
  vertical: { covers: [...names(['vertical', 'orientation']), 'children (item)'] },
  size: { covers: names(['size']) },
  align: { covers: names(['align']) },
  separator: { covers: [...names(['separator']), 'children (item)'], use: async ({ demo }) => { const before = await demo.getByText('|', { exact: true }).count(); await demo.getByRole('checkbox').click(); same(await demo.getByText('|', { exact: true }).count(), before + 1); } },
  wrap: { covers: names(['wrap', 'size']) },
  compact: { covers: [...names(['block', 'children'], 'compact')], check: async ({ demo }) => row(demo) },
  'compact-size': { covers: ['size (compact)'], check: async ({ demo }) => row(demo) },
  'compact-vertical': { covers: names(['vertical', 'orientation'], 'compact') },
  addon: { covers: ['children (addon)'], check: async ({ demo }) => row(demo) },
  nested: { covers: ['children (compact)'] },
  semantic: { covers: names(['classNames', 'styles', 'separator']) }
});
places('basic', '<Space><Button>A</Button><Button>B</Button></Space>');
add('places-compact', 'edge [long-item, long-text]', ['compact'], 'In a flex row beside a long text, in a column of 120 px', 'it keeps to its place', code([`<div style="display: flex; gap: 8px">${X('')}<span style="min-width: 0; overflow-wrap: anywhere">{LONG}</span></div>`, `<div style="width: 120px">${X('')}</div>`, `<div style="width: 120px">${X('block')}</div>`].join('|||')));
add('rest', 'typical', ['class / style (api)', 'class / style (compact)', 'class / style (item)', 'class / style (addon)'], 'A class and a style on each part', 'each does what it says', code([I('style="padding: 4px" class="x"'), X('style="padding: 4px" class="x"', '<SpaceAddon style="font-weight: 600" class="x">https://</SpaceAddon><Input aria-label="x" />'), I('', '<SpaceItem style="font-weight: 600" class="x">One</SpaceItem>')].join('|||')));
prop('orientation', 'api', (v) => I(`orientation={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'vertical'", "'horizontal'"] });
prop('vertical', 'api', (v) => P(`vertical={${v}} separator="|"`, '<SpaceItem>{LONG}</SpaceItem><SpaceItem>Two</SpaceItem>'), { values: ['true', 'false'], attacks: 'long-text' });
prop('size', 'api', (v) => P(`wrap size={${v} as never}`), { values: ['0', '-5', 'NaN', "'x'", '[0, 40]', '[-5, NaN]', '[]'], attacks: 'zero, negative, wrong-value', words: 'The numbers 0, -5, not a number, a word, pairs', live: ["'large'", "'small'"] });
prop('align', 'api', (v) => P(`align={${v} as never}`, '<span>Text</span><Button size="large">Two</Button>'), { values: ["'x'", "'stretch'"], attacks: 'wrong-value', live: ["'start'", "'baseline'"] });
prop('wrap', 'api', (v) => `<div style="overflow-x: auto">${P(`wrap={${v}}`, '<Button>{LONG}</Button><Button>Two</Button><Button>Three</Button>')}</div>`, { values: ['true'], attacks: 'long-text, many-items' });
prop('separator', 'api', (v) => I(`separator={${v}} wrap`), { values: [...TEXTS.filter((t) => t !== 'WORD'), 'long', 'big', 'none'], attacks: `${TEXT_ATTACKS.replace('no-spaces, ', '')}, long-item, no-items`, words: 'Every text, a snippet with a sentence, a picture of 100 px, an empty snippet', live: ["'|'", "'/'"] });
prop('classNames', 'api', (v) => I(`classNames={${v} as never}`), { values: ['{ root: "", nope: "x" }', 'undefined'], attacks: 'empty, wrong-value', live: ['{ root: "x" }', '{ root: "y" }'] });
prop('styles', 'api', (v) => I(`styles={${v} as never}`), { values: ["{ item: { 'font-size': '28px' } }", '{}'], attacks: 'large-font, wrong-value', live: ["{ root: { opacity: '0.5' } }", 'undefined'] });
own('v-children', 'children (api)', 'no-items, one-item, many-items, long-text, no-spaces', 'Nothing, one, twenty with `wrap`, long texts', 'they keep to the place', code([P('', ''), P('', '<Button>One</Button>'), P('wrap', '{#each { length: 20 } as _, i (i)}<Button>Action {i}</Button>{/each}'), I('separator="|"', '<SpaceItem>{LONG}</SpaceItem><SpaceItem>Two</SpaceItem>'), `<div style="overflow-x: auto">${P('', '<Input aria-label="x" /><Select aria-label="y" options={[LONG]} value={LONG} /><Button>Go</Button>')}</div>`].join('|||')));
own('v-children-live', 'children (api)', 'live-change, no-items', 'A child that goes', 'no gap is left', code(I('separator="|"', '{#if on}<SpaceItem>One</SpaceItem>{/if}<SpaceItem>Two</SpaceItem>'), { run: async ({ section }) => { await turn(section); same((await section.locator('.cell').innerText()).trim(), 'Two'); } }));
own('v-item', 'children (item)', TEXT_ATTACKS.replace('no-spaces, ', ''), 'An empty text, spaces, a sentence, Hebrew, an emoji', 'they wrap in the place', code(TEXTS.filter((t) => t !== 'WORD').map((t) => I('separator="|"', `<SpaceItem>{${t}}</SpaceItem><SpaceItem>Two</SpaceItem>`)).join('|||')));
own('v-item-live', 'children (item)', 'live-change', 'A text that grows', 'no error', code(I('', '<SpaceItem>{on ? "a" : LONG}</SpaceItem><SpaceItem>Two</SpaceItem>'), { run: ({ section }) => turn(section) }));
own('v-addon', 'children (addon)', 'empty, only-spaces, rtl, emoji', 'An empty text, spaces, Hebrew, an emoji', 'the field keeps room to type', code(TEXTS.filter((t) => t !== 'WORD' && t !== 'LONG').map((t) => X('block', `<SpaceAddon>{${t}}</SpaceAddon><Input aria-label="x" /><Button>Go</Button>`)).join('|||'), { run: async ({ section }) => { for (const one of await section.locator('.cell input').all()) must((await box(one)).w > 24, `the field is ${Math.round((await box(one)).w)} px`); } }));
own('v-addon-live', 'children (addon)', 'live-change, long-item', 'A picture; a text that grows', 'no error', code([X('', '<SpaceAddon>{@render big()}</SpaceAddon><Input aria-label="x" />'), X('', '<SpaceAddon>{on ? "a" : "https://"}</SpaceAddon><Input aria-label="x" />')].join('|||'), { run: ({ section }) => turn(section) }));
prop('block', 'compact', (v) => X(`block={${v}}`, '<Button>Go</Button>'), { values: ['true', 'false'], attacks: 'one-item' });
prop('orientation', 'compact', (v) => X(`orientation={${v} as never}`, TWO_B), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'vertical'", "'horizontal'"] });
prop('vertical', 'compact', (v) => `<div style="overflow-x: auto">${X(`vertical={${v}}`, '<Button>{LONG}</Button><Button>Two</Button>')}</div>`, { values: ['true', 'false'], attacks: 'long-text' });
prop('size', 'compact', (v) => X(`size={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'large'", "'small'"] });
own('v-compact-children', 'children (compact)', 'no-items, one-item, many-items, long-text, no-spaces', 'Nothing, one, twelve, long texts', 'they keep to the place', code([X('', ''), X('', '<Button>One</Button>'), ...[X('', '{#each { length: 12 } as _, i (i)}<Button>Action {i}</Button>{/each}'), X('', '<Button>{LONG}</Button><Button>{WORD}</Button>')].map((one) => `<div style="overflow-x: auto">${one}</div>`)].join('|||')));
own('v-compact-children-live', 'children (compact)', 'live-change, one-item', 'The first one goes', 'the corners are round again', code(X('', '{#if on}<Button>One</Button>{/if}<Button>Two</Button>'), { run: ({ section }) => turn(section) }));
prop('class / style', 'api', (v) => I(`style={${v}}`), STYLE);
prop('class / style', 'compact', (v) => X(`style={${v}}`), STYLE);
prop('class / style', 'item', (v) => I('', `<SpaceItem style={${v}}>One</SpaceItem>`), STYLE);
prop('class / style', 'addon', (v) => X('', `<SpaceAddon style={${v}}>One</SpaceAddon><Input aria-label="x" />`), STYLE);

own('v-size-huge', 'size (api)', 'huge', 'A gap of 1000000 px with `wrap`', 'each on a line of its own, the page is not wider', code(P('wrap size={[1000000, 8]}')));

add('s-content', 'middle', ['compact', ...names(['children', 'block'], 'compact')], 'A Select beside a TimePicker and beside a DatePicker, without `block` and with it', 'without it the row is as wide as its content and nothing in it is cut, with it the row fills its place', code(['', 'block'].map((attrs) => ['<TimePicker aria-label="T" value={new Date(2020, 0, 10, 22, 35, 48)} />', '<DatePicker aria-label="T" value={new Date(2020, 0, 10)} />'].map((one) => X(attrs, `<Select aria-label="S" value="Departure" options={['Departure', 'Arrival']} />${one}`)).join('|||')).join('|||'), { script: "  import { DatePicker, TimePicker } from 'svelte-ant-design';\n", run: async ({ section }) => {
  const cut = await section.locator('.ads-select-content, .ads-picker input').evaluateAll((all) => all.filter((one) => one.scrollWidth > one.clientWidth).length);
  same(cut, 0);
  const free = await section.locator('.ads-space-compact').evaluateAll((all) => all.map((one) => Math.round(one.parentElement.clientWidth - parseFloat(getComputedStyle(one.parentElement).paddingLeft) * 2 - one.getBoundingClientRect().width)));
  must(free[2] <= 1 && free[3] <= 1, `with \`block\` ${free.slice(2)} px are left`);
  must(free[0] > 1 && free[1] > 1, 'without `block` the row fills its place');
}, views: ['768-light', '1440-dark'] }));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
