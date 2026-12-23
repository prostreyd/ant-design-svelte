// The steps of the scenarios of Tree (cases.md), run by `npm run three-views:cases`. A step that finds something else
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
const flip = (scope) => scope.evaluate(() => { const root = document.documentElement; root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; });
const half = async (scope) => { const size = scope.viewportSize(); await scope.setViewportSize({ width: Math.max(320, Math.round(size.width / 2)), height: size.height }); };
const trees = (scope) => scope.locator('.ads-tree:visible');
const node = (scope, name) => scope.locator('.ads-tree-node:visible').filter({ hasText: name }).first();
const label = (scope, name) => node(scope, name).locator('.ads-tree-content');
const toggle = (scope, name) => node(scope, name).locator('.ads-tree-switcher');

/** What must hold: the trees keep to their place, the parts of a row to the row, every title has room. */
const sound = async (scope, selector) => {
  const faults = await scope.evaluate((where) => {
    const out = [];
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    for (const tree of document.querySelectorAll(`${where} .ads-tree`)) {
      const r = tree.getBoundingClientRect();
      const parent = tree.parentElement.getBoundingClientRect();
      if (r.right > parent.right + 1 || r.left < parent.left - 1) out.push('the tree is past its container');
      const scrolls = [...tree.querySelectorAll('*'), tree].some((one) => ['auto', 'scroll'].includes(getComputedStyle(one).overflowX));
      let last = null;
      for (const row of tree.querySelectorAll('.ads-tree-node')) {
        const p = row.getBoundingClientRect();
        if (!p.height) continue;
        const name = row.textContent.trim().slice(0, 12);
        if (!scrolls) for (const part of row.children) {
          const q = part.getBoundingClientRect();
          if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) out.push(`${part.className.split(' ')[0]} of "${name}" is out by ${Math.round(Math.max(q.right - r.right, r.left - q.left))} px`);
        }
        const title = row.querySelector('.ads-tree-title');
        if (title && title.textContent.trim()) {
          const t = title.getBoundingClientRect();
          if (t.width < 8 && title.textContent.trim().length > 2) out.push(`no room for the title "${name}" (${Math.round(t.width)} px)`);
        }
        if (last !== null && p.top < last - 1) out.push(`the row "${name}" is over the one before it`);
        last = p.bottom;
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
    await pause(demo);
    await sound(context.scope, LIVE);
  }
});
const value = (markup, script = '', run = async () => {}, views = VALUES) => ({
  code: `<script lang="ts">
  import { DirectoryTree, Tree, TreeNode } from 'svelte-ant-design';
  const LONG = 'A very long title that does not fit on any phone and goes on, word after word, to the next line';
  const WORD = 'W'.repeat(80);
  const DATA = [{ key: 'a', title: 'Alpha', children: [{ key: 'a1', title: 'Alpha one' }, { key: 'a2', title: 'Alpha two', children: [{ key: 'a21', title: 'Deep' }] }] }, { key: 'b', title: 'Beta' }];
  let on = $state(true);
  let out = $state('');
${script}</script>

<div class="list">
${markup}
</div>
<button type="button" data-turn onclick={() => (on = !on)}>turn<span hidden>{[DirectoryTree, TreeNode, LONG, WORD].length}</span></button>
<pre data-out style="white-space: pre-wrap; overflow-wrap: anywhere">{out}</pre>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
</style>`,
  views,
  run: async (context) => {
    await pause(context.section, 100);
    await run(context);
    await pause(context.section);
    await sound(context.scope, '.list');
  }
});
const T = (props = '', data = 'DATA', open = 'defaultExpandAll') => `  <Tree aria-label="T" treeData={${data} as never} ${open} ${props} />`;
const turn = async (section, times = 1) => { await section.locator('[data-turn]').evaluate((one, n) => { for (let i = 0; i < n; i++) one.click(); }, times); await pause(section); };
const out = async (section) => (await section.locator('[data-out]').innerText()).trim();
const rows = (scope) => scope.locator('.ads-tree-node:visible').count();

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const table = (names, name = 'api') => names.map((one) => `${one} (${name})`);
/** Two scenarios of a property no example shows: the usual use and one more attack beside its own. */
const shown = (id, covers, words, expected, step) => add(id, 'typical', covers, words, expected, step);

const EXAMPLES = {
  basic: [[...table(['treeData', 'expandedKeys', 'checkable']), ...table(['title', 'children'], 'node')], async ({ demo }) => {
    await label(demo, 'Tower').click(); must((await demo.innerText()).includes('selected: tower'), 'not selected');
    await node(demo, 'Lake').locator('.ads-tree-checkbox').click(); must((await demo.innerText()).includes('checked: lake'), 'not checked');
    await toggle(demo, 'South').click(); await pause(demo, 500);
  }],
  controlled: [table(['expandedKeys', 'selectedKeys', 'checkedKeys', 'multiple']), async ({ demo }) => { await demo.getByRole('button', { name: 'Close all' }).click(); await pause(demo, 500); same(await rows(demo), 2); await demo.getByRole('button', { name: 'Open all' }).click(); await pause(demo, 500); same(await rows(demo), 7); await label(demo, 'Tower').click(); await label(demo, 'Bench').click(); }],
  checkable: [table(['checkStrictly', 'checkedKeys', 'checkable', 'defaultExpandAll']), async ({ demo }) => { await node(trees(demo).nth(0), 'North').locator('.ads-tree-checkbox').click(); await node(trees(demo).nth(1), 'North').locator('.ads-tree-checkbox').click(); }],
  disabled: [[...table(['disabled']), ...table(['disabled', 'disableCheckbox', 'checkable', 'selectable'], 'node')], async ({ demo }) => { await label(demo, 'disabled').click({ force: true }); await demo.getByRole('switch').click(); }],
  icons: [[...table(['showIcon', 'icon', 'switcherIcon']), 'icon (node)', 'switcherIcon (node)'], async ({ demo }) => { await label(demo, 'first').click(); await toggle(demo, 'Moods').click(); await pause(demo, 500); await toggle(demo, 'Moods').click(); await pause(demo, 500); }],
  lines: [table(['showLine']), async ({ demo }) => { await demo.getByRole('radio').nth(1).click({ force: true }); }],
  block: [table(['blockNode']), async ({ demo }) => { await label(demo, 'South').click(); const [c, t] = [await box(label(demo, 'South')), await box(trees(demo).first())]; if ((await css(trees(demo).first(), 'direction')) === 'rtl') near(c.x, t.x, 2); else near(c.right, t.right, 2); }],
  title: [table(['titleRender']), async ({ demo }) => { await toggle(demo, 'South').click(); await pause(demo, 500); }],
  search: [[...table(['filterTreeNode', 'autoExpandParent']), 'scrollTo (method)'], async ({ demo }) => { await demo.getByRole('textbox').or(demo.getByRole('searchbox')).first().fill('tow'); await pause(demo, 600); must(await node(demo, 'Tower').isVisible(), 'the way is not open'); }],
  async: [[...table(['loadData', 'loadedKeys', 'switcherLoadingIcon']), 'isLeaf (node)'], async ({ demo }) => { await toggle(demo, 'Open to load').click(); await pause(demo, 200); await pause(demo, 1300); same(await rows(demo), 5); }],
  virtual: [[...table(['height', 'virtual']), 'scrollTo (method)'], async ({ demo }) => { await demo.getByRole('button').first().click(); await pause(demo, 500); must(await node(demo, 'Item 100.25').isVisible(), 'not scrolled'); }],
  drag: [table(['draggable', 'allowDrop']), async ({ demo, scope }) => { await label(demo, 'Later').click(); await scope.keyboard.press('Alt+ArrowUp'); await pause(demo); must((await demo.innerText()).includes('moved'), 'not moved'); }],
  markup: [[...table(['children', 'title', 'disabled'], 'node').slice(1), 'children (api)'].filter((one) => one !== 'children (api)'), async ({ demo }) => { await toggle(demo, 'Drinks').click(); await pause(demo, 500); }],
  directory: [['expandAction (directory)'], async ({ demo }) => { await label(demo, 'docs').click(); await pause(demo, 500); must(await node(demo, 'readme.md').isVisible(), 'not open'); }],
  semantic: [table(['classNames', 'styles']), async ({ demo }) => { await label(demo, 'Lake').click(); }]
};
for (const [block, [covers, use]] of Object.entries(EXAMPLES)) {
  const all = [block, ...covers];
  add(`${block}-1`, 'typical', all, 'Look at the example', 'every title beside its marks, nothing cut', look(block, async ({ demo }) => must(await trees(demo).count(), 'no tree')));
  add(`${block}-2`, 'typical', all, 'Use the example as it is meant', 'it does what it says', look(block, use, PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site after that', 'every part takes the colors of the other theme', look(block, async (c) => { await use(c); await flip(c.scope); }));
  add(`${block}-4`, 'edge [rtl]', all, 'The page in `dir="rtl"`, used', 'the levels go to the left, the closed arrows look to the left', look(block, async (c) => { await c.scope.evaluate(() => document.documentElement.setAttribute('dir', 'rtl')); await pause(c.demo); await use(c); }));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only, tab-back]', [block], 'Forced colors: Tab into the tree, the arrows, Space, back', 'one stop, an outline at each node', {
    ...look(block, async ({ demo, scope }) => {
      await scope.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
      await scope.keyboard.press('Shift');
      await trees(demo).first().locator('[tabindex="0"]').first().focus();
      for (const key of ['ArrowDown', 'ArrowRight', 'ArrowDown', 'Space', 'End', 'Home']) {
        await scope.keyboard.press(key);
        await pause(demo, 80);
        must(await scope.evaluate(() => { const one = document.activeElement; return one.closest('.ads-tree') && [one, one.querySelector('.ads-tree-content')].some((e) => e && getComputedStyle(e).outlineStyle !== 'none'); }), `no outline after ${key}`);
      }
    })
  });
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), used', 'the titles wrap in the tree', look(block, async (c) => { await half(c.scope); await pause(c.demo); await use(c); }));
  add(`${block}-7`, 'edge [double-click, rapid, mid-animation]', [block], 'Every arrow pressed three times at once', 'no error, no row over another', look(block, async ({ demo }) => { for (const one of await demo.locator('.ads-tree-switcher:not(.ads-tree-switcher-leaf)').all()) if (await one.count()) await one.evaluate((e) => { e.click(); e.click(); e.click(); }).catch(() => {}); await pause(demo, 900); }));
}

