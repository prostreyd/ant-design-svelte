// The steps of the scenarios of Menu (cases.md), run by `npm run three-views:cases`. A step that finds something else
// than the scenario expects throws, and the report names it. The examples at rest were looked at in all ten views
// (blocks.md), so most scenarios run in the two or four that differ most.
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
const css = (locator, name) => locator.evaluate((one, key) => getComputedStyle(one)[key], name);
const texts = async (locator) => (await locator.allInnerTexts()).map((one) => one.trim());

const menus = (section) => section.locator('.ads-menu-root');
const row = (scope, name) => scope.locator('.ads-menu-item:visible').filter({ hasText: name }).first();
const popups = (scope) => scope.locator('.ads-menu-popup:visible');
const more = (section) => section.locator('.ads-menu-more-title:visible').first();
const chosen = (scope) => scope.locator('.ads-menu-item-selected:visible');

/** What must hold at any moment: every menu keeps to its place, its rows to the menu, an open popup to the screen. */
const sound = async (scope, selector) => {
  const faults = await scope.evaluate((where) => {
    const out = [];
    const seen = (one) => { const r = one.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(one).visibility !== 'hidden'; };
    if (document.documentElement.scrollWidth > innerWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    const lists = [...document.querySelectorAll(`${where} .ads-menu-root`), ...document.querySelectorAll('.ads-menu-popup .ads-menu')].filter(seen);
    for (const list of lists) {
      const r = list.getBoundingClientRect();
      const popup = list.closest('.ads-menu-popup');
      const collapsed = list.matches('.ads-menu-inline-collapsed');
      if (popup) {
        if (r.left < -1 || r.right > innerWidth + 1) out.push(`a popup is past the screen (${Math.round(r.left)} to ${Math.round(r.right)})`);
        if (r.top < -1 || r.bottom > innerHeight + 1) out.push('a popup is above or under the screen');
      } else {
        const parent = list.parentElement.getBoundingClientRect();
        if (r.right > parent.right + 1 || r.left < parent.left - 1) out.push('the menu is past its container');
      }
      if (list.scrollWidth > list.clientWidth + 1 && !collapsed) out.push(`the rows are ${list.scrollWidth} px wide in a menu of ${list.clientWidth}`);
      for (const item of list.querySelectorAll('.ads-menu-item, .ads-menu-group-title')) {
        if (!seen(item)) continue;
        const p = item.getBoundingClientRect();
        const name = item.textContent.trim().slice(0, 12);
        if (p.right > r.right + 1 || p.left < r.left - 1) out.push(`the row "${name}" is past the menu`);
        const range = document.createRange();
        if (item.matches('.ads-menu-group-title')) {
          range.selectNodeContents(item);
          const t = range.getBoundingClientRect();
          if (t.width && getComputedStyle(item).overflowX === 'visible' && (t.right > p.right + 1 || t.left < p.left - 1)) out.push(`the title "${name}" goes out`);
          continue;
        }
        for (const part of item.children) {
          if (collapsed && !part.matches('.ads-menu-item-icon')) continue;
          const q = part.getBoundingClientRect();
          if (q.width && (q.right > p.right + 1 || q.left < p.left - 1)) out.push(`${part.className.split(' ')[0]} is out of the row "${name}"`);
        }
        const content = item.querySelector(':scope > .ads-menu-item-content');
        if (content && !collapsed && content.textContent.trim() && content.getBoundingClientRect().width < 24 && content.scrollWidth > content.clientWidth) out.push(`no room for the label "${name}"`);
      }
    }
    return [...new Set(out)].slice(0, 6);
  }, selector);
  same(faults, []);
};

const LIVE = '[data-three-views-current] .demo-pre';
const look = (block, run = async () => {}, views = TWO) => ({
  block,
  views,
  run: async (context) => {
    const demo = context.section.locator('.demo-pre');
    await run({ ...context, demo });
    await pause(context.section);
    await sound(context.scope, LIVE);
  }
});

const svelte = (markup, script = '') => `<script lang="ts">
  import { Button, Menu, MenuDivider, MenuItem, MenuItemGroup, MenuSubMenu } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit in the menu of any phone and goes on, word after word';
  const WORD = 'W'.repeat(80);
  const ONE = [{ key: 'a', label: 'Alpha', icon: '✉' }, { key: 'b', label: 'Beta', icon: '▦', children: [{ key: 'b1', label: 'Beta one' }, { key: 'b2', label: 'Beta two' }] }, { key: 'c', label: 'Gamma' }];
${script}</script>

<div class="list">
${markup}
</div>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; box-sizing: border-box; width: 100%; max-width: 300px; padding: 8px; }
</style>`;
const value = (markup, script = '', run = async () => {}, views = VALUES) => ({
  code: svelte(markup, script),
  views,
  run: async (context) => {
    await run(context);
    await pause(context.section);
    await sound(context.scope, '#app');
  }
});
const M = (props = '', items = 'ONE') => `  <Menu aria-label="M" items={${items} as never} ${props} />`;
/** The same rows in the three modes, one of them open. */
const MODES = (items, props = '') => `${M(`mode="inline" openKeys={['s']} ${props}`, items)}\n${M(props, items)}\n${M(`mode="horizontal" ${props}`, items)}`;
const TURN = '  let on = $state(true);\n';
const BUTTON = '\n  <button type="button" data-turn onclick={() => (on = !on)}>turn</button>';
const press = async (section, times = 1) => {
  await section.locator('[data-turn]').evaluate((button, n) => { for (let i = 0; i < n; i++) button.click(); }, times);
  await pause(section);
};
const OUT = '\n  <pre data-out style="white-space: pre-wrap; overflow-wrap: anywhere; margin: 0">{out}</pre>';
const LET = "  let out = $state('');\n";
const out = async (section) => (await section.locator('[data-out]').innerText()).trim();
/** Opens a submenu that stands in a popup: the pointer over its title, or a press where that opens nothing. */
const open = async (scope, name) => {
  const title = row(scope, name);
  const shown = async () => (await title.getAttribute('aria-expanded')) === 'true';
  const why = (error) => { throw new Error(error.message.replace(/\s+/g, ' ').slice(0, 700)); };
  if (!(await shown())) await title.hover({ timeout: 3000, force: true }).catch(why);
  await pause(title, 400);
  if (!(await shown())) await title.click({ timeout: 3000, force: true }).catch(why);
  await pause(title, 400);
};
const focusFirst = async (section, n = 0) => {
  await menus(section).nth(n).locator('[tabindex="0"]').first().focus();
};

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const table = (names, name = 'api') => names.map((one) => `${one} (${name})`);

// ---- Every example ----
const EXAMPLES = {
  horizontal: [[...table(['items', 'mode', 'selectedKeys', 'overflowLabel']), ...table(['label', 'icon', 'disabled'], 'item'), ...table(['label', 'icon', 'children'], 'submenu'), ...table(['label', 'children'], 'group')], 2, async ({ demo, scope }) => {
    await more(demo).click();
    await pause(demo);
    must((await popups(scope).count()) > 0, 'the rest does not open');
    await sound(scope, LIVE);
  }],
  inline: [[...table(['openKeys', 'selectedKeys', 'inlineIndent']), ...table(['label', 'icon', 'children'], 'submenu')], 2, async ({ demo }) => {
    await row(demo, 'Navigation Two').click();
    await pause(demo, 500);
    await row(demo, 'Option 4').click();
    same((await texts(chosen(demo)))[0], 'Option 4');
  }],
  collapsed: [[...table(['inlineCollapsed', 'tooltip']), 'title (item)'], 3, async ({ demo, scope }) => {
    await demo.getByRole('button').first().click();
    await pause(demo, 600);
    near((await box(menus(demo).first())).w, 80);
    await menus(demo).first().locator('.ads-menu-item').nth(1).focus();
    await scope.keyboard.press('ArrowDown');
    await pause(demo, 500);
    must((await scope.locator('.ads-menu-tip:visible').count()) === 1, 'no tip for the item with focus');
  }],
  vertical: [[...table(['subMenuOpenDelay', 'subMenuCloseDelay', 'triggerSubMenuAction']), 'popupOffset (submenu)'], 2, async ({ demo, scope }) => {
    await open(demo, 'Navigation Two');
    await sound(scope, LIVE);
    await open(popups(scope).first(), 'Submenu');
    same(await popups(scope).count(), 2);
  }],
  theme: [[...table(['theme']), 'theme (submenu)', ...table(['danger', 'disabled'], 'item')], 3, async ({ demo, scope }) => {
    await open(demo, 'Navigation Three');
    must(await popups(scope).first().locator('.ads-menu-dark').count(), 'the popup is not dark');
  }],
  selection: [table(['multiple', 'selectable', 'selectedKeys']), 3, async ({ demo }) => {
    await menus(demo).nth(0).locator('.ads-menu-item').nth(1).click();
    await menus(demo).nth(1).locator('.ads-menu-item').nth(0).click();
    await menus(demo).nth(2).locator('.ads-menu-item').nth(2).click();
    same(await texts(chosen(menus(demo).nth(0))), ['Beta']);
    same(await texts(chosen(menus(demo).nth(1))), ['Gamma']);
    same(await chosen(menus(demo).nth(2)).count(), 0);
  }],
  control: [table(['openKeys']), 1, async ({ demo }) => {
    await row(demo, 'Navigation Two').click();
    await pause(demo, 500);
    same(await demo.locator('.ads-menu-sub-wrap[data-open]').count(), 1);
  }],
  items: [[...table(['label', 'icon', 'title', 'extra', 'disabled', 'danger', 'href'], 'item'), ...table(['label', 'children'], 'group'), 'dashed (divider)'], 1, async ({ demo }) => {
    await row(demo, 'Disabled').click({ force: true });
    same(await texts(chosen(demo).locator('.ads-menu-item-content')), ['Save']);
    await row(demo, 'Delete').click();
    same(await texts(chosen(demo).locator('.ads-menu-item-content')), ['Delete']);
  }],
  content: [[...table(['expandIcon', 'overflowedIndicator', 'overflowLabel']), 'label (submenu)', 'icon (item)'], 2, async ({ demo, scope }) => {
    await row(demo, 'Settings').click();
    await more(demo).click();
    await pause(demo);
    same(await popups(scope).count(), 1);
  }],
  switch: [table(['mode', 'theme']), 1, async ({ demo, scope }) => {
    for (let i = 0; i < 3; i++) {
      await demo.getByRole('button', { name: 'Change the mode' }).click();
      await pause(demo, 500);
      await sound(scope, LIVE);
    }
    await demo.getByRole('button', { name: 'Change the theme' }).click();
  }],
  force: [table(['forceSubMenuRender']), 2, async ({ demo, scope }) => {
    await open(demo, 'First');
    same(await popups(scope).count(), 1);
  }],
  semantic: [[...table(['classNames', 'styles', 'popupRender']), 'popupRender (submenu)'], 2, async ({ demo, scope }) => {
    await menus(demo).nth(1).locator('.ads-menu-item').nth(1).click({ force: true });
    await pause(demo);
    must((await popups(scope).innerText()).includes('sub: sub'), 'the wrapper is not drawn');
  }],
  keyboard: [[...table(['selectedKeys']), 'focus(options) (methods)'], 2, async ({ demo, scope }) => {
    await focusFirst(demo);
    await scope.keyboard.press('Home');
    await scope.keyboard.press('ArrowDown');
    await pause(demo);
    same(await popups(scope).count(), 1);
    await sound(scope, LIVE);
    await scope.keyboard.press('Escape');
    await pause(demo);
    same(await popups(scope).count(), 0);
  }],
  markup: [[...table(['MenuItem', 'MenuSubMenu', 'MenuItemGroup', 'MenuDivider'], 'markup'), 'openKeys (api)', 'children (api)'], 2, async ({ demo }) => {
    const before = await menus(demo).nth(1).locator('.ads-menu-item').count();
    await demo.getByRole('checkbox').first().click();
    await pause(demo);
    same(await menus(demo).nth(1).locator('.ads-menu-item').count(), before - 3);
  }]
};
for (const [block, [covers, count, use]] of Object.entries(EXAMPLES)) {
  const all = [block, ...covers];
  add(`${block}-1`, 'typical', all, 'Look at the example', `${count} menu(s), nothing cut or overlapping`, look(block, async ({ demo }) => same(await menus(demo).count(), count)));
  add(`${block}-2`, 'typical', all, 'Use the example as it is meant: press the rows, open what opens', 'the choice and what is open follow, everything is on the screen', look(block, use, PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site after the example was used', 'every part takes the colors of the other theme', look(block, async (c) => {
    await use(c);
    await c.scope.evaluate(() => { const root = document.documentElement; root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; });
  }));
  add(`${block}-4`, 'edge [rtl]', all, 'The example in `dir="rtl"`, used', 'the popups open to the other side and stay on the screen', look(block, async (c) => {
    await c.demo.evaluate((one) => one.setAttribute('dir', 'rtl'));
    await pause(c.demo);
    await use(c);
  }));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only, tab-back]', [block], 'Tab through the example in forced colors, the arrow keys in each menu, then back', 'each menu is one stop with an outline, the arrows move, the way back ends where it began', {
    ...look(block, async ({ demo, scope }) => {
      await scope.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
      const stops = [];
      for (let i = 0; i < (await menus(demo).count()); i++) {
        await focusFirst(demo, i);
        await scope.keyboard.press('Tab');
        await scope.keyboard.press('Shift+Tab');
        const at = () => scope.evaluate(() => { const one = document.activeElement; const s = getComputedStyle(one); return [one.closest('.ads-menu-root')?.getAttribute('aria-label') ?? one.tagName, s.outlineStyle]; });
        stops.push(await at());
        await scope.keyboard.press('End');
        must((await at())[1] !== 'none', 'no outline after End');
        await scope.keyboard.press('Home');
      }
      must(stops.every(([, outline]) => outline !== 'none'), `a stop has no outline: ${JSON.stringify(stops)}`);
      same(new Set(stops.map(([name]) => name)).size, stops.length);
    })
  });
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), used', 'nothing is cut or overlapping', look(block, async (c) => {
    const size = c.scope.viewportSize();
    await c.scope.setViewportSize({ width: Math.max(320, Math.round(size.width / 2)), height: size.height });
    await pause(c.demo);
    await use(c);
  }));
  add(`${block}-7`, 'edge [double-click, rapid]', [block], 'Every row of every menu pressed twice', 'no error, no row leaves its menu', look(block, async ({ demo, scope }) => {
    for (const menu of await menus(demo).all()) {
      const rows = menu.locator('.ads-menu-item:visible');
      const count = await rows.count();
      for (let i = 0; i < count; i++) {
        const one = rows.nth(i);
        if (!(await one.count()) || (await one.getAttribute('href')) !== null) continue;
        await one.evaluate((element) => { element.click(); element.click(); });
      }
    }
    await scope.keyboard.press('Escape');
  }));
}

