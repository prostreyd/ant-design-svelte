// The steps of the scenarios of Notification (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'notification, Button', POPUP = '.ads-notification-item';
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
const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const names = (list, table = 'api') => list.map((one) => `${one} (${table})`);

const HEBREW = "'טקסט בעברית'";
const TEXTS = ["''", "'   '", 'LONG', 'WORD', HEBREW, "'👩‍👩‍👧‍👦 ok'"];
const TEXT_ATTACKS = 'empty, only-spaces, long-text, no-spaces, rtl, emoji';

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

const SHOWN = '.ads-notification-item:visible';
const shown = (scope) => scope.locator(SHOWN);
/** Buttons that show a notice for each value, all pressed; nothing closes by itself unless the value says so. */
const show = (list, { config, wait = 600, run = async () => {}, script = '' } = {}) => code(`<Button data-go onclick={() => { ${config ? `notification.config(${config} as never); ` : ''}${list.join(' ')} }}>go</Button><Button data-end onclick={() => notification.destroy()}>end</Button>`, { script: `  $effect(() => () => { notification.destroy(); });\n${script}`, run: async (c) => { await c.section.locator('[data-go]').click(); await pause(c.section, wait); await run(c); } });
const N = (fields) => `notification.info({ title: 'Saved', duration: 0, ${fields} } as never);`;
/** Every button of an example pressed; what comes is looked at. */
const pressEach = async ({ demo, scope }) => {
  const all = demo.locator('button:visible');
  for (let i = 0; i < Math.min(await all.count(), 7); i++) {
    if (!(await all.nth(i).isEnabled().catch(() => false))) continue;
    await all.nth(i).click({ force: true, timeout: 4000 }).catch(() => {});
    await pause(demo, 350);
    await sound(scope, '[data-three-views-current] .demo-pre');
  }
};
const E = (covers, more = {}) => ({ covers, use: pressEach, ...more });
const o = (list) => names(list, 'option');
const s = (list) => names(list, 'setting');
examples({
  basic: E([...o(['title', 'description']), 'notification.open(options) (method)']),
  types: E(['notification.info · success · error · warning(options) (method)', 'role (option)']),
  placement: E([...o(['placement']), 'placement (setting)']),
  duration: E([...o(['duration']), 'duration (setting)']),
  update: E(o(['key'])),
  actions: E(o(['actions'])),
  icon: E(o(['icon'])),
  close: E([...o(['closable', 'closeIcon']), ...s(['closable', 'closeIcon'])]),
  progress: E([...o(['showProgress']), 'showProgress (setting)']),
  pause: E([...o(['pauseOnHover']), 'pauseOnHover (setting)']),
  stack: E(s(['stack'])),
  count: E([...s(['maxCount']), 'notification.config(options) (method)']),
  styling: E([...o(['class', 'style', 'classNames', 'styles', 'props']), ...s(['classNames', 'styles'])]),
  events: E([]),
  content: E(o(['title', 'description'])),
  host: E(s(['placement', 'bottom', 'duration'])),
  destroy: E(['notification.destroy(key?) (method)']),
  container: E(s(['container']), { use: async ({ demo, scope }) => { await demo.getByRole('button', { name: 'Open the dialog' }).click(); await pause(demo); await scope.getByRole('button', { name: 'Show a notification' }).last().click(); await pause(demo, 500); must((await scope.locator('dialog[open]').innerText()).includes('In the dialog'), 'it is not in the dialog'); } })
});
const WIDE = [...TEXTS, 'long', 'none', 'big', '0', '-5', '1000000'];
const WIDE_ATTACKS = `${TEXT_ATTACKS}, zero, negative, huge, long-item, no-items`;
/** Two scenarios of a field of the options: its hard values, all at once, and the same key opened again with another. */
const field = (name, { values, attacks, words, expected = 'they wrap on the screen, the close button keeps its place', live, extra = '', config, wait, run }) => {
  const id = `o-${name.toLowerCase()}`;
  const half1 = values.slice(0, 5), rest = values.slice(5);
  /** The attacks whose value stands in this half of the list. */
  const HOLDS = { empty: ["''", '{ root: "", nope: "x" }'], 'only-spaces': ["'   '"], 'long-text': ['LONG'], 'no-spaces': ['WORD'], rtl: [HEBREW, "'עוד'", "'direction: rtl'"], emoji: [TEXTS[5]], zero: ['0'], negative: ['-5', '-1'], huge: ['1000000'], 'long-item': ['long', 'big'], 'no-items': ['none', '{}'] };
  const kinds = (list) => { const all = attacks.split(', ').filter((one) => !HOLDS[one] || !values.some((v) => HOLDS[one].includes(v)) || list.some((v) => HOLDS[one].includes(v))); return all.join(', ') || 'wrong-value'; };
  own(id, `${name} (option)`, rest.length ? kinds(half1) : attacks, words ?? `The values ${values.map((v) => `\`${v.replace(/\|/g, '/')}\``).join(', ')}`, expected, show(half1.map((v) => N(`${extra} ${name}: ${v}`)), { config: config ?? '{ stack: false }', wait, run }));
  if (rest.length) own(`${id}-more`, `${name} (option)`, kinds(rest), words ? `${words} (the rest)` : `The values ${rest.map((v) => `\`${v.replace(/\|/g, '/')}\``).join(', ')}`, expected, show(rest.map((v) => N(`${extra} ${name}: ${v}`)), { config: config ?? '{ stack: false }', wait, run }));
  own(`${id}-live`, `${name} (option)`, 'live-change, rapid', 'Opened again five times under the same key with another value', 'one notice, with the last value', show(Array.from({ length: 5 }, (_, i) => N(`${extra} ${name === 'key' ? '' : "key: 'one', "}${name}: ${live[i % 2]}`)), { config: '{ stack: false }' }));
};
const CSSV = { values: ["''", "'   '", "'direction: rtl'", "'font-size: 28px; content: \"' + LONG + '\"'"], attacks: 'empty, only-spaces, long-text, rtl, large-font', words: 'An empty style, spaces, `direction: rtl`, a long one with letters of 28 px', live: ["'opacity: 0.9'", "''"] };
field('title', { values: WIDE, attacks: WIDE_ATTACKS, words: 'Every text, a snippet, an empty one, a picture, numbers', live: ["'One'", 'LONG'], extra: 'closable: true,' });
field('description', { values: WIDE, attacks: WIDE_ATTACKS, words: 'Every text, a snippet, an empty one, a picture, numbers', live: ["'One'", 'LONG'], extra: 'closable: true,' });
field('actions', { values: WIDE, attacks: WIDE_ATTACKS, words: 'Every text, a snippet, an empty one, a picture, numbers', live: ["'One'", 'LONG'], extra: 'closable: true,' });
field('icon', { values: ["''", "'   '", HEBREW, 'none', 'big', 'false'], attacks: 'empty, only-spaces, rtl, long-item, no-items', words: 'An empty text, spaces, Hebrew, an empty snippet, a picture, none', expected: 'the text keeps room', live: ["'x'", 'false'] });
field('role', { values: ["'x'", "''"], attacks: 'wrong-value, empty', live: ["'alert'", "'status'"] });
field('duration', { values: ['0', '-5', '1000000', 'NaN', '0.2'], attacks: 'zero, negative, huge, wrong-value', live: ['1', '0'], wait: 900 });
field('key', { values: ["''", "'   '", 'LONG', "'עוד'", '0', '-1', '1000000'], attacks: 'empty, only-spaces, long-text, rtl, zero, negative, huge', live: ["'a'", "'b'"] });
field('pauseOnHover', { values: ['true', 'false'], attacks: 'mid-animation', live: ['true', 'false'], run: async ({ section, scope }) => { await scope.locator(SHOWN).first().hover(); await pause(section, 300); } });
field('closable', { values: ['true', 'false', 'null'], attacks: 'wrong-value', live: ['true', 'false'] });
field('placement', { values: ["'x'", "'top'", "'bottomLeft'"], attacks: 'wrong-value', live: ["'topLeft'", "'bottomRight'"] });
field('closeIcon', { values: ["''", "'   '", HEBREW, 'none', 'big', 'false'], attacks: 'empty, only-spaces, rtl, long-item, no-items', words: 'An empty text, spaces, Hebrew, an empty snippet, a picture, none', live: ["'x'", 'false'] });
field('showProgress', { values: ['true', 'false'], attacks: 'zero', live: ['true', 'false'], extra: 'duration: 5,' });
field('props', { values: ['{}', "{ 'data-x': '' }", 'undefined'], attacks: 'empty, no-items', live: ["{ 'data-x': 'a' }", '{}'] });
field('style', CSSV);
field('classNames', { values: ['{ root: "", nope: "x" }', 'undefined'], attacks: 'empty, wrong-value', live: ['{ root: "x" }', '{ root: "y" }'] });
field('styles', { values: ["{ title: { 'font-size': '28px' } }", '{}'], attacks: 'large-font, wrong-value', live: ["{ root: { opacity: '0.9' } }", '{}'] });

/** A setting: three notices under it, and a change while they are open. */
const setting = (name, { values, live, count = 3, fields = '' }) => {
  for (const [k, value, attack] of values) own(`s-${name.toLowerCase()}-${k}`, `${name} (setting)`, attack, `\`${value.replace(/\|/g, '/')}\` with ${count} open`, 'they can be read and closed, no error', show(Array.from({ length: count }, () => N(fields)), { config: `{ ${name}: ${value} }` }));
  own(`s-${name.toLowerCase()}-live`, `${name} (setting)`, 'live-change, rapid', 'Changed five times while they are open', 'the last value, no error', code(`<Button data-go onclick={() => { notification.config({ ${name}: on ? ${live[0]} : ${live[1]} } as never); on = !on; ${N(fields)} }}>go</Button>`, { script: '  $effect(() => () => { notification.destroy(); });\n', run: async ({ section }) => { for (let i = 0; i < 5; i++) await section.locator('[data-go]').evaluate((e) => e.click()); await pause(section, 600); } }));
};
const LENGTHS = [['zero', '0', 'zero'], ['negative', '-5', 'negative'], ['huge', '1000000', 'huge'], ['nan', 'NaN', 'wrong-value'], ['empty', "''", 'empty'], ['spaces', "'  '", 'only-spaces'], ['long', 'LONG', 'long-text'], ['hebrew', "'rtl'", 'rtl']];
setting('top', { values: LENGTHS, live: ['8', '80'] });
setting('duration', { values: [['zero', '0', 'zero'], ['negative', '-5', 'negative'], ['huge', '1000000', 'huge'], ['nan', 'NaN', 'wrong-value']], live: ['1', '0'] });
setting('maxCount', { values: [['zero', '0', 'zero'], ['negative', '-5', 'negative'], ['huge', '1000000', 'huge'], ['nan', 'NaN', 'wrong-value'], ['part', '1.5', 'wrong-value']], live: ['1', '3'] });
setting('container', { values: [['null', 'null', 'wrong-value'], ['none', '() => null', 'wrong-value']], live: ['undefined', '() => document.body'] });
setting('closable', { values: [['null', 'null', 'wrong-value'], ['long', 'true', 'long-text']], live: ['true', 'false'], fields: 'title: LONG' });
setting('classNames', { values: [['empty', '{ root: "" }', 'empty'], ['unknown', '{ nope: "x" }', 'wrong-value']], live: ['{ root: "x" }', '{}'] });
setting('styles', { values: [['large', "{ title: { 'font-size': '28px' } }", 'large-font'], ['unknown', '{ nope: {} }', 'wrong-value']], live: ["{ root: { opacity: '0.9' } }", '{}'] });
setting('stack', { values: [['empty', '{}', 'wrong-value'], ['zero', '{ threshold: 0 }', 'zero'], ['negative', '{ threshold: -5 }', 'negative'], ['many', 'true', 'many-items']], live: ['true', 'false'], count: 12, fields: 'title: LONG' });
setting('bottom', { values: LENGTHS, live: ['8', '80'], fields: "placement: 'bottomRight'" });
setting('placement', { values: [['x', "'x'", 'wrong-value'], ['empty', "''", 'empty']], live: ["'topLeft'", "'bottomRight'"] });
setting('closeIcon', { values: [['empty', "''", 'empty'], ['spaces', "'  '", 'only-spaces'], ['hebrew', "'עוד'", 'rtl']], live: ["'x'", 'false'] });
setting('showProgress', { values: [['zero', 'true', 'zero'], ['null', 'null', 'wrong-value']], live: ['true', 'false'], fields: 'duration: 5' });
setting('pauseOnHover', { values: [['null', 'null', 'wrong-value'], ['off', 'false', 'long-text']], live: ['true', 'false'] });
own('m-0-wrong', "notification.open(options) (method)", 'wrong-value, no-items', 'Called with nothing, with an unknown key or a second time', 'no error', show(["notification.open({} as never);"]));
own('m-0-rapid', "notification.open(options) (method)", 'rapid, many-items', 'Called many times at once', 'they can be read, no error', show(["for (let i = 0; i < 30; i++) notification.open({ title: `Entry ${i}`, duration: 0 });"]));
own('m-1-wrong', "notification.info · success · error · warning(options) (method)", 'wrong-value, no-items', 'Called with nothing, with an unknown key or a second time', 'no error', show(["notification.info({} as never); notification.error({ title: '' });"]));
own('m-1-rapid', "notification.info · success · error · warning(options) (method)", 'rapid, many-items', 'Called many times at once', 'they can be read, no error', show(["for (let i = 0; i < 30; i++) notification.success({ title: LONG, key: 'a', duration: 0 });"]));
own('m-2-wrong', "notification.destroy(key?) (method)", 'wrong-value, no-items', 'Called with nothing, with an unknown key or a second time', 'no error', show(["notification.destroy(); notification.destroy('nope');"]));
own('m-2-rapid', "notification.destroy(key?) (method)", 'rapid, many-items', 'Called many times at once', 'they can be read, no error', show(["notification.info({ title: 'One' }); notification.destroy(); notification.info({ title: 'Two' });"]));
own('m-3-wrong', "notification.config(options) (method)", 'wrong-value, no-items', 'Called with nothing, with an unknown key or a second time', 'no error', show(["notification.config({}); notification.config({ nope: 1 } as never); notification.info({ title: 'One' });"]));
own('m-3-rapid', "notification.config(options) (method)", 'rapid, many-items', 'Called many times at once', 'they can be read, no error', show(["for (let i = 0; i < 20; i++) notification.config({ top: i }); notification.info({ title: 'One' });"]));
add('o-role-usual', 'typical', ['role (option)'], 'A notice with the role `alert`', 'the usual look', show(["notification.info({ title: 'One', role: 'alert', duration: 0 });"], { run: async ({ scope }) => same(await shown(scope).count(), 1) }));
add('s-usual', 'typical', s(['top']), 'The setting as it is meant', 'the notice stands 100 px from the top', show([N('')], { config: '{ top: 100 }', run: async ({ scope }) => must((await box(shown(scope).first())).y >= 99, 'too high') }));
const API = `notification.info({ title: 'Saved', duration: 0, F } as never);`;
/** A long text where a drawing belongs is left as it is: only that the notice comes and goes is checked. */
const longDrawing = (id, covers, name, fields, config) => own(id, covers, 'long-text', 'A sentence where a drawing belongs', 'the notice comes and goes, no error (its look is left as it is)', { ...show([API.replace('F', () => fields)], { config }), run: async ({ section, scope }) => {
  await section.locator('[data-go]').click(); await pause(section, 600); same(await shown(scope).count(), 1);
  await section.locator('[data-end]').evaluate((e) => e.click()); await pause(section, 700); same(await shown(scope).count(), 0);
} });
longDrawing('o-icon-long', 'icon (option)', 'icon', 'icon: LONG');
longDrawing('o-closeicon-long', 'closeIcon (option)', 'closeIcon', 'closeIcon: LONG');
longDrawing('s-closeicon-long', 'closeIcon (setting)', 'closeIcon', '', '{ closeIcon: LONG }');

own('s-stack-bottom', 'stack (setting)', 'many-items, long-text', 'Sixteen tall notices at the bottom, more than fit, the pointer on the pile', 'the pile opens at its end: the newest stays on the screen, under the pointer', { ...show(Array.from({ length: 16 }, (_, i) => `notification.info({ title: 'Notice ${i + 1}', description: LONG, duration: 0, placement: 'bottomRight' } as never);`), { config: '{ stack: true }', wait: 900, run: async ({ section, scope }) => {
  await scope.locator(SHOWN, { hasText: 'Notice 16' }).hover();
  await pause(section, 900);
  const seen = await scope.locator(SHOWN, { hasText: 'Notice 16' }).evaluate((one) => { const r = one.getBoundingClientRect(); return r.top >= -1 && r.bottom <= innerHeight + 1 && one.matches(':hover'); });
  must(seen, 'the newest notice left the pointer');
} }), views: ['1024-light', '1440-dark'] });

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
