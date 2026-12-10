// The Table (specs/table.md): cells, keys, sorting, pages, selection, expansion and tree data.
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Table from '../src/lib/Table/Table.svelte';
import type { TableColumnsType } from '../src/lib/Table/types';

interface Person {
  key: string;
  name: string;
  age: number;
  address?: { city: string };
  children?: Person[];
}

const people = (): Person[] => [
  { key: '1', name: 'John', age: 32, address: { city: 'London' } },
  { key: '2', name: 'Jim', age: 42, address: { city: 'Paris' } },
  { key: '3', name: 'Joe', age: 28, address: { city: 'Sydney' } }
];

const basicColumns: TableColumnsType<Person> = [
  { title: 'Name', dataIndex: 'name' },
  { title: 'Age', dataIndex: 'age' },
  { title: 'City', dataIndex: ['address', 'city'] }
];

afterEach(() => {
  vi.restoreAllMocks();
});

const show = async (props: Record<string, unknown> = {}) => {
  // The record type is the test's own: the props are checked by the Table's tests, not by inference here.
  const view = render(Table, { props: { dataSource: people(), columns: basicColumns, ...props } as never });
  await tick();
  return view;
};

/** The texts of the body rows, cell by cell. */
const bodyRows = () =>
  [...document.querySelectorAll('tbody > tr.ads-table-row')].map((row) =>
    [...row.querySelectorAll(':scope > td, :scope > th')].map((cell) => cell.textContent?.trim() ?? '')
  );

const names = () => bodyRows().map((cells) => cells.find((text) => /^J/.test(text)));

describe('cells (T1)', () => {
  it('shows record[dataIndex], a path array follows the nested objects', async () => {
    await show();
    expect(bodyRows()).toEqual([
      ['John', '32', 'London'],
      ['Jim', '42', 'Paris'],
      ['Joe', '28', 'Sydney']
    ]);
  });

  it('draws a native table with column headers', async () => {
    await show();
    const table = screen.getByRole('table');
    const headers = within(table).getAllByRole('columnheader');
    expect(headers.map((header) => header.textContent?.trim())).toEqual(['Name', 'Age', 'City']);
    expect(headers.every((header) => header.getAttribute('scope') === 'col')).toBe(true);
  });

  it('null and undefined show nothing', async () => {
    await show({ dataSource: [{ key: 'a', name: null, age: undefined }] });
    expect(bodyRows()[0]).toEqual(['', '', '']);
  });

  it('customRender returns the text of the cell (Q6)', async () => {
    await show({
      columns: [{ title: 'Age', dataIndex: 'age', customRender: ({ value }: { value: unknown }) => `${value} y` }]
    });
    expect(bodyRows().map((cells) => cells[0])).toEqual(['32 y', '42 y', '28 y']);
  });

  it('render draws the snippet with the value, the record and the index', async () => {
    const cell = createRawSnippet((info: () => { value: unknown; record: Person; index: number }) => ({
      render: () => `<b>${info().record.name}:${String(info().value)}:${info().index}</b>`
    }));
    await show({ columns: [{ title: 'Age', dataIndex: 'age', render: cell }] });
    expect(bodyRows().map((cells) => cells[0])).toEqual(['John:32:0', 'Jim:42:1', 'Joe:28:2']);
  });

  it('bodyCell draws the cells of columns without render (Q2 A)', async () => {
    const bodyCell = createRawSnippet((info: () => { column: { dataIndex?: unknown }; value: unknown }) => ({
      render: () => `<i>${String(info().column.dataIndex)}=${String(info().value)}</i>`
    }));
    await show({ columns: [{ title: 'Name', dataIndex: 'name' }], bodyCell });
    expect(bodyRows().map((cells) => cells[0])).toEqual(['name=John', 'name=Jim', 'name=Joe']);
  });

  it('rowScope draws the cells as row headers', async () => {
    await show({ columns: [{ title: 'Name', dataIndex: 'name', rowScope: 'row' }] });
    expect(screen.getAllByRole('rowheader')).toHaveLength(3);
  });

  it('colSpan 0 from onCell removes the cell, colSpan 2 widens it (T5)', async () => {
    await show({
      columns: [
        { title: 'Name', dataIndex: 'name', onCell: (_: Person, index: number) => (index === 0 ? { colSpan: 2 } : {}) },
        { title: 'Age', dataIndex: 'age', onCell: (_: Person, index: number) => (index === 0 ? { colSpan: 0 } : {}) }
      ]
    });
    const first = document.querySelector('tbody > tr')!;
    expect(first.children).toHaveLength(1);
    expect(first.children[0].getAttribute('colspan')).toBe('2');
  });
});