// ---- Texts: each property with an empty text, spaces, a long one, a word, a right-to-left one ----
const TEXTS = (prop) => `[
    { key: '1', label: 'Label', ${prop}: '' }, { key: '2', label: 'Label', ${prop}: '   ' }, { key: '3', label: 'Label', ${prop}: LONG },
    { key: '4', label: 'Label', ${prop}: WORD }, { key: '5', label: 'Label', ${prop}: 'שלום עולם' }, { key: '6', label: 'Label', ${prop}: '👩‍👩‍👧' }]`;
for (const [prop, name] of [['label', 'the label ends with an ellipsis'], ['icon', 'the icon is cut and the label keeps room'], ['extra', 'the text at the end is cut and the label keeps room']]) {
  const items = TEXTS(prop).replaceAll("label: 'Label', label", 'label');
  own(`i-${prop}-texts`, `${prop} (item)`, 'empty, only-spaces, long-text, no-spaces, rtl, emoji', 'An empty text, spaces, a sentence, a word of 80 letters, Hebrew, an emoji, inline and vertical', name, value(`${M('mode="inline"', items)}\n${M('', items)}`));
  own(`i-${prop}-bar`, `${prop} (item)`, 'long-item, one-item', 'The long one alone in a bar', 'the bar shows it cut, or in the "…" item', value(M('mode="horizontal"', `[{ key: 'x', label: 'Label', ${prop}: LONG }]`.replace("label: 'Label', label", 'label'))));
}
own('i-title-texts', 'title (item)', 'empty, only-spaces, long-text, no-spaces, rtl', 'The tips of a collapsed menu with an empty text, spaces, a sentence, a word and Hebrew', 'a long tip wraps on the screen, an empty one is not an empty bubble', value(M('mode="inline" inlineCollapsed', "['', '   ', LONG, WORD, 'שלום עולם'].map((title, n) => ({ key: String(n), label: 'Row', icon: '✉', title }))"), '', async ({ section, scope }) => {
  const rows = section.locator('.ads-menu-item');
  for (let i = 0; i < 5; i++) {
    await rows.nth(i).focus();
    await scope.keyboard.press(i % 2 ? 'ArrowUp' : 'ArrowDown');
    await pause(section, 300);
    for (const tip of await scope.locator('.ads-menu-tip:visible').all()) {
      const r = await box(tip);
      must(r.x >= -1 && r.right <= scope.viewportSize().width + 1, `a tip is past the screen (${Math.round(r.right)})`);
      must((await tip.innerText()).trim() !== '', 'an empty tip');
      must(await tip.evaluate((one) => one.scrollWidth <= one.clientWidth + 1), 'the text goes out of the tip');
    }
  }
}));
own('i-title-live', 'title (item)', 'live-change, change-while-open', 'The title changes while the tip is shown', 'no error', value(M('mode="inline" inlineCollapsed', "[{ key: 'a', label: 'Row', icon: '✉', title: on ? 'One' : 'Two' }, { key: 'b', label: 'B' }]") + BUTTON, TURN, async ({ section, scope }) => { await section.locator('.ads-menu-item').nth(1).focus(); await scope.keyboard.press('ArrowUp'); await pause(section); await press(section); }));