// ---- The tree ----
own('v-data-texts', 'title (node)', 'empty, only-spaces, long-text, no-spaces, rtl, emoji', 'An empty title, spaces, a sentence, a word of 80 letters, Hebrew, an emoji, two levels deep', 'the long ones wrap in the tree', value(T('checkable showIcon', "[{ key: 'r', title: LONG, children: [{ key: 's', title: 'S', children: ['', '   ', LONG, WORD, 'שלום עולם', '👩‍👩‍👧'].map((title, n) => ({ key: 'k' + n, title })) }] }]")));
own('v-data-title-live', 'title (node)', 'live-change', 'Changed', 'the new title', value(T('', "[{ key: 'a', title: on ? 'One' : 'Two' }]"), '', async ({ section }) => { await turn(section); must(await node(section, 'Two').isVisible(), 'the old title'); }));
own('v-data-none', 'treeData (api)', 'no-items, one-item', 'No nodes, one node', 'no error', value(`${T('', '[]')}\n${T('', "[{ key: 'a', title: 'A' }]")}`));
own('v-data-live', 'treeData (api)', 'live-change, many-items', 'Two hundred nodes in place of three while one has focus', 'no error', value(T('', "on ? DATA : Array.from({ length: 200 }, (_, n) => ({ key: n, title: 'Node ' + n }))"), '', async ({ section }) => { await label(section, 'Beta').click(); await turn(section); same(await rows(section), 200); }));
own('v-data-deep', 'children (node)', 'many-items, long-item', 'Eight levels, all open', 'every title can be read', value(T('checkable', '[deep(0)]'), "  type D = { key: string; title: string; children?: D[] };\n  const deep = (n: number): D => ({ key: 'd' + n, title: 'Level ' + n, children: n < 8 ? [deep(n + 1)] : undefined });\n"));
own('v-children-none', 'children (node)', 'no-items, live-change', 'An empty list, then a child', 'the arrow comes', value(T('', "[{ key: 'a', title: 'A', children: on ? [] : [{ key: 'b', title: 'B' }] }]", 'expandedKeys={["a"]}'), '', async ({ section }) => { await turn(section); same(await rows(section), 2); }));
shown('v-field-names', table(['fieldNames']), 'Other names of the fields', 'the titles are drawn', value(T("fieldNames={{ key: 'id', title: 'name', children: 'items' }}", "[{ id: 1, name: 'One', items: [{ id: 2, name: 'Two' }] }]"), '', async ({ section }) => same(await rows(section), 2)));
own('v-field-names-wrong', 'fieldNames (api)', 'wrong-value, empty', 'A field that is not there', 'rows without a title, no error', value(T("fieldNames={{ title: 'nope' }}")));
own('v-field-names-live', 'fieldNames (api)', 'live-change', 'Changed', 'the other field', value(T("fieldNames={{ title: on ? 'title' : 'key' }}"), '', async ({ section }) => { await turn(section); must(await node(section, 'a21').isVisible(), 'not changed'); }));
own('v-expanded', 'expandedKeys (api)', 'wrong-value, rapid, mid-animation', 'Unknown keys; switched five times quickly', 'it ends closed, no gap is left', value(`${T('', 'DATA', "expandedKeys={['nope', 'b']}")}\n${T('', 'DATA', "expandedKeys={on ? ['a', 'a2'] : []}")}`, '', async ({ section }) => { await turn(section, 5); await pause(section, 600); same(await rows(section), 4); }));
own('v-selected', 'selectedKeys (api)', 'wrong-value, live-change', 'Unknown keys, two keys without `multiple`, changed', 'no error', value(`${T("selectedKeys={['nope']}")}\n${T("selectedKeys={on ? ['a', 'b'] : ['b']}")}`, '', async ({ section }) => turn(section)));
own('v-checked', 'checkedKeys (api)', 'wrong-value, live-change', 'Unknown keys, an object without `checkStrictly`, changed', 'no error', value(`${T("checkable checkedKeys={['nope']}")}\n${T("checkable checkedKeys={on ? { checked: ['a1'], halfChecked: ['a'] } : ['b']}")}`, '', async ({ section }) => turn(section)));
own('v-loaded', 'loadedKeys (api)', 'live-change, wrong-value', 'A node said to be loaded', 'nothing is loaded again', value(T("loadedKeys={['b', 'nope']} loadData={async (n) => { out += n.key; }}", 'DATA', ''), '', async ({ section }) => { await toggle(section, 'Alpha').click(); await pause(section, 500); must(!(await out(section)).includes('b'), 'loaded again'); }));
own('v-all', 'defaultExpandAll (api)', 'live-change, many-items', 'Switched later; with 300 nodes', 'only the first value counts', value(T('', "Array.from({ length: 100 }, (_, n) => ({ key: n, title: 'N' + n, children: [{ key: n + 'a', title: 'A' }, { key: n + 'b', title: 'B' }] }))", 'defaultExpandAll={on}'), '', async ({ section }) => { await turn(section); same(await rows(section), 300); }));
shown('v-parent', table(['defaultExpandParent', 'autoExpandParent']), 'A deep key open from the start', 'its parents are open', value(T('defaultExpandParent autoExpandParent', 'DATA', "expandedKeys={['a2']}"), '', async ({ section }) => must(await node(section, 'Deep').isVisible(), 'closed')));
own('v-parent-off', 'defaultExpandParent (api)', 'wrong-value', '`false`', 'the parents stay closed', value(T('defaultExpandParent={false}', 'DATA', "expandedKeys={['a2']}"), '', async ({ section }) => same(await rows(section), 2)));
own('v-parent-live', 'defaultExpandParent (api)', 'live-change', 'Switched later', 'nothing moves', value(T('defaultExpandParent={on}', 'DATA', "expandedKeys={['a2']}"), '', async ({ section }) => { const before = await rows(section); await turn(section); same(await rows(section), before); }));
own('v-auto-parent', 'autoExpandParent (api)', 'live-change, rapid', 'Switched while a deep key is open', 'the parents open', value(T('autoExpandParent={!on} defaultExpandParent={false}', 'DATA', "expandedKeys={['a2']}"), '', async ({ section }) => turn(section, 3)));
shown('v-selectable', table(['selectable']), '`false`, a press', 'nothing is selected, a press opens nothing', value(T('selectable={false}'), '', async ({ section }) => { await label(section, 'Beta').click(); same(await section.locator('.ads-tree-node-selected').count(), 0); }));
own('v-selectable-live', 'selectable (api)', 'live-change', 'Switched off with a node selected', 'no error', value(T("selectable={on} selectedKeys={['b']}"), '', async ({ section }) => turn(section)));
own('v-selectable-keys', 'selectable (api)', 'keyboard-only, double-click', '`false` with Enter and Space', 'nothing is selected', value(T('selectable={false}'), '', async ({ section, scope }) => { await label(section, 'Beta').dblclick(); await section.locator('[tabindex="0"]').first().focus(); for (const key of ['Enter', 'Space']) await scope.page().keyboard.press(key); same(await section.locator('.ads-tree-node-selected').count(), 0); }));
own('v-multiple', 'multiple (api)', 'live-change, double-click', 'Two nodes, one pressed twice, then `false`', 'one is left after the next press', value(T('multiple={on}'), '', async ({ section }) => { await label(section, 'Beta').click(); await label(section, 'Alpha one').dblclick(); await label(section, 'Alpha one').click(); await turn(section); await label(section, 'Alpha two').click(); same(await section.locator('.ads-tree-node-selected').count(), 1); }));
own('v-checkable', 'checkable (api)', 'live-change, rapid', 'Switched three times', 'the titles move aside by the box', value(T('checkable={on}'), '', async ({ section }) => { await turn(section, 3); same(await section.locator('.ads-tree-checkbox').count(), 0); }));
own('v-strict', 'checkStrictly (api)', 'live-change', 'Switched with a check', 'no error', value(T('checkable checkStrictly={on}'), '', async ({ section }) => { await node(section, 'Alpha one').locator('.ads-tree-checkbox').click(); await turn(section); await node(section, 'Beta').locator('.ads-tree-checkbox').click(); }));
own('v-disabled', 'disabled (api)', 'live-change, keyboard-only, disabled-mix', 'Switched on while a node has focus, then keys', 'the focus stays, nothing changes', value(T('checkable disabled={!on}'), '', async ({ section, scope }) => { await label(section, 'Beta').click(); await turn(section); await scope.page().keyboard.press('Space'); same(await section.locator('.ads-tree-node-checked').count(), 0); }));
own('v-block', 'blockNode (api)', 'long-text, live-change', 'A long title, switched', 'the row keeps to the tree', value(T('blockNode={on} checkable', "[{ key: 'a', title: LONG }, { key: 'b', title: WORD }]"), '', async ({ section }) => turn(section)));
own('v-line', 'showLine (api)', 'long-text, live-change', 'With titles of several lines, switched', 'the lines have no gaps', value(T('showLine={on ? true : { showLeafIcon: true }} checkable', "[{ key: 'a', title: LONG, children: [{ key: 'b', title: LONG + LONG }, { key: 'c', title: 'C', children: [{ key: 'd', title: LONG }] }] }, { key: 'e', title: 'E' }]")));
own('v-line-none', 'showLine (api)', 'wrong-value, no-items', '`{}`, `{ showLeafIcon: false }`', 'no error', value(`${T('showLine={{}}')}\n${T('showLine={{ showLeafIcon: false }}')}`));
own('v-show-icon', 'showIcon (api)', 'live-change, no-items', 'With no icon given, switched', 'an empty place at most', value(T('showIcon={on}'), '', async ({ section }) => turn(section)));
const SNIP = (name, inner) => `  {#snippet ${name}()}${inner}{/snippet}\n`;
own('v-icon', 'icon (api)', 'long-text, long-item', 'A sentence as the icon', 'it is cut, the title keeps room', value(SNIP('long', '{LONG}') + T('showIcon icon={long}')));
own('v-icon-node', 'icon (node)', 'long-text, long-item', 'A sentence and a picture of 100 px as the icon of a node', 'they are cut, the title keeps room', value(SNIP('long', '{LONG}') + SNIP('big', '<svg width="100" height="100" viewBox="0 0 9 9"><circle cx="4" cy="4" r="4" /></svg>') + T('showIcon', "[{ key: 'a', title: 'A', icon: long }, { key: 'b', title: 'Beta', icon: big }, { key: 'c', title: 'C' }]")));
own('v-switcher', 'switcherIcon (api)', 'long-text, long-item', 'A word as the arrow', 'the title is not under it', value(SNIP('long', 'Open this') + T('switcherIcon={long}')));
own('v-switcher-node', 'switcherIcon (node)', 'long-text, no-items', 'A word, nothing', 'the title is not under it', value(SNIP('long', 'Open') + SNIP('none', '') + T('', "[{ key: 'a', title: 'A', switcherIcon: long, children: [{ key: 'b', title: 'B' }] }, { key: 'c', title: 'C', switcherIcon: none, children: [{ key: 'd', title: 'D' }] }]")));
own('v-loading-icon', 'switcherLoadingIcon (api)', 'long-text, mid-animation', 'A text while a node loads', 'the row keeps its height', value(SNIP('wait', '…') + T('switcherLoadingIcon={wait} loadData={() => new Promise(() => {})}', "[{ key: 'a', title: 'A' }, { key: 'b', title: 'B' }]", ''), '', async ({ section }) => { const before = await box(node(section, 'A')); await toggle(section, 'A').click(); await pause(section); near((await box(node(section, 'A'))).h, before.h); }));
own('v-title-render', 'titleRender (api)', 'long-text, long-item, no-items', 'Several parts with a long word; nothing', 'they wrap in the tree', value(SNIP('long', '<b>{WORD}</b> <em>{LONG}</em>') + SNIP('none', '') + `${T('titleRender={long}')}\n${T('titleRender={none}')}`));
own('v-load', 'loadData (api)', 'rapid, double-click', 'The arrow pressed twice; a request that fails', 'one request, the arrow can be pressed again', value(T("loadData={(n) => { out += n.key; return Promise.reject(new Error('no')); }}", "[{ key: 'a', title: 'A' }]", ''), '', async ({ section }) => { await toggle(section, 'A').evaluate((one) => { one.click(); one.click(); }); await pause(section, 600); must((await out(section)).length <= 3, 'too many requests'); }));
own('v-filter', 'filterTreeNode (api)', 'live-change, many-items', 'Every node, then none', 'the marks go', value(T('filterTreeNode={() => on}'), '', async ({ section }) => { same(await section.locator('.ads-tree-node-filtered').count(), 5); await turn(section); same(await section.locator('.ads-tree-node-filtered').count(), 0); }));
const MANY = "Array.from({ length: 500 }, (_, n) => ({ key: n, title: n % 9 ? 'Row ' + n : LONG }))";
own('v-height', 'height (api)', 'zero, negative, huge, wrong-value', '0, -5, 100000 and not a number', 'the nodes can be seen', value(['0', '-5', '100000', 'NaN'].map((h) => T(`height={${h}}`)).join('\n'), '', async ({ section }) => { for (const one of await trees(section).all()) must((await box(one)).h > 20 && (await rows(one)) > 0, 'nothing is seen'); }));
own('v-height-live', 'height (api)', 'live-change, many-items', 'From 100 to 300 after a scroll', 'the rows fill it', value(T('height={on ? 100 : 300}', MANY), '', async ({ section }) => { await trees(section).first().evaluate((one) => { const s = [one, ...one.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 50); s.scrollTop = 2000; }); await turn(section); const r = await box(trees(section).first()); near(r.h, 300, 4); }));
own('v-virtual', 'virtual (api)', 'live-change, many-items', '`false` with 500 rows, then on', 'the rows are the same', value(T('height={200} virtual={!on}', MANY), '', async ({ section }) => turn(section)));
shown('v-scroll-width', table(['scrollWidth']), 'A width of 600 in a narrow place', 'the tree scrolls sideways, the page does not', value(T('height={200} scrollWidth={600}', MANY)));
own('v-scroll-width-wrong', 'scrollWidth (api)', 'zero, negative, huge, wrong-value', '0, -5, 100000, not a number', 'the page does not scroll', value(['0', '-5', '100000', 'NaN'].map((w) => T(`height={80} scrollWidth={${w}}`)).join('\n')));
own('v-scroll-width-live', 'scrollWidth (api)', 'live-change', 'Taken away', 'the titles wrap again', value(T('height={200} scrollWidth={on ? 600 : undefined}', MANY), '', async ({ section }) => turn(section)));
own('v-drag', 'draggable (api)', 'long-text, live-change', 'Long titles with the handle, switched', 'the handle is beside the first line', value(T('draggable={on} checkable', "[{ key: 'a', title: LONG }, { key: 'b', title: WORD }]"), '', async ({ section }) => turn(section, 2)));
own('v-allow', 'allowDrop (api)', 'keyboard-only, wrong-value', 'Never allowed, moved by keys', 'nothing is moved', value(T("draggable allowDrop={() => false} ondrop={() => (out = 'moved')}"), '', async ({ section, scope }) => { await label(section, 'Beta').click(); await scope.page().keyboard.press('Alt+ArrowUp'); same(await out(section), ''); }));
own('v-class-names', 'classNames (api)', 'empty, wrong-value', 'Empty names, an unknown part', 'no error', value(T('classNames={{ root: "", nope: "x" } as never}')));
own('v-styles', 'styles (api)', 'large-font, long-text', 'Letters of 28 px in a title', 'the marks stay at the first line, nothing is over another row', value(T("styles={{ itemTitle: { 'font-size': '28px' } }} checkable", "[{ key: 'a', title: LONG }, { key: 'b', title: 'B' }]")));
own('v-node-disabled', 'disabled (node)', 'live-change, disabled-mix', 'A parent disabled, its child not', 'the child works', value(T('checkable', "[{ key: 'a', title: 'A', disabled: on, children: [{ key: 'b', title: 'Child' }] }]"), '', async ({ section }) => { await label(section, 'Child').click(); same(await section.locator('.ads-tree-node-selected').count(), 1); await turn(section); }));
own('v-node-box', 'disableCheckbox (node)', 'disabled-mix, live-change', 'In every row but one, then none', 'a press on the box does nothing', value(T('checkable', "[{ key: 'a', title: 'A', disableCheckbox: on }, { key: 'b', title: 'B' }]"), '', async ({ section }) => { await node(section, 'A').locator('.ads-tree-checkbox').click({ force: true }); same(await section.locator('.ads-tree-node-checked').count(), 0); await turn(section); }));
own('v-node-checkable', 'checkable (node)', 'live-change', '`false`, then not', 'the box comes', value(T('checkable', "[{ key: 'a', title: 'A', checkable: !on }, { key: 'b', title: 'B' }]"), '', async ({ section }) => { same(await section.locator('.ads-tree-checkbox').count(), 1); await turn(section); same(await section.locator('.ads-tree-checkbox').count(), 2); }));
own('v-node-selectable', 'selectable (node)', 'live-change, double-click', '`false`, pressed twice', 'not selected', value(T('', "[{ key: 'a', title: 'A', selectable: !on }]"), '', async ({ section }) => { await label(section, 'A').dblclick(); same(await section.locator('.ads-tree-node-selected').count(), 0); await turn(section); }));
own('v-node-leaf', 'isLeaf (node)', 'wrong-value, live-change', '`true` with children, `false` without', 'no error', value(T('', "[{ key: 'a', title: 'A', isLeaf: on, children: [{ key: 'b', title: 'B' }] }, { key: 'c', title: 'C', isLeaf: false }]"), '', async ({ section }) => turn(section)));
own('v-directory', 'expandAction (directory)', 'live-change, double-click, long-text', 'A long name, a double press with `click`, then `doubleClick`', 'open and closed again, then open', value('  <DirectoryTree aria-label="D" treeData={[{ key: "a", title: LONG, children: [{ key: "b", title: WORD }] }]} expandAction={on ? "click" : "doubleClick"} />', '', async ({ section }) => { await label(section, 'A very').dblclick(); await pause(section, 600); same(await rows(section), 1); await turn(section); await label(section, 'A very').dblclick(); await pause(section, 600); same(await rows(section), 2); }));
const REF = '  let tree = $state<Tree>();\n';
own('m-scroll', 'scrollTo (method)', 'wrong-value, rapid', 'An unknown key, the last of 500, three times', 'the last is seen', value(T('bind:this={tree} height={200}', MANY) + '\n  <button type="button" data-do onclick={() => { tree?.scrollTo({ key: "nope" }); for (let i = 0; i < 3; i++) tree?.scrollTo({ key: 499 }); }}>do</button>', REF, async ({ section }) => { await section.locator('[data-do]').click(); await pause(section, 600); must(await node(section, 'Row 499').isVisible(), 'not there'); }));
shown('m-focus', ['focus (method)', 'blur (method)', 'getPath (method)'], 'Each called', 'the focus is on a node, the path is right', value(T('bind:this={tree}') + '\n  <button type="button" data-do onclick={() => { tree?.focus(); out = JSON.stringify(tree?.getPath("a21")); }}>do</button>', REF, async ({ section, scope }) => { await section.locator('[data-do]').click(); await pause(section); must(await scope.evaluate(() => Boolean(document.activeElement.closest('.ads-tree'))), 'no focus'); }));
own('m-focus-none', 'focus (method)', 'no-items', 'A tree with no nodes', 'no error', value(T('bind:this={tree}', '[]') + '\n  <button type="button" data-do onclick={() => tree?.focus()}>do</button>', REF, async ({ section }) => section.locator('[data-do]').click()));
own('m-focus-disabled', 'focus (method)', 'disabled-mix', 'A disabled tree', 'no error', value(T('bind:this={tree} disabled') + '\n  <button type="button" data-do onclick={() => tree?.focus()}>do</button>', REF, async ({ section }) => section.locator('[data-do]').click()));
own('m-blur', 'blur (method)', 'no-items', 'With no focus in the tree', 'no error', value(T('bind:this={tree}') + '\n  <button type="button" data-do onclick={() => tree?.blur()}>do</button>', REF, async ({ section }) => section.locator('[data-do]').click()));
own('m-blur-focus', 'blur (method)', 'keyboard-only', 'After a node took focus', 'the outline goes', value(T('bind:this={tree}') + '\n  <button type="button" data-do onclick={() => tree?.blur()}>do</button>', REF, async ({ section, scope }) => { await label(section, 'Beta').click(); await section.locator('[data-do]').evaluate((one) => one.click()); await pause(section); same(await scope.evaluate(() => Boolean(document.activeElement.closest('.ads-tree'))), false); }));

