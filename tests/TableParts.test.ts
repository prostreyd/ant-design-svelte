// The Table (specs/table.md): markup columns, the summary, parts drawn by the app, the filter panel, and the props not covered
// in Table.test.ts.
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Table from '../src/lib/Table/Table.svelte';
import TableColumn from '../src/lib/Table/TableColumn.svelte';
import { SELECTION_ALL, SELECTION_INVERT, SELECTION_NONE } from '../src/lib/Table/constants';
import TableExpandIcon from './fixtures/TableExpandIcon.svelte';
import TableMarkupHarness from './fixtures/TableMarkupHarness.svelte';
import TablePartHarness from './fixtures/TablePartHarness.svelte';
import TableTag from './fixtures/TableTag.svelte';

interface Person {
  key: string;
  name: string;
  age: number;
}

const people = (): Person[] => [
  { key: '1', name: 'John', age: 32 },
  { key: '2', name: 'Jim', age: 42 },
  { key: '3', name: 'Joe', age: 28 }
];
const columns = [
  { title: 'Name', dataIndex: 'name' },
  { title: 'Age', dataIndex: 'age' }
];

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

const show = async (props: Record<string, unknown> = {}) => {
  const view = render(Table, { props: { dataSource: people(), columns, ...props } as never });
  await tick();
  return view;
};

const bodyTexts = () =>
  [...document.querySelectorAll('tbody > tr.ads-table-row')].map((row) =>
    [...row.querySelectorAll(':scope > td')].map((cell) => cell.textContent?.trim() ?? '')
  );

const nameColumn = () => bodyTexts().map((cells) => cells.find((text) => /^J/.test(text)));

describe('columns as markup (T2)', () => {
  it('TableColumn and TableColumnGroup draw the header and the cells in their order', async () => {
    render(TableMarkupHarness);
    await tick();
    const [top, bottom] = [...document.querySelectorAll('thead > tr')];
    expect([...top.children].map((cell) => cell.textContent?.trim())).toEqual(['Name', 'Details']);
    expect([...bottom.children].map((cell) => cell.textContent?.trim())).toEqual(['Age', 'City']);
    expect(bodyTexts()[0]).toEqual(['Ann', '30', 'Oslo']);
  });

  it('a column removed from the markup leaves the table', async () => {
    const view = render(TableMarkupHarness);
    await tick();
    await view.rerender({ showAge: false });
    await tick();
    expect(bodyTexts()[0]).toEqual(['Ann', 'Oslo']);
  });

  it('columns win over the markup, with a warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(TableMarkupHarness, { props: { columns: [{ title: 'Only', dataIndex: 'name' }] as never } });
    await tick();
    expect(bodyTexts()[0]).toEqual(['Ann']);
    expect(warn.mock.calls.some(([message]) => String(message).includes('markup is ignored'))).toBe(true);
  });

  it('TableColumn outside a Table throws while developing', () => {
    expect(() => render(TableColumn, { props: { title: 'X' } })).toThrow(/inside a Table/);
  });
});

describe('summary (T33)', () => {
  it('the summary rows go into tfoot, a cell spans and a fixed summary sticks to the bottom', async () => {
    render(TableMarkupHarness);
    await tick();
    const foot = document.querySelector('tfoot')!;
    const cells = foot.querySelectorAll('td');
    expect(cells[0].textContent).toBe('Total');
    expect(cells[1].getAttribute('colspan')).toBe('2');
    expect(cells[1].textContent).toBe('70');
    expect(cells[0].classList.contains('ads-table-summary-fixed-bottom')).toBe(true);
    // The first column is fixed: its summary cell is fixed too.
    expect(cells[0].classList.contains('ads-table-cell-fix-start')).toBe(true);
  });

  it('a summary that draws 0 shows it', async () => {
    const summary = createRawSnippet(() => ({ render: () => '<tr><td>0</td></tr>' }));
    await show({ summary });
    expect(document.querySelector('tfoot')!.textContent).toBe('0');
  });
});