// ---- Items ----
own('i-disabled', 'disabled (item)', 'disabled-mix, keyboard-only', 'Every row disabled but one, the arrow keys', 'the press does nothing, no error', value(M('onclick={(info) => (out += info.key)}', "[{ key: 'a', label: 'A', disabled: true }, { key: 'b', label: 'B' }, { key: 'c', label: 'C', disabled: true, danger: true }]") + OUT, LET, async ({ section, scope }) => {
  for (const name of ['A', 'C']) await row(section, name).click({ force: true });
  same(await out(section), '');
  await focusFirst(section);
  for (const key of ['ArrowDown', 'ArrowDown', 'Home', 'Enter']) await scope.keyboard.press(key);
}));
own('i-disabled-live', 'disabled (item)', 'live-change', 'Switched on while the row has focus', 'the focus stays in the menu', value(M('', "[{ key: 'a', label: 'A', disabled: !on }, { key: 'b', label: 'B' }]") + BUTTON, TURN, async ({ section, scope }) => { await focusFirst(section); await press(section); must(await scope.evaluate(() => document.activeElement.closest('.ads-menu')), 'the focus is lost'); }));
own('i-danger', 'danger (item)', 'disabled-mix, wrong-value', 'Danger with selected, disabled, a link, in the dark theme', 'each can be told apart', value(MODES("[{ key: 'a', label: 'A', danger: true }, { key: 'b', label: 'B', danger: true, disabled: true }, { key: 'c', label: 'C', danger: 'x', href: '#c' }]", "selectedKeys={['a']} theme=\"dark\"")));
own('i-danger-live', 'danger (item)', 'live-change', 'Switched', 'the color follows, the row does not move', value(M('', "[{ key: 'a', label: 'A', danger: on }]") + BUTTON, TURN, async ({ section }) => { const before = await box(row(section, 'A')); await press(section); near((await box(row(section, 'A'))).w, before.w); }));
own('i-href', 'href (item)', 'empty, disabled-mix', 'An empty address, a disabled link, a selected one', 'the disabled one has no address', value(M("selectedKeys={['c']}", "[{ key: 'a', label: 'A', href: '' }, { key: 'b', label: 'B', href: '#b', disabled: true }, { key: 'c', label: 'C', href: '#c' }]"), '', async ({ section }) => { same(await row(section, 'B').getAttribute('href'), null); same(await row(section, 'C').getAttribute('aria-current'), 'page'); }));
own('i-href-long', 'href (item)', 'long-item, keyboard-only', 'Enter on a link with a long label', 'the address changes, the row is cut', value(M('', "[{ key: 'a', label: LONG, href: '#gone' }]"), '', async ({ section, scope }) => { await focusFirst(section); await scope.keyboard.press('Enter'); await pause(section); must(await scope.evaluate(() => location.hash === '#gone'), 'the link does not work'); }));

