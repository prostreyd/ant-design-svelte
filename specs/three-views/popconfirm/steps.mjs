// The steps of the scenarios of Popconfirm (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'Popconfirm, Button', POPUP = '.ads-popover';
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

const T = (attrs, inner = '<Button>Delete</Button>') => `<div style="padding: 110px 0 8px"><Popconfirm ${/\btitle=/.test(attrs) ? "" : 'title="Delete the task?"'} ${attrs}>${inner}</Popconfirm></div>`;
const O = (attrs, inner) => T(`open trigger={[]} ${attrs}`, inner);
const card = (scope) => scope.locator('.ads-popover:visible');
/** Every question of an example opened, looked at and answered. */
const ask = async ({ demo, scope }) => {
  const all = demo.locator('.ads-popover-trigger');
  for (let i = 0; i < Math.min(await all.count(), 6); i++) {
    await all.nth(i).locator('button').first().click({ force: true }).catch(() => all.nth(i).click({ force: true }).catch(() => {}));
    await pause(demo, 450);
    await sound(scope, '[data-three-views-current] .demo-pre');
    if (i + 1 < Math.min(await all.count(), 6)) { await scope.keyboard.press('Escape'); await pause(demo, 350); }
  }
};
const E = (covers, more = {}) => ({ covers: names(covers), use: ask, ...more });
examples({
  basic: E(['title', 'children'], { use: async ({ demo, scope }) => { await demo.getByRole('button', { name: 'Delete' }).click(); await pause(demo, 450); await card(scope).getByRole('button', { name: 'OK' }).click(); await pause(demo, 450); must((await demo.innerText()).includes('deleted'), 'not deleted'); } }),
  buttons: E(['okText', 'cancelText', 'okType', 'okButtonProps', 'cancelButtonProps', 'showCancel']),
  placement: E(['placement']),
  conditional: E(['disabled']),
  icon: E(['icon']),
  promise: E(['closeWhilePending'], { use: async ({ demo, scope }) => { await demo.getByRole('button', { name: 'Send' }).click(); await pause(demo, 450); await card(scope).getByRole('button', { name: 'OK' }).click(); await pause(demo, 400); await pause(demo, 1700); must((await demo.innerText()).includes('sent'), 'not sent'); } }),
  popover: E(['color', 'arrow']),
  control: E(['open']),
  behavior: E(['trigger', 'mouseEnterDelay', 'mouseLeaveDelay', 'anchor', 'container', 'zIndex', 'destroyOnHidden', 'autoAdjustOverflow']),
  semantic: E(['classNames', 'styles', 'description'])
});
add('places', 'edge [long-item, long-text]', ['basic'], 'On a button in a flex row and in a narrow column, open', 'the question is at its button', code([`<div style="display: flex; gap: 8px">${O('')}<span>{LONG}</span></div>`, `<div style="width: 60px">${O('title={LONG}')}</div>`].join('|||')));
const WIDE = [...TEXTS, 'long', 'none', 'big', '0', '-5', '1000000'];
const WIDE_ATTACKS = `${TEXT_ATTACKS}, zero, negative, huge, long-item, no-items`;
for (const name of ['title', 'description', 'okText', 'cancelText']) prop(name, 'api', (v) => O(`${name}={${v} as never}`), { values: WIDE, attacks: WIDE_ATTACKS, words: 'Every text, a snippet, an empty one, a picture, numbers', expected: 'the texts wrap in the card, the buttons stay in it', live: ["'One'", 'LONG'] });
prop('icon', 'api', (v) => O(`icon={${v}} description="More words"`), { values: ['long', 'word', 'none', 'big', 'null'], attacks: 'long-text, no-spaces, long-item, no-items', live: ['mark', 'null'], expected: 'the question keeps room' });
prop('okType', 'api', (v) => O(`okType={${v} as never}`), { values: ["'x'", "''", "'dashed'"], attacks: 'wrong-value, empty', live: ["'primary'", "'link'"] });
for (const name of ['okButtonProps', 'cancelButtonProps']) prop(name, 'api', (v) => O(`${name}={${v} as never}`), { values: ['{}', '{ disabled: true, loading: true }', "{ size: 'large', block: true }"], attacks: 'disabled-mix, wrong-value', live: ['{ danger: true }', 'undefined'] });
prop('showCancel', 'api', (v) => O(`showCancel={${v}} okText={LONG}`), { values: ['true', 'false'], attacks: 'long-text' });
prop('closeWhilePending', 'api', (v) => T(`closeWhilePending={${v}} onconfirm={() => new Promise((done) => setTimeout(done, 600))}`), { values: ['true', 'false'], attacks: 'mid-animation, escape-midway', run: async ({ section, scope }) => { const page = section.page(); await section.getByRole('button', { name: 'Delete' }).last().click(); await pause(section, 400); await scope.locator('.ads-popover:visible').getByRole('button', { name: 'OK' }).click(); await pause(section, 100); await page.keyboard.press('Escape'); await pause(section, 900); } });
prop('disabled', 'api', (v) => T(`disabled={${v}}`), { values: ['true', 'false'], attacks: 'disabled-mix', run: async ({ section, scope }) => { await section.locator('.cell button').first().click(); await pause(section, 400); same(await scope.locator('.ads-popover:visible').count(), 0); } });
own('v-children', 'children (api)', 'no-items, long-item, long-text', 'No child, a long button', 'no error', code([T('', ''), O('', '<Button>{LONG}</Button>')].join('|||')));
own('v-children-live', 'children (api)', 'live-change, rapid', 'The button gets wider while the question is open', 'it follows', code(O('', '<Button>{on ? "a" : LONG}</Button>'), { run: ({ section }) => turn(section, 5) }));
prop('open', 'api', (v) => T(`open={${v} as never}`), { values: ['undefined', 'null'], attacks: 'wrong-value', live: ['true', 'false'], liveRun: async ({ section, scope }) => { await pause(section, 400); same(await scope.locator('.ads-popover:visible').count(), 0); } });
prop('trigger', 'api', (v) => T(`trigger={${v} as never}`), { values: ['[]', "['x']", "'x'"], attacks: 'no-items, wrong-value', live: ["'click'", "'hover'"] });
prop('placement', 'api', (v) => O(`placement={${v} as never} title={LONG}`), { values: ["'x'", "'bottom'", "'top'"], attacks: 'wrong-value, long-text', live: ["'top'", "'bottom'"] });
for (const name of ['mouseEnterDelay', 'mouseLeaveDelay']) prop(name, 'api', (v) => T(`trigger="hover" ${name}={${v}}`), { numbers: true, live: ['0', '0.1'], run: async ({ section }) => { await section.locator('.cell button').first().hover(); await pause(section, 400); await section.page().mouse.move(0, 0); await pause(section, 400); } });
prop('arrow', 'api', (v) => O(`arrow={${v} as never} placement="topLeft"`), { values: ['{}', 'null', '{ pointAtCenter: true }'], attacks: 'wrong-value', live: ['true', 'false'] });
prop('autoAdjustOverflow', 'api', (v) => O(`autoAdjustOverflow={${v}} placement="bottom" title={LONG}`), { values: ['true'], attacks: 'long-text', live: ['true', 'undefined'] });
prop('color', 'api', (v) => O(`color={${v}} description="More words"`), { values: ["'x'", "''", "'transparent'", "'currentColor'", "'#fff'", "'#000'", "'rgb(255 255 0)'"], attacks: 'wrong-value, empty, transparent, current-color', words: 'A word that is no color, an empty text, transparent, currentColor, white, black, yellow', expected: 'every question can be read', live: ["'red'", "'#108ee9'"] });
prop('zIndex', 'api', (v) => O(`zIndex={${v}}`), { numbers: true, live: ['10', '2000'] });
prop('container', 'api', (v) => O(`container={${v} as never}`), { values: ['undefined', 'null', '() => null'], attacks: 'wrong-value', live: ['undefined', '() => document.body'] });
prop('destroyOnHidden', 'api', (v) => T(`destroyOnHidden={${v}}`), { values: ['true', 'false'], attacks: 'mid-animation', run: async ({ section }) => { const one = section.locator('.cell button').first(); await one.click(); await pause(section, 80); await section.page().keyboard.press('Escape'); await pause(section, 40); await one.click(); } });
prop('anchor', 'api', (v) => O(`anchor={${v} as never}`), { values: ['null', 'undefined'], attacks: 'wrong-value', live: ['null', 'undefined'] });
prop('classNames', 'api', (v) => O(`classNames={${v} as never}`), { values: ['{ root: "", nope: "x" }', 'undefined'], attacks: 'empty, wrong-value', live: ['{ root: "x" }', '{ root: "y" }'] });
prop('styles', 'api', (v) => O(`styles={${v} as never}`), { values: ["{ title: { 'font-size': '28px' } }", '{}'], attacks: 'large-font, wrong-value', live: ["{ container: { opacity: '0.5' } }", 'undefined'] });

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
