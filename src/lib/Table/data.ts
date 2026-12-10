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

export interface ActiveSorter<T> {
  column: TableColumnType<T>;
  order: TableSortDirection;
}

/**
 * Sorts the records by the sorters, the first one first (T6, T7). The sort is stable, the children of tree data are sorted
 * among themselves and stay under their parent (T8). Sorters without a comparison change nothing (a server sorts).
 */
export function sortRecords<T>(records: readonly T[], sorters: readonly ActiveSorter<T>[], childrenName: string): T[] {
  const comparisons = sorters
    .map((sorter) => ({ compare: compareOf(sorter.column.sorter), order: sorter.order }))
    .filter((entry): entry is { compare: (a: T, b: T, order: TableSortDirection) => number; order: TableSortDirection } =>
      Boolean(entry.compare)
    );
  if (comparisons.length === 0) return [...records];

  const sortLevel = (list: readonly T[]): T[] => {
    const sorted = list
      .map((record, index) => ({ record, index }))
      .sort((a, b) => {
        for (const { compare, order } of comparisons) {
          const result = compare(a.record, b.record, order);
          if (result) return order === 'descend' ? -result : result;
        }
        return a.index - b.index;
      })
      .map(({ record }) => record);
    return sorted.map((record) => {
      const children = childrenOf(record, childrenName);
      return children && children.length > 0 ? ({ ...record, [childrenName]: sortLevel(children) } as T) : record;
    });
  };
  return sortLevel(records);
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
export function filterRecords<T>(records: readonly T[], filters: readonly ActiveFilter<T>[], childrenName: string): T[] {
  const active = filters.filter((filter) => typeof filter.column.onFilter === 'function' && filter.values.length > 0);
  if (active.length === 0) return [...records];
  const accepts = (record: T) =>
    active.every((filter) => filter.values.some((value) => filter.column.onFilter!(value, record)));

  const filterLevel = (list: readonly T[]): T[] => {
    const kept: T[] = [];
    for (const record of list) {
      const children = childrenOf(record, childrenName);
      const keptChildren = children && children.length > 0 ? filterLevel(children) : undefined;
      if (accepts(record)) {
        kept.push(keptChildren && keptChildren.length !== children!.length ? ({ ...record, [childrenName]: keptChildren } as T) : record);
      } else if (keptChildren && keptChildren.length > 0) {
        kept.push({ ...record, [childrenName]: keptChildren } as T);
      }
    }
    return kept;
  };
  return filterLevel(records);
}

/** The number of pages, at least 1. */
export function pageCount(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
}

/** The records of a page. */
export function pageOf<T>(records: readonly T[], current: number, pageSize: number): T[] {
  const size = Math.max(1, pageSize);
  const start = (current - 1) * size;
  return records.slice(start, start + size);
}

/** Every record of tree data, each before its children. */
export function flattenAll<T>(records: readonly T[], childrenName: string): T[] {
  const all: T[] = [];
  const walk = (list: readonly T[]) => {
    for (const record of list) {
      all.push(record);
      const children = childrenOf(record, childrenName);
      if (children) walk(children);
    }
  };
  walk(records);
  return all;
}