// ---- The pointer on what is selected (B8) ----
add('selected-hover', 'typical', ['inline', 'selectedKeys (api)'], 'The pointer over the selected item, and the same pressed', 'the item keeps its text color and its fill, the title of its submenu its text color', {
  ...look('inline', async ({ demo, scope }) => {
    const item = chosen(menus(demo).first()).first();
    const title = menus(demo).first().locator('.ads-menu-submenu-selected').first();
    const paint = async (one) => [await css(one, 'color'), await css(one, 'backgroundColor')];
    await scope.mouse.move(0, 0);
    await pause(demo, 500);
    const [rest, titleRest] = [await paint(item), await paint(title)];
    must(rest[1] !== 'rgba(0, 0, 0, 0)', 'the selected item has no fill');
    await title.hover();
    await pause(demo, 500);
    same((await paint(title))[0], titleRest[0]);
    await item.hover();
    await pause(demo, 500);
    must(await item.evaluate((one) => one.matches(':hover')), 'the pointer is not on the item');
    same(await paint(item), rest);
    await scope.mouse.down();
    await pause(demo, 500);
    same(await paint(item), rest);
    await scope.mouse.up();
  }),
  views: ['1100-light', '1100-dark', '1440-light', '1440-dark']
});

// ---- Submenus, groups, dividers ----
const SUBS = (part) => `[{ key: 's', label: 'Sub', ${part} children: [{ key: 's1', label: 'One' }, { key: 's2', label: 'Two' }] }, { key: 'z', label: 'Last' }]`;
own('s-label-texts', 'label (submenu)', 'empty, only-spaces, long-text, no-spaces, rtl', 'An empty title, spaces, a sentence, a word, Hebrew, inline and vertical', 'the title is cut before its arrow', value(`${M('mode="inline"', 'items')}\n${M('', 'items')}`, "  const items = ['', '   ', LONG, WORD, 'שלום עולם'].map((label, n) => ({ key: String(n), label, children: [{ key: n + 'x', label: 'One' }] }));\n"));
own('s-label-bar', 'label (submenu)', 'long-item', 'A long title in a bar, and open', 'the popup stays on the screen', value(M('mode="horizontal"', "[{ key: 's', label: LONG, children: [{ key: 's1', label: LONG }] }]"), '', async ({ section, scope }) => { const first = section.locator('.ads-menu-item:visible').first(); if (await first.count()) await first.click(); await pause(section); await sound(scope, '#app'); }));
own('s-icon-texts', 'icon (submenu)', 'empty, only-spaces, long-text, rtl', 'An empty icon, spaces, a sentence, Hebrew', 'the icon is cut and the title keeps room', value(`${M('mode="inline"', 'items')}\n${M('mode="inline" inlineCollapsed', 'items')}`, "  const items = ['', '   ', LONG, 'שלום'].map((icon, n) => ({ key: String(n), label: 'Title', icon, children: [{ key: n + 'x', label: 'One' }] }));\n"));
own('s-icon-big', 'icon (submenu)', 'long-item', 'A picture of 200 px as the icon', 'the row keeps its height, the label keeps room', value(`  {#snippet big()}<svg width="200" height="200" viewBox="0 0 9 9"><rect width="9" height="9" /></svg>{/snippet}\n${M('mode="inline"', "[{ key: 's', label: 'Title', icon: big, children: [{ key: 'x', label: 'One' }] }]")}`));
own('s-children-many', 'children (submenu)', 'many-items, long-item', 'Sixty rows in a popup, long ones among them', 'the popup scrolls on the screen', value(M('', "[{ key: 's', label: 'Sub', children: Array.from({ length: 60 }, (_, n) => ({ key: 'n' + n, label: n % 7 ? 'Row ' + n : LONG })) }]"), '', async ({ scope }) => { await open(scope, 'Sub'); await sound(scope, '#app'); }, ['320-light']));
own('s-children-none', 'children (submenu)', 'no-items', 'No rows', 'no error, inline and in a popup', value(MODES("[{ key: 's', label: 'Sub', children: [] }, { key: 'z', label: 'Last' }]"), '', async ({ section }) => { await menus(section).nth(1).locator('.ads-menu-item').first().click(); await pause(section); }));
own('s-children-deep', 'children (submenu)', 'many-items, huge', 'Eight levels, all open, inline', 'the deepest label can be read or is cut', value(M("mode=\"inline\" openKeys={['0','1','2','3','4','5','6','7']}", '[deep(0)]'), "  type D = { key: string; label: string; children?: D[] };\n  const deep = (n: number): D => (n > 7 ? { key: 'end', label: 'The end ' + 100000 } : { key: String(n), label: 'Level ' + n, children: [deep(n + 1)] });\n"));
own('s-children-chain', 'children (submenu)', 'many-items, long-item', 'Four popups one in another', 'each is on the screen', value(M('', '[deep(0)]'), "  type D = { key: string; label: string; children?: D[] };\n  const deep = (n: number): D => (n > 3 ? { key: 'end', label: 'The end' } : { key: String(n), label: 'Level ' + n, children: [deep(n + 1), { key: 'x' + n, label: LONG }] });\n", async ({ scope }) => { for (let n = 0; n < 4; n++) await open(scope, `Level ${n}`); same(await popups(scope).count(), 4); await sound(scope, '#app'); }, ['320-light']));
own('s-disabled', 'disabled (submenu)', 'disabled-mix, keyboard-only', 'A disabled title, by a press and by keys', 'nothing opens', value(MODES(SUBS('disabled: true,'), '').replace("openKeys={['s']}", ''), '', async ({ section, scope }) => { for (let i = 0; i < 2; i++) await menus(section).nth(i).locator('.ads-menu-item').first().click({ force: true }); await menus(section).nth(1).locator('.ads-menu-item').first().focus(); await scope.keyboard.press('ArrowRight'); await pause(section); same(await popups(scope).count(), 0); }));
own('s-disabled-live', 'disabled (submenu)', 'change-while-open, live-change', 'Disabled while its popup is open', 'no error', value(M('', SUBS('disabled: !on,')) + BUTTON, TURN, async ({ section, scope }) => { await open(scope, 'Sub'); await press(section); }));
own('s-offset', 'popupOffset (submenu)', 'negative, zero', 'Moved by 24 px and by -24 and -8 px', 'the popup can still be seen', value(`${M('', SUBS('popupOffset: [24, 0],'))}\n${M('', SUBS('popupOffset: [-24, -8],'))}`, '', async ({ section, scope }) => { await menus(section).nth(0).locator('.ads-menu-item').first().dispatchEvent('click'); await pause(section); await sound(scope, '#app'); await scope.keyboard.press('Escape'); await pause(section); await menus(section).nth(1).locator('.ads-menu-item').first().dispatchEvent('click'); await pause(section); await sound(scope, '#app'); }));
own('s-offset-wrong', 'popupOffset (submenu)', 'wrong-value, zero', 'Not a number, zero', 'the popup is beside its title', value(M('', SUBS('popupOffset: [NaN, 0],')), '', async ({ section, scope }) => { await open(scope, 'Sub'); same(await popups(scope).count(), 1); const [p, m] = [await box(popups(scope).first()), await box(menus(section).first())]; must(p.bottom > m.y - 200 && p.y < m.bottom + 200, 'the popup is far from its title'); }));
own('s-theme', 'theme (submenu)', 'wrong-value', 'An unknown theme in the built site', 'the popup has readable colors', value(M('', SUBS("theme: 'x',")), '', async ({ scope }) => { await open(scope, 'Sub'); same(await popups(scope).count(), 1); }));
own('s-theme-live', 'theme (submenu)', 'change-while-open', 'Switched while the popup is open', 'the colors follow', value(M('', SUBS("theme: on ? 'dark' : 'light',")) + BUTTON, TURN, async ({ section, scope }) => { await open(scope, 'Sub'); await press(section); must(await popups(scope).locator('.ads-menu-light').count(), 'still dark'); }));
own('s-popup-render', 'popupRender (submenu)', 'long-text, long-item', 'A wrapper with a long text and a field', 'it stays on the screen', value(`  {#snippet wrap({ children }: { children: import('svelte').Snippet })}<div style="background: Canvas">{LONG} {LONG}{@render children()}</div>{/snippet}\n${M('', SUBS('popupRender: wrap,'))}`, '', async ({ scope }) => { await open(scope, 'Sub'); await sound(scope, '#app'); }, ['320-light']));
own('s-popup-render-none', 'popupRender (submenu)', 'no-items', 'A wrapper that draws nothing', 'no error', value(`  {#snippet none()}{/snippet}\n${M('', SUBS('popupRender: none,'))}`, '', async ({ scope }) => open(scope, 'Sub')));
own('g-label-texts', 'label (group)', 'empty, only-spaces, long-text, no-spaces, rtl', 'An empty title, spaces, a sentence, a word, Hebrew, inline and vertical', 'a long title is cut or wraps in the menu', value(`${M('mode="inline"', 'items')}\n${M('', 'items')}`, "  const items = ['', '   ', LONG, WORD, 'שלום עולם'].map((label, n) => ({ type: 'group', key: 'g' + n, label, children: [{ key: String(n), label: 'One' }] }));\n"));
own('g-label-bar', 'label (group)', 'long-item', 'Groups in a bar', 'the bar stays one line, the rest is in "…"', value(M('mode="horizontal"', "[{ type: 'group', label: LONG, children: [{ key: '1', label: 'One' }] }, { type: 'group', label: 'Two', children: [{ key: '2', label: 'Two' }] }]")));
own('g-children', 'children (group)', 'no-items, one-item', 'An empty group beside one with a row', 'no error', value(MODES("[{ type: 'group', label: 'Empty', children: [] }, { type: 'group', label: 'One', children: [{ key: '1', label: 'One' }] }]")));
own('g-children-long', 'children (group)', 'many-items, long-item', 'Thirty long rows', 'each is cut', value(M('mode="inline"', "[{ type: 'group', label: 'G', children: Array.from({ length: 30 }, (_, n) => ({ key: String(n), label: LONG })) }]")));
own('d-dashed', 'dashed (divider)', 'one-item, no-items', 'Dividers alone, first, last and together', 'each is a line', value(MODES("[{ type: 'divider' }, { type: 'divider', dashed: true }, { key: 'a', label: 'A' }, { type: 'divider', dashed: true }]")));
own('d-dashed-live', 'dashed (divider)', 'live-change', 'Switched', 'the row under it moves by a pixel at most', value(M('', "[{ key: 'a', label: 'A' }, { type: 'divider', key: 'd', dashed: on }, { key: 'b', label: 'B' }]") + BUTTON, TURN, async ({ section }) => { const before = (await box(row(section, 'B'))).y; await press(section); near((await box(row(section, 'B'))).y, before); }));

