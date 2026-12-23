// The steps of the scenarios of Typography (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'Typography, TypographyText, TypographyTitle, TypographyParagraph, TypographyLink';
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
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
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

const P = (attrs, text = '{LONG}') => `<TypographyParagraph ${attrs}>${text}</TypographyParagraph>`;
const T = (attrs, text = 'Text') => `<TypographyText ${attrs}>${text}</TypographyText>`;
const STYLE = { values: ["''", "'   '", "'direction: rtl'", "'font-size: 28px; content: \"' + LONG + '\"'"], attacks: 'empty, only-spaces, long-text, rtl, large-font', words: 'An empty style, spaces, `direction: rtl`, a long one with letters of 28 px', live: ["'opacity: 0.5'", "''"] };
const LONGER = "LONG + ' ' + LONG + ' ' + LONG + ' ' + LONG";
const edit = async ({ section }) => { const one = section.locator('.cell .ads-typography-edit, .cell button').first(); if (await one.count()) await one.click({ force: true }); };
const buttons = (demo) => demo.locator('.ads-typography button');
const pressButtons = async ({ demo, scope }) => { for (let i = 0; i < (await buttons(demo).count()); i++) { const one = buttons(demo).nth(i); if (await one.isVisible().catch(() => false)) await one.click({ force: true }).catch(() => {}); if (await demo.locator('textarea').count()) { await scope.keyboard.press('Escape'); await pause(demo, 80); } } await scope.mouse?.move(0, 0); };
examples({
  basic: { covers: names(['children', 'strong', 'code', 'keyboard', 'mark', 'level']) },
  html: { covers: names(['children']) },
  title: { covers: names(['level']) },
  text: { covers: names(['type', 'disabled', 'code', 'mark', 'underline', 'delete', 'strong', 'italic', 'keyboard']) },
  link: { covers: names(['type', 'disabled', 'copyable']) },
  copyable: { covers: [...names(['copyable', 'content']), ...names(['text', 'icon', 'tooltips', 'tabIndex'], 'copyable')], use: pressButtons },
  editable: { covers: [...names(['editable', 'editing', 'content']), ...names(['text', 'maxLength', 'autoSize', 'icon', 'tooltip', 'enterIcon', 'triggerType', 'tabIndex'], 'editable')], use: async ({ demo, scope }) => { await buttons(demo).first().click(); await pause(demo); await demo.locator('textarea').first().fill('A new text that somebody typed'); await scope.keyboard.press('Enter'); await pause(demo); must((await demo.innerText()).includes('A new text that somebody typed'), 'not saved'); } },
  ellipsis: { covers: [...names(['ellipsis']), ...names(['rows', 'tooltip'], 'ellipsis')] },
  expandable: { covers: names(['expandable', 'symbol'], 'ellipsis'), use: pressButtons },
  controlled: { covers: [...names(['expanded']), 'rows (ellipsis)'] },
  suffix: { covers: ['suffix (ellipsis)'], use: pressButtons },
  actions: { covers: names(['actions']) , use: pressButtons },
  shimmer: { covers: names(['shimmer']) },
  semantic: { covers: names(['classNames', 'styles', 'class', 'style']), use: pressButtons }
});
places('text', '<TypographyText copyable>A long name in a text</TypographyText>');
add('places-ellipsis', 'edge [long-item, long-text, no-spaces]', ['ellipsis'], 'A cut text in a flex row, in a grid, in a column of 60 px; a word of 90 letters', 'it keeps to its place', code([`<div style="display: flex; gap: 8px"><span>Name</span>${P('ellipsis copyable')}</div>`, `<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">${P('ellipsis={{ rows: 2, expandable: true }}')}${P('ellipsis')}</div>`, `<div style="width: 60px">${P('ellipsis={{ rows: 2, expandable: true }} copyable')}</div>`, P('ellipsis={{ rows: 2, expandable: true }}', '{WORD}{WORD}{WORD}')].join('|||')));
prop('type', 'api', (v) => T(`type={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'danger'", "'success'"] });
for (const name of ['disabled', 'code', 'mark', 'underline', 'delete', 'strong', 'italic', 'keyboard']) prop(name, 'api', (v) => `${T(`${name}={${v}}`, '{LONG}')} ${T(`${name}={${v}}`, '{WORD}')} ${T(`${name}={${v}} copyable`)}`, { values: ['true', 'false'], attacks: 'long-text, no-spaces', words: 'A long text and a word of 90 letters, on and off' });
prop('content', 'api', (v) => `<TypographyParagraph content={${v}} copyable editable />`, { texts: true });
prop('copyable', 'api', (v) => P(`copyable={${v} as never}`), { values: ['{}', 'null', '{ text: LONG }'], attacks: 'wrong-value, long-text', live: ['true', 'false'] });
prop('editable', 'api', (v) => P(`editable={${v} as never}`), { values: ['{}', 'null'], attacks: 'wrong-value', live: ['true', 'false'] });
prop('editing', 'api', (v) => `<div style="padding: 8px 16px"><TypographyParagraph content={LONG} editable editing={${v}} /></div>`, { values: ['true', 'false'], attacks: 'long-text' });
prop('ellipsis', 'api', (v) => P(`ellipsis={${v} as never}`, `{${LONGER}}`), { values: ['{}', 'null', 'true'], attacks: 'wrong-value, long-text', live: ['true', 'false'] });
prop('expanded', 'api', (v) => P(`expanded={${v}} ellipsis={{ expandable: 'collapsible' }}`, `{${LONGER}}`), { values: ['true', 'false'], attacks: 'long-text' });
prop('actions', 'api', (v) => P(`actions={${v} as never} copyable editable`), { values: ['{}', "{ placement: 'x' }", "{ placement: 'start' }"], attacks: 'wrong-value', live: ["{ placement: 'start' }", "{ placement: 'end' }"] });
prop('shimmer', 'api', (v) => P(`shimmer={${v} as never}`), { values: ['true', '{ duration: 0 }', '{ duration: -5 }', '{ duration: NaN }', '{ duration: 1000000 }', '{ duration: [] }'], attacks: 'zero, negative, huge, wrong-value, long-text', live: ['true', 'false'] });
own('v-children', 'children (api)', TEXT_ATTACKS, WORDS[TEXT_ATTACKS], 'they wrap', code(TEXTS.map((t) => `${P('copyable', `{${t}}`)}<TypographyTitle level={4}>{${t}}</TypographyTitle><TypographyLink href="#a">{${t}}</TypographyLink>`).join('|||')));
own('v-children-live', 'children (api)', 'live-change, long-item', 'A picture; a cut text that grows', 'no error', code([P('ellipsis copyable', '{@render big()}'), P('ellipsis={{ rows: 2, expandable: true }}', "{on ? 'a' : LONG + LONG + LONG}")].join('|||'), { run: ({ section }) => turn(section) }));
prop('level', 'api', (v) => `<TypographyTitle level={${v} as never}>{LONG} {WORD}</TypographyTitle>`, { values: ['0', '-5', '1000000', 'NaN', '1', '5'], attacks: NUMBER_ATTACKS, words: '0, -5, 1000000, not a number, the first, the last', live: ['1', '5'] });
prop('classNames', 'api', (v) => T(`classNames={${v} as never}`), { values: ['{ root: "", nope: "x" }', 'undefined'], attacks: 'empty, wrong-value', live: ['{ root: "x" }', '{ root: "y" }'] });
prop('styles', 'api', (v) => P(`copyable styles={${v} as never}`), { values: ["{ root: { 'font-size': '28px' } }", '{}'], attacks: 'large-font, wrong-value', live: ["{ root: { opacity: '0.5' } }", 'undefined'] });
prop('style', 'api', (v) => T(`style={${v}}`), STYLE);
prop('text', 'copyable', (v) => P(`copyable={{ text: ${v} }}`, 'Copy'), { texts: true });
prop('icon', 'copyable', (v) => P(`copyable={{ icon: ${v} }}`), { values: ['none', 'big'], attacks: 'long-item, no-items', live: ['mark', 'undefined'] });
prop('tooltips', 'copyable', (v) => P(`copyable={{ tooltips: ${v} as never }}`, 'Copy'), { values: ['[LONG, LONG]', "['', '']", '[]', 'false', '[long, none]'], attacks: 'long-text, empty, no-items', live: ["['One', 'Two']", 'false'], run: async ({ section }) => { const one = section.locator('.cell button').first(); await one.hover(); await pause(section, 500); } });
for (const table of ['copyable', 'editable']) prop('tabIndex', table, (v) => P(`${table}={{ tabIndex: ${v} }}`), { numbers: true, live: ['0', '-1'] });
prop('text', 'editable', (v) => `<div style="padding: 8px 16px">${P(`editable={{ text: ${v} }}`, 'Edit')}</div>`, { texts: true, run: edit });
prop('maxLength', 'editable', (v) => `<div style="padding: 8px 16px"><TypographyParagraph content="Text" editing editable={{ maxLength: ${v} }} /></div>`, { numbers: true, live: ['10', '20'] });
prop('autoSize', 'editable', (v) => `<div style="padding: 8px 16px"><TypographyParagraph content={LONG} editing editable={{ autoSize: ${v} as never }} /></div>`, { values: ['false', '{}', '{ minRows: 0, maxRows: -5 }', '{ maxRows: 1 }'], attacks: 'wrong-value, long-text', live: ['true', '{ maxRows: 2 }'] });
prop('icon', 'editable', (v) => P(`editable={{ icon: ${v} }}`), { values: ['none', 'big'], attacks: 'long-item, no-items', live: ['mark', 'undefined'] });
prop('tooltip', 'editable', (v) => P(`editable={{ tooltip: ${v} as never }}`, 'Edit'), { values: ['LONG', "''", "'   '", HEBREW, 'false', 'long'], attacks: 'long-text, empty, only-spaces, rtl', words: 'A long tip, an empty one, spaces, Hebrew, none, a snippet', live: ["'One'", 'false'], run: async ({ section }) => { await section.locator('.cell button').first().hover(); await pause(section, 500); } });
prop('enterIcon', 'editable', (v) => `<div style="padding: 8px 16px"><TypographyParagraph content={LONG} editing editable={{ enterIcon: ${v} }} /></div>`, { values: ['none', 'big', 'null'], attacks: 'long-item, no-items', live: ['mark', 'null'] });
prop('triggerType', 'editable', (v) => P(`editable={{ triggerType: ${v} as never }}`), { values: ['[]', "['x']", "['text']"], attacks: 'no-items, wrong-value', live: ["['icon']", "['text']"] });
prop('rows', 'ellipsis', (v) => P(`ellipsis={{ rows: ${v}, expandable: true }}`, `{${LONGER}}`), { values: [...NUMBERS, '1.5'], attacks: NUMBER_ATTACKS, words: '0, -5, 1000000, not a number, a fraction', live: ['1', '3'] });
prop('expandable', 'ellipsis', (v) => P(`ellipsis={{ expandable: ${v} as never }}`, `{${LONGER}}`), { values: ["'x'", "'collapsible'"], attacks: 'wrong-value, long-text', live: ['true', 'false'] });
prop('suffix', 'ellipsis', (v) => P(`ellipsis={{ rows: 2, expandable: true, suffix: ${v} }}`, `{${LONGER}}`), { texts: true });
prop('symbol', 'ellipsis', (v) => P(`ellipsis={{ rows: 2, expandable: true, symbol: ${v} as never }}`, `{${LONGER}}`), { values: [...TEXTS, 'none', 'big'], attacks: `${TEXT_ATTACKS}, no-items, long-item`, words: 'Every text, an empty snippet, a picture', live: ["'more'", "'Read on'"] });
prop('tooltip', 'ellipsis', (v) => P(`ellipsis={{ tooltip: ${v} as never }}`, `{${LONGER}}`), { values: ["''", "'   '", 'LONG', HEBREW, 'long', '{ title: LONG }'], attacks: 'empty, only-spaces, long-text, rtl', words: 'An empty tip, spaces, a long one, Hebrew, a snippet, the props of a Tooltip', live: ['true', 'false'], run: async ({ section }) => { await section.locator('.cell .ads-typography').nth(2).hover(); await pause(section, 500); } });

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
