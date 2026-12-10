// The parts of the Table without markup (specs/table.md): columns.ts, data.ts and the followed values.
import { render } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  allDataColumns,
  buildColumnTree,
  cssLength,
  fixedOffsets,
  headerRowsOf,
  leavesOf,
  normalizeFixed
} from '../src/lib/Table/columns';
import { EXPAND_COLUMN, SELECTION_COLUMN } from '../src/lib/Table/constants';
import { childrenOf, compareOf, filterRecords, flattenAll, keyOf, multipleOf, pageCount, pageOf, sortRecords, valueAt } from '../src/lib/Table/data';
import { FollowedValues } from '../src/lib/Table/followed.svelte';
import TableColumn from '../src/lib/Table/TableColumn.svelte';
import TableColumnGroup from '../src/lib/Table/TableColumnGroup.svelte';
import TableSummary from '../src/lib/Table/TableSummary.svelte';
import TableSummaryCell from '../src/lib/Table/TableSummaryCell.svelte';
import type { TableColumnType } from '../src/lib/Table/types';

afterEach(() => {
  vi.unstubAllEnvs();
  document.body.innerHTML = '';
});

type R = { key: string; name: string; age: number; children?: R[] };

describe('columns.ts', () => {
  it('normalizeFixed: true, start and left are the start; end and right the end; the rest nothing', () => {
    expect([true, 'start', 'left', 'end', 'right', false, undefined].map((value) => normalizeFixed(value as never))).toEqual([
      'start', 'start', 'start', 'end', 'end', undefined, undefined
    ]);
  });

  it('keys: the key, else the dataIndex (a path joined), else the place; a repeated one gets its place', () => {
    const tree = buildColumnTree<R>([{ key: 'k', title: 'A' }, { dataIndex: ['a', 'b'] }, { title: 'C' }, { dataIndex: 'name' }, { dataIndex: 'name' }]);
    expect(leavesOf(tree).map((leaf) => leaf.key)).toEqual(['k', 'a.b', '__column-2', 'name', 'name__4']);
  });

  it('shared props fill what a column leaves undefined', () => {
    const [leaf] = leavesOf(buildColumnTree<R>([{ dataIndex: 'name', align: undefined }], { shared: { align: 'right', width: 9 } }));
    expect(leaf.column).toMatchObject({ align: 'right', width: 9, dataIndex: 'name' });
  });

  it('markers stand where they are written, once; a marker without its column, or a second one, is left out', () => {
    const selection = { column: { key: '__selection' } as TableColumnType<R>, fixed: undefined };
    const tree = buildColumnTree<R>([{ dataIndex: 'name' }, SELECTION_COLUMN, SELECTION_COLUMN, EXPAND_COLUMN], { selection });
    expect(leavesOf(tree).map((leaf) => leaf.kind)).toEqual(['data', 'selection']);
  });

  it('the expand marker places the expand column; without markers expand goes first, then selection', () => {
    const selection = { column: {} as TableColumnType<R>, fixed: undefined };
    const expand = { column: {} as TableColumnType<R>, fixed: undefined };
    expect(leavesOf(buildColumnTree<R>([{ dataIndex: 'name' }, EXPAND_COLUMN], { expand })).map((leaf) => leaf.kind)).toEqual(['data', 'expand']);
    expect(leavesOf(buildColumnTree<R>([{ dataIndex: 'name' }], { selection, expand })).map((leaf) => leaf.kind)).toEqual([
      'expand', 'selection', 'data'
    ]);
  });

  it('a group with nothing drawn under it is left out; a group fixes its children', () => {
    const tree = buildColumnTree<R>(
      [{ title: 'G', fixed: 'end', children: [{ dataIndex: 'name' }] }, { title: 'H', children: [{ dataIndex: 'age', hidden: true }] }],
      { visible: (column) => !column.hidden }
    );
    expect(tree).toHaveLength(1);
    expect(leavesOf(tree)[0].fixed).toBe('end');
  });

  it('all data columns, drawn or not', () => {
    expect(allDataColumns<R>([{ dataIndex: 'name', hidden: true }]).map((leaf) => leaf.key)).toEqual(['name']);
  });

  it('header rows: a negative colSpan counts as 1, 0 removes the cell', () => {
    const rows = headerRowsOf(buildColumnTree<R>([{ dataIndex: 'name', colSpan: -1 }, { dataIndex: 'age', colSpan: 0 }]));
    expect(rows[0].map((cell) => cell.colSpan)).toEqual([1]);
  });

  it('fixed offsets: missing widths count as 0', () => {
    const leaves = leavesOf(buildColumnTree<R>([{ dataIndex: 'a', fixed: 'start' }, { dataIndex: 'b', fixed: 'start' }, { dataIndex: 'c' }, { dataIndex: 'd', fixed: 'end' }, { dataIndex: 'e', fixed: 'end' }]));
    expect(fixedOffsets(leaves, [10, 20])).toEqual([0, 10, undefined, 0, 0]);
  });

  it('cssLength: numbers in px, strings as they are, nothing for empty', () => {
    expect([cssLength(5), cssLength('2em'), cssLength(''), cssLength(undefined)]).toEqual(['5px', '2em', undefined, undefined]);
  });
});