describe('parts drawn by the app (components)', () => {
  it('body rows and cells come from the given components, with the attributes of the table', async () => {
    await show({ components: { body: { row: TablePartHarness } } });
    const rows = document.querySelectorAll('tbody > tr[data-custom="yes"]');
    expect(rows).toHaveLength(3);
    expect(rows[0].getAttribute('data-row-key')).toBe('1');
    expect(rows[0].classList.contains('ads-table-row')).toBe(true);
  });

  it('ExpandIcon replaces the expand buttons and gets the label and the state', async () => {
    const content = createRawSnippet(() => ({ render: () => '<p>More</p>' }));
    await show({ components: { ExpandIcon: TableExpandIcon }, expandable: { expandedRowRender: content } });
    const buttons = screen.getAllByRole('button', { name: 'Expand row' });
    expect(buttons[0].classList.contains('own-expand')).toBe(true);
    await fireEvent.click(buttons[0]);
    expect(screen.getByRole('button', { name: 'Collapse row' }).getAttribute('aria-pressed')).toBe('true');
  });
});

describe('the filter panel (T9, T19, T21)', () => {
  const filtered = [
    { title: 'Name', dataIndex: 'name' },
    {
      title: 'Age',
      dataIndex: 'age',
      filters: [
        { text: 'Thirties', value: 30 },
        { text: 'Forties', value: 40 }
      ],
      onFilter: (value: unknown, record: Person) => Math.floor(record.age / 10) * 10 === value
    }
  ];

  it('choosing and OK applies, onchange tells the filters and the page goes back to 1', async () => {
    const onchange = vi.fn();
    await show({ columns: filtered, onchange });
    await fireEvent.click(screen.getByRole('button', { name: 'Filter menu: Age' }));
    await tick();
    await fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Forties' }));
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    await tick();
    expect(nameColumn()).toEqual(['Jim']);
    expect(onchange.mock.calls[0][1]).toEqual({ age: [40] });
    expect(onchange.mock.calls[0][3]).toMatchObject({ action: 'filter', currentDataSource: [expect.objectContaining({ name: 'Jim' })] });
  });

  it('Reset clears the choice and the panel stays open', async () => {
    await show({ columns: [filtered[0], { ...filtered[1], defaultFilteredValue: [40] }] });
    expect(nameColumn()).toEqual(['Jim']);
    await fireEvent.click(screen.getByRole('button', { name: 'Filter menu: Age' }));
    await tick();
    await fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByRole('menuitemcheckbox', { name: 'Forties' }).getAttribute('aria-checked')).toBe('false');
    expect(screen.getByRole('button', { name: 'OK' })).toBeTruthy();
  });

  it('filteredValue is followed when the app changes it (Q3 B)', async () => {
    const view = await show({ columns: [filtered[0], { ...filtered[1], filteredValue: [30] }] });
    expect(nameColumn()).toEqual(['John']);
    await view.rerender({ columns: [filtered[0], { ...filtered[1], filteredValue: null }] } as never);
    expect(nameColumn()).toEqual(['John', 'Jim', 'Joe']);
  });

  it('a filter on a hidden column still filters (T13)', async () => {
    await show({ columns: [filtered[0], { ...filtered[1], hidden: true, defaultFilteredValue: [20] }] });
    expect(nameColumn()).toEqual(['Joe']);
  });

  it('a column that is gone takes its filter with it (T12)', async () => {
    const view = await show({ columns: [filtered[0], { ...filtered[1], key: 'age', defaultFilteredValue: [20] }] });
    expect(nameColumn()).toEqual(['Joe']);
    await view.rerender({ columns: [filtered[0]] } as never);
    await tick();
    expect(nameColumn()).toEqual(['John', 'Jim', 'Joe']);
  });

  it('filterIcon draws the trigger with the filtered state', async () => {
    const filterIcon = createRawSnippet((info: () => { filtered: boolean }) => ({
      render: () => `<i>${info().filtered ? 'on' : 'off'}</i>`
    }));
    await show({ columns: [filtered[0], { ...filtered[1], filterIcon, defaultFilteredValue: [40] }] });
    expect(screen.getByRole('button', { name: 'Filter menu: Age' }).textContent).toBe('on');
  });

  it('filterSearch gives the function the text as typed (React #59735)', async () => {
    const filterSearch = vi.fn(() => true);
    await show({ columns: [filtered[0], { ...filtered[1], filterSearch }] });
    await fireEvent.click(screen.getByRole('button', { name: 'Filter menu: Age' }));
    await tick();
    await fireEvent.input(screen.getByRole('textbox', { name: 'Search in filters' }), { target: { value: ' Fo' } });
    await tick();
    expect(filterSearch).toHaveBeenCalledWith(' Fo', expect.objectContaining({ value: 30 }));
  });
});