// ---- The menu ----
own('v-items-none', 'items (api)', 'no-items', 'No rows, in the three modes', 'no error, no height of a broken row', value(MODES('[]')));
own('v-items-same', 'items (api)', 'wrong-value, live-change', 'The rows are replaced while one has focus and a popup is open', 'no error, the new rows are shown', value(M('', "on ? ONE : [{ key: 'n', label: 'New' }]") + BUTTON, TURN, async ({ section, scope }) => { await open(scope, 'Beta'); await press(section); same(await texts(section.locator('.ads-menu-item')), ['New']); }));
own('v-items-many', 'items (api)', 'many-items', 'Two hundred rows, a bar of them', 'the bar keeps to one line and "…" holds the rest', value(M('mode="horizontal"', "Array.from({ length: 200 }, (_, n) => ({ key: String(n), label: 'Row ' + n }))"), '', async ({ section, scope }) => { await more(section).click(); await pause(section); await sound(scope, '#app'); }));
own('v-mode-wrong', 'mode (api)', 'wrong-value', 'An unknown mode in the built site', 'the vertical one', value(M('mode={"diagonal" as never}'), '', async ({ section }) => must(await section.locator('.ads-menu-vertical').count(), 'not vertical')));
own('v-mode-live', 'mode (api)', 'change-while-open, live-change', 'From vertical to inline and back while a popup is open', 'no popup is left behind', value(M('mode={on ? "vertical" : "inline"}') + BUTTON, TURN, async ({ section, scope }) => { await open(scope, 'Beta'); await press(section); same(await popups(scope).count(), 0); await press(section); }));
own('v-mode-row', 'mode (api)', 'long-item', 'A bar in a flex row beside a button, an inline menu in a column of 120 px', 'each keeps to its place', value(`  <div style="display: flex; gap: 8px"><Button>Menu</Button>${M('mode="horizontal" style="flex: auto"')}</div>\n  <div style="width: 120px">${M("mode=\"inline\" openKeys={['b']}")}</div>`));
own('v-theme-wrong', 'theme (api)', 'wrong-value', 'An unknown theme in the built site', 'the light one', value(M('theme={"x" as never}'), '', async ({ section }) => must(await section.locator('.ads-menu-light').count(), 'not light')));
own('v-theme-live', 'theme (api)', 'rapid, change-while-open', 'Switched five times while a popup is open', 'the popup follows', value(M('theme={on ? "light" : "dark"}') + BUTTON, TURN, async ({ section, scope }) => { await open(scope, 'Beta'); await press(section, 5); must(await popups(scope).locator('.ads-menu-dark').count(), 'the popup is not dark'); }));
own('v-selected', 'selectedKeys (api)', 'wrong-value, no-items', 'Unknown keys, an empty list, two keys without `multiple`', 'no error', value(`${M("selectedKeys={['nope']}")}\n${M('selectedKeys={[]}')}\n${M("mode=\"inline\" selectedKeys={['a', 'c']}")}`));
own('v-selected-deep', 'selectedKeys (api)', 'long-item, live-change', 'A chosen row in a closed submenu, then another', 'its title shows it', value(M("selectedKeys={on ? ['b1'] : ['c']}") + BUTTON, TURN, async ({ section }) => { same(await section.locator('.ads-menu-submenu-selected').count(), 1); await press(section); same(await section.locator('.ads-menu-submenu-selected').count(), 0); }));
own('v-open', 'openKeys (api)', 'wrong-value', 'Unknown keys, the key of a row that is no submenu', 'no error', value(`${M("mode=\"inline\" openKeys={['nope', 'a']}")}\n${M("openKeys={['nope', 'a']}")}`));
own('v-open-live', 'openKeys (api)', 'rapid, live-change, mid-animation', 'Closed and opened again in the middle of the movement', 'it ends open', value(M("mode=\"inline\" openKeys={on ? ['b'] : []}") + BUTTON, TURN, async ({ section }) => { await press(section, 3); await press(section); await pause(section, 500); same(await section.locator('.ads-menu-sub-wrap[data-open]').count(), 1); }));
own('v-multiple', 'multiple (api)', 'double-click, keyboard-only', 'Rows chosen by Space, one twice', 'two rows are chosen', value(M('multiple mode="inline"', "[{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }, { key: 'c', label: 'C' }]"), '', async ({ section, scope }) => { await focusFirst(section); for (const key of [' ', 'ArrowDown', ' ', ' ', 'ArrowDown', 'Enter']) await scope.keyboard.press(key); same(await texts(chosen(section)), ['A', 'C']); }));
own('v-multiple-live', 'multiple (api)', 'live-change', 'Switched off with two rows chosen', 'the next press leaves one', value(M('multiple={on} mode="inline"', "[{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }, { key: 'c', label: 'C' }]") + BUTTON, TURN, async ({ section }) => { await row(section, 'A').click(); await row(section, 'B').click(); await press(section); await row(section, 'C').click(); same(await texts(chosen(section)), ['C']); }));
own('v-selectable', 'selectable (api)', 'rapid, keyboard-only', '`false` with chosen keys, rows pressed quickly', 'nothing is chosen', value(M("selectable={false} selectedKeys={['a']}"), '', async ({ section, scope }) => { await row(section, 'Gamma').dblclick(); await focusFirst(section); await scope.keyboard.press('Enter'); same(await chosen(section).count(), 0); }));
own('v-selectable-live', 'selectable (api)', 'live-change', 'Switched off with a chosen row', 'the mark goes and comes back', value(M("selectable={on} selectedKeys={['a']}") + BUTTON, TURN, async ({ section }) => { await press(section); same(await chosen(section).count(), 0); await press(section); same(await chosen(section).count(), 1); }));
own('v-collapsed', 'inlineCollapsed (api)', 'long-item, no-items', 'Rows without icons, a group, a divider, long labels', 'a column of 80 px, one letter each', value(M('mode="inline" inlineCollapsed', "[{ key: 'a', label: LONG }, { type: 'divider' }, { type: 'group', label: 'G', children: [{ key: 'b', label: '👩‍👩‍👧 family' }] }, { key: 'c' }, { key: 'd', label: 'D', extra: LONG }]"), '', async ({ section }) => near((await box(menus(section).first())).w, 80)));
own('v-collapsed-rapid', 'inlineCollapsed (api)', 'rapid, mid-animation', 'Switched seven times with an open submenu', 'it ends collapsed and the submenu opens again with it', value(M("mode=\"inline\" inlineCollapsed={!on} openKeys={['b']}") + BUTTON, TURN, async ({ section }) => { await press(section, 7); await pause(section, 500); near((await box(menus(section).first())).w, 80); await press(section); await pause(section, 600); same(await section.locator('.ads-menu-sub-wrap[data-open]').count(), 1); }));
own('v-collapsed-mode', 'inlineCollapsed (api)', 'wrong-value', 'With a vertical and a horizontal menu', 'nothing collapses', value(`${M('inlineCollapsed')}\n${M('mode="horizontal" inlineCollapsed')}`, '', async ({ section }) => same(await section.locator('.ads-menu-inline-collapsed').count(), 0)));
own('v-indent', 'inlineIndent (api)', 'zero, negative, huge', '0, -50, 100000 and not a number', 'every label stays in the menu', value(['0', '-50', '100000', 'NaN'].map((n) => M(`mode="inline" openKeys={['b']} inlineIndent={${n}}`)).join('\n'), '', async ({ section }) => {
  for (const one of await section.locator('.ads-menu-item-content').all()) { const [c, m] = [await box(one), await one.evaluate((e) => { const r = e.closest('.ads-menu-root').getBoundingClientRect(); return { x: r.left, right: r.right }; })]; must(c.x >= m.x && c.x <= m.right - 24, 'a label is not in the menu'); }
}));
own('v-indent-live', 'inlineIndent (api)', 'live-change', 'Changed while a submenu is open', 'the rows follow', value(M("mode=\"inline\" openKeys={['b']} inlineIndent={on ? 24 : 8}") + BUTTON, TURN, async ({ section }) => { const before = (await box(row(section, 'Beta one').locator('.ads-menu-item-content'))).x; await press(section); await pause(section, 500); near((await box(row(section, 'Beta one').locator('.ads-menu-item-content'))).x, before - 32); }));
own('v-force', 'forceSubMenuRender (api)', 'many-items, one-item', 'Twenty submenus built at once', 'nothing is seen, the page is not longer', value(M('forceSubMenuRender', "Array.from({ length: 20 }, (_, n) => ({ key: 's' + n, label: 'S' + n, children: [{ key: 'r' + n, label: 'R' + n }] }))"), '', async ({ section, scope }) => {
  // The pointer stood where the menu appeared: what it opened closes first.
  await pause(section);
  same(await popups(scope).count(), 0);
}));
own('v-force-live', 'forceSubMenuRender (api)', 'live-change, change-while-open', 'Switched while a popup is open', 'it stays', value(M('forceSubMenuRender={on}') + BUTTON, TURN, async ({ section, scope }) => { await open(scope, 'Beta'); await press(section); same(await popups(scope).count(), 1); }));
own('v-indicator-texts', 'overflowedIndicator (api)', 'empty, only-spaces, long-text, rtl', 'An empty text, spaces, a sentence, Hebrew', 'the button of the rest is seen and stays in the bar', value(['""', '"   "', 'LONG', '"עוד"'].map((t) => M(`mode="horizontal" overflowedIndicator={${t}}`, "Array.from({ length: 9 }, (_, n) => ({ key: String(n), label: 'Row ' + n }))")).join('\n')));
own('v-indicator-live', 'overflowedIndicator (api)', 'live-change', 'Changed from short to long', 'fewer rows are shown, the bar keeps its width', value(M('mode="horizontal" overflowedIndicator={on ? "…" : "Everything else"}', "Array.from({ length: 9 }, (_, n) => ({ key: String(n), label: 'Row ' + n }))") + BUTTON, TURN, async ({ section }) => press(section)));
own('v-overflow-label', 'overflowLabel (api)', 'empty, only-spaces, long-text, rtl', 'An empty name, spaces, a sentence, Hebrew', 'the button always has a name', value(['""', '"   "', 'LONG', '"עוד"'].map((t) => M(`mode="horizontal" overflowLabel={${t}}`, "Array.from({ length: 9 }, (_, n) => ({ key: String(n), label: 'Row ' + n }))")).join('\n'), '', async ({ section }) => { for (const one of await section.locator('.ads-menu-more-title').all()) must(((await one.getAttribute('aria-label')) ?? '').trim(), 'the button has no name'); }));
own('v-overflow-label-live', 'overflowLabel (api)', 'live-change', 'Changed', 'the new name', value(M('mode="horizontal" overflowLabel={on ? "One" : "Two"}', "Array.from({ length: 9 }, (_, n) => ({ key: String(n), label: 'Row ' + n }))") + BUTTON, TURN, async ({ section }) => { await press(section); same(await more(section).getAttribute('aria-label'), 'Two'); }));
for (const [prop, short] of [['subMenuOpenDelay', 'open'], ['subMenuCloseDelay', 'close']]) {
  own(`v-${short}-delay`, `${prop} (api)`, 'zero, negative, huge', '0, -1 and 100000 seconds, opened by a press', 'a press opens at once, no error', value(['0', '-1', '100000'].map((n) => M(`${prop}={${n}} triggerSubMenuAction="click"`)).join('\n'), '', async ({ section, scope }) => {
    for (let i = 0; i < 3; i++) { await menus(section).nth(i).locator('.ads-menu-item').nth(1).click(); await pause(section); same(await popups(scope).count(), 1); await scope.keyboard.press('Escape'); await pause(section); same(await popups(scope).count(), 0); }
  }));
  own(`v-${short}-delay-wrong`, `${prop} (api)`, 'wrong-value, rapid', 'Not a number, the pointer in and out', 'no error, it opens and closes', value(M(`${prop}={NaN}`), '', async ({ section, scope }) => { await row(section, 'Beta').hover(); await pause(section); same(await popups(scope).count(), 1); await scope.mouse.move(2, 700); await pause(section, 700); same(await popups(scope).count(), 0); }, ['1440-dark']));
}
own('v-trigger', 'triggerSubMenuAction (api)', 'wrong-value', 'An unknown word in the built site', 'as with `hover`', value(M('triggerSubMenuAction={"x" as never}'), '', async ({ scope }) => { await open(scope, 'Beta'); same(await popups(scope).count(), 1); }));
own('v-trigger-click', 'triggerSubMenuAction (api)', 'double-click, rapid', '`click`, the title pressed twice', 'open and closed again', value(M('triggerSubMenuAction="click"'), '', async ({ section, scope }) => { await row(section, 'Beta').click(); await pause(section); await row(section, 'Beta').dispatchEvent('click'); await pause(section); same(await popups(scope).count(), 0); }));
own('v-expand', 'expandIcon (api)', 'long-text, long-item', 'A long text as the arrow', 'it is cut and the title keeps room', value(`  {#snippet arrow()}{LONG}{/snippet}\n${M('expandIcon={arrow} mode="inline"')}\n${M('expandIcon={arrow}')}`));
own('v-expand-none', 'expandIcon (api)', 'no-items, rapid', 'A snippet that draws nothing', 'the title still opens', value(`  {#snippet none()}{/snippet}\n${M('expandIcon={none} mode="inline"')}`, '', async ({ section }) => { await row(section, 'Beta').click(); await pause(section, 500); same(await section.locator('.ads-menu-sub-wrap[data-open]').count(), 1); }));
const TIP = async ({ section, scope }) => { await section.locator('.ads-menu-item').nth(1).focus(); await scope.keyboard.press('ArrowUp'); await pause(section, 600); };
own('v-tooltip', 'tooltip (api)', 'wrong-value, huge', 'Every side, a delay of 100000 s, an unknown side', 'the tip is on the screen or not shown', value(['{ placement: "left" }', '{ placement: "top" }', '{ mouseEnterDelay: 100000 }'].map((t) => M(`mode="inline" inlineCollapsed tooltip={${t}}`)).join('\n'), '', async (c) => { await TIP(c); for (const tip of await c.scope.locator('.ads-menu-tip:visible').all()) { const r = await box(tip); must(r.x >= -1, 'past the screen'); } }));
own('v-tooltip-live', 'tooltip (api)', 'change-while-open', '`false` while the tip is shown', 'it goes', value(M('mode="inline" inlineCollapsed tooltip={on ? undefined : false}') + BUTTON, TURN, async (c) => { await TIP(c); await press(c.section); same(await c.scope.locator('.ads-menu-tip:visible').count(), 0); }));
own('v-class-names', 'classNames (api)', 'empty, wrong-value', 'Empty names, an unknown part', 'no error', value(M('classNames={{ root: "", item: "", nope: "x" } as never}')));
own('v-class-names-live', 'classNames (api)', 'live-change', 'A class on and off', 'it follows', value(M('classNames={{ item: on ? "x" : "y" }}') + BUTTON, TURN, async ({ section }) => { await press(section); must(await section.locator('.ads-menu-item.y').count(), 'the class is not there'); }));
own('v-styles', 'styles (api)', 'large-font, long-item', 'Rows of 28 px letters, a padding of the root', 'nothing leaves the menu', value(`${M("mode=\"inline\" openKeys={['b']} styles={{ item: { 'font-size': '28px' }, root: { padding: '12px' } }}")}\n${M("styles={{ item: 'font-size: 28px' }}", '[{ key: "l", label: LONG }]')}`));
own('v-styles-live', 'styles (api)', 'live-change', 'Switched off', 'the look is the usual one again', value(M("styles={on ? { item: { opacity: '0.5' } } : undefined}") + BUTTON, TURN, async ({ section }) => { await press(section); same(await css(section.locator('.ads-menu-item').first(), 'opacity'), '1'); }));
own('v-popup-render', 'popupRender (api)', 'long-text, long-item', 'A wrapper of 900 px with a long text', 'the popup stays on the screen', value(`  {#snippet wrap({ children }: { children: import('svelte').Snippet })}<div style="background: Canvas; overflow-wrap: anywhere">{LONG} {WORD}{@render children()}</div>{/snippet}\n${M('popupRender={wrap}')}`, '', async ({ scope }) => { await open(scope, 'Beta'); await sound(scope, '#app'); }, ['320-light']));
own('v-popup-render-live', 'popupRender (api)', 'change-while-open', 'Taken away while the popup is open', 'the plain list is drawn', value(`  {#snippet wrap({ children }: { children: import('svelte').Snippet })}<div data-wrap>{@render children()}</div>{/snippet}\n${M('popupRender={on ? wrap : undefined}')}` + BUTTON, TURN, async ({ section, scope }) => { await open(scope, 'Beta'); await press(section); same(await scope.locator('[data-wrap]').count(), 0); same(await popups(scope).count(), 1); }));

