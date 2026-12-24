// The steps of the scenarios of Button (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'Button';
const TWO = ['320-dark', '1440-light'];
const PRESSED = ['320-dark', '390-light', '768-light', '1440-light'];
const VALUES = ['320-light', '1440-dark'];

const must = (condition, message) => {
  if (!condition) throw new Error(message);
};
const same = (actual, expected) => must(JSON.stringify(actual) === JSON.stringify(expected), `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
const near = (a, b, by = 1) => must(Math.abs(a - b) <= by, `${a} is not ${b}`);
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

const B = (attrs, text = 'Save') => `<Button ${attrs}>${text}</Button>`;
examples({
  types: { covers: names(['type', 'children']) },
  colors: { covers: names(['color', 'variant']) },
  sizes: { covers: names(['size']), check: async ({ demo, scope }) => { const list = []; for (const one of await demo.locator('.ads-btn').all()) list.push(Math.round((await box(one)).h)); same(list, scope.viewportSize().width < 400 ? [36, 28, 24] : [40, 32, 24]); } },
  shape: { covers: names(['shape', 'icon']), check: async ({ demo }) => { const b = await box(demo.locator('.ads-btn').last()); near(b.w, b.h); } },
  icons: { covers: names(['icon', 'iconPlacement']) },
  danger: { covers: names(['danger']) },
  ghost: { covers: names(['ghost']) },
  loading: { covers: names(['loading']), done: 'the first two load; the one with an icon keeps its size', use: async ({ demo }) => { const [one, two] = await demo.getByRole('button').all(); await one.click(); must((await one.getAttribute('class')).includes('loading'), 'it does not load'); const before = await box(two); await two.click(); must((await two.getAttribute('class')).includes('loading'), 'it does not load'); await pause(demo, 100); const after = await box(two); near(before.w, after.w, 0.1); near(before.h, after.h, 0.1); await pause(demo, 400); } },
  semantic: { covers: names(['classNames', 'styles']) },
  'text-color': { covers: names(['style']) },
  disabled: { covers: names(['disabled', 'href']) },
  link: { covers: names(['href', 'target / rel / download']) },
  block: { covers: names(['block']), check: async ({ demo }) => { const [a, b] = await demo.locator('.ads-btn').all(); near((await box(a)).w, (await box(b)).w); } },
  native: { covers: names(['htmlType', 'form / name / value', 'target / rel / download']), use: async ({ demo }) => { await demo.getByRole('textbox').fill('One'); await demo.getByRole('button', { name: 'Save' }).click(); must((await demo.innerText()).includes('Submitted: save'), 'not sent'); } }
});
add('m-typical', 'typical', ['focus (method)', 'blur (method)'], 'Focus by the method, then blur, for the button and the link', 'the outline comes and goes', code('<Button bind:this={one}>Save</Button> <Button bind:this={two} href="#x">Open</Button><button type="button" data-f onclick={() => one?.focus()}>focus</button><button type="button" data-b onclick={() => one?.blur()}>blur</button><button type="button" data-l onclick={() => two?.focus()}>link</button>', { script: '  let one = $state<ReturnType<typeof Button>>();\n  let two = $state<ReturnType<typeof Button>>();\n', run: async ({ section }) => { const [save, open] = await section.locator('.cell .ads-btn').all(); const active = (one) => one.evaluate((e) => e === document.activeElement); const press = (name) => section.locator(`[data-${name}]`).evaluate((e) => e.click()); await press('f'); must(await active(save), 'no focus'); await press('b'); must(!(await active(save)), 'still focused'); await press('l'); must(await active(open), 'no focus on the link'); } }));
for (const m of ['focus', 'blur']) for (const [k, attack, attrs, times] of [['disabled', 'disabled-mix', 'disabled', 1], ['rapid', 'rapid', '', 10]])
  own(`m-${m}-${k}`, `${m} (method)`, attack, k === 'rapid' ? 'Ten calls in a row' : 'Called for a disabled button', k === 'rapid' ? 'the last call holds, no error' : 'nothing is focused, no error', code(`<Button bind:this={one} ${attrs}>Save</Button><button type="button" data-m onclick={() => { for (let i = 0; i < ${times}; i++) one?.${m}(); }}>call</button>`, { script: '  let one = $state<ReturnType<typeof Button>>();\n', run: async ({ section }) => { await section.locator('[data-m]').evaluate((e) => e.click()); const focused = await section.locator('.cell .ads-btn').evaluate((e) => e === document.activeElement); must(focused === (k === 'rapid' && m === 'focus'), `focused: ${focused}`); } }));
places('types', '<Button icon={mark}>A long name of a button</Button>');
prop('type', 'api', (v) => B(`type={${v} as never}`), { values: ["'x'", "''", 'undefined', "'primary'"], attacks: 'wrong-value, empty', live: ["'primary'", "'link'"] });
prop('color', 'api', (v) => ['solid', 'outlined', 'filled', 'text', 'link'].map((t) => B(`color={${v} as never} variant="${t}"`)).join(' '), { values: ["'x'", "''", 'undefined', "'yellow'", "'default'"], attacks: 'wrong-value, empty', live: ["'green'", "'danger'"] });
prop('variant', 'api', (v) => ['danger', 'ghost', 'disabled', 'loading', 'icon={mark}'].map((t) => B(`variant={${v} as never} ${t}`)).join(' '), { values: ["'x'", "''", 'undefined', "'solid'", "'filled'"], attacks: 'wrong-value, empty, disabled-mix', live: ["'solid'", "'link'"] });
prop('size', 'api', (v) => B(`size={${v} as never}`), { values: ["'x'", "''", 'undefined'], attacks: 'wrong-value, empty', live: ["'large'", "'small'"] });
prop('shape', 'api', (v) => B(`shape={${v} as never} icon={mark}`, '{LONG}'), { values: ["'x'", "'round'", "'circle'"], attacks: 'wrong-value, long-text', live: ["'round'", "'circle'"] });
prop('disabled', 'api', (v) => `${B(`disabled={${v}}`)} ${B(`disabled={${v}} href="#x" type="link"`)} ${B(`disabled={${v}} loading danger ghost`)}`, { values: ['true', 'false'], attacks: 'disabled-mix', liveRun: async ({ section }) => must(!(await section.locator('.cell .ads-btn').first().isDisabled()), 'it is disabled') });
prop('loading', 'api', (v) => `${B(`loading={${v} as never}`)} ${B(`loading={${v} as never} icon={mark} shape="circle" aria-label="x"`, '')}`, { values: ['true', '{ delay: 0 }', '{ delay: -5 }', '{ delay: 1000000 }', '{ delay: NaN }', '{ icon: none }', '{ icon: big }', '{}'], attacks: 'zero, negative, huge, wrong-value, no-items', words: 'A delay of 0, -5, 1000000 and not a number; an empty icon and a big one', live: ['true', 'false'] });
own('v-loading-icons', 'loading (api)', 'live-change, long-item', 'Every size with an icon, starting to load', 'no width changes', code(['small', 'medium', 'large'].map((size) => `<Button size="${size}" icon={mark14} loading={!on}>Save</Button> <Button size="${size}" icon={big} iconPlacement="end" loading={!on}>Save</Button> <Button size="${size}" icon={mark14} loading={!on && { icon: mark14 }}>Save</Button>`).join('|||'), { snippets: '{#snippet mark14()}<svg width="14" height="14" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg>{/snippet}', run: async ({ section }) => { const widths = () => section.locator('.cell .ads-btn').evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().width * 10))); const before = await widths(); await turn(section); must((await section.locator('.cell .ads-btn-loading').count()) === 9, 'they do not load'); same(await widths(), before); } }));
prop('danger', 'api', (v) => ["primary", 'dashed', 'text', 'link'].map((t) => B(`danger={${v}} type="${t}"`)).join(' '), { values: ['true', 'false'], attacks: 'disabled-mix' });
prop('ghost', 'api', (v) => ["primary", 'default', 'text', 'link'].map((t) => B(`ghost={${v}} type="${t}"`)).join(' '), { values: ['true', 'false'], attacks: 'wrong-value' });
prop('block', 'api', (v) => `<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">${B(`block={${v}}`, '{LONG}')}${B(`block={${v}}`)}</div>`, { values: ['true', 'false'], attacks: 'long-text' });
prop('href', 'api', (v) => B(`href={${v} as never}`, 'Open'), { texts: true, live: ["'#a'", 'undefined'] });
prop('htmlType', 'api', (v) => B(`htmlType={${v} as never}`), { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'submit'", "'reset'"] });
prop('icon', 'api', (v) => `${B(`icon={${v} as never}`)} ${B(`icon={${v} as never} aria-label="x"`, '')}`, { values: ['none', 'big', 'undefined'], attacks: 'long-item, no-items', live: ['mark', 'undefined'] });
prop('iconPlacement', 'api', (v) => B(`iconPlacement={${v} as never} icon={mark}`, '{LONG}'), { values: ["'x'", "'end'"], attacks: 'wrong-value, long-text', live: ["'start'", "'end'"] });
own('v-children', 'children (api)', 'empty, only-spaces, long-text, no-spaces, rtl, emoji', 'No text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji', 'cut by an ellipsis inside the place', code(TEXTS.map((t) => B('', `{${t}}`)).join('|||')));
own('v-children-many', 'children (api)', 'many-items, long-item', 'Twelve buttons in a row, a picture inside', 'they wrap', code(`{#each { length: 12 } as _, i (i)}<Button>Action {i}</Button>{/each}|||<Button>{@render big()}</Button>`));
own('v-children-live', 'children (api)', 'live-change, rapid', 'From two letters to a sentence', 'cut by an ellipsis', code(B('', '{on ? "Ok" : LONG}'), { run: ({ section }) => turn(section, 5) }));
prop('classNames', 'api', (v) => B(`classNames={${v} as never} icon={mark} loading`), { values: ['{ root: "", nope: "x" }', 'undefined'], attacks: 'empty, wrong-value', live: ['{ root: "x" }', '{ root: "y" }'] });
prop('styles', 'api', (v) => B(`styles={${v} as never}`), { values: ["{ content: { 'font-size': '28px' } }", "{ root: { height: 'auto', 'white-space': 'normal' } }", '{}'], attacks: 'large-font, wrong-value', live: ["{ root: { opacity: '0.5' } }", 'undefined'] });
own('v-style', 'style (api)', 'empty, wrong-value', 'An empty style, a style that says nothing, a color', 'the usual look, then the color', code(`${B('style=""')} ${B('style="nope"')} ${B('style="color: #cf1322"')}`));
own('v-class', 'class (api)', 'empty, only-spaces', 'An empty class, spaces', 'the usual look', code(`${B('class=""')} ${B('class="  "')}`));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