describe('selection: the menu and its choices (T27, T28)', () => {
  it('SELECTION_INVERT and SELECTION_NONE', async () => {
    const onchange = vi.fn();
    await show({ rowSelection: { selections: [SELECTION_INVERT, SELECTION_NONE], defaultSelectedRowKeys: ['1'], onchange } });
    await fireEvent.click(screen.getByRole('button', { name: 'Selection menu' }));
    await tick();
    await fireEvent.click(screen.getByRole('menuitem', { name: 'Invert current page' }));
    expect(onchange.mock.calls.at(-1)).toEqual([['2', '3'], expect.any(Array), { type: 'invert' }]);
    await fireEvent.click(screen.getByRole('button', { name: 'Selection menu' }));
    await tick();
    await fireEvent.click(screen.getByRole('menuitem', { name: 'Clear all data' }));
    expect(onchange.mock.calls.at(-1)![0]).toEqual([]);
  });

  it('a choice of the app gets the keys of the page that can change', async () => {
    const onselect = vi.fn();
    await show({
      rowSelection: {
        selections: [{ key: 'odd', text: 'Odd rows', onselect }],
        getCheckboxProps: (record: Person) => ({ disabled: record.key === '2' })
      }
    });
    await fireEvent.click(screen.getByRole('button', { name: 'Selection menu' }));
    await tick();
    await fireEvent.click(screen.getByRole('menuitem', { name: 'Odd rows' }));
    expect(onselect).toHaveBeenCalledWith(['1', '3']);
  });

  it('keys of records that are gone are dropped, or kept with preserveSelectedRowKeys', async () => {
    const onchange = vi.fn();
    const view = await show({ rowSelection: { defaultSelectedRowKeys: ['1'], onchange } });
    await view.rerender({ dataSource: people().slice(1) } as never);
    await fireEvent.click(screen.getAllByRole('checkbox', { name: 'Select row' })[0]);
    expect(onchange.mock.calls.at(-1)![0]).toEqual(['2']);

    document.body.innerHTML = '';
    const kept = vi.fn();
    const second = await show({ rowSelection: { defaultSelectedRowKeys: ['1'], preserveSelectedRowKeys: true, onchange: kept } });
    await second.rerender({ dataSource: people().slice(1) } as never);
    await fireEvent.click(screen.getAllByRole('checkbox', { name: 'Select row' })[0]);
    expect(kept.mock.calls.at(-1)![0]).toEqual(['1', '2']);
    expect(kept.mock.calls.at(-1)![1].map((record: Person) => record.name)).toEqual(['John', 'Jim']);
  });

  it('renderCell and columnTitle draw the selection cells', async () => {
    const renderCell = createRawSnippet((info: () => { checked: boolean; index: number }) => ({
      render: () => `<span class="own">${info().index}:${info().checked}</span>`
    }));
    await show({ rowSelection: { renderCell, columnTitle: 'Pick', defaultSelectedRowKeys: ['2'] } });
    expect([...document.querySelectorAll('.own')].map((cell) => cell.textContent)).toEqual(['0:false', '1:true', '2:false']);
    expect(document.querySelector('thead th')!.textContent?.trim()).toBe('Pick');
  });
});