describe('header (T3)', () => {
  it('a group spans its leaves and the leaves outside span its rows', async () => {
    await show({
      columns: [
        { title: 'Name', dataIndex: 'name' },
        { title: 'Info', children: [{ title: 'Age', dataIndex: 'age' }, { title: 'City', dataIndex: ['address', 'city'] }] }
      ]
    });
    const [top, bottom] = [...document.querySelectorAll('thead > tr')];
    const name = top.children[0];
    const group = top.children[1];
    expect(name.getAttribute('rowspan')).toBe('2');
    expect(group.getAttribute('colspan')).toBe('2');
    expect(group.getAttribute('scope')).toBe('colgroup');
    expect([...bottom.children].map((cell) => cell.textContent?.trim())).toEqual(['Age', 'City']);
    expect(bodyRows()[0]).toEqual(['John', '32', 'London']);
  });

  it('showHeader false draws no header', async () => {
    await show({ showHeader: false });
    expect(document.querySelector('thead')).toBeNull();
  });

  it('hidden leaves a column out', async () => {
    await show({ columns: [{ title: 'Name', dataIndex: 'name' }, { title: 'Age', dataIndex: 'age', hidden: true }] });
    expect(bodyRows()[0]).toEqual(['John']);
  });
});

describe('keys (T4)', () => {
  it('rowKey names the key field or computes it', async () => {
    await show({ rowKey: 'name' });
    expect([...document.querySelectorAll('tbody > tr')].map((row) => row.getAttribute('data-row-key'))).toEqual([
      'John',
      'Jim',
      'Joe'
    ]);
    await show({ rowKey: (record: Person) => `id-${record.age}` });
  });

  it('a missing key warns once and the rows are still drawn', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await show({ dataSource: [{ name: 'A', age: 1 }, { name: 'B', age: 2 }] });
    expect(bodyRows()).toHaveLength(2);
    expect(warn.mock.calls.filter(([message]) => String(message).includes('no key'))).toHaveLength(1);
  });

  it('a repeated key warns and both rows are drawn', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await show({ dataSource: [{ key: 'x', name: 'A', age: 1 }, { key: 'x', name: 'B', age: 2 }] });
    expect(bodyRows()).toHaveLength(2);
    expect(warn.mock.calls.some(([message]) => String(message).includes('two records'))).toBe(true);
  });
});

describe('empty (T30)', () => {
  it('shows Empty with "No data" across all the columns', async () => {
    await show({ dataSource: [] });
    const cell = document.querySelector('.ads-table-placeholder td')!;
    expect(cell.getAttribute('colspan')).toBe('3');
    expect(cell.textContent).toContain('No data');
    // No records, no pages: React draws no Pagination under an empty table.
    expect(document.querySelector('.ads-table-pagination')).toBeNull();
  });

  it('locale.emptyText replaces it', async () => {
    await show({ dataSource: [], locale: { emptyText: 'Nothing here' } });
    expect(document.querySelector('.ads-table-placeholder td')!.textContent?.trim()).toBe('Nothing here');
  });
});

