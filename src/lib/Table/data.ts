// What happens to the records before they are drawn (specs/table.md, T1, T4, T6 to T11): no Svelte, no DOM.
import type {
  TableColumnSorter,
  TableColumnType,
  TableDataIndex,
  TableFilterKey,
  TableKey,
  TableSortDirection
} from './types.js';

/** `record[dataIndex]`; an array is a path. A missing step gives `undefined`. */
export function valueAt(record: unknown, dataIndex: TableDataIndex | undefined): unknown {
  if (dataIndex === undefined || dataIndex === null) return undefined;
  const path = Array.isArray(dataIndex) ? dataIndex : [dataIndex as string | number];
  let value: unknown = record;
  for (const step of path) {
    if (value === null || value === undefined) return undefined;
    value = (value as Record<string | number, unknown>)[step];
  }
  return value;
}

/** The key of a record by `rowKey`, or `undefined` when it has none. */
export function keyOf<T>(
  record: T,
  index: number,
  rowKey: string | ((record: T, index: number) => TableKey)
): TableKey | undefined {
  const key = typeof rowKey === 'function' ? rowKey(record, index) : (record as Record<string, unknown>)?.[rowKey];
  return typeof key === 'string' || typeof key === 'number' ? key : undefined;
}

/** The child records of a record of tree data, or `undefined` for a leaf. */
export function childrenOf<T>(record: T, childrenName: string): readonly T[] | undefined {
  const children = (record as Record<string, unknown>)?.[childrenName];
  return Array.isArray(children) ? (children as T[]) : undefined;
}

/** The ascending comparison of a sorter, or `undefined` when the column only reports (`true`, or no `compare`). */
export function compareOf<T>(
  sorter: TableColumnSorter<T> | undefined
): ((a: T, b: T, order: TableSortDirection) => number) | undefined {
  if (typeof sorter === 'function') return sorter;
  if (sorter && typeof sorter === 'object' && typeof sorter.compare === 'function') return sorter.compare;
  return undefined;
}

/** The priority of a sorter that takes part in a sort of several columns, else `undefined`. */
export function multipleOf<T>(sorter: TableColumnSorter<T> | undefined): number | undefined {
  return sorter && typeof sorter === 'object' && typeof sorter.multiple === 'number' ? sorter.multiple : undefined;
}

/**
 * A record of the data with its key and its child records. Sorting and filtering put these in another order and leave the
 * records alone: a copy of a record loses what its class keeps (fields made with `$state`), and a key asked for again in
 * another order may be another one (`rowKey` with the index).
 */
export interface RecordNode<T> {
  record: T;
  key: TableKey;
  children: readonly RecordNode<T>[] | undefined;
}

/** The records of the nodes as the app gets them: its own objects, a parent whose child records changed as a copy. */
export function recordsOf<T>(nodes: readonly RecordNode<T>[], childrenName: string): T[] {
  return nodes.map(({ record, children }) => {
    const own = childrenOf(record, childrenName);
    if (!own || !children) return record;
    const next = recordsOf(children, childrenName);
    if (next.length === own.length && next.every((child, index) => child === own[index])) return record;
    // An object of a class cannot be copied field by field: it is given as it is.
    const prototype = Object.getPrototypeOf(record);
    return prototype === Object.prototype || prototype === null ? { ...record, [childrenName]: next } : record;
  });
}

export interface ActiveSorter<T> {
  column: TableColumnType<T>;
  order: TableSortDirection;
}

/**
 * Sorts the records by the sorters, the first one first (T6, T7). The sort is stable, the children of tree data are sorted
 * among themselves and stay under their parent (T8). Sorters without a comparison change nothing (a server sorts).
 */
export function sortRecords<T>(nodes: readonly RecordNode<T>[], sorters: readonly ActiveSorter<T>[]): readonly RecordNode<T>[] {
  const comparisons = sorters
    .map((sorter) => ({ compare: compareOf(sorter.column.sorter), order: sorter.order }))
    .filter((entry): entry is { compare: (a: T, b: T, order: TableSortDirection) => number; order: TableSortDirection } =>
      Boolean(entry.compare)
    );
  if (comparisons.length === 0) return nodes;

  const sortLevel = (list: readonly RecordNode<T>[]): RecordNode<T>[] =>
    list
      .map((node, index) => ({ node, index }))
      .sort((a, b) => {
        for (const { compare, order } of comparisons) {
          const result = compare(a.node.record, b.node.record, order);
          if (result) return order === 'descend' ? -result : result;
        }
        return a.index - b.index;
      })
      .map(({ node }) => (node.children ? { ...node, children: sortLevel(node.children) } : node));
  return sortLevel(nodes);
}

export interface ActiveFilter<T> {
  column: TableColumnType<T>;
  values: readonly TableFilterKey[];
}

/**
 * Keeps the records that every filter accepts: a record is accepted by a filter when `onFilter` returns `true` for one of its
 * values. With tree data a record also stays when one of the records under it is accepted, with only those branches
 * (specs/table.md, T8). Filters without `onFilter` change nothing (a server filters).
 */
export function filterRecords<T>(nodes: readonly RecordNode<T>[], filters: readonly ActiveFilter<T>[]): readonly RecordNode<T>[] {
  const active = filters.filter((filter) => typeof filter.column.onFilter === 'function' && filter.values.length > 0);
  if (active.length === 0) return nodes;
  const accepts = (record: T) =>
    active.every((filter) => filter.values.some((value) => filter.column.onFilter!(value, record)));

  const filterLevel = (list: readonly RecordNode<T>[]): RecordNode<T>[] => {
    const kept: RecordNode<T>[] = [];
    for (const node of list) {
      const children = node.children && filterLevel(node.children);
      if (accepts(node.record) || (children && children.length > 0)) kept.push(children ? { ...node, children } : node);
    }
    return kept;
  };
  return filterLevel(nodes);
}

/** The number of pages, at least 1. */
export function pageCount(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
}

/** The records of a page. */
export function pageOf<T>(records: readonly T[], current: number, pageSize: number): readonly T[] {
  const size = Math.max(1, pageSize);
  const start = (current - 1) * size;
  return records.slice(start, start + size);
}

/** Every record of tree data, each before its children. */
export function flattenAll<T>(nodes: readonly RecordNode<T>[]): RecordNode<T>[] {
  return nodes.flatMap((node) => (node.children ? [node, ...flattenAll(node.children)] : [node]));
}

/** `checked` with each of `keys` added or taken out, as `on` says. */
export function switchKeys(checked: ReadonlySet<TableKey>, keys: readonly TableKey[], on: (key: TableKey) => boolean): Set<TableKey> {
  const next = new Set(checked);
  for (const key of keys) {
    if (on(key)) next.add(key);
    else next.delete(key);
  }
  return next;
}