describe('data.ts', () => {
  it('valueAt follows a path and stops at a missing step', () => {
    expect(valueAt({ a: { b: 1 } }, ['a', 'b'])).toBe(1);
    expect(valueAt({ a: null }, ['a', 'b'])).toBeUndefined();
    expect(valueAt({ a: 1 }, undefined)).toBeUndefined();
    expect(valueAt({ a: 1 }, null as never)).toBeUndefined();
  });

  it('keyOf takes a field or a function; a key that is no string or number is none', () => {
    expect(keyOf({ id: 3 }, 0, 'id')).toBe(3);
    expect(keyOf({ id: 3 }, 0, (record) => `r${record.id}`)).toBe('r3');
    expect(keyOf({ id: {} }, 0, 'id')).toBeUndefined();
  });

  it('childrenOf, compareOf, multipleOf', () => {
    expect(childrenOf({ c: 1 }, 'c')).toBeUndefined();
    expect(compareOf(true)).toBeUndefined();
    expect(compareOf({ multiple: 1 })).toBeUndefined();
    expect(multipleOf(() => 0)).toBeUndefined();
  });

  it('sortRecords: no comparison keeps the order; ties keep the order; descending', () => {
    const list: R[] = [{ key: 'a', name: 'x', age: 2 }, { key: 'b', name: 'y', age: 1 }, { key: 'c', name: 'z', age: 2 }];
    const column = { sorter: (a: R, b: R) => a.age - b.age } as TableColumnType<R>;
    expect(sortRecords(list, [{ column: { sorter: true }, order: 'ascend' }], 'children').map((r) => r.key)).toEqual(['a', 'b', 'c']);
    expect(sortRecords(list, [{ column, order: 'descend' }], 'children').map((r) => r.key)).toEqual(['a', 'c', 'b']);
  });

  it('filterRecords: a parent stays for a matching child, with only the matching branch; an empty children list', () => {
    const list: R[] = [
      { key: 'p', name: 'no', age: 1, children: [{ key: 'c1', name: 'yes', age: 1 }, { key: 'c2', name: 'no', age: 1 }] },
      { key: 'q', name: 'yes', age: 1, children: [] },
      { key: 'r', name: 'yes', age: 1, children: [{ key: 'r1', name: 'yes', age: 1 }] },
      { key: 's', name: 'no', age: 1, children: [{ key: 's1', name: 'no', age: 1 }] }
    ];
    const column = { onFilter: (value: unknown, record: R) => record.name === value } as TableColumnType<R>;
    const kept = filterRecords(list, [{ column, values: ['yes'] }], 'children');
    expect(kept.map((r) => r.key)).toEqual(['p', 'q', 'r']);
    expect(kept[0].children!.map((r) => r.key)).toEqual(['c1']);
    expect(kept[2]).toBe(list[2]);
    expect(filterRecords(list, [{ column, values: [] }], 'children')).toEqual(list);
  });

  it('pages and flattening', () => {
    expect(pageCount(0, 10)).toBe(1);
    expect(pageCount(21, 0)).toBe(21);
    expect(pageOf([1, 2, 3], 2, 0)).toEqual([2]);
    expect(flattenAll<R>([{ key: 'a', name: '', age: 0, children: [{ key: 'b', name: '', age: 0 }] }], 'children').map((r) => r.key)).toEqual(['a', 'b']);
  });
});

describe('followed values', () => {
  it('retain forgets other names and keeps the given ones', () => {
    const values = new FollowedValues<number>();
    values.set('a', undefined, 1);
    values.set('b', undefined, 2);
    values.get('c', undefined, () => 3);
    values.retain(new Set(['a', 'c']));
    expect(values.get('a', undefined, () => 0)).toBe(1);
    expect(values.get('b', undefined, () => 0)).toBe(0);
    expect(values.get('c', undefined, () => 9)).toBe(3);
  });
});

describe('the parts outside a Table', () => {
  it('in production a column or a group outside a Table draws nothing and does not throw', () => {
    vi.stubEnv('NODE_ENV', 'production');
    expect(() => render(TableColumn, { props: { title: 'X' } })).not.toThrow();
    expect(() => render(TableColumnGroup, { props: { title: 'X' } })).not.toThrow();
  });

  it('while developing a group outside a Table throws', () => {
    expect(() => render(TableColumnGroup, { props: { title: 'X' } })).toThrow(/inside a Table/);
  });

  it('a summary and a cell outside a Table: no fixed part, no layout', () => {
    render(TableSummary, { props: { fixed: 'top' } });
    const { container } = render(TableSummaryCell, { props: { align: 'center' } });
    expect(container.querySelector('td')!.className).toContain('ads-table-cell-align-center');
  });
});

describe('the last forms of the core', () => {
  it('a second expand marker is left out; a start column without a width counts 0', () => {
    const expand = { column: {} as TableColumnType<R>, fixed: undefined };
    expect(leavesOf(buildColumnTree<R>([EXPAND_COLUMN, EXPAND_COLUMN, { dataIndex: 'name' }], { expand })).map((leaf) => leaf.kind)).toEqual(['expand', 'data']);
    const leaves = leavesOf(buildColumnTree<R>([{ dataIndex: 'a', fixed: 'start' }, { dataIndex: 'b', fixed: 'start' }]));
    expect(fixedOffsets(leaves, [])).toEqual([0, 0]);
  });

  it('an accepted parent keeps only its accepted children', () => {
    const list: R[] = [{ key: 'p', name: 'yes', age: 1, children: [{ key: 'a', name: 'yes', age: 1 }, { key: 'b', name: 'no', age: 1 }] }];
    const column = { onFilter: (value: unknown, record: R) => record.name === value } as TableColumnType<R>;
    const [parent] = filterRecords(list, [{ column, values: ['yes'] }], 'children');
    expect(parent.children!.map((record) => record.key)).toEqual(['a']);
  });
});