describe('error (T36, Q8)', () => {
  it('a text takes the place of the records and of the pages, as an alert across all the columns', async () => {
    const summary = vi.fn();
    const view = await show({ error: 'Could not load', pagination: { pageSize: 2 }, title: 'People', summary: createRawSnippet((data: () => readonly Person[]) => {
      summary(data());
      return { render: () => '<tr><td>sum</td></tr>' };
    }) });
    expect(bodyRows()).toEqual([]);
    const cell = document.querySelector('.ads-table-placeholder td')!;
    expect(cell.getAttribute('colspan')).toBe('3');
    expect(within(cell as HTMLElement).getByRole('alert')).toHaveTextContent('Could not load');
    expect(cell.textContent).not.toContain('No data');
    expect(document.querySelector('.ads-table-pagination')).toBeNull();
    expect(summary).toHaveBeenLastCalledWith([]);

    // Cleared, the records and the pages come back.
    await view.rerender({ error: undefined });
    expect(names()).toEqual(['John', 'Jim']);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(document.querySelector('.ads-table-pagination')).not.toBeNull();
  });

  it('a snippet is drawn, and it wins over locale.emptyText', async () => {
    const error = createRawSnippet(() => ({ render: () => '<span><button type="button">Try again</button></span>' }));
    await show({ dataSource: [], locale: { emptyText: 'Nothing here' }, error });
    expect(screen.getByRole('alert')).toContainElement(screen.getByRole('button', { name: 'Try again' }));
    expect(document.querySelector('.ads-table-placeholder td')!.textContent).not.toContain('Nothing here');
  });

  it('an empty string is no error', async () => {
    await show({ error: '' });
    expect(names()).toEqual(['John', 'Jim', 'Joe']);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('the box of the page selects nothing while the error is shown', async () => {
    await show({ error: 'Failed', rowSelection: {} });
    expect(screen.queryAllByRole('checkbox', { name: 'Select row' })).toEqual([]);
    expect(screen.getByRole('checkbox', { name: 'Select current page' })).toBeDisabled();
  });
});

describe('sorting (T6, T7, A2)', () => {
  const sortable: TableColumnsType<Person> = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Age', dataIndex: 'age', sorter: (a, b) => a.age - b.age }
  ];
  const sortButton = () => screen.getByRole('button', { name: 'Age' });
  const ageHeader = () => screen.getAllByRole('columnheader')[1];

  it('a click goes ascend, descend, then unsorted', async () => {
    await show({ columns: sortable });
    await fireEvent.click(sortButton());
    expect(names()).toEqual(['Joe', 'John', 'Jim']);
    expect(ageHeader().getAttribute('aria-sort')).toBe('ascending');
    await fireEvent.click(sortButton());
    expect(names()).toEqual(['Jim', 'John', 'Joe']);
    expect(ageHeader().getAttribute('aria-sort')).toBe('descending');
    await fireEvent.click(sortButton());
    expect(names()).toEqual(['John', 'Jim', 'Joe']);
    expect(ageHeader().hasAttribute('aria-sort')).toBe(false);
  });

  it('sortDirections changes the order of the clicks', async () => {
    await show({ columns: sortable, sortDirections: ['descend'] });
    await fireEvent.click(sortButton());
    expect(ageHeader().getAttribute('aria-sort')).toBe('descending');
    await fireEvent.click(sortButton());
    expect(ageHeader().hasAttribute('aria-sort')).toBe(false);
  });

  it('defaultSortOrder is the starting order', async () => {
    await show({ columns: [sortable[0], { ...sortable[1], defaultSortOrder: 'descend' }] });
    expect(names()).toEqual(['Jim', 'John', 'Joe']);
  });

  it('sorter true only reports: the order stays and onchange tells the order', async () => {
    const onchange = vi.fn();
    await show({ columns: [sortable[0], { title: 'Age', dataIndex: 'age', key: 'age', sorter: true }], onchange });
    await fireEvent.click(sortButton());
    expect(names()).toEqual(['John', 'Jim', 'Joe']);
    expect(onchange).toHaveBeenCalledTimes(1);
    const [, , sorter, extra] = onchange.mock.calls[0];
    expect(sorter).toMatchObject({ columnKey: 'age', field: 'age', order: 'ascend' });
    expect(extra.action).toBe('sort');
  });

  it('several sorters: a larger multiple is compared first, whatever the order of the clicks (T7)', async () => {
    const data = [
      { key: 'a', name: 'A', math: 60, chinese: 98 },
      { key: 'b', name: 'B', math: 66, chinese: 98 },
      { key: 'c', name: 'C', math: 99, chinese: 88 }
    ];
    await show({
      dataSource: data,
      columns: [
        { title: 'Name', dataIndex: 'name' },
        { title: 'Chinese', dataIndex: 'chinese', sorter: { compare: (a: typeof data[0], b: typeof data[0]) => a.chinese - b.chinese, multiple: 3 } },
        { title: 'Math', dataIndex: 'math', sorter: { compare: (a: typeof data[0], b: typeof data[0]) => a.math - b.math, multiple: 2 } }
      ]
    });
    await fireEvent.click(screen.getByRole('button', { name: 'Math' }));
    await fireEvent.click(screen.getByRole('button', { name: 'Chinese' }));
    expect(bodyRows().map((cells) => cells[0])).toEqual(['C', 'A', 'B']);
    const headers = screen.getAllByRole('columnheader');
    expect(headers[1].getAttribute('aria-sort')).toBe('ascending');
    expect(headers[2].getAttribute('aria-sort')).toBe('ascending');
  });

  it('a column without multiple clears the other sorts', async () => {
    await show({
      columns: [
        { title: 'Name', dataIndex: 'name', sorter: (a: Person, b: Person) => a.name.localeCompare(b.name) },
        sortable[1]
      ]
    });
    await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
    await fireEvent.click(sortButton());
    expect(screen.getAllByRole('columnheader')[0].hasAttribute('aria-sort')).toBe(false);
    expect(names()).toEqual(['Joe', 'John', 'Jim']);
  });

  it('a given sortOrder is followed when the app changes it (Q3 B)', async () => {
    const view = await show({ columns: [sortable[0], { ...sortable[1], sortOrder: 'ascend' }] });
    expect(names()).toEqual(['Joe', 'John', 'Jim']);
    await view.rerender({ columns: [sortable[0], { ...sortable[1], sortOrder: 'descend' }] } as never);
    expect(names()).toEqual(['Jim', 'John', 'Joe']);
  });

  it('children of tree data are sorted among themselves under their parent (T8)', async () => {
    const data: Person[] = [
      { key: 'p', name: 'Parent', age: 50, children: [{ key: 'c1', name: 'Old', age: 30 }, { key: 'c2', name: 'Young', age: 10 }] },
      { key: 'q', name: 'Other', age: 20 }
    ];
    await show({ dataSource: data, columns: sortable, expandable: { defaultExpandAllRows: true } });
    await fireEvent.click(sortButton());
    expect(bodyRows().map((cells) => cells[0])).toEqual(['Other', 'Parent', 'Young', 'Old']);
  });
});

describe('pages (T10, T11)', () => {
  const many = (count: number) => Array.from({ length: count }, (_, index) => ({ key: String(index), name: `N${index}`, age: index }));

  it('10 records a page by default, at the bottom end', async () => {
    await show({ dataSource: many(25) });
    expect(bodyRows()).toHaveLength(10);
    expect(document.querySelector('.ads-table-pagination-end')).not.toBeNull();
  });

  it('pagination false draws every record and no Pagination', async () => {
    await show({ dataSource: many(25), pagination: false });
    expect(bodyRows()).toHaveLength(25);
    expect(document.querySelector('.ads-table-pagination')).toBeNull();
  });

  it('a page change shows the page and calls onchange with paginate', async () => {
    const onchange = vi.fn();
    await show({ dataSource: many(25), onchange });
    await fireEvent.click(screen.getByRole('button', { name: 'Page 3' }));
    expect(bodyRows().map((cells) => cells[0])).toEqual(['N20', 'N21', 'N22', 'N23', 'N24']);
    expect(onchange.mock.calls[0][0]).toEqual({ current: 3, pageSize: 10, total: 25 });
    expect(onchange.mock.calls[0][3].action).toBe('paginate');
  });

  it('a total larger than the data makes the data the page (server)', async () => {
    await show({ dataSource: many(10), pagination: { total: 100, current: 4 } });
    expect(bodyRows()[0][0]).toBe('N0');
  });

  it('sorting goes back to page 1', async () => {
    await show({
      dataSource: many(25),
      columns: [{ title: 'Name', dataIndex: 'name' }, { title: 'Age', dataIndex: 'age', sorter: (a: Person, b: Person) => a.age - b.age }]
    });
    await fireEvent.click(screen.getByRole('button', { name: 'Page 2' }));
    await fireEvent.click(screen.getByRole('button', { name: 'Age' }));
    expect(bodyRows()[0][0]).toBe('N0');
  });

  it('defaultCurrent is the starting page', async () => {
    await show({ dataSource: many(25), pagination: { defaultCurrent: 2 } });
    expect(bodyRows()[0][0]).toBe('N10');
  });
});

describe('selection (T16, T17, A5)', () => {
  const boxes = () => screen.getAllByRole('checkbox') as HTMLInputElement[];

  it('a box per row named "Select row" and a header box "Select current page"', async () => {
    await show({ rowSelection: {} });
    expect(screen.getByRole('checkbox', { name: 'Select current page' })).toBeTruthy();
    expect(screen.getAllByRole('checkbox', { name: 'Select row' })).toHaveLength(3);
  });

  it('a click selects the row and reports keys, rows and the type', async () => {
    const onchange = vi.fn();
    const onselect = vi.fn();
    await show({ rowSelection: { onchange, onselect } });
    await fireEvent.click(boxes()[2]);
    expect(onchange).toHaveBeenCalledWith(['2'], [expect.objectContaining({ name: 'Jim' })], { type: 'single' });
    expect(onselect.mock.calls[0][0]).toMatchObject({ name: 'Jim' });
    expect(onselect.mock.calls[0][1]).toBe(true);
    expect(document.querySelectorAll('tr.ads-table-row-selected')).toHaveLength(1);
  });

  it('the header box selects the page and is indeterminate for some', async () => {
    const onchange = vi.fn();
    await show({ rowSelection: { onchange } });
    await fireEvent.click(boxes()[1]);
    expect(boxes()[0].indeterminate).toBe(true);
    await fireEvent.click(boxes()[0]);
    expect(onchange.mock.calls.at(-1)).toEqual([['1', '2', '3'], expect.any(Array), { type: 'all' }]);
    expect(boxes()[0].checked).toBe(true);
  });

  it('disabled rows keep their state when the page is selected', async () => {
    const onchange = vi.fn();
    await show({ rowSelection: { onchange, getCheckboxProps: (record: Person) => ({ disabled: record.key === '2' }) } });
    await fireEvent.click(boxes()[0]);
    expect(onchange.mock.calls[0][0]).toEqual(['1', '3']);
  });

  it('Shift + click selects the range from the last click (T17)', async () => {
    const onchange = vi.fn();
    await show({ rowSelection: { onchange } });
    await fireEvent.click(boxes()[1]);
    await fireEvent.click(boxes()[3], { shiftKey: true });
    expect(onchange.mock.calls.at(-1)![0]).toEqual(['1', '2', '3']);
    expect(onchange.mock.calls.at(-1)![2]).toEqual({ type: 'multiple' });
  });

  it('radio selects one row and has no header box', async () => {
    const onchange = vi.fn();
    await show({ rowSelection: { type: 'radio', onchange } });
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(3);
    expect(screen.queryByRole('checkbox')).toBeNull();
    await fireEvent.click(radios[1]);
    await fireEvent.click(radios[2]);
    expect(onchange.mock.calls.at(-1)![0]).toEqual(['3']);
  });

  it('selectedRowKeys is the starting value and is followed (Q3 B)', async () => {
    const view = await show({ rowSelection: { selectedRowKeys: ['1'] } });
    expect(boxes()[1].checked).toBe(true);
    await view.rerender({ rowSelection: { selectedRowKeys: ['3'] } });
    expect(boxes()[1].checked).toBe(false);
    expect(boxes()[3].checked).toBe(true);
  });

  it('a given array the app does not change: a click still takes effect at once (Q3 B, the value is not wrapped)', async () => {
    const onchange = vi.fn();
    const selectedRowKeys: string[] = [];
    await show({ rowSelection: { selectedRowKeys, onchange } });
    await fireEvent.click(boxes()[1]);
    expect(boxes()[1].checked).toBe(true);
    expect(document.querySelectorAll('tr.ads-table-row-selected')).toHaveLength(1);
  });

  it('defaultSelectedRowKeys is the starting value only', async () => {
    await show({ rowSelection: { defaultSelectedRowKeys: ['2'] } });
    expect(boxes()[2].checked).toBe(true);
  });

  it('checkStrictly false selects parents and children together (T18)', async () => {
    const onchange = vi.fn();
    const data: Person[] = [
      { key: 'p', name: 'Parent', age: 50, children: [{ key: 'c1', name: 'A', age: 1 }, { key: 'c2', name: 'B', age: 2 }] }
    ];
    await show({ dataSource: data, rowSelection: { checkStrictly: false, onchange }, expandable: { defaultExpandAllRows: true } });
    await fireEvent.click(screen.getAllByRole('checkbox', { name: 'Select row' })[0]);
    expect(onchange.mock.calls[0][0]).toEqual(['p', 'c1', 'c2']);
  });
});

describe('expansion (T20, T22, A4)', () => {
  const content = createRawSnippet((info: () => { record: Person }) => ({
    render: () => `<p>More about ${info().record.name}</p>`
  }));

  it('a button named "Expand row" opens the row of expandedRowRender', async () => {
    const onexpand = vi.fn();
    await show({ expandable: { expandedRowRender: content, onexpand } });
    const buttons = screen.getAllByRole('button', { name: 'Expand row' });
    expect(buttons).toHaveLength(3);
    expect(buttons[0].getAttribute('aria-expanded')).toBe('false');
    await fireEvent.click(buttons[0]);
    expect(screen.getByText('More about John')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Collapse row' }).getAttribute('aria-expanded')).toBe('true');
    expect(onexpand).toHaveBeenCalledWith(true, expect.objectContaining({ name: 'John' }));
  });

  it('rowExpandable leaves the button out of a row', async () => {
    await show({ expandable: { expandedRowRender: content, rowExpandable: (record: Person) => record.key !== '2' } });
    expect(screen.getAllByRole('button', { name: 'Expand row' })).toHaveLength(2);
  });

  it('expandRowByClick toggles on a click of the row', async () => {
    await show({ expandable: { expandedRowRender: content, expandRowByClick: true } });
    await fireEvent.click(screen.getByText('Jim'));
    expect(screen.getByText('More about Jim')).toBeTruthy();
  });

  it('the expand column stands first, then the selection column', async () => {
    await show({ expandable: { expandedRowRender: content }, rowSelection: {} });
    const header = document.querySelector('thead > tr')!;
    expect(header.children[0].classList.contains('ads-table-row-expand-icon-cell')).toBe(true);
    expect(header.children[1].classList.contains('ads-table-selection-column')).toBe(true);
  });

  it('tree data: children open under their parent, indented', async () => {
    const data: Person[] = [{ key: 'p', name: 'Parent', age: 50, children: [{ key: 'c', name: 'Child', age: 1 }] }];
    await show({ dataSource: data });
    expect(bodyRows()).toHaveLength(1);
    await fireEvent.click(screen.getByRole('button', { name: 'Expand row' }));
    expect(bodyRows().map((cells) => cells[0])).toEqual(['Parent', 'Child']);
    const indent = document.querySelectorAll<HTMLElement>('.ads-table-row-indent')[1];
    expect(indent.style.paddingInlineStart).toBe('15px');
  });

  it('showExpandAll opens every row of the page', async () => {
    const onexpandall = vi.fn();
    await show({ expandable: { expandedRowRender: content, showExpandAll: true, onexpandall } });
    await fireEvent.click(screen.getByRole('button', { name: 'Expand all rows' }));
    expect(onexpandall).toHaveBeenCalledWith(true);
    expect(screen.getAllByText(/More about/)).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Collapse all rows' })).toBeTruthy();
  });
});

describe('the table element (A1, A6)', () => {
  it('aria-label goes to the table, title labels it otherwise', async () => {
    await show({ 'aria-label': 'People' });
    expect(screen.getByRole('table', { name: 'People' })).toBeTruthy();
  });

  it('title labels the table', async () => {
    await show({ title: 'Staff' });
    expect(screen.getByRole('table', { name: 'Staff' })).toBeTruthy();
  });

  it('loading makes the table busy', async () => {
    await show({ loading: true });
    expect(screen.getByRole('table').getAttribute('aria-busy')).toBe('true');
  });

  it('size, bordered and the footer', async () => {
    const { container } = await show({ size: 'middle', bordered: true, footer: 'End' });
    const table = container.querySelector('.ads-table')!;
    expect(table.classList.contains('ads-table-medium')).toBe(true);
    expect(table.classList.contains('ads-table-bordered')).toBe(true);
    expect(container.querySelector('.ads-table-footer')!.textContent?.trim()).toBe('End');
  });

  it('a wrong size throws while developing', async () => {
    expect(() => render(Table, { props: { dataSource: [], columns: [], size: 'huge' as never } })).toThrow(RangeError);
  });
});