describe('expansion: followed keys, forceRender, classes', () => {
  const content = createRawSnippet((info: () => { record: Person }) => ({ render: () => `<p>About ${info().record.name}</p>` }));

  it('expandedRowKeys is followed; defaultExpandedRowKeys starts', async () => {
    const view = await show({ expandable: { expandedRowRender: content, expandedRowKeys: ['1'] } });
    expect(screen.getByText('About John')).toBeTruthy();
    await view.rerender({ expandable: { expandedRowRender: content, expandedRowKeys: ['2'] } } as never);
    expect(screen.queryByText('About John')).toBeNull();
    expect(screen.getByText('About Jim')).toBeTruthy();
  });

  it('forceRender draws the content of every row, hidden while collapsed; expandedRowClassName names it', async () => {
    await show({ expandable: { expandedRowRender: content, forceRender: true, expandedRowClassName: 'extra' } });
    const rows = document.querySelectorAll<HTMLTableRowElement>('tr.ads-table-expanded-row.extra');
    expect(rows).toHaveLength(3);
    expect([...rows].every((row) => row.hidden)).toBe(true);
  });

  it('showExpandColumn false draws no expand column', async () => {
    await show({ expandable: { expandedRowRender: content, showExpandColumn: false } });
    expect(document.querySelector('.ads-table-row-expand-icon-cell')).toBeNull();
  });
});

