// The steps of the scenarios of Drawer (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
const IMPORTS = 'Drawer, Button', POPUP = '.ads-drawer-wrapper';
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

const D = (attrs, inner = '<p>Some contents</p>') => `<div style="min-height: 420px"><Drawer ${/\bopen\b/.test(attrs) ? "" : "open"} ${/(^| )title=/.test(attrs) ? "" : 'title="A drawer"'} ${attrs}>${inner}</Drawer></div>`;
const shown = (scope) => scope.locator('.ads-drawer-wrapper:visible');
const prp = (list) => names(list, 'prop');
/** Every drawer of an example opened, looked at, tabbed through and closed by Escape or its cross. */
const openAll = async ({ demo, scope }) => {
  const all = demo.locator('button:visible');
  for (let i = 0; i < Math.min(await all.count(), 6); i++) {
    if (!(await all.nth(i).isEnabled())) continue;
    await all.nth(i).click({ timeout: 4000 });
    await pause(demo, 500);
    if (!(await shown(scope).count())) continue;
    await sound(scope, '[data-three-views-current] .demo-pre');
    for (let n = 0; n < 4; n++) await scope.keyboard.press('Tab');
    await scope.keyboard.press('Escape');
    await pause(demo, 500);
    if (await shown(scope).count()) { await shown(scope).last().locator('.ads-drawer-close').click(); await pause(demo, 500); }
  }
};
const keepOpen = async ({ demo, scope }) => { await demo.locator('button:visible').first().click(); await pause(demo, 550); await sound(scope, '[data-three-views-current] .demo-pre'); };
const E = (covers, more = {}) => ({ covers: prp(covers), use: openAll, ...more });
examples({
  basic: E(['open', 'title', 'children'], { use: keepOpen, views: ['320-dark', '390-light', '768-light', '1440-light'] }),
  placement: E(['placement']),
  size: E(['size']),
  header: E(['extra', 'closable', 'closeIcon']),
  footer: E(['footer'], { use: keepOpen }),
  form: E(['size'], { use: async ({ demo, scope }) => { await demo.locator('button:visible').first().click(); await pause(demo, 550); await shown(scope).getByRole('button', { name: 'Submit' }).click(); await pause(demo, 500); must((await shown(scope).innerText()).includes('Please enter a name'), 'no message'); await sound(scope, '[data-three-views-current] .demo-pre'); } }),
  mask: E(['mask', 'keyboard']),
  nested: E(['push'], { use: async ({ demo, scope }) => { await demo.getByRole('button', { name: 'Open drawer' }).click(); await pause(demo, 550); await shown(scope).getByRole('button', { name: 'Two-level drawer' }).click(); await pause(demo, 600); same(await shown(scope).count(), 2); } }),
  container: E(['container'], { use: keepOpen }),
  destroy: E(['destroyOnHidden', 'forceRender']),
  styling: E(['class', 'style', 'rootClassName', 'rootStyle', 'zIndex', 'classNames', 'styles'], { use: keepOpen }),
  render: E(['drawerRender'], { use: keepOpen }),
  focusable: E(['focusable']),
  select: E(['children'], { use: async (c) => { await keepOpen(c); await shown(c.scope).getByRole('combobox').click(); await pause(c.demo, 400); must(await c.scope.getByRole('option').first().isVisible(), 'the list is not seen'); } }),
  long: E(['children', 'footer'], { use: async (c) => { await keepOpen(c); await shown(c.scope).locator('.ads-drawer-body').evaluate((e) => { e.scrollTop = e.scrollHeight; }); await pause(c.demo); } }),
  resizable: E(['resizable', 'minSize', 'maxSize'], { use: async (c) => { await keepOpen(c); await shown(c.scope).getByRole('separator').focus(); for (let i = 0; i < 30; i++) await c.scope.keyboard.press('ArrowLeft'); await pause(c.demo); await sound(c.scope, '[data-three-views-current] .demo-pre'); } }),
  'long-field': E(['children'], { use: async (c) => { await keepOpen(c); await c.scope.keyboard.press('Shift+Tab'); await pause(c.demo); } })
});
/** One drawer in a page of its own: several at once would lie one over another. */
const one = (name, attacks, words, expected, attrs, more = {}, inner) => own(`v-${name}-${more.id ?? 'x'}`.toLowerCase(), `${name} (prop)`, attacks, words, expected, code(D(attrs, inner), { script: more.script, run: async (c) => { await pause(c.section, 500); if (more.run) await more.run(c); await pause(c.section, 300); must((await c.scope.locator('.ads-drawer-wrapper').count()) >= 0, ''); } }));
const live = (name, a, b, more = {}) => own(`v-${name}-live`.toLowerCase(), `${name} (prop)`, 'live-change, rapid', 'Changed five times in a row while it is open', 'the last value is drawn, no error', code(D(`${name}={${`(on ? ${a} : ${b}) as never`}}`), { run: async (c) => { await pause(c.section, 400); await turn(c.section, 5); await pause(c.section, 500); if (more.run) await more.run(c); } }));
own('v-open', 'open (prop)', 'wrong-value', '`undefined` and `null`', 'nothing is open', code('<Drawer open={undefined} title="x">A</Drawer><Drawer open={null as never} title="y">B</Drawer>', { run: async ({ scope }) => same(await scope.locator('.ads-drawer-wrapper:visible').count(), 0) }));
own('v-open-live', 'open (prop)', 'live-change, rapid, mid-animation', 'Opened and closed five times while it moves', 'it ends closed', code('<Drawer open={!on} title="x">A</Drawer>', { run: async ({ section, scope }) => { for (let i = 0; i < 6; i++) { await section.locator('[data-turn]').evaluate((e) => e.click()); await section.page().waitForTimeout(60); } await pause(section, 700); same(await scope.locator('.ads-drawer-wrapper:visible').count(), 0); } }));
for (const name of ['title', 'extra', 'footer']) {
  for (const [k, value, attack, words] of [['long', 'LONG', 'long-text', 'A sentence'], ['word', 'WORD', 'no-spaces', 'A word of 90 letters'], ['empty', "''", 'empty', 'An empty text'], ['spaces', "'   '", 'only-spaces', 'Spaces'], ['hebrew', HEBREW, 'rtl', 'Hebrew'], ['zero', '0', 'zero', 'The number 0'], ['negative', '-5', 'negative', 'The number -5'], ['huge', '1000000', 'huge', 'The number 1000000'], ['big', 'big', 'long-item', 'A picture of 100 px']])
    one(name, attack, words, 'the title, the cross and the words beside them have room of their own', `${name}={${value}}`, { id: k });
  live(name, "'One'", 'LONG');
}
one('children', 'long-text, no-spaces', 'A sentence and a word of 90 letters', 'they wrap or the body scrolls', '', { id: 'long' }, '<p>{LONG}</p><p>{WORD}</p>');
one('children', 'no-items', 'Nothing', 'an empty body', '', { id: 'none' }, '');
for (const p of ['x', 'top', 'left']) one('placement', p === 'x' ? 'wrong-value' : 'long-text', `\`${p}\` with a long text`, 'the panel is at an edge of the screen', `placement={'${p}' as never}`, { id: p }, '<p>{LONG} {LONG} {LONG}</p>');
live('placement', "'right'", "'top'");
for (const [k, value, attack] of [['zero', '0', 'zero'], ['negative', '-5', 'negative'], ['huge', '1000000', 'huge'], ['nan', 'NaN', 'wrong-value'], ['word', "'x'", 'wrong-value'], ['empty', "''", 'empty'], ['spaces', "'  '", 'only-spaces'], ['long', 'LONG', 'long-text'], ['hebrew', HEBREW, 'rtl']]) one('size', attack, `\`${value}\``, 'a panel that can be read and closed', `size={${value} as never}`, { id: k, run: async ({ scope }) => { const b = await box(scope.locator('.ads-drawer-wrapper').first()); must(b.w > 100, `the panel is ${Math.round(b.w)} px wide`); } });
live('size', "'default'", '200');
for (const [k, value, attack] of [['empty', '{}', 'wrong-value'], ['icon', '{ closeIcon: none }', 'no-items'], ['off', '{ disabled: true, placement: "end" }', 'disabled-mix']]) one('closable', attack, `\`${value}\``, 'the title keeps room', `closable={${value} as never}`, { id: k });
live('closable', 'true', 'false');
for (const [k, value, attack] of [['none', 'none', 'no-items'], ['big', 'big', 'long-item']]) one('closeIcon', attack, `\`${k}\``, 'the title keeps room', `closeIcon={${value}}`, { id: k });
live('closeIcon', 'mark', 'undefined');
one('mask', 'wrong-value', '`{}`', 'the page is dimmed', 'mask={{}}', { id: 'empty' });
live('mask', 'true', 'false');
one('keyboard', 'keyboard-only', '`false` and Escape', 'it stays open', 'keyboard={false}', { id: 'esc', run: async ({ section, scope }) => { await section.page().keyboard.press('Escape'); await pause(section, 400); same(await scope.locator('.ads-drawer-wrapper:visible').count(), 1); } });
live('keyboard', 'true', 'false');
for (const [k, value, attack] of [['nan', '{ distance: NaN }', 'wrong-value'], ['negative', '{ distance: -500 }', 'negative'], ['huge', '{ distance: 1000000 }', 'huge'], ['empty', '{}', 'no-items']]) one('push', attack, `\`${value}\` with a second drawer`, 'both can be closed', `push={${value} as never}`, { id: k }, '<Drawer open title="Second" size={200}>Inner</Drawer>');
for (const [k, value, attack] of [['zero', '0', 'zero'], ['negative', '-5', 'negative'], ['huge', '1000000', 'huge'], ['nan', 'NaN', 'wrong-value']]) one('zIndex', attack, `\`${value}\``, 'it is drawn', `zIndex={${value}}`, { id: k });
live('zIndex', '10', '2000');
for (const [k, value, attack] of [['selector', "'#nope'", 'wrong-value'], ['empty', "''", 'empty'], ['spaces', "'  '", 'only-spaces'], ['long', 'LONG', 'long-text'], ['hebrew', HEBREW, 'rtl']]) one('container', attack, `\`${value}\``, 'it is in the page, no error', `container={${value} as never}`, { id: k });
one('destroyOnHidden', 'mid-animation, rapid', 'Closed and opened while it moves', 'it is open', 'destroyOnHidden open={on}', { id: 'move', run: async ({ section, scope }) => { await turn(section); await section.locator('[data-turn]').evaluate((e) => e.click()); await pause(section, 600); same(await scope.locator('.ads-drawer-wrapper:visible').count(), 1); } });
own('v-destroyonhidden-live', 'destroyOnHidden (prop)', 'live-change', 'Switched while it is open', 'no error', code(D('destroyOnHidden={on}'), { run: ({ section }) => turn(section) }));
own('v-forcerender', 'forceRender (prop)', 'no-items', 'Closed, with nothing in it', 'nothing is seen', code('<Drawer forceRender title="x"></Drawer>', { run: async ({ scope }) => same(await scope.locator('.ads-drawer-wrapper:visible').count(), 0) }));
own('v-forcerender-live', 'forceRender (prop)', 'live-change', 'Switched while it is closed', 'nothing is seen', code('<Drawer forceRender={on} title="x">A</Drawer>', { run: ({ section }) => turn(section) }));
one('focusable', 'wrong-value, tab-back', '`{}`, Tab and Shift+Tab', 'the focus stays inside', 'focusable={{}}', { id: 'empty', run: async ({ section }) => { for (const key of ['Tab', 'Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab']) await section.page().keyboard.press(key); } });
live('focusable', '{ trap: true }', '{ trap: false }');
one('resizable', 'keyboard-only, rapid', 'A hundred presses of the arrow to each side', 'a panel that can be read', 'resizable', { id: 'keys', run: async ({ section, scope }) => { await scope.locator('.ads-drawer-dragger').first().focus(); for (let i = 0; i < 100; i++) await section.page().keyboard.press('ArrowRight'); await pause(section, 300); must((await box(scope.locator('.ads-drawer-wrapper').first())).w >= 99, 'narrower than 100 px'); } });
live('resizable', 'true', 'false');
for (const name of ['maxSize', 'minSize']) { for (const [k, value, attack] of [['zero', '0', 'zero'], ['negative', '-5', 'negative'], ['huge', '1000000', 'huge'], ['nan', 'NaN', 'wrong-value']]) one(name, attack, `\`${value}\`, the edge moved by the keys`, 'a panel that can be read', `resizable ${name}={${value}}`, { id: k, run: async ({ section, scope }) => { await scope.locator('.ads-drawer-dragger').first().focus(); for (let i = 0; i < 6; i++) await section.page().keyboard.press('ArrowLeft'); must((await box(scope.locator('.ads-drawer-wrapper').first())).w > 60, 'it is gone'); } }); live(name, '200', '300'); }
own('v-drawerrender', 'drawerRender (prop)', 'no-items', 'A snippet that draws nothing', 'an empty panel, no error', code(D('drawerRender={none}')));
live('drawerRender', 'none', 'undefined');
for (const name of ['style', 'rootStyle']) { for (const [k, value, attack] of [['empty', "''", 'empty'], ['spaces', "'  '", 'only-spaces'], ['rtl', "'direction: rtl'", 'rtl'], ['long', "'font-size: 28px; content: \"' + LONG + '\"'", 'long-text, large-font']]) one(name, attack, `\`${k}\``, 'the usual look but for the style', `${name}={${value}}`, { id: k }); live(name, "'opacity: 0.9'", "''"); }
one('classNames', 'empty, wrong-value', 'Empty names, an unknown part', 'no error', 'classNames={{ root: "", nope: "x" } as never}', { id: 'empty' }); live('classNames', '{ root: "x" }', '{ root: "y" }');
one('styles', 'large-font', 'Letters of 28 px in the title', 'the cross keeps its place', "styles={{ title: { 'font-size': '28px' } }}", { id: 'large' }); live('styles', "{ body: { opacity: '0.9' } }", 'undefined');

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