// ---- Written as markup, the method ----
const W = (inner, props = 'mode="inline"') => `  <Menu aria-label="M" ${props}>\n${inner}\n  </Menu>`;
own('w-item', 'MenuItem (markup)', 'long-text, no-spaces, empty', 'A sentence, a word, nothing inside', 'the long ones are cut', value(W("<MenuItem key=\"a\">A very long text that does not fit in the menu of any phone and goes on and on</MenuItem><MenuItem key=\"b\">{WORD}</MenuItem><MenuItem key=\"c\" label=\"\" />")));
own('w-children', 'children (api)', 'no-items, one-item', 'Nothing, one entry', 'no error', value(W('') + W('<MenuItem key="a">A</MenuItem>')));
own('w-children-live', 'children (api)', 'live-change, many-items', 'From one entry to sixty', 'each is drawn', value(W('{#each { length: on ? 1 : 60 } as _, i (i)}<MenuItem key={String(i)}>Entry {i}</MenuItem>{/each}') + BUTTON, TURN, async ({ section }) => { await press(section); same(await section.locator('.ads-menu-item').count(), 60); }));
own('i-label-numbers', 'label (item)', 'zero, negative, huge', 'The numbers 0, -5 and 1000000', 'each is written', value(M('', "[{ key: 'a', label: 0 }, { key: 'b', label: -5 }, { key: 'c', label: 1000000 }]"), '', async ({ section }) => same(await texts(section.locator('.ads-menu-item')), ['0', '-5', '1000000'])));
own('i-extra-numbers', 'extra (item)', 'zero, negative, huge', 'The numbers 0, -5 and 1000000', 'each is at the end of its row', value(M('', "[{ key: 'a', label: 'A', extra: 0 }, { key: 'b', label: 'B', extra: -5 }, { key: 'c', label: 'C', extra: 1000000 }]")));
own('i-href-texts', 'href (item)', 'only-spaces, long-text, rtl', 'Spaces, a sentence, Hebrew as the address', 'the rows look the same', value(M('', "[{ key: 'a', label: 'A', href: '   ' }, { key: 'b', label: 'B', href: LONG }, { key: 'c', label: 'C', href: '#עוד' }]")));
own('s-label-numbers', 'label (submenu)', 'zero, negative, huge', 'The numbers 0, -5 and 1000000', 'each is written', value(M('', "[0, -5, 1000000].map((label, i) => ({ key: `s${i}`, label, children: [{ key: `c${i}`, label: 'One' }] }))")));
own('g-label-numbers', 'label (group)', 'zero, negative, huge', 'The numbers 0, -5 and 1000000', 'each is written', value(M('', "[0, -5, 1000000].map((label, i) => ({ type: 'group', key: `g${i}`, label, children: [{ key: `c${i}`, label: 'One' }] }))")));
add('s-disabled-typical', 'typical', ['disabled (submenu)'], 'A disabled title in a menu', 'it is gray and has its arrow', value(M('', SUBS('disabled: true,'))));
own('w-item-live', 'MenuItem (markup)', 'live-change, rapid', 'Added and taken away at the start seven times', 'the order is that of the markup', value(W('{#if !on}<MenuItem key="z">First</MenuItem>{/if}<MenuItem key="a">A</MenuItem><MenuItem key="b">B</MenuItem>') + BUTTON, TURN, async ({ section }) => { await press(section, 7); same(await texts(section.locator('.ads-menu-item')), ['First', 'A', 'B']); }));
own('w-sub', 'MenuSubMenu (markup)', 'no-items, long-item', 'Empty, and with a long title', 'no error, the title is cut', value(W('<MenuSubMenu key="a" label="Empty" /><MenuSubMenu key="b" label={LONG}><MenuItem key="c">C</MenuItem></MenuSubMenu>')));
own('w-sub-live', 'MenuSubMenu (markup)', 'change-while-open', 'Taken away while its popup is open', 'the popup goes with it', value(W('{#if on}<MenuSubMenu key="s" label="Sub"><MenuItem key="c">C</MenuItem></MenuSubMenu>{/if}<MenuItem key="a">A</MenuItem>', '') + BUTTON, TURN, async ({ section, scope }) => { await open(scope, 'Sub'); await press(section); same(await popups(scope).count(), 0); }));
own('w-group', 'MenuItemGroup (markup)', 'no-items, long-text', 'Empty, and with a long title', 'the title keeps to the menu', value(W("<MenuItemGroup label=\"Empty\" /><MenuItemGroup label={'W '.repeat(60)}><MenuItem key=\"a\">A</MenuItem></MenuItemGroup>")));
own('w-group-live', 'MenuItemGroup (markup)', 'live-change', 'The title changes', 'it follows', value(W('<MenuItemGroup label={on ? "One" : "Two"}><MenuItem key="a">A</MenuItem></MenuItemGroup>') + BUTTON, TURN, async ({ section }) => { await press(section); same(await texts(section.locator('.ads-menu-group-title')), ['Two']); }));
own('w-divider', 'MenuDivider (markup)', 'one-item, no-items', 'Alone in a menu', 'one line', value(W('<MenuDivider />'), '', async ({ section }) => same(await section.locator('.ads-menu-divider').count(), 1)));
own('w-divider-live', 'MenuDivider (markup)', 'live-change', 'Dashed and back', 'it follows', value(W('<MenuItem key="a">A</MenuItem><MenuDivider dashed={on} />') + BUTTON, TURN, async ({ section }) => { await press(section); same(await section.locator('.ads-menu-divider-dashed').count(), 0); }));
const FOCUS = (call) => `\n  <button type="button" data-do onclick={() => menu?.focus(${call})}>do</button>`;
const REF = '  let menu = $state<Menu>();\n';
const go = async (section) => { await section.locator('[data-do]').evaluate((one) => one.click()); await pause(section); };
own('m-focus', 'focus(options) (methods)', 'no-items', 'A menu without rows', 'no error', value(M('bind:this={menu}', '[]') + FOCUS(''), REF, async ({ section }) => go(section)));
own('m-focus-last', 'focus(options) (methods)', 'many-items, disabled-mix', 'The last of sixteen rows, the last one disabled', 'the row is on the screen with an outline', value(M('bind:this={menu}', "Array.from({ length: 16 }, (_, n) => ({ key: String(n), label: 'Row ' + n, disabled: n === 15 }))") + FOCUS("{ item: 'last' }"), REF, async ({ section, scope }) => { await go(section); const r = await box(scope.locator(':focus')); must(r.y >= -1 && r.bottom <= scope.viewportSize().height + 1, 'the row is not on the screen'); }));

/** In the playground the example stands in a frame, which has no keyboard, mouse or size of its own: those of the page are used. */
const withPage = (scope) => new Proxy(scope, {
  get: (target, key) => {
    const owner = ['keyboard', 'mouse', 'viewportSize', 'setViewportSize'].includes(key) && target[key] === undefined ? target.page() : target;
    const found = owner[key];
    return typeof found === 'function' ? found.bind(owner) : found;
  }
});
const paged = (one) => ({ ...one, run: (context) => one.run({ ...context, scope: withPage(context.scope) }) });

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, paged(step)]));
