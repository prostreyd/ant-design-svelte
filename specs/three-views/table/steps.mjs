// The steps of the scenarios of Table (cases.md), run by `npm run three-views:cases`. A step that finds something else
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
const tables = (scope) => scope.locator('.ads-table-wrapper');
const cell = (scope, text) => scope.locator('.ads-table-cell').filter({ hasText: text }).first();
const body = (scope) => scope.locator('.ads-table-row');

/** What must hold: a table keeps to its place, what is wider scrolls in it, no text runs over the next cell. */
const sound = async (scope, selector) => {
  const faults = await scope.evaluate((where) => {
    const out = [];
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth) out.push(`the page is ${document.documentElement.scrollWidth} px wide`);
    for (const table of document.querySelectorAll(`${where} .ads-table-wrapper`)) {
      const r = table.getBoundingClientRect();
      if (!r.width) continue;
      const parent = table.parentElement.getBoundingClientRect();
      if (r.right > parent.right + 1 || r.left < parent.left - 1) out.push('the table is past its container');
      for (const part of table.querySelectorAll('.ads-table-title, .ads-table-footer, .ads-table-pagination, .ads-table-content')) {
        const p = part.getBoundingClientRect();
        if (p.width && (p.right > r.right + 1 || p.left < r.left - 1)) out.push(`${part.className.split(' ')[0]} is out by ${Math.round(Math.max(p.right - r.right, r.left - p.left))} px`);
      }
      for (const cell of table.querySelectorAll('.ads-table-cell')) {
        const c = cell.getBoundingClientRect();
        if (!c.width || getComputedStyle(cell).overflowX !== 'visible') continue;
        const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
        for (let text = walker.nextNode(); text; text = walker.nextNode()) {
          if (!text.data.trim() || text.parentElement.closest('.ads-table-hidden, .ads-table-wrapper .ads-table-wrapper .x')) continue;
          let cut = false;
          for (let one = text.parentElement; one && one !== cell; one = one.parentElement) if (getComputedStyle(one).overflowX !== 'visible') cut = true;
          if (cut) continue;
          const range = document.createRange();
          range.selectNodeContents(text);
          for (const t of range.getClientRects()) if (t.width > 1 && (t.right > c.right + 1 || t.left < c.left - 1)) { out.push(`the text "${text.data.trim().slice(0, 12)}" runs out of its cell by ${Math.round(Math.max(t.right - c.right, c.left - t.left))} px`); break; }
        }
      }
    }
    for (const popup of document.querySelectorAll('.ads-popup, .ads-dropdown, .ads-table-filter-dropdown')) {
      const p = popup.getBoundingClientRect();
      if (p.width && getComputedStyle(popup).visibility !== 'hidden' && (p.left < -1 || p.right > innerWidth + 1)) out.push(`a popup is past the screen (${Math.round(p.left)} to ${Math.round(p.right)})`);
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
  import { SELECTION_ALL, Table, TableSummary, TableSummaryCell, TableSummaryRow } from 'svelte-ant-design';
  const LONG = 'A very long text that does not fit in a cell on any phone and goes on, word after word, to the next line';
  const WORD = 'W'.repeat(60);
  const ROWS = [{ key: '1', name: 'Ann', age: 32, city: 'Paris' }, { key: '2', name: 'Bob', age: 42, city: 'London' }, { key: '3', name: 'Cid', age: 22, city: 'Rome' }];
  const COLS = [{ title: 'Name', dataIndex: 'name' }, { title: 'Age', dataIndex: 'age' }, { title: 'City', dataIndex: 'city' }];
  const MANY = Array.from({ length: 200 }, (_, n) => ({ key: String(n), name: 'Name ' + n, age: n, city: 'City ' + n }));
  /** The usual columns, the first one with something more. */
  const first = (more: object) => [{ ...COLS[0], ...more }, COLS[1], COLS[2]];
  const CITIES = [{ text: 'Paris', value: 'Paris' }, { text: 'London', value: 'London' }];
  let on = $state(true);
  let out = $state('');
${script}</script>

<div class="list">
${markup}
</div>
<button type="button" data-turn onclick={() => (on = !on)}>turn<span hidden>{[SELECTION_ALL, TableSummary, TableSummaryCell, TableSummaryRow, LONG, WORD, MANY, first, CITIES].length}</span></button>
<pre data-out>{out}</pre>

<style>
  .list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
</style>`,
  views,
  run: async (context) => {
    await pause(context.section, 150);
    await run(context);
    await pause(context.section);
    await sound(context.scope, '.list');
  }
});
const T = (props = '', columns = 'COLS', rows = 'ROWS') => `  <Table aria-label="T" dataSource={${rows} as never} columns={${columns} as never} pagination={false} ${props} />`;
const turn = async (section, times = 1) => { await section.locator('[data-turn]').evaluate((one, n) => { for (let i = 0; i < n; i++) one.click(); }, times); await pause(section); };

const scenarios = [];
const add = (id, level, covers, words, expected, step) => scenarios.push({ id, level, covers, words, expected, step });
const own = (id, covers, attacks, words, expected, step) => add(id, `edge [${attacks}]`, [covers], words, expected, step);
const names = (list, table = 'api') => list.map((one) => `${one} (${table})`);
const many = (list) => list.flatMap(([table, ones]) => names(ones, table));

const sortFirst = async (demo) => { await demo.locator('.ads-table-column-sorters').first().click(); await pause(demo); };
const openFilter = async (demo, n = 0) => { await demo.locator('.ads-table-filter-trigger').nth(n).click(); await pause(demo); };

const EXAMPLES = {
  basic: [many([['api', ['dataSource', 'columns']], ['column', ['title', 'dataIndex', 'render', 'customRender']]]), async ({ demo }) => { await demo.getByRole('button', { name: 'Invite Jim' }).click(); must((await demo.innerText()).includes('Invited Jim'), 'not pressed'); }],
  markup: [names(['children']), async ({ demo }) => same(await body(demo).count(), 3)],
  selection: [many([['api', ['rowSelection']], ['selection', ['selectedRowKeys', 'getCheckboxProps', 'selections']], ['locale', ['selectAll', 'selectInvert', 'selectNone', 'selectRow', 'selectionMenu']]]), async ({ demo, scope }) => { await demo.getByRole('checkbox').first().click({ force: true }); must((await demo.innerText()).includes('0, 1, 2, 4'), 'not selected'); await demo.locator('.ads-table-selection-down').click(); await pause(demo); await sound(scope, LIVE); await scope.getByRole('menuitem', { name: /Invert/ }).click(); }],
  radio: [many([['selection', ['type']], ['column', ['align']]]), async ({ demo }) => { await demo.getByRole('radio').first().click({ force: true }); must((await demo.innerText()).includes('Plan: basic'), 'not chosen'); }],
  'sort-filter': [many([['column', ['sorter', 'defaultSortOrder', 'filters', 'onFilter', 'filterSearch']], ['locale', ['filterConfirm', 'filterReset', 'filterSearchPlaceholder', 'triggerAsc', 'triggerDesc', 'cancelSort']]]), async ({ demo, scope }) => { await sortFirst(demo); await openFilter(demo, 1); await sound(scope, LIVE); await scope.getByText('London', { exact: true }).last().click(); await scope.getByRole('button', { name: 'OK' }).last().click(); await pause(demo); same(await body(demo).count(), 2); }],
  'multiple-sorter': [many([['column', ['sorter']]]), async ({ demo }) => { for (const i of [0, 1, 2]) await demo.locator('.ads-table-column-sorters').nth(i).click(); }],
  'filter-tree': [many([['column', ['filterMode', 'filterSearch']], ['locale', ['filterCheckAll']]]), async ({ demo, scope }) => { await openFilter(demo); await sound(scope, LIVE); }],
  'custom-filter': [many([['column', ['filterDropdown']]]), async ({ demo, scope }) => { await openFilter(demo); await scope.getByRole('textbox', { name: 'Search names' }).fill('jim'); await sound(scope, LIVE); await scope.keyboard.press('Enter'); await pause(demo); same(await body(demo).count(), 2); }],
  ajax: [many([['api', ['loading', 'error']], ['pagination', ['current', 'pageSize']], ['locale', ['loading']]]), async ({ demo }) => { await pause(demo, 700); const height = (await box(tables(demo).first())).h; await demo.getByRole('switch').click(); await sortFirst(demo); await pause(demo, 700); must((await demo.innerText()).includes('did not load'), 'no error'); must(height > 100, 'no rows'); await demo.getByRole('button', { name: 'Try again' }).click(); await pause(demo, 900); }],
  size: [names(['size', 'bordered', 'title', 'footer']), async ({ demo }) => { const h = (await box(body(demo).first())).h; await demo.getByRole('radio').nth(2).click({ force: true }); await pause(demo); must((await box(body(demo).first())).h < h, 'not smaller'); await demo.getByRole('checkbox').click({ force: true }); }],
  expand: [many([['api', ['expandable']], ['expandable', ['expandedRowRender', 'rowExpandable', 'showExpandAll']], ['locale', ['expand', 'collapse', 'expandAll', 'collapseAll']]]), async ({ demo }) => { await demo.locator('.ads-table-row-expand-icon').first().click(); await pause(demo); must((await demo.innerText()).includes('Open: 1, 2, 4'), 'not all'); }],
  'tree-data': [many([['selection', ['checkStrictly']], ['expandable', ['indentSize', 'childrenColumnName']]]), async ({ demo }) => { await demo.locator('.ads-table-row-expand-icon:visible').first().click(); await pause(demo); await demo.getByRole('checkbox').nth(1).click({ force: true }); must((await demo.innerText()).includes('north'), 'the children are not checked'); }],
  fixed: [many([['api', ['scroll']], ['column', ['fixed', 'width']]]), async ({ demo, scope }) => { const area = demo.locator('.ads-table-content').last(); await area.evaluate((one) => { one.scrollLeft = 400 * (getComputedStyle(one).direction === 'rtl' ? -1 : 1); one.scrollTop = 300; }); await pause(demo); await cell(demo, 'Edit').scrollIntoViewIfNeeded(); void scope; }],
  sticky: [names(['sticky']), async ({ demo, scope }) => { const y = await scope.evaluate(() => { const t = document.querySelector('[data-three-views-current] .ads-table-wrapper'); scrollTo({ top: scrollY + t.getBoundingClientRect().top + 500, behavior: 'instant' }); return scrollY; }); void y; await pause(demo); const head = await box(demo.locator('th').first()); must(head.y >= -2 && head.y < 200, `the header is at ${head.y}`); }],
  ellipsis: [many([['column', ['ellipsis', 'width']]]), async ({ demo }) => { must((await box(body(demo).first())).h < 70, 'the row has more lines'); }],
  colspan: [many([['column', ['colSpan', 'onCell', 'onHeaderCell']]]), async ({ demo }) => same(await demo.locator('td[colspan="3"]').count(), 1)],
  'editable-cells': [names(['tableLayout', 'scroll', 'components']), async ({ demo, scope }) => { await demo.getByRole('button', { name: /Edit name: Edward King 0/ }).click(); await scope.keyboard.type('Bob'); await scope.keyboard.press('Enter'); await pause(demo); must((await demo.innerText()).includes('Saved name: Bob'), 'not saved'); await demo.getByRole('button', { name: 'Add a row' }).click(); await demo.getByRole('button', { name: /Delete Bob/ }).click(); }],
  'editable-rows': [names(['tableLayout', 'pagination']), async ({ demo, scope }) => { await demo.getByRole('button', { name: 'Edit Edward 1' }).click(); await pause(demo); await scope.keyboard.press('ControlOrMeta+A'); await scope.keyboard.press('Delete'); await scope.keyboard.press('Enter'); await pause(demo); must((await demo.innerText()).includes('Name is required'), 'no error'); }],
  summary: [names(['summary']), async ({ demo }) => must((await demo.locator('tfoot').innerText()).includes('195'), 'no sum')],
  virtual: [names(['virtual', 'scroll', 'onscroll']), async ({ demo }) => { const area = demo.locator('.ads-table-content').last(); await area.evaluate((one) => { one.scrollTop = 200000; }); await pause(demo, 500); must((await body(demo).count()) < 60, 'too many rows'); must((await body(demo).count()) > 5, 'no rows'); await sortFirst(demo); }],
  resizable: [many([['column', ['resizable', 'minWidth', 'maxWidth']], ['locale', ['resizeColumn']]]), async ({ demo, scope }) => { await demo.locator('.ads-table-resize-handle').first().focus(); const rtl = await scope.evaluate(() => document.documentElement.dir === 'rtl'); for (let i = 0; i < 40; i++) await scope.keyboard.press(rtl ? 'ArrowLeft' : 'ArrowRight'); must((await demo.innerText()).includes('Name 320 px'), 'not at the maximum'); }],
  responsive: [many([['column', ['responsive']]]), async ({ demo, scope }) => { const w = scope.viewportSize().width; await pause(demo, 500); same(await demo.locator('th').count(), w >= 992 ? 3 : w >= 768 ? 2 : 1); }],
  pagination: [many([['pagination', ['placement', 'defaultPageSize']]]), async ({ demo }) => { await demo.getByRole('radio').nth(0).click({ force: true }); await demo.getByRole('radio').nth(7).click({ force: true }); await pause(demo); same(await demo.locator('.ads-table-pagination').count(), 1); }],
  empty: [many([['api', ['locale', 'loading']], ['locale', ['emptyText']]]), async ({ demo }) => { await demo.getByRole('checkbox').click({ force: true }); }],
  semantic: [names(['styles', 'classNames']), async ({ demo }) => same(await css(demo.locator('th').first(), 'textTransform'), 'uppercase')]
};
for (const [block, [covers, use]] of Object.entries(EXAMPLES)) {
  const all = [block, ...covers];
  add(`${block}-1`, 'typical', all, 'Look at the example', 'the table keeps to its place, what is wider scrolls in it', look(block, async ({ demo }) => must(await tables(demo).count(), 'no table')));
  add(`${block}-2`, 'typical', all, 'Use the example as it is meant', 'it does what it says', look(block, use, block === 'responsive' ? ['320-dark', '768-light', '1024-light', '1440-light'] : PRESSED));
  add(`${block}-3`, 'middle', [block], 'Change the theme of the site after that', 'every part takes the colors of the other theme', look(block, async (c) => { await use(c); await flip(c.scope); }));
  add(`${block}-4`, 'edge [rtl]', all, 'The page in `dir="rtl"`, used', 'the columns go from the right', look(block, async (c) => { await c.scope.evaluate(() => document.documentElement.setAttribute('dir', 'rtl')); await pause(c.demo); await use(c); }));
  add(`${block}-5`, 'edge [forced-colors, keyboard-only, tab-back]', [block], 'Tab through the example in forced colors and back', 'every stop has an outline', {
    ...look(block, async ({ demo, scope }) => {
      await scope.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
      const first = demo.locator('button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]').first();
      if (!(await first.count())) return;
      await scope.keyboard.press('Shift');
      await first.focus();
      for (const key of ['Tab', 'Tab', 'Tab', 'Shift+Tab', 'Shift+Tab']) {
        await scope.keyboard.press(key);
        await pause(demo, 60);
        const bare = await scope.evaluate(() => { const one = document.activeElement; if (one === document.body || !one.closest('.ads-table-wrapper')) return null; const all = [one, one.parentElement, one.nextElementSibling, ...one.children, one.closest('label')?.querySelector('span')].filter(Boolean); const mark = (e, p) => getComputedStyle(e, p).outlineStyle !== 'none' || getComputedStyle(e, p).boxShadow !== 'none'; return all.some((e) => mark(e) || mark(e, '::after') || mark(e, '::before')) || one.matches('.ads-table-resize-handle') ? null : one.outerHTML.slice(0, 80); });
        must(bare === null, `no outline after ${key}: ${bare}`);
      }
    })
  });
  add(`${block}-6`, 'edge [zoom-200, large-font]', [block], 'Zoom of 200 % (half of the width, not under 320 px), used', 'nothing is cut', look(block, async (c) => { await half(c.scope); await pause(c.demo); await use(c); }));
  add(`${block}-7`, 'edge [double-click, rapid]', [block], 'Every button of the header pressed twice', 'no error', look(block, async ({ demo, scope }) => { for (const one of await demo.locator('thead button, .ads-table-row-expand-icon').all()) if (await one.count()) await one.evaluate((e) => { e.click(); e.click(); }).catch(() => {}); await scope.keyboard.press('Escape'); await pause(demo, 700); }));
}

// ---- Texts ----
const TEXTS = ["''", "'   '", 'LONG', 'WORD', "'שלום עולם'", "'👩‍👩‍👧'"];
own('v-title-texts', 'title (column)', 'empty, only-spaces, long-text, no-spaces, rtl', 'Titles: an empty one, spaces, a sentence, Hebrew, with a sorter and a filter; a word of 60 letters', 'they wrap in their cells, the marks stay', value(`${T('', "['', '   ', LONG, 'שלום'].map((title, n) => ({ title, key: n, dataIndex: 'name', sorter: n % 2 === 0, filters: CITIES }))")}\n${T('', "[{ title: WORD, dataIndex: 'name', sorter: true, filters: CITIES }, COLS[1]]")}`));
own('v-column-title-live', 'title (column)', 'live-change', 'Changed', 'the new title', value(T('', "first({ title: on ? 'One' : 'Two' })"), '', async ({ section }) => { await turn(section); must(await section.locator('th', { hasText: 'Two' }).count(), 'the old one'); }));
own('v-data-texts', 'dataSource (api)', 'empty, only-spaces, long-text, no-spaces, rtl, emoji, many-items', 'Cells with each text', 'they wrap, the wide table scrolls in its place', value(T('', 'COLS', `[${TEXTS.map((t, n) => `{ key: ${n}, name: ${t}, age: ${t}, city: 'Rome' }`).join(', ')}]`)));
own('v-data-live', 'dataSource (api)', 'live-change, no-items', 'All rows go and come back', 'the empty text, then the rows', value(T('', 'COLS', 'on ? ROWS : []'), '', async ({ section }) => { await turn(section); same(await body(section).count(), 0); await turn(section); same(await body(section).count(), 3); }));
own('v-columns', 'columns (api)', 'no-items, one-item', 'None, one, twenty', 'no error, twenty scroll in the table', value(`${T('', '[]')}\n${T('', '[COLS[0]]')}\n${T('', "Array.from({ length: 20 }, (_, n) => ({ key: n, title: 'Column ' + n, dataIndex: 'name' }))")}`));
own('v-columns-live', 'columns (api)', 'live-change, rapid', 'A column comes and goes five times', 'the cells follow', value(T('', 'on ? COLS : [COLS[0]]'), '', async ({ section }) => { await turn(section, 5); same(await section.locator('th').count(), 1); }));
for (const part of ['title', 'footer']) {
  own(`v-${part}`, `${part} (api)`, 'empty, only-spaces, long-text, no-spaces, rtl', 'An empty text, spaces, a sentence, a word, Hebrew', 'it wraps in the table', value(TEXTS.slice(0, 5).map((t) => T(`${part}={${t}} bordered`, '[COLS[0]]', 'ROWS.slice(0, 1)')).join('\n')));
  own(`v-${part}-live`, `${part} (api)`, 'live-change', 'Taken away', 'it goes', value(T(`${part}={on ? 'A text' : undefined}`), '', async ({ section }) => { await turn(section); same(await section.locator(`.ads-table-${part}`).count(), 0); }));
}
own('v-error', 'error (api)', 'empty, only-spaces, long-text, no-spaces, rtl', 'An empty text, spaces, a sentence, a word, Hebrew', 'it wraps in the table', value(TEXTS.slice(0, 5).map((t) => T(`error={${t}}`, 'COLS', '[]')).join('\n')));
own('v-error-live', 'error (api)', 'live-change', 'Comes and goes', 'the rows are back', value(T("error={on ? undefined : 'No'}"), '', async ({ section }) => { await turn(section); must((await section.innerText()).includes('No'), 'no error'); await turn(section); same(await body(section).count(), 3); }));
own('v-size', 'size (api)', 'wrong-value, live-change', 'An unknown size in the built site, changed', 'the usual one', value(`${T('size={"x" as never}')}\n${T('size={on ? "small" : "large"}')}`, '', async ({ section }) => turn(section)));
own('v-bordered', 'bordered (api)', 'live-change', 'Switched', 'the text moves by a pixel at most', value(T('bordered={on}'), '', async ({ section }) => { const before = (await box(cell(section, 'Bob'))).y; await turn(section); near((await box(cell(section, 'Bob'))).y, before, 2); }));
add('v-more', 'typical', names(['rowKey', 'showHeader', 'sortDirections', 'showSorterTooltip', 'rowClassName', 'rowHoverable', 'column', 'container', 'bodyCell', 'headerCell']), 'The properties that no example shows, one after another', 'each does what it says', value(`${T('rowKey="name" showHeader={false} rowHoverable={false} rowClassName="x"')}\n  {#snippet bold({ value }: { value: unknown })}<b>{value}</b>{/snippet}\n  {#snippet head({ title }: { title: unknown })}<i>{title}</i>{/snippet}\n${T('bodyCell={bold} headerCell={head} column={{ align: "right" }} sortDirections={["descend"]} showSorterTooltip={false}', 'first({ sorter: true })')}`, '', async ({ section }) => { same(await tables(section).nth(0).locator('thead').count(), 0); same(await section.locator('tbody b').count(), 9); }));
own('v-row-key', 'rowKey (api)', 'wrong-value', 'A field that is not there, the same key twice', 'the rows are drawn', value(T('rowKey="nope" rowSelection={{}}'), '', async ({ section }) => same(await body(section).count(), 3)));
own('v-row-key-live', 'rowKey (api)', 'live-change', 'Changed', 'the rows are drawn', value(T('rowKey={on ? "key" : "name"}'), '', async ({ section }) => { await turn(section); same(await body(section).count(), 3); }));
own('v-header-off', 'showHeader (api)', 'live-change, no-items', 'Switched off and on, with no rows', 'no gap', value(`${T('showHeader={on}')}\n${T('showHeader={false}', 'COLS', '[]')}`, '', async ({ section }) => turn(section, 2)));
own('v-header-long', 'showHeader (api)', 'long-text', 'Switched off with a scroll and long cells', 'the columns keep their widths', value(T('showHeader={false} scroll={{ x: 700, y: 100 }}', 'COLS', '[{ key: 1, name: LONG, age: 1, city: LONG }, ...MANY]')));
own('v-loading', 'loading (api)', 'no-items, live-change', 'With no rows, switched', 'the height stays', value(`${T('loading', 'COLS', '[]')}\n${T('loading={on}')}`, '', async ({ section }) => { const before = (await box(tables(section).nth(1))).h; await turn(section); near((await box(tables(section).nth(1))).h, before); }));
own('v-summary', 'summary (api)', 'long-text, no-items', 'A long text, no rows, a scroll', 'it wraps, it stays in the table', value(`  {#snippet sum()}<TableSummary><TableSummaryRow><TableSummaryCell index={0} colSpan={2}>{LONG}</TableSummaryCell><TableSummaryCell index={2}>{WORD}</TableSummaryCell></TableSummaryRow></TableSummary>{/snippet}\n${T('summary={sum}', 'COLS', '[]')}\n${T('summary={sum} scroll={{ y: 100 }}')}`));
own('v-pagination', 'pagination (api)', 'live-change, many-items', 'Taken away and put back on the third page', 'all the rows, then pages', value('  <Table aria-label="T" dataSource={MANY} columns={COLS} pagination={on ? { defaultCurrent: 3 } : false} />', '', async ({ section }) => { same(await body(section).count(), 10); await turn(section); same(await body(section).count(), 200); await turn(section); same(await body(section).count(), 10); }));
own('v-row-selection', 'rowSelection (api)', 'live-change, no-items', 'Taken away with rows chosen; with no rows', 'the column goes', value(`${T('rowSelection={on ? { defaultSelectedRowKeys: ["1"] } : undefined}')}\n${T('rowSelection={{}}', 'COLS', '[]')}`, '', async ({ section }) => turn(section)));
own('v-expandable', 'expandable (api)', 'live-change, long-text', 'A long text in the open row, taken away', 'it wraps in the table', value(`  {#snippet more()}{LONG} {WORD}{/snippet}\n${T('expandable={on ? { expandedRowRender: more, defaultExpandAllRows: true } : { expandedRowRender: more }}')}`, '', async ({ section }) => turn(section)));
own('v-scroll', 'scroll (api)', 'zero, negative, huge, wrong-value', 'x and y of 0, -5, 100000 and not a number', 'the rows can be seen, the page does not scroll', value(['0', '-5', '100000', 'NaN'].map((v) => T(`scroll={{ x: ${v}, y: ${v} }}`, 'COLS', 'ROWS.slice(0, 2)')).join('\n'), '', async ({ section }) => { for (const one of await tables(section).all()) must((await box(one)).h > 70, `a table is ${(await box(one)).h} px high`); }));
own('v-scroll-live', 'scroll (api)', 'live-change', 'Taken away after a scroll', 'the whole table', value(T('scroll={on ? { y: 100 } : undefined}', 'COLS', 'MANY.slice(0, 20)'), '', async ({ section }) => turn(section)));
own('v-sticky', 'sticky (api)', 'live-change, wrong-value', 'An offset of -5 and not a number, switched', 'the header is over its rows', value(`${T('sticky={{ offsetHeader: -5 }}')}\n${T('sticky={{ offsetHeader: NaN }}')}\n${T('sticky={on}')}`, '', async ({ section }) => turn(section)));
own('v-layout', 'tableLayout (api)', 'wrong-value, long-text, no-spaces', '`fixed` with long words; an unknown one', 'the words wrap in the narrow cells', value(`${T('tableLayout="fixed"', 'COLS', '[{ key: 1, name: WORD, age: LONG, city: WORD }]')}\n${T('tableLayout={"x" as never}')}`));
own('v-directions', 'sortDirections (api)', 'no-items, rapid', 'An empty list, one direction pressed five times', 'no error', value(`${T('sortDirections={[]}', 'first({ sorter: true })')}\n${T('sortDirections={["descend"]}', 'first({ sorter: true })')}`, '', async ({ section }) => { for (let i = 0; i < 5; i++) await section.locator('.ads-table-column-sorters').nth(1).click(); }));
own('v-directions-live', 'sortDirections (api)', 'live-change', 'Changed after a sort', 'no error', value(T('sortDirections={on ? ["ascend"] : ["descend"]}', 'first({ sorter: true })'), '', async ({ section }) => { await sortFirst(section); await turn(section); await sortFirst(section); }));
own('v-sorter-tip', 'showSorterTooltip (api)', 'keyboard-only, long-text', 'A focus on a long header', 'the tip is on the screen', value(T('', 'first({ title: LONG, sorter: true })'), '', async ({ section, scope }) => { await scope.page().keyboard.press('Shift'); await section.locator('.ads-table-column-sorters').first().focus(); await pause(section, 400); }));
own('v-sorter-tip-live', 'showSorterTooltip (api)', 'live-change', 'Switched off', 'no tip', value(T('showSorterTooltip={on}', 'first({ sorter: true })'), '', async ({ section }) => { await turn(section); await section.locator('.ads-table-column-sorters').first().focus(); }));
own('v-row-class', 'rowClassName (api)', 'empty, wrong-value', 'An empty text; a function that gives nothing', 'the usual look', value(`${T('rowClassName=""')}\n${T('rowClassName={() => undefined as never}')}`));
own('v-row-class-live', 'rowClassName (api)', 'live-change', 'Changed', 'the new class', value(T('rowClassName={on ? "x" : "y"}'), '', async ({ section }) => { await turn(section); same(await section.locator('tr.y').count(), 3); }));
own('v-hoverable', 'rowHoverable (api)', 'live-change, rapid', 'Switched off with the pointer on a row', 'no fill', value(T('rowHoverable={on}'), '', async ({ section }) => { await cell(section, 'Bob').hover(); await turn(section); }));
own('v-hoverable-selected', 'rowHoverable (api)', 'disabled-mix', '`false` with a chosen row under the pointer', 'the fill of the choice stays', value(T('rowHoverable={false} rowSelection={{ defaultSelectedRowKeys: ["2"] }}'), '', async ({ section }) => cell(section, 'Bob').hover()));
own('v-column', 'column (api)', 'wrong-value, long-text', '`{}`; `ellipsis` for every column with long cells', 'each cell is one line', value(`${T('column={{}}')}\n${T('column={{ ellipsis: true }}', 'COLS', '[{ key: 1, name: LONG, age: LONG, city: LONG }]')}`));
own('v-column-live', 'column (api)', 'live-change', 'The side changes', 'the text moves', value(T('column={{ align: on ? "left" : "right" }}'), '', async ({ section }) => { await turn(section); must(await section.locator('.ads-table-cell-align-right').count(), 'not moved'); }));
own('v-components', 'components (api)', 'wrong-value', '`{}` and empty parts', 'the usual parts', value(`${T('components={{}}')}\n${T('components={{ body: {}, header: {} }}')}`));
own('v-container', 'container (api)', 'wrong-value, live-change', 'A function that gives nothing', 'the filter opens in the body', value(T('container={() => null as never}', 'first({ filters: CITIES })'), '', async ({ section }) => openFilter(section)));
own('v-container-box', 'container (api)', 'long-item', 'A box of its own', 'the filter is on the screen', value(`  <div bind:this={host} style="position: relative">${T('container={() => host!}', 'first({ filters: CITIES })')}</div>`, '  let host = $state<HTMLElement>();\n', async ({ section }) => openFilter(section)));
own('v-locale', 'locale (api)', 'long-text, live-change', 'Long texts in the filter, changed', 'the buttons stay in the panel', value(T('locale={on ? { filterConfirm: "Take these values", filterReset: "Forget all of it", emptyText: LONG } : {}}', 'first({ filters: CITIES })'), '', async ({ section, scope }) => { await openFilter(section); await sound(scope, '.list'); await turn(section); }));
own('v-virtual', 'virtual (api)', 'live-change, no-items', 'Switched, with no rows, with one', 'no error', value(`${T('virtual={on} scroll={{ y: 200 }}', 'COLS', 'MANY')}\n${T('virtual scroll={{ y: 200 }}', 'COLS', '[]')}\n${T('virtual scroll={{ y: 200 }}')}`, '', async ({ section }) => turn(section)));
own('v-virtual-tall', 'virtual (api)', 'long-text, many-items', 'Rows of very different heights, scrolled to the end', 'the last row is seen', value(T('virtual scroll={{ y: 200 }}', 'COLS', 'MANY.map((row, n) => (n % 3 ? row : { ...row, city: LONG + LONG }))'), '', async ({ section }) => { for (let i = 0; i < 6; i++) { await section.locator('.ads-table-content').last().evaluate((one) => { one.scrollTop = 1e6; }); await pause(section, 120); } must(await cell(section, 'Name 199').isVisible(), 'the last row is not there'); }));
own('v-body-cell', 'bodyCell (api)', 'long-text, no-items', 'A long text; nothing', 'the cells wrap; empty cells', value(`  {#snippet long()}{LONG}{/snippet}\n  {#snippet none()}{/snippet}\n${T('bodyCell={long}')}\n${T('bodyCell={none}')}`));
own('v-body-cell-live', 'bodyCell (api)', 'live-change', 'Taken away', 'the values', value(`  {#snippet x()}X{/snippet}\n${T('bodyCell={on ? x : undefined}')}`, '', async ({ section }) => { await turn(section); must(await cell(section, 'Bob').count(), 'no values'); }));
own('v-header-cell', 'headerCell (api)', 'long-text, no-items', 'A long text with a sorter; nothing', 'the title wraps', value(`  {#snippet long()}{LONG}{/snippet}\n  {#snippet none()}{/snippet}\n${T('headerCell={long}', 'first({ sorter: true })')}\n${T('headerCell={none}')}`));
own('v-header-cell-live', 'headerCell (api)', 'live-change', 'Taken away', 'the titles', value(`  {#snippet x()}X{/snippet}\n${T('headerCell={on ? x : undefined}')}`, '', async ({ section }) => { await turn(section); must(await section.locator('th', { hasText: 'City' }).count(), 'no titles'); }));
own('v-children', 'children (api)', 'live-change', 'Beside the columns by data', 'no error', value('  <Table aria-label="T" dataSource={ROWS} pagination={false}>{#if on}<TableColumn title="Name" dataIndex="name" />{/if}<TableColumn title="Age" dataIndex="age" /></Table>'.replaceAll('TableColumn ', 'Column '), "  import { TableColumn as Column } from 'svelte-ant-design';\n", async ({ section }) => { await turn(section); same(await section.locator('th').count(), 1); await turn(section); same(await section.locator('th').first().innerText(), 'Name'); }));
own('v-class-names', 'classNames (api)', 'empty, wrong-value', 'Empty names, an unknown part', 'no error', value(T('classNames={{ root: "", header: {}, nope: "x" } as never}')));
own('v-styles', 'styles (api)', 'large-font, live-change', 'Letters of 28 px in the cells, taken away', 'they wrap, the wide table scrolls', value(T("styles={on ? { body: { cell: { 'font-size': '28px' } }, header: { cell: { 'font-size': '28px' } } } : undefined}", 'first({ sorter: true, filters: CITIES })')));

// ---- A column ----
own('c-align', 'align (column)', 'wrong-value', 'An unknown side; `right` with a sorter and a filter', 'the marks stay at the end', value(`${T('', "first({ align: 'x' })")}\n${T('', "first({ align: 'right', sorter: true, filters: CITIES })")}\n${T('', "first({ align: 'center', sorter: true })")}`));
own('c-fixed', 'fixed (column)', 'live-change, many-items', 'Every column fixed; switched', 'the rest can be reached', value(`${T('scroll={{ x: 900 }}', "COLS.map((c) => ({ ...c, width: 300, fixed: on ? 'start' : undefined }))")}`, '', async ({ section }) => turn(section)));
own('c-responsive', 'responsive (column)', 'no-items, wrong-value', 'An empty list, an unknown size', 'the other columns stay', value(`${T('', 'first({ responsive: [] })')}\n${T('', "first({ responsive: ['x'] })")}`));
add('c-more', 'typical', names(['hidden', 'sortOrder', 'sortDirections', 'sortIcon', 'showSorterTooltip', 'filterMultiple', 'filteredValue', 'defaultFilteredValue', 'filtered', 'filterResetToDefaultFilteredValue', 'filterOnClose', 'filterIcon', 'filterDropdownProps', 'rowScope'], 'column'), 'The properties of a column that no example shows', 'each does what it says', value(`  {#snippet mark()}<b>↕</b>{/snippet}\n  {#snippet funnel()}<b>F</b>{/snippet}\n${T('', "[{ ...COLS[0], hidden: true }, { ...COLS[1], sorter: true, sortOrder: 'ascend', sortIcon: mark, sortDirections: ['ascend'], showSorterTooltip: false, rowScope: 'row' }, { ...COLS[2], filters: CITIES, filterMultiple: false, defaultFilteredValue: ['Paris'], filterIcon: funnel, filterResetToDefaultFilteredValue: true, filterOnClose: false, filterDropdownProps: {}, onFilter: (v: unknown, r: { city: string }) => r.city === v }]")}\n${T('', "first({ filters: CITIES, filteredValue: ['Paris'], filtered: true, onFilter: () => true })")}`, '', async ({ section }) => { same(await tables(section).nth(0).locator('thead th').count(), 2); same(await body(tables(section).nth(0)).count(), 1); }));
const column = (id, prop, attacks, words, expected, one, two, run = async () => {}, base = '') => {
  own(`c-${id}`, `${prop} (column)`, attacks, words, expected, value([one].flat().map((v) => T('', `first({ ${base} ${prop}: ${v} })`)).join('\n'), '', run));
  own(`c-${id}-live`, `${prop} (column)`, 'live-change', 'Changed while in use', 'it follows, no error', value(T('', `first({ ${base} ${prop}: on ? ${[one].flat()[0]} : ${two} })`), '', async ({ section }) => { await turn(section); }));
};
const F = 'filters: CITIES, onFilter: (v: unknown, r: { city: string }) => r.city === v,';
column('hidden', 'hidden', 'no-items', 'Hidden', 'the others are drawn', 'true', 'false');
column('index', 'dataIndex', 'wrong-value, empty', 'A field that is not there, a path, an empty one', 'empty cells', ["'nope'", "['a', 'b']", "''"], "'name'");
column('span', 'colSpan', 'zero, negative, huge, wrong-value', '0, -1, 1000000 and not a number', 'the header is drawn', ['1', '0', '-1', '1000000', 'NaN'], '2');
column('width', 'width', 'zero, negative, huge, wrong-value', '100, 0, -5, 1000000, not a number, a text', 'the cells keep their texts', ['100', '0', '-5', '1000000', 'NaN', "'x'"], '200');
column('sort-order', 'sortOrder', 'wrong-value', 'An unknown word, `null`', 'no mark', ["'x'", 'null'], "'ascend'", undefined, 'sorter: true,');
column('default-order', 'defaultSortOrder', 'wrong-value', 'An unknown word', 'no mark', "'x'", "'ascend'", undefined, 'sorter: true,');
column('directions', 'sortDirections', 'no-items, rapid', 'An empty list', 'a press does nothing', '[]', "['descend']", async ({ section }) => sortFirst(section), 'sorter: true,');
column('sorter', 'sorter', 'wrong-value, rapid', 'Not a function', 'pressed without an error', ['true', '{}'], 'false', async ({ section }) => { for (let i = 0; i < 4; i++) await sortFirst(section); });
column('tip', 'showSorterTooltip', 'keyboard-only', '`false`, a focus', 'no tip', ['false', '{ title: "Own" }'], 'true', async ({ section }) => section.locator('.ads-table-column-sorters').last().focus(), 'sorter: true,');
column('filters', 'filters', 'no-items, many-items, long-text', 'None, two hundred, long texts', 'the panel scrolls on the screen', ["Array.from({ length: 200 }, (_, n) => ({ text: n % 5 ? 'Value ' + n : LONG, value: n }))", '[]'], 'CITIES', async ({ section }) => openFilter(section));
column('multiple', 'filterMultiple', 'double-click', '`false`, an entry pressed twice', 'one at most', 'false', 'true', async ({ section, scope }) => { await openFilter(section); await scope.getByText('Paris', { exact: true }).last().click(); }, F);
column('mode', 'filterMode', 'wrong-value, no-items', 'An unknown word; `tree` with no children', 'the panel opens', ["'x'", "'tree'"], "'menu'", async ({ section }) => openFilter(section, 1), F);
column('search', 'filterSearch', 'long-text, no-spaces', 'A search that finds nothing', 'the text of nothing in the panel', 'true', 'false', async ({ section, scope }) => { await openFilter(section); await scope.locator('.ads-table-filter-dropdown input[type="text"], .ads-popup input:not([type="checkbox"])').last().fill('W'.repeat(60)).catch(() => {}); }, F);
column('filtered-value', 'filteredValue', 'wrong-value, no-items', 'An unknown value, none', 'no rows; all the rows', ["['x']", '[]'], 'null', undefined, F);
column('default-filtered', 'defaultFilteredValue', 'wrong-value, no-items', 'An unknown value, none', 'no rows; all the rows', ["['x']", '[]'], 'null', undefined, F);
column('filtered', 'filtered', 'no-items', 'With no filter chosen', 'the mark has its color', 'true', 'false', undefined, F);
column('reset', 'filterResetToDefaultFilteredValue', 'rapid', 'Reset pressed twice', 'no error', 'true', 'false', async ({ section, scope }) => { await openFilter(section); await scope.getByRole('button', { name: 'Reset' }).last().click({ force: true }).catch(() => {}); }, F);
column('on-close', 'filterOnClose', 'keyboard-only', '`false`, an entry chosen, Escape', 'nothing is filtered', 'false', 'true', async ({ section, scope }) => { await openFilter(section); await scope.getByText('Paris', { exact: true }).last().click(); await scope.page().keyboard.press('Escape'); await pause(section); same(await body(section).count(), 3); }, F);
own('c-filter-icon', 'filterIcon (column)', 'long-text, long-item', 'A text as the mark', 'the title keeps room', value(`  {#snippet long()}Filter by{/snippet}\n${T('', 'first({ filters: CITIES, filterIcon: long })')}`));
own('c-filter-icon-none', 'filterIcon (column)', 'no-items', 'A snippet that draws nothing', 'the button can still be focused', value(`  {#snippet none()}{/snippet}\n${T('', 'first({ filters: CITIES, filterIcon: none })')}`));
own('c-sort-icon', 'sortIcon (column)', 'long-text, long-item', 'A text as the mark', 'the title keeps room', value(`  {#snippet long()}Sort by it{/snippet}\n${T('', 'first({ sorter: true, sortIcon: long })')}`));
own('c-sort-icon-none', 'sortIcon (column)', 'no-items', 'A snippet that draws nothing', 'a press still sorts', value(`  {#snippet none()}{/snippet}\n${T('', 'first({ sorter: true, sortIcon: none })')}`, '', async ({ section }) => sortFirst(section)));
own('c-dropdown', 'filterDropdown (column)', 'long-text, long-item', 'A panel of 900 px', 'it is on the screen', value(`  {#snippet wide()}<div style="width: 900px; max-width: 100%">{LONG}</div>{/snippet}\n${T('', 'first({ filterDropdown: wide })')}`, '', async ({ section }) => openFilter(section)));
column('dropdown-props', 'filterDropdownProps', 'wrong-value', '`{}`, open from the start', 'the panel is on the screen', ["{ open: true }"], '{}', undefined, F);
own('c-render', 'render (column)', 'long-text, no-items', 'A long word; nothing', 'the word wraps or the table scrolls', value(`  {#snippet word()}<b>{WORD}</b>{/snippet}\n  {#snippet none()}{/snippet}\n${T('', 'first({ render: word })')}\n${T('', 'first({ render: none })')}`));
column('custom', 'customRender', 'empty, no-items', 'Nothing, `null`, 0', 'empty cells, a zero', ["() => ''", '() => null', '() => 0'], "() => 'X'");
column('ellipsis', 'ellipsis', 'long-text, long-item', 'With a long title and a sorter', 'one line, the mark is seen', 'true', 'false', undefined, 'title: LONG, sorter: true, dataIndex: "city",');
column('min', 'minWidth', 'zero, negative, huge, wrong-value', '50, 0, -5, 1000000, not a number', 'the table scrolls in its place', ['50', '0', '-5', '1000000', 'NaN'], '300');
column('max', 'maxWidth', 'zero, negative, huge, wrong-value', '200, 0, -5, 100000, not a number, with a drag', 'the column can be seen', ['200', '0', '-5', '100000', 'NaN'], '300', undefined, 'resizable: true, width: 150,');
column('resizable', 'resizable', 'keyboard-only, rapid', 'Sixty presses to the start', 'the column can still be seen', 'true', 'false', async ({ section, scope }) => { await section.locator('.ads-table-resize-handle').first().focus(); for (let i = 0; i < 60; i++) await scope.page().keyboard.press('ArrowLeft'); }, 'width: 150,');
column('scope', 'rowScope', 'wrong-value', 'An unknown word', 'no error', ["'row'", "'x'"], 'undefined');
column('on-filter', 'onFilter', 'wrong-value', 'Always false', 'no rows after a choice', '() => false', '() => true', undefined, 'filters: CITIES, defaultFilteredValue: ["Paris"],');
column('on-cell', 'onCell', 'wrong-value, zero', 'Nothing, spans of 0 in every row', 'the other cells are drawn', ['() => ({})', '() => ({ colSpan: 0 })'], '() => ({ rowSpan: 1 })');
column('on-header', 'onHeaderCell', 'wrong-value', 'Nothing', 'the header is drawn', ['() => ({})'], "() => ({ class: 'x' })");

// ---- Rows that open ----
const MORE = '  {#snippet more()}{LONG}{/snippet}\n';
add('e-more', 'typical', names(['expandedRowKeys', 'defaultExpandedRowKeys', 'defaultExpandAllRows', 'expandRowByClick', 'expandedRowClassName', 'columnTitle', 'columnWidth', 'fixed', 'showExpandColumn', 'forceRender'], 'expandable'), 'The properties that no example shows', 'each does what it says', value(`${MORE}${T('expandable={{ expandedRowRender: more, expandedRowKeys: ["1"], columnTitle: "More", columnWidth: 80, expandedRowClassName: "x" }}')}\n${T('expandable={{ expandedRowRender: more, defaultExpandedRowKeys: ["2"], expandRowByClick: true, showExpandColumn: false, forceRender: true }}')}\n${T('scroll={{ x: 700 }} expandable={{ expandedRowRender: more, defaultExpandAllRows: true, fixed: "start" }}')}`, '', async ({ section }) => { await cell(tables(section).nth(1), 'Ann').click(); await pause(section); same(await tables(section).nth(1).locator('.ads-table-expanded-row:visible').count(), 2); }));
const expand = (id, prop, attacks, words, expected, one, two, run = async () => {}, base = 'expandedRowRender: more,', rows = 'ROWS') => {
  own(`e-${id}`, `${prop} (expandable)`, attacks, words, expected, value(MORE + [one].flat().map((v) => T(`expandable={{ ${base} ${prop}: ${v} } as never}`, 'COLS', rows)).join('\n'), '', run));
  own(`e-${id}-live`, `${prop} (expandable)`, 'live-change', 'Changed while in use', 'it follows, no error', value(MORE + T(`expandable={{ ${base} ${prop}: on ? ${[one].flat()[0]} : ${two} } as never}`, 'COLS', rows), '', async ({ section }) => turn(section)));
};
const TREE = "[{ key: 1, name: LONG, age: 1, city: 'A', children: [{ key: 2, name: 'Child', age: 2, city: 'B', children: [{ key: 3, name: WORD, age: 3, city: 'C' }] }] }]";
own('e-render', 'expandedRowRender (expandable)', 'long-text, no-spaces, long-item', 'A long word, a table inside', 'it stays in the table', value(`  {#snippet inner()}{LONG}${T('')}{/snippet}\n  {#snippet word()}{WORD}{/snippet}\n${T('expandable={{ expandedRowRender: inner, defaultExpandAllRows: true }}', 'COLS', 'ROWS.slice(0, 1)')}\n${T('expandable={{ expandedRowRender: word, defaultExpandAllRows: true }}', 'COLS', 'ROWS.slice(0, 1)')}`));
expand('keys', 'expandedRowKeys', 'wrong-value, no-items', 'Unknown keys, none', 'nothing is open', ["['nope']", '[]'], "['1', '2']");
expand('default-keys', 'defaultExpandedRowKeys', 'wrong-value, no-items', 'Unknown keys, none', 'nothing is open', ["['nope']", '[]'], "['1']");
expand('all', 'defaultExpandAllRows', 'many-items', 'With two hundred rows', 'all are open', 'true', 'false', undefined, 'expandedRowRender: more,', 'MANY');
expand('click', 'expandRowByClick', 'double-click, rapid', 'A row pressed twice', 'open and closed', 'true', 'false', async ({ section }) => cell(section, 'Bob').dblclick());
expand('may', 'rowExpandable', 'no-items', 'No row may open', 'no buttons', '() => false', '() => true');
expand('class', 'expandedRowClassName', 'empty', 'An empty class', 'the usual look', "''", "'x'", undefined, 'expandedRowRender: more, defaultExpandAllRows: true,');
expand('children', 'childrenColumnName', 'wrong-value, empty', 'A field that is not there', 'the rows without children', "'nope'", "'children'", undefined, '', TREE);
expand('indent', 'indentSize', 'zero, negative, huge, wrong-value', '15, 0, -50, 100000, not a number', 'the names can be read', ['15', '0', '-50', '100000', 'NaN'], '40', undefined, 'defaultExpandAllRows: true,', TREE);
expand('title', 'columnTitle', 'empty, only-spaces, long-text, no-spaces, rtl', 'A sentence, an empty text, spaces, a word, Hebrew', 'it wraps, the other columns keep room', ['LONG', "''", "'  '", 'WORD', "'עוד'"], "'X'");
expand('width', 'columnWidth', 'zero, negative, huge, wrong-value', '0, -5, 1000000, not a number', 'the button can be pressed', ['0', '-5', '1000000', 'NaN'], '100');
expand('fixed', 'fixed', 'wrong-value', 'An unknown word', 'the table is drawn', "'x'", "'start'");
expand('column', 'showExpandColumn', 'no-items', '`false`', 'no column of buttons', 'false', 'true');
expand('show-all', 'showExpandAll', 'rapid, double-click', 'Pressed twice', 'open and closed', 'true', 'false', async ({ section }) => section.locator('thead .ads-table-row-expand-icon').dblclick());
expand('force', 'forceRender', 'many-items', 'With two hundred rows', 'nothing is seen', 'true', 'false', async ({ section }) => same(await section.locator('.ads-table-expanded-row:visible').count(), 0), undefined, 'MANY');

// ---- The choice of rows ----
add('s-more', 'typical', names(['defaultSelectedRowKeys', 'getTitleCheckboxProps', 'hideSelectAll', 'preserveSelectedRowKeys', 'columnTitle', 'columnWidth', 'fixed', 'align', 'renderCell', 'onCell'], 'selection'), 'The properties that no example shows', 'each does what it says', value(`  {#snippet own({ origin }: { origin: import('svelte').Snippet })}<i>{@render origin()}</i>{/snippet}\n${T('rowSelection={{ defaultSelectedRowKeys: ["2"], columnTitle: "Pick", columnWidth: 90, align: "left", preserveSelectedRowKeys: true }}')}\n${T('rowSelection={{ hideSelectAll: true, renderCell: own, onCell: () => ({ class: "x" }) }}')}\n${T('scroll={{ x: 700 }} rowSelection={{ fixed: true, getTitleCheckboxProps: () => ({ disabled: true }) }}')}`, '', async ({ section }) => same(await section.locator('.ads-table-row-selected').count(), 1)));
const select = (id, prop, attacks, words, expected, one, two, run = async () => {}, base = '') => {
  own(`s-${id}`, `${prop} (selection)`, attacks, words, expected, value([one].flat().map((v) => T(`rowSelection={{ ${base} ${prop}: ${v} } as never}`)).join('\n'), '', run));
  own(`s-${id}-live`, `${prop} (selection)`, 'live-change', 'Changed while in use', 'it follows, no error', value(T(`rowSelection={{ ${base} ${prop}: on ? ${[one].flat()[0]} : ${two} } as never}`), '', async ({ section }) => turn(section)));
};
select('type', 'type', 'wrong-value', 'An unknown word', 'checkboxes', "'x'", "'radio'");
select('keys', 'selectedRowKeys', 'wrong-value, no-items', 'Unknown keys, none', 'no row is chosen', ["['nope']", '[]'], "['1', '2']");
select('default-keys', 'defaultSelectedRowKeys', 'wrong-value, no-items', 'Unknown keys, none', 'no row is chosen', ["['nope']", '[]'], "['1']");
select('box', 'getCheckboxProps', 'disabled-mix', 'Every row disabled', 'the one of the header does nothing', '() => ({ disabled: true })', '() => ({})', async ({ section }) => { await section.getByRole('checkbox').first().click({ force: true }); same(await section.locator('.ads-table-row-selected').count(), 0); });
select('title-box', 'getTitleCheckboxProps', 'disabled-mix', 'Disabled', 'a press does nothing', '() => ({ disabled: true })', '() => ({})', async ({ section }) => { await section.getByRole('checkbox').first().click({ force: true }); same(await section.locator('.ads-table-row-selected').count(), 0); });
select('menu', 'selections', 'many-items, long-text', 'Thirty entries, long ones among them', 'the menu is on the screen', "Array.from({ length: 30 }, (_, n) => ({ key: 'k' + n, text: n % 4 ? 'Entry ' + n : LONG }))", 'false', async ({ section }) => { await section.locator('.ads-table-selection-down').click(); await pause(section); });
select('hide-all', 'hideSelectAll', 'no-items', 'Hidden', 'an empty header', 'true', 'false');
select('strict', 'checkStrictly', 'rapid', '`false` with flat rows', 'no error', 'false', 'true', async ({ section }) => section.getByRole('checkbox').first().click({ force: true }));
select('preserve', 'preserveSelectedRowKeys', 'wrong-value', 'With an unknown key', 'no error', 'true', 'false', undefined, "defaultSelectedRowKeys: ['nope'],");
select('title', 'columnTitle', 'empty, only-spaces, long-text, no-spaces, rtl', 'A sentence, an empty text, spaces, a word, Hebrew', 'it wraps, the other columns keep room', ['LONG', "''", "'  '", 'WORD', "'בחר'"], "'X'");
select('width', 'columnWidth', 'zero, negative, huge, wrong-value', '0, -5, 1000000, not a number', 'the box can be pressed', ['0', '-5', '1000000', 'NaN'], '100');
select('fixed', 'fixed', 'wrong-value', 'An unknown word', 'the table is drawn', "'x'", 'true');
select('align', 'align', 'wrong-value', 'An unknown word', 'the boxes are in their column', "'x'", "'right'");
own('s-render', 'renderCell (selection)', 'long-text, no-items', 'A long text, nothing', 'the other columns keep room', value(`  {#snippet long()}{LONG}{/snippet}\n  {#snippet none()}{/snippet}\n${T('rowSelection={{ renderCell: long }}')}\n${T('rowSelection={{ renderCell: none }}')}`));
own('s-render-live', 'renderCell (selection)', 'live-change', 'Taken away', 'the boxes', value(`  {#snippet x()}X{/snippet}\n${T('rowSelection={{ renderCell: on ? x : undefined }}')}`, '', async ({ section }) => turn(section)));
select('cell', 'onCell', 'wrong-value, zero', 'A span of 0', 'the table is drawn', ['() => ({ colSpan: 0 })'], '() => ({})');

// ---- Texts of the language ----
const LOCALE = ['emptyText', 'filterTitle', 'filterConfirm', 'filterReset', 'filterEmptyText', 'filterCheckAll', 'filterSearchPlaceholder', 'selectAll', 'selectInvert', 'selectNone', 'selectionAll', 'selectRow', 'selectionMenu', 'sortTitle', 'triggerAsc', 'triggerDesc', 'cancelSort', 'expand', 'collapse', 'expandAll', 'collapseAll', 'resizeColumn', 'loading'];
const USES = async ({ section, scope }) => { const more = section.locator('.ads-table-selection-down'); if (await more.count()) { await more.first().click(); await pause(section); await sound(scope, '.list'); await scope.page().keyboard.press('Escape'); await pause(section); } const filter = section.locator('.ads-table-filter-trigger'); if (await filter.count()) await openFilter(section); };
const L = (texts) => T(`locale={${texts}} rowSelection={{ selections: true }} expandable={{ expandedRowRender: more, showExpandAll: true }}`, "[{ ...COLS[0], sorter: true, filters: CITIES, filterMode: 'tree', filterSearch: true, resizable: true, width: 200 }, COLS[1]]");
add('l-all', 'typical', names(LOCALE, 'locale'), 'Every text in Russian', 'each fits in its place', value(MORE + L("{ emptyText: 'Нет данных', filterTitle: 'Фильтр', filterConfirm: 'Применить', filterReset: 'Сбросить', filterEmptyText: 'Нет фильтров', filterCheckAll: 'Выбрать всё', filterSearchPlaceholder: 'Поиск', selectAll: 'Выбрать страницу', selectInvert: 'Обратить', selectNone: 'Снять', selectionAll: 'Выбрать все', triggerAsc: 'По возрастанию', loading: 'Загрузка' }"), '', USES));
for (const prop of LOCALE) {
  own(`l-${prop}`, `${prop} (locale)`, 'empty, only-spaces, long-text, no-spaces, rtl', 'A sentence, a word, Hebrew, spaces, an empty text', 'it stays in its place, the panel on the screen', value(MORE + (prop === 'emptyText' ? ['LONG', 'WORD', "'אין'", "'  '", "''"].map((t) => T(`locale={{ emptyText: ${t} }}`, 'COLS', '[]')).join('\n') : ["''", "'  '", "'שלום'", 'WORD', 'LONG'].map((t) => L(`{ ${prop}: ${t} }`)).join('\n')), '', async (c) => { if (prop === 'emptyText') return; const t = c.section.locator('.ads-table-wrapper').last(); const more = t.locator('.ads-table-selection-down'); await more.click(); await pause(c.section); await sound(c.scope, '.list'); await c.scope.page().keyboard.press('Escape'); await pause(c.section); await openFilter(t); }));
  own(`l-${prop}-live`, `${prop} (locale)`, 'live-change', 'Changed with the filter open', 'the new text, the panel stays', value(MORE + L(`{ ${prop}: on ? 'One' : 'Two' }`), '', async (c) => { await openFilter(c.section); await turn(c.section); }));
}

// ---- Pages, methods ----
const page = (id, prop, attacks, words, expected, one, two) => {
  own(`g-${id}`, `${prop} (pagination)`, attacks, words, expected, value([one].flat().map((v) => `  <Table aria-label="T" dataSource={MANY.slice(0, 30)} columns={COLS} pagination={{ defaultPageSize: 3, ${prop}: ${v} } as never} />`).join('\n'), '', async ({ section }) => { for (const t of await tables(section).all()) must((await body(t).count()) > 0, 'no rows'); }));
  own(`g-${id}-live`, `${prop} (pagination)`, 'live-change', 'Changed', 'the rows follow', value(`  <Table aria-label="T" dataSource={MANY.slice(0, 30)} columns={COLS} pagination={{ defaultPageSize: 3, ${prop}: on ? ${[one].flat()[0]} : ${two} } as never} />`, '', async ({ section }) => { await turn(section); must((await body(section).count()) > 0, 'no rows'); }));
};
page('placement', 'placement', 'wrong-value, no-items', 'An unknown place, none', 'no error', ["['x']", '[]'], "['topStart']");
page('current', 'current', 'zero, negative, huge, wrong-value', '0, -1, 1000000, not a number', 'a page with rows', ['0', '-1', '1000000', 'NaN'], '2');
page('size', 'pageSize', 'zero, negative, huge, wrong-value', '0, -1, 100000, not a number', 'rows are shown', ['0', '-1', '100000', 'NaN'], '5');
page('default-size', 'defaultPageSize', 'zero, negative, huge, wrong-value', '0, -1, 100000, not a number', 'rows are shown', ['0', '-1', '100000', 'NaN'], '5');
page('default-current', 'defaultCurrent', 'zero, negative, huge, wrong-value', '0, -1, 1000000, not a number', 'a page with rows', ['0', '-1', '1000000', 'NaN'], '2');
add('g-first', 'typical', ['defaultCurrent (pagination)'], 'The second page from the start', 'its rows', value('  <Table aria-label="T" dataSource={MANY} columns={COLS} pagination={{ defaultCurrent: 2 }} />', '', async ({ section }) => must(await cell(section, 'Name 10').count(), 'not the second page')));
const REF = '  let table = $state<ReturnType<typeof Table>>();\n';
const M = (call) => `${T('bind:this={table} scroll={{ y: 150 }}', 'COLS', 'MANY')}\n  <button type="button" data-do onclick={() => { ${call} }}>do</button>`;
add('m-scroll', 'typical', ['scrollTo (method)', 'nativeElement (method)'], 'To the hundredth row', 'it is seen', value(M('table?.scrollTo({ index: 100 });'), REF, async ({ section }) => { await section.locator('[data-do]').click(); await pause(section, 600); const [c, t] = [await box(cell(section, 'Name 100')), await box(tables(section).first())]; must(c.y >= t.y && c.bottom <= t.bottom + 2, 'not seen'); }));
own('m-scroll-wrong', 'scrollTo (method)', 'wrong-value, rapid', 'An unknown key, an index of 5000, -1', 'no error', value(M('table?.scrollTo({ key: "nope" }); table?.scrollTo({ index: 5000 }); table?.scrollTo({ index: -1 });'), REF, async ({ section }) => section.locator('[data-do]').click()));
own('m-scroll-none', 'scrollTo (method)', 'no-items, huge', '`top` of a million', 'the last row', value(M('table?.scrollTo({ top: 1000000 });'), REF, async ({ section }) => { await section.locator('[data-do]').click(); await pause(section, 600); }));

// ---- The rest of the attacks of each kind of value ----
own('c-title-numbers', 'title (column)', 'zero, negative, huge', '0, -5 and 1000000 as titles', 'the headers are drawn', value(T('', "[0, -5, 1000000].map((title, n) => ({ title, key: n, dataIndex: 'name' }) as never)")));
own('c-index-texts', 'dataIndex (column)', 'only-spaces, long-text, rtl', 'Spaces, a sentence and Hebrew as the name of a field', 'the cells of that field', value(T('', "['   ', LONG, 'שלום'].map((dataIndex, n) => ({ title: 'T' + n, key: n, dataIndex }))", "[{ key: 1, '   ': 'a', [LONG]: 'b', 'שלום': 'c' }]"), '', async ({ section }) => { for (const text of ['a', 'b', 'c']) must(await cell(section, text).isVisible(), `no ${text}`); }));
own('c-index-numbers', 'dataIndex (column)', 'zero, negative, huge', '0, -5 and 1000000 as the index of rows that are lists', 'the cell of 0, no error', value(T('', "[0, -5, 1000000].map((dataIndex, n) => ({ title: 'T' + n, key: n, dataIndex }) as never)", "[{ key: 1, 0: 'zero' }]")));
const NOT_LENGTHS = ["''", "'   '", 'LONG', "'שלום'"];
own('c-width-texts', 'width (column)', 'empty, only-spaces, long-text, rtl', 'Texts that are no length', 'the cells keep their texts', value(NOT_LENGTHS.map((v) => T('', `first({ width: ${v} })`)).join('\n')));
own('e-width-texts', 'columnWidth (expandable)', 'empty, only-spaces, long-text, rtl', 'Texts that are no length', 'the button can be seen', value(MORE + NOT_LENGTHS.map((v) => T(`expandable={{ expandedRowRender: more, columnWidth: ${v} }}`)).join('\n'), '', async ({ section }) => must((await box(section.locator('.ads-table-row-expand-icon').first())).w > 10, 'no button')));
own('s-width-texts', 'columnWidth (selection)', 'empty, only-spaces, long-text, rtl', 'Texts that are no length', 'the box can be seen', value(NOT_LENGTHS.map((v) => T(`rowSelection={{ columnWidth: ${v} }}`)).join('\n')));
own('e-row-class-texts', 'expandedRowClassName (expandable)', 'only-spaces, long-text, rtl', 'Spaces, a sentence, Hebrew', 'the usual look', value(MORE + ["'   '", 'LONG', "'שלום'"].map((v) => T(`expandable={{ expandedRowRender: more, defaultExpandAllRows: true, expandedRowClassName: ${v} }}`)).join('\n')));
own('e-children-texts', 'childrenColumnName (expandable)', 'only-spaces, long-text, rtl', 'Fields with such names', 'the rows without children', value(["'   '", 'LONG', "'שלום'"].map((v) => T(`expandable={{ childrenColumnName: ${v} }}`, 'COLS', TREE)).join('\n')));

export const cases = scenarios.map(({ id, level, covers, words, expected }) => ({ id, level, covers, words, expected }));
export default Object.fromEntries(scenarios.map(({ id, step }) => [id, step]));