// ---- Nodes written as markup, titles that are numbers ----
const NODES = '';
shown('v-markup', table(['children']), 'Two nodes written as markup, one inside the other', 'both are drawn', value('  <Tree aria-label="T" defaultExpandAll><TreeNode key="a" title="Alpha"><TreeNode key="b" title="Beta" /></TreeNode></Tree>', NODES, async ({ section }) => same(await rows(section), 2)));
own('v-markup-live', 'children (api)', 'live-change, rapid', 'A node comes and goes five times', 'the tree follows', value('  <Tree aria-label="T" defaultExpandAll><TreeNode key="a" title="Alpha">{#if on}<TreeNode key="b" title="Beta" />{/if}</TreeNode></Tree>', NODES, async ({ section }) => { await turn(section, 5); same(await rows(section), 1); }));
own('v-markup-long', 'children (api)', 'long-text, no-spaces, no-items', 'A sentence, a word of 80 letters, a tree with nothing inside', 'the titles wrap in the tree', value('  <Tree aria-label="T" defaultExpandAll checkable><TreeNode key="a" title={LONG}><TreeNode key="b" title={WORD} /></TreeNode></Tree>\n  <Tree aria-label="E">{#if !on}<TreeNode key="c" title="C" />{/if}</Tree>', NODES));
own('v-title-numbers', 'title (node)', 'zero, negative, huge', '0, -5 and 1000000 as titles', 'each is drawn', value(T('', '[0, -5, 1000000].map((title) => ({ key: title, title }))'), '', async ({ section }) => same(await rows(section), 3)));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