describe('the other props', () => {
  it('a title snippet gets the column, the sort columns and the filters', async () => {
    const title = createRawSnippet((info: () => { column: { dataIndex?: string }; sortColumns: unknown[] }) => ({
      render: () => `<span>${info().column.dataIndex}:${info().sortColumns.length}</span>`
    }));
    await show({ columns: [{ title, dataIndex: 'name' }] });
    expect(screen.getByRole('columnheader').textContent?.trim()).toBe('name:0');
  });

  it('headerCell draws the titles that are text', async () => {
    const headerCell = createRawSnippet((info: () => { title: string }) => ({ render: () => `<em>${info().title}!</em>` }));
    await show({ headerCell });
    expect(screen.getAllByRole('columnheader').map((header) => header.textContent?.trim())).toEqual(['Name!', 'Age!']);
  });

  it('column gives shared props to every column that does not set them', async () => {
    await show({ column: { align: 'right' }, columns: [columns[0], { ...columns[1], align: 'center' }] });
    const cells = document.querySelectorAll('tbody > tr:first-child > td');
    expect(cells[0].classList.contains('ads-table-cell-align-right')).toBe(true);
    expect(cells[1].classList.contains('ads-table-cell-align-center')).toBe(true);
  });

  it.each([
    [{ hidden: true }, { hidden: false }],
    [{ responsive: ['xxxl'] }, { responsive: [] }]
  ])('column gives %o too: only the column that says otherwise is drawn', async (shared, own) => {
    await show({ column: shared, columns: [columns[0], { ...columns[1], ...own }] });
    expect(screen.getAllByRole('columnheader').map((header) => header.textContent?.trim())).toEqual(['Age']);
  });

  it('title and scope from onCell and onHeaderCell reach the cells; without them the table writes its own', async () => {
    const cell = () => ({ title: 'Full', scope: 'row' });
    await show({
      columns: [
        { ...columns[0], rowScope: 'row', ellipsis: true, onCell: () => ({ title: 'Full' }), onHeaderCell: () => ({ scope: 'colgroup', title: 'Head' }) },
        { ...columns[1], onCell: cell }
      ]
    });
    const [name, age] = document.querySelectorAll('tbody > tr:first-child > *');
    expect([name.getAttribute('title'), name.getAttribute('scope')]).toEqual(['Full', 'row']);
    expect([age.getAttribute('title'), age.getAttribute('scope')]).toEqual(['Full', 'row']);
    expect([...document.querySelectorAll('th[scope^="col"]')].map((th) => [th.getAttribute('scope'), th.getAttribute('title')])).toEqual([['colgroup', 'Head'], ['col', null]]);
  });

  it('colSpan from onHeaderCell spans the header cell; 0 removes the next one (T5)', async () => {
    await show({ columns: [{ ...columns[0], onHeaderCell: () => ({ colSpan: 2 }) }, { ...columns[1], onHeaderCell: () => ({ colSpan: 0 }) }] });
    expect(screen.getAllByRole('columnheader').map((header) => [header.textContent?.trim(), header.getAttribute('colspan')])).toEqual([['Name', '2']]);
  });

  it('rowClassName, onRow and onHeaderRow', async () => {
    const click = vi.fn();
    await show({
      rowClassName: (record: Person) => `row-${record.key}`,
      onRow: (record: Person) => ({ onclick: () => click(record.name), 'data-x': record.age }),
      onHeaderRow: () => ({ class: 'head' })
    });
    const first = document.querySelector('tbody > tr')!;
    expect(first.classList.contains('row-1')).toBe(true);
    expect(first.getAttribute('data-x')).toBe('32');
    await fireEvent.click(first);
    expect(click).toHaveBeenCalledWith('John');
    expect(document.querySelector('thead > tr')!.classList.contains('head')).toBe(true);
  });

  it('classNames and styles reach their parts', async () => {
    const { container } = await show({
      title: 'T',
      footer: 'F',
      classNames: { root: 'r', title: 't', footer: 'f', header: { cell: 'hc' }, body: { row: 'br', cell: 'bc' } },
      styles: { root: { color: 'red' }, body: { cell: { 'font-size': '13px' } } }
    });
    const root = container.querySelector('.ads-table-wrapper') as HTMLElement;
    expect(root.classList.contains('r')).toBe(true);
    expect(root.style.color).toBe('red');
    expect(container.querySelector('.ads-table-title.t')).not.toBeNull();
    expect(container.querySelector('.ads-table-footer.f')).not.toBeNull();
    expect(container.querySelector('thead th.hc')).not.toBeNull();
    expect(container.querySelector('tbody tr.br td.bc')).not.toBeNull();
    expect((container.querySelector('tbody td') as HTMLElement).style.fontSize).toBe('13px');
  });

  it('pagination placement: top and bottom, none', async () => {
    const many = Array.from({ length: 12 }, (_, index) => ({ key: String(index), name: `N${index}`, age: index }));
    const { container } = await show({ dataSource: many, pagination: { placement: ['topStart', 'bottomCenter'] } });
    const pagers = container.querySelectorAll('.ads-table-pagination');
    expect(pagers).toHaveLength(2);
    expect(pagers[0].classList.contains('ads-table-pagination-start')).toBe(true);
    expect(pagers[1].classList.contains('ads-table-pagination-center')).toBe(true);
    document.body.innerHTML = '';
    const none = await show({ dataSource: many, pagination: { placement: ['none'] } });
    expect(none.container.querySelector('.ads-table-pagination')).toBeNull();
    expect(bodyTexts()).toHaveLength(10);
  });

  it('tableLayout, scroll.x and scroll.y shape the table and its area', async () => {
    const { container } = await show({ tableLayout: 'fixed', scroll: { x: 900, y: 200 } });
    const table = container.querySelector('table')!;
    expect(table.style.tableLayout).toBe('fixed');
    expect(table.style.width).toBe('900px');
    expect((container.querySelector('.ads-table-content') as HTMLElement).style.maxHeight).toBe('200px');
    expect(container.querySelector('thead th')!.classList.contains('ads-table-cell-sticky')).toBe(true);
  });

  it('a fixed column, an ellipsis or a fixed header make the layout fixed by default', async () => {
    const { container } = await show({ columns: [{ ...columns[0], ellipsis: true }, columns[1]] });
    expect(container.querySelector('table')!.style.tableLayout).toBe('fixed');
  });

  it('rowHoverable false drops the hover class', async () => {
    const { container } = await show({ rowHoverable: false });
    expect(container.querySelector('.ads-table')!.classList.contains('ads-table-hoverable')).toBe(false);
  });

  it('responsive leaves a column out below its breakpoints (T14)', async () => {
    // jsdom has no media queries: matchMedia says false, so only `xs` is true.
    vi.stubGlobal(
      'matchMedia',
      (query: string) =>
        ({ matches: query.startsWith('not all'), media: query, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList
    );
    try {
      await show({ columns: [columns[0], { ...columns[1], responsive: ['md'] }] });
      expect(screen.getAllByRole('columnheader')).toHaveLength(1);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('nativeElement and scrollTo', async () => {
    const { component, container } = await show({ scroll: { y: 100 } });
    const table = component as unknown as { nativeElement(): HTMLElement; scrollTo(options: object): void };
    expect(table.nativeElement()).toBe(container.querySelector('.ads-table-wrapper'));
    table.scrollTo({ top: 40 });
    expect((container.querySelector('.ads-table-content') as HTMLElement).scrollTop).toBe(40);
  });

  it('onscroll tells the scroll of the body', async () => {
    const onscroll = vi.fn();
    const { container } = await show({ scroll: { y: 100 }, onscroll });
    await fireEvent.scroll(container.querySelector('.ads-table-content')!);
    expect(onscroll).toHaveBeenCalledTimes(1);
  });

  it('locale replaces the texts', async () => {
    await show({ rowSelection: {}, locale: { selectRow: 'Choose', selectAll: 'Choose page' } });
    expect(screen.getAllByRole('checkbox', { name: 'Choose' })).toHaveLength(3);
    expect(within(document.querySelector('thead')!).getByRole('checkbox', { name: 'Choose page' })).toBeTruthy();
  });

  it('onresizecolumn reports the width the keys give', async () => {
    const onresizecolumn = vi.fn();
    await show({ columns: [{ ...columns[0], width: 100, resizable: true, maxWidth: 105 }], onresizecolumn });
    const handle = screen.getByRole('separator');
    await fireEvent.keyDown(handle, { key: 'ArrowRight' });
    expect(onresizecolumn).toHaveBeenCalledWith(105, expect.objectContaining({ dataIndex: 'name' }));
    await fireEvent.keyDown(handle, { key: 'Home' });
    expect(handle.getAttribute('aria-valuenow')).toBe('50');
    // At the least width nothing changes, and nothing is reported.
    await fireEvent.keyDown(handle, { key: 'Home' });
    await fireEvent.keyDown(handle, { key: 'ArrowLeft' });
    expect(onresizecolumn.mock.calls.map((call) => call[0])).toEqual([105, 50]);
  });

  it('a width the user gave, the app took and then took back is gone (R1)', async () => {
    const given = (width: number) => ({ columns: [{ ...columns[0], width, resizable: true }] });
    const view = await show(given(100));
    const width = () => document.querySelector('col')!.style.width;
    await fireEvent.keyDown(screen.getByRole('separator'), { key: 'ArrowRight' });
    expect(width()).toBe('110px');
    await view.rerender(given(110) as never);
    await view.rerender(given(100) as never);
    expect(width()).toBe('100px');
  });

  it('sticky makes the header stick to the page', async () => {
    const { container } = await show({ sticky: { offsetHeader: 64 } });
    expect(container.querySelector('thead th')!.classList.contains('ads-table-cell-sticky')).toBe(true);
    expect((container.querySelector('table') as HTMLElement).style.getPropertyValue('--ads-table-sticky-top')).toBe('64px');
  });
});

describe('more of the behavior', () => {
  it('SELECTION_ALL selects every record that can change, on every page (T27)', async () => {
    const onchange = vi.fn();
    const many = Array.from({ length: 14 }, (_, index) => ({ key: String(index), name: `N${index}`, age: index }));
    await show({
      dataSource: many,
      rowSelection: { selections: [SELECTION_ALL], getCheckboxProps: (record: Person) => ({ disabled: record.key === '12' }), onchange }
    });
    await fireEvent.click(screen.getByRole('button', { name: 'Selection menu' }));
    await tick();
    await fireEvent.click(screen.getByRole('menuitem', { name: 'Select all data' }));
    expect(onchange.mock.calls[0][0]).toHaveLength(13);
    expect(onchange.mock.calls[0][0]).not.toContain('12');
    expect(onchange.mock.calls[0][2]).toEqual({ type: 'all' });
  });

  it('a second press closes a row and reports it', async () => {
    const content = createRawSnippet(() => ({ render: () => '<p>More</p>' }));
    const onexpandedrowschange = vi.fn();
    await show({ expandable: { expandedRowRender: content, onexpandedrowschange } });
    await fireEvent.click(screen.getAllByRole('button', { name: 'Expand row' })[0]);
    await fireEvent.click(screen.getByRole('button', { name: 'Collapse row' }));
    expect(onexpandedrowschange.mock.calls.map((call) => call[0])).toEqual([['1'], []]);
  });

  it("the expand column's columnTitle: a text, or a snippet that gets the expand-all control", async () => {
    const content = createRawSnippet(() => ({ render: () => '<p>More</p>' }));
    await show({ expandable: { expandedRowRender: content, columnTitle: 'More' } });
    expect(document.querySelector('thead th')!.textContent?.trim()).toBe('More');
    document.body.innerHTML = '';
    const columnTitle = createRawSnippet((info: () => { expandAll: unknown }) => ({
      render: () => `<b>${info().expandAll ? 'with' : 'without'}</b>`
    }));
    await show({ expandable: { expandedRowRender: content, columnTitle, showExpandAll: true } });
    expect(document.querySelector('thead th')!.textContent?.trim()).toBe('with');
  });

  it('components.table draws the table element', async () => {
    const { container } = await show({ components: { table: TablePartHarness }, 'aria-label': 'Own' });
    // The harness draws a `tr` by default; the attributes of the table reach it.
    const own = container.querySelector('[data-custom="yes"]')!;
    expect(own.getAttribute('aria-label')).toBe('Own');
  });

  it('a table of the app gets the id, the size and the row count; virtual rows are drawn in it', async () => {
    const many = Array.from({ length: 200 }, (_, index) => ({ key: String(index), name: `N${index}`, age: index }));
    const { container } = await show({ components: { table: TableTag }, dataSource: many, pagination: false, virtual: true, scroll: { x: 1700, y: 100 } });
    const table = container.querySelector('table')!;
    expect(table.style.width).toBe('1700px');
    expect(table.style.tableLayout).toBe('fixed');
    expect(table.getAttribute('aria-rowcount')).toBe('201');
    expect(table.id).not.toBe('');
    expect(bodyTexts()[0]).toEqual(['N0', '0']);
    expect(bodyTexts().length).toBeLessThan(60);
    document.body.innerHTML = '';
    // A component that draws no table at all does not break the page.
    await show({ components: { table: TablePartHarness }, dataSource: many, pagination: false, virtual: true, scroll: { y: 100 } });
    expect(bodyTexts()[0]).toEqual(['N0', '0']);
  });

  it('a drag of the resize handle with the pointer changes the width (R1)', async () => {
    const onresizecolumn = vi.fn();
    await show({ columns: [{ ...columns[0], width: 100, resizable: true }, columns[1]], onresizecolumn });
    const handle = screen.getByRole('separator') as HTMLElement & { setPointerCapture?: unknown };
    handle.setPointerCapture = () => {};
    await fireEvent.pointerDown(handle, { button: 0, clientX: 10, pointerId: 1 });
    expect(handle.classList.contains('ads-table-resize-handle-active')).toBe(true);
    await fireEvent.pointerMove(handle, { clientX: 50, pointerId: 1 });
    await fireEvent.pointerUp(handle, { pointerId: 1 });
    expect(onresizecolumn).toHaveBeenLastCalledWith(140, expect.objectContaining({ dataIndex: 'name' }));
    expect(handle.getAttribute('aria-valuenow')).toBe('140');
    expect(handle.classList.contains('ads-table-resize-handle-active')).toBe(false);
  });

  it('scrollTo by key brings the row into view; with scroll.y it sets the position of the body', async () => {
    const into = vi.fn();
    Element.prototype.scrollIntoView = into;
    const { component } = await show();
    (component as unknown as { scrollTo(options: object): void }).scrollTo({ key: '2', align: 'center' });
    expect(into).toHaveBeenCalledWith({ block: 'center' });
    document.body.innerHTML = '';
    const second = await show({ scroll: { y: 100 } });
    (second.component as unknown as { scrollTo(options: object): void }).scrollTo({ index: 1, offset: 0 });
    expect((second.container.querySelector('.ads-table-content') as HTMLElement).scrollTop).toBe(0);
  });

  it('sticky with scroll.x shifts the header with the page instead', async () => {
    const { container } = await show({ sticky: true, scroll: { x: 900 } });
    expect(container.querySelector('.ads-table')!.classList.contains('ads-table-sticky-shifted')).toBe(true);
    window.dispatchEvent(new Event('scroll'));
    expect((container.querySelector('table') as HTMLElement).style.getPropertyValue('--ads-table-head-shift')).toBe('0px');
  });
});
