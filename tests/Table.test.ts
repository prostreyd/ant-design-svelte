// The Table (specs/table.md): cells, keys, sorting, pages, selection, expansion and tree data.
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Table from '../src/lib/Table/Table.svelte';
import ConfigWrap from './fixtures/ConfigWrap.svelte';
import { StateRecord } from './fixtures/StateRecord.svelte.js';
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
    expect(bodyRows()).toEqual([['A', '1', ''], ['B', '2', '']]);
    expect(warn.mock.calls.filter(([message]) => String(message).includes('no key'))).toHaveLength(1);
  });

  it('without keys a row selected on the second page reports its own record', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const onchange = vi.fn();
    const dataSource = Array.from({ length: 12 }, (_, index) => ({ name: `N${index}` }));
    await show({ dataSource, rowSelection: { onchange } });
    await fireEvent.click(screen.getByRole('button', { name: 'Page 2' }));
    await fireEvent.click(screen.getAllByRole('checkbox', { name: 'Select row' })[1]);
    expect(onchange.mock.calls[0][1]).toEqual([{ name: 'N11' }]);
  });

  it('rowKey gets the place in the data, so a key stays the same on every page and after a sort', async () => {
    const dataSource = Array.from({ length: 12 }, (_, index) => ({ name: `N${index}`, age: 12 - index }));
    const columns = [{ title: 'Name', dataIndex: 'name' }, { title: 'Age', dataIndex: 'age', sorter: (a: Person, b: Person) => a.age - b.age }];
    for (const rowKey of [(_: Person, index: number) => index, (record: Person, index: number) => `${record.name}-${index}`]) {
      await show({ dataSource, columns, rowKey });
      const keys = () => [...document.querySelectorAll('tbody > tr')].map((row) => row.getAttribute('data-row-key'));
      await fireEvent.click(screen.getByRole('button', { name: 'Page 2' }));
      expect(bodyRows()).toEqual([['N10', '2'], ['N11', '1']]);
      expect(keys()).toEqual([rowKey(dataSource[10] as Person, 10), rowKey(dataSource[11] as Person, 11)].map(String));
      await fireEvent.click(screen.getByRole('button', { name: 'Age' }));
      expect(bodyRows().slice(0, 2)).toEqual([['N11', '1'], ['N10', '2']]);
      expect(keys()[0]).toBe(String(rowKey(dataSource[11] as Person, 11)));
      document.body.innerHTML = '';
    }
  });

  it('a repeated key warns and both rows are drawn', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const onselect = vi.fn();
    await show({ dataSource: [{ key: 'x', name: 'A', age: 1 }, { key: 'x', name: 'B', age: 2 }], rowSelection: { onselect } });
    expect(bodyRows()).toEqual([['', 'A', '1', ''], ['', 'B', '2', '']]);
    await fireEvent.click(screen.getAllByRole('checkbox', { name: 'Select row' })[1]);
    expect(onselect.mock.calls[0][0]).toEqual({ key: 'x', name: 'B', age: 2 });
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

  it('an empty sortDirections: a press sorts nothing, and no hint tells of a sort to cancel', async () => {
    await show({ columns: sortable, sortDirections: [] });
    await fireEvent.click(sortButton());
    expect(names()).toEqual(['John', 'Jim', 'Joe']);
    await fireEvent.focusIn(sortButton());
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it.each(['sortOrder', 'defaultSortOrder'])('an unknown word in %s sorts nothing: development warns, production is silent', async (prop) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const columns = [sortable[0], { ...sortable[1], [prop]: 'up' }] as never;
    const view = await show({ columns });
    expect(names()).toEqual(['John', 'Jim', 'Joe']);
    expect(ageHeader().classList.contains('ads-table-column-sort')).toBe(false);
    expect(ageHeader().hasAttribute('aria-sort')).toBe(false);
    expect(warn.mock.calls.filter(([message]) => String(message).includes(`\`${prop}\``))).toHaveLength(1);
    view.unmount();
    warn.mockClear();
    vi.stubEnv('NODE_ENV', 'production');
    await show({ columns });
    expect(ageHeader().hasAttribute('aria-sort')).toBe(false);
    expect(warn).not.toHaveBeenCalled();
    vi.unstubAllEnvs();
  });

  it('an unknown word the app gives later leaves the sort of another column (T7)', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const given = (sortOrder?: string) => ({ columns: [{ ...sortable[0], sorter: true, sortOrder }, sortable[1]] }) as never;
    const view = await show(given());
    await fireEvent.click(sortButton());
    await view.rerender(given('up'));
    expect(names()).toEqual(['Joe', 'John', 'Jim']);
    expect(ageHeader().getAttribute('aria-sort')).toBe('ascending');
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
    // Each sorted header says its order (A2).
    expect(headers.map((header) => header.getAttribute('aria-sort'))).toEqual([null, 'ascending', 'ascending']);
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

  it('a sort of the user the app took and then took back is gone (Q3 B)', async () => {
    const given = (sortOrder: unknown) => ({ columns: [sortable[0], { ...sortable[1], sortOrder }] }) as never;
    const view = await show(given(null));
    await fireEvent.click(sortButton());
    await view.rerender(given('ascend'));
    expect(names()).toEqual(['Joe', 'John', 'Jim']);
    await view.rerender(given(null));
    expect(names()).toEqual(['John', 'Jim', 'Joe']);
  });

  it('a sortOrder the app gives takes the place of an earlier sort of another column (T7)', async () => {
    const onchange = vi.fn();
    const byName = (a: Person, b: Person) => a.name.localeCompare(b.name);
    const byAge = (a: Person, b: Person) => a.age - b.age;
    const given = (sortOrder: unknown, multiple?: number) => ({
      onchange,
      columns: [
        { title: 'Name', dataIndex: 'name', sorter: multiple ? { compare: byName, multiple } : byName },
        { title: 'Age', dataIndex: 'age', sorter: multiple ? { compare: byAge, multiple: 1 } : byAge, sortOrder }
      ]
    });
    const sorted = () => screen.getAllByRole('columnheader').map((header) => header.getAttribute('aria-sort'));
    const view = await show(given(undefined));
    await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
    expect(names()).toEqual(['Jim', 'Joe', 'John']);
    await view.rerender(given('ascend') as never);
    expect(names()).toEqual(['Joe', 'John', 'Jim']);
    expect(sorted()).toEqual([null, 'ascending']);
    expect(onchange).toHaveBeenCalledTimes(1);
    view.unmount();

    // With `multiple` on both, both stay.
    const several = await show(given(undefined, 2));
    await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
    await several.rerender(given('ascend', 2) as never);
    expect(sorted()).toEqual(['ascending', 'ascending']);
  });

  it('two orders the app gives at once both stay', async () => {
    const byName = (a: Person, b: Person) => a.name.localeCompare(b.name);
    const given = (sortOrder: unknown) => ({ columns: [{ title: 'Name', dataIndex: 'name', sorter: byName, sortOrder }, { ...sortable[1], sortOrder }] });
    const view = await show(given(null));
    await view.rerender(given('ascend') as never);
    expect(screen.getAllByRole('columnheader').map((header) => header.getAttribute('aria-sort'))).toEqual(['ascending', 'ascending']);
  });

  it.each([{ hidden: true }, { responsive: ['xxxl'] }])('two columns of one dataIndex, the first with %o: the one in sight sorts and filters', async (off) => {
    await show({
      columns: [
        { title: 'Short', dataIndex: 'age', ...off },
        { title: 'Age', dataIndex: 'age', sorter: (a: Person, b: Person) => a.age - b.age, filters: [{ text: 'Over 30', value: 30 }], onFilter: (value: number, record: Person) => record.age > value }
      ]
    });
    await fireEvent.click(sortButton());
    expect(bodyRows()).toEqual([['28'], ['32'], ['42']]);
    await fireEvent.click(screen.getByRole('button', { name: 'Filter menu: Age' }));
    await tick();
    await fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Over 30' }));
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(bodyRows()).toEqual([['32'], ['42']]);
  });

  it('tree records of a class with $state fields are drawn after a sort and after a filter', async () => {
    const dataSource = [new StateRecord('p', 'P', [new StateRecord('b', 'B'), new StateRecord('a', 'A')]), new StateRecord('q', 'Q')];
    const column = { title: 'Name', dataIndex: 'name', sorter: (a: Person, b: Person) => a.name.localeCompare(b.name), onFilter: (value: unknown, record: Person) => record.name === value, filters: [{ text: 'A', value: 'A' }] };
    const view = await show({ dataSource, columns: [column], expandable: { defaultExpandAllRows: true } });
    await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
    expect(bodyRows()).toEqual([['P'], ['A'], ['B'], ['Q']]);
    await view.rerender({ columns: [{ ...column, filteredValue: ['A'] }] } as never);
    expect(bodyRows()).toEqual([['P'], ['A']]);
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

  it.each([
    ['equal to the data, under a filter that leaves twelve', 30, 12, [10, 2]],
    ['equal to the data, under a filter that leaves one', 30, 1, [1]],
    ['less than the data', 5, 30, [10, 10, 10]],
    ['0 before the server answers again', 0, 30, [10, 10, 10]]
  ])('a total %s does not count: the pages are those of the records left (T11)', async (_case, total, left, pages) => {
    const columns = [
      { title: 'Name', dataIndex: 'name', filters: [{ text: 'First', value: left }], filteredValue: [left], onFilter: (value: number, record: Person) => record.age < value }
    ];
    await show({ dataSource: many(30), columns, pagination: { total } });
    const shown: string[][] = [];
    for (let page = 1; page <= pages.length; page++) {
      await fireEvent.click(screen.getByRole('button', { name: `Page ${page}` }));
      shown.push(bodyRows().map((cells) => cells[0]));
    }
    expect(screen.queryByRole('button', { name: `Page ${pages.length + 1}` })).toBeNull();
    expect(shown.map((names) => names.length)).toEqual(pages);
    expect(shown.flat()).toEqual(many(left).map((record) => record.name));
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

  it('a page given again as it was refuses nothing: the user goes on (Q3 B)', async () => {
    const view = await show({ dataSource: many(30), pagination: { current: 1 } });
    await fireEvent.click(screen.getByRole('button', { name: 'Page 3' }));
    await view.rerender({ pagination: { current: 1 } } as never);
    expect(bodyRows()[0][0]).toBe('N20');
  });

  it('a page or a page size of the user the app took and then took back is gone (Q3 B)', async () => {
    const view = await show({ dataSource: many(30), pagination: { current: 1 } });
    await fireEvent.click(screen.getByRole('button', { name: 'Page 3' }));
    await view.rerender({ pagination: { current: 3 } } as never);
    expect(bodyRows()[0][0]).toBe('N20');
    await view.rerender({ pagination: { current: 1 } } as never);
    expect(bodyRows()[0][0]).toBe('N0');
    view.unmount();

    const sized = await show({ dataSource: many(30), pagination: { pageSize: 10, showSizeChanger: true } });
    await fireEvent.mouseDown(screen.getByRole('combobox'));
    await fireEvent.click(screen.getByRole('combobox'));
    await fireEvent.click(await screen.findByText('20 / page'));
    await sized.rerender({ pagination: { pageSize: 20, showSizeChanger: true } } as never);
    expect(bodyRows()).toHaveLength(20);
    await sized.rerender({ pagination: { pageSize: 10, showSizeChanger: true } } as never);
    expect(bodyRows().map((cells) => cells[0])).toEqual(many(10).map((record) => record.name));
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

  it('a selection of the user the app took and then took back is gone, also with the same array or with none (Q3 B)', async () => {
    const chosen = () => boxes().slice(1).map((box) => box.checked);
    const first = ['1'];
    const view = await show({ rowSelection: { selectedRowKeys: first } });
    await fireEvent.click(boxes()[2]);
    expect(chosen()).toEqual([true, true, false]);
    await view.rerender({ rowSelection: { selectedRowKeys: ['1', '2'] } });
    await view.rerender({ rowSelection: { selectedRowKeys: first } });
    expect(chosen()).toEqual([true, false, false]);
    view.unmount();

    const none = await show({ rowSelection: {} });
    await fireEvent.click(boxes()[3]);
    await none.rerender({ rowSelection: { selectedRowKeys: ['2'] } });
    await none.rerender({ rowSelection: { selectedRowKeys: undefined } });
    expect(chosen()).toEqual([false, false, false]);
  });

  it.each([
    ['ConfigProvider', { config: { componentDisabled: true } }],
    ['Form', { form: { disabled: true } }]
  ])('in a disabled %s the header box and the menu of choices are disabled as the rows are', async (_name, around) => {
    const table = (rowSelection: object) => ({ props: { component: Table as never, props: { dataSource: people(), columns: basicColumns, rowSelection: { selections: true, ...rowSelection } }, ...around } });
    const view = render(ConfigWrap, table({}));
    await tick();
    expect(boxes().map((box) => box.disabled)).toEqual([true, true, true, true]);
    expect(screen.getByRole('button', { name: 'Selection menu' })).toBeDisabled();
    view.unmount();

    // A row with a `disabled` of its own takes part: the box of the page selects that row alone.
    const onchange = vi.fn();
    render(ConfigWrap, table({ onchange, getCheckboxProps: (record: Person) => (record.key === '2' ? { disabled: false } : {}) }));
    await tick();
    expect(boxes().map((box) => box.disabled)).toEqual([false, true, false, true]);
    expect(screen.getByRole('button', { name: 'Selection menu' })).toBeEnabled();
    await fireEvent.click(boxes()[0]);
    expect(onchange.mock.calls[0][0]).toEqual(['2']);
  });

  it('a given array the app does not change: a click still takes effect at once (Q3 B, the value is not wrapped)', async () => {
    const onchange = vi.fn();
    const selectedRowKeys: string[] = [];
    await show({ rowSelection: { selectedRowKeys, onchange } });
    await fireEvent.click(boxes()[1]);
    expect(boxes()[1].checked).toBe(true);
    expect(document.querySelectorAll('tr.ads-table-row-selected')).toHaveLength(1);
  });

  it('an app refuses a selection with a new array of the keys it had; the same array refuses nothing (Q3 B)', async () => {
    const kept = ['1'];
    const view = await show({ rowSelection: { selectedRowKeys: kept } });
    await fireEvent.click(boxes()[2]);
    const checked = () => boxes().slice(1).map((box) => box.checked);
    await view.rerender({ rowSelection: { selectedRowKeys: kept } } as never);
    expect(checked()).toEqual([true, true, false]);
    await view.rerender({ rowSelection: { selectedRowKeys: [...kept] } } as never);
    expect(checked()).toEqual([true, false, false]);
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

  describe('linked tree data under a filter (T18)', () => {
    const family = (): Person[] => [
      { key: 'p', name: 'Parent', age: 50, children: [{ key: 'c1', name: 'A', age: 1 }, { key: 'c2', name: 'B', age: 2 }] },
      { key: 'q', name: 'Other', age: 3 }
    ];
    /** The table with the records of `sight` left by the filter; `press` gives the keys told after each press of a box. */
    const filtered = async (sight: string[], rowSelection: Record<string, unknown> = {}) => {
      const onchange = vi.fn();
      const onselect = vi.fn();
      await show({
        dataSource: family(),
        columns: [{ title: 'Name', dataIndex: 'name', filters: [{ text: 'In sight', value: 1 }], filteredValue: [1], onFilter: (_: unknown, record: Person) => sight.includes(record.key) }],
        rowSelection: { checkStrictly: false, onchange, onselect, ...rowSelection },
        expandable: { defaultExpandAllRows: true }
      });
      const press = async (place: number, init?: object) => {
        await fireEvent.click(boxes()[place], init);
        return onchange.mock.lastCall![0];
      };
      /** The header box, then those of the rows. */
      const state = () => boxes().map((box) => (box.indeterminate ? 'half' : box.checked ? 'on' : 'off'));
      return { press, state, onselect };
    };

    it('the box of the header and the box of the parent change the records in sight only, and take them back', async () => {
      for (const place of [0, 1]) {
        const { press, state } = await filtered(['c1']);
        expect(await press(place)).toEqual(['c1']);
        expect(state()).toEqual(['on', 'half', 'on']);
        expect(await press(place)).toEqual([]);
        expect(state()).toEqual(['off', 'off', 'off']);
        document.body.innerHTML = '';
      }
    });

    it('what was selected before and is hidden stays', async () => {
      const { press, state, onselect } = await filtered(['c1'], { defaultSelectedRowKeys: ['c2'] });
      expect(state()).toEqual(['half', 'half', 'off']);
      expect(await press(1)).toEqual(['p', 'c1', 'c2']);
      expect(state()).toEqual(['on', 'on', 'on']);
      expect(await press(1)).toEqual(['c2']);
      expect(onselect.mock.calls.map(([record, selected]) => [record.key, selected])).toEqual([['p', true], ['p', false]]);
    });

    it('a parent whose children are all hidden stands for all of them', async () => {
      for (const place of [0, 1]) {
        const { press, state } = await filtered(['p'], { defaultSelectedRowKeys: ['c2'] });
        expect(state()).toEqual(['half', 'half']);
        expect(await press(place)).toEqual(['p', 'c1', 'c2']);
        expect(state()).toEqual(['on', 'on']);
        expect(await press(place)).toEqual([]);
        document.body.innerHTML = '';
      }
    });

    it('a Shift range and the inversion of the page leave the hidden records as they are', async () => {
      const range = await filtered(['c1', 'q']);
      await range.press(3);
      expect(await range.press(1, { shiftKey: true })).toEqual(['c1', 'q']);
      document.body.innerHTML = '';

      const { state } = await filtered(['c1', 'q'], { selections: true, defaultSelectedRowKeys: ['c1', 'c2'] });
      await fireEvent.click(screen.getByRole('button', { name: 'Selection menu' }));
      await tick();
      await fireEvent.click(screen.getByRole('menuitem', { name: 'Invert current page' }));
      expect(state()).toEqual(['half', 'half', 'off', 'on']);
    });

    it('a parent whose children in sight are all disabled changes nothing: the others are hidden', async () => {
      const getCheckboxProps = (record: Person) => ({ disabled: record.key === 'c1' });
      const { press, state, onselect } = await filtered(['c1', 'q'], { getCheckboxProps, defaultSelectedRowKeys: ['c2'] });
      expect(state()).toEqual(['half', 'on', 'off', 'off']);
      await fireEvent.click(boxes()[1]);
      expect(onselect).not.toHaveBeenCalled();
      expect(state()).toEqual(['half', 'on', 'off', 'off']);
      expect(await press(0)).toEqual(['p', 'c2', 'q']);
      expect(await press(0)).toEqual(['p', 'c2']);
    });

    it('a parent whose children are all disabled is selected by itself', async () => {
      const { press } = await filtered(['c1', 'c2'], { getCheckboxProps: (record: Person) => ({ disabled: record.key !== 'p' }) });
      expect(await press(1)).toEqual(['p']);
      expect(await press(0)).toEqual([]);
    });

    it('a disabled child in sight keeps its state', async () => {
      const { press } = await filtered(['c1', 'c2'], { getCheckboxProps: (record: Person) => ({ disabled: record.key === 'c2' }) });
      expect(await press(1)).toEqual(['p', 'c1']);
      expect(await press(1)).toEqual([]);
    });
  });

  it.each([
    [['c1'], ['c2', 'q']],
    [['p'], ['q']],
    [[], ['p', 'c1', 'c2', 'q']],
    [['q'], ['p', 'c1', 'c2']]
  ])('linked tree data: inverting %j gives %j (T18, T27)', async (defaultSelectedRowKeys, inverted) => {
    const onchange = vi.fn();
    const data: Person[] = [
      { key: 'p', name: 'Parent', age: 50, children: [{ key: 'c1', name: 'A', age: 1 }, { key: 'c2', name: 'B', age: 2 }] },
      { key: 'q', name: 'Other', age: 3 }
    ];
    await show({ dataSource: data, rowSelection: { checkStrictly: false, selections: true, defaultSelectedRowKeys, onchange } });
    await fireEvent.click(screen.getByRole('button', { name: 'Selection menu' }));
    await tick();
    await fireEvent.click(screen.getByRole('menuitem', { name: 'Invert current page' }));
    expect(onchange.mock.calls[0][0]).toEqual(inverted);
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

  it('an expansion of the user the app took and then took back is gone (Q3 B)', async () => {
    const data: Person[] = [{ key: 'p', name: 'Parent', age: 50, children: [{ key: 'c', name: 'Child', age: 1 }] }];
    const none: string[] = [];
    const view = await show({ dataSource: data, expandable: { expandedRowKeys: none } });
    await fireEvent.click(screen.getByRole('button', { name: 'Expand row' }));
    await view.rerender({ expandable: { expandedRowKeys: ['p'] } });
    expect(bodyRows().map((cells) => cells[0])).toEqual(['Parent', 'Child']);
    await view.rerender({ expandable: { expandedRowKeys: none } });
    expect(bodyRows().map((cells) => cells[0])).toEqual(['Parent']);
  });

  it('with expandedRowRender the child records are no rows: one button in a row, and the page is what is in sight', async () => {
    const onchange = vi.fn();
    const data: Person[] = [{ key: 'p', name: 'Parent', age: 50, children: [{ key: 'c', name: 'Child', age: 1 }] }, { key: 'q', name: 'Other', age: 2 }];
    await show({ dataSource: data, expandable: { expandedRowRender: content }, rowSelection: { onchange } });
    expect(within(document.querySelector<HTMLElement>('tbody > tr')!).getAllByRole('button')).toHaveLength(1);
    await fireEvent.click(screen.getByRole('checkbox', { name: 'Select current page' }));
    expect(onchange.mock.calls[0][0]).toEqual(['p', 'q']);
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

describe('null is as not given', () => {
  const sortable = [{ title: 'Name', dataIndex: 'name', sorter: (a: Person, b: Person) => a.name.localeCompare(b.name) }];

  it('dataSource: no records', async () => {
    await show({ dataSource: null });
    expect(bodyRows()).toEqual([]);
    expect(screen.getByText('No data')).toBeTruthy();
  });

  it('loading, error, title, footer, sticky: the table without them', async () => {
    await show({ loading: null, error: null, title: null, footer: null, sticky: null });
    expect(names()).toEqual(['John', 'Jim', 'Joe']);
    expect(screen.getByRole('table').hasAttribute('aria-busy')).toBe(false);
    expect(screen.getByRole('table').hasAttribute('aria-labelledby')).toBe(false);
    expect(document.querySelector('.ads-table-title, .ads-table-footer, .ads-table-cell-sticky, [role="alert"]')).toBeNull();
  });

  it('sortDirections, showSorterTooltip: the defaults, a click sorts up and the hint tells the next order', async () => {
    await show({ columns: sortable, sortDirections: null, showSorterTooltip: null });
    const button = screen.getByRole('button', { name: 'Name' });
    await fireEvent.click(button);
    expect(names()).toEqual(['Jim', 'Joe', 'John']);
    await fireEvent.focusIn(button);
    expect((await screen.findByRole('tooltip')).textContent?.trim()).toBe('Click to sort descending');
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
