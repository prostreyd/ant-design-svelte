// The columns of a table (specs/table.md, T2, T3, T5, T13, T14, T24): their keys, the tree of groups, the leaves and the rows
// of the header. No Svelte, no DOM.
import { EXPAND_COLUMN, SELECTION_COLUMN } from './constants.js';
import type { TableCellAttributes, TableColumnGroupType, TableColumnsType, TableColumnType, TableFixed } from './types.js';

export type ColumnKind = 'data' | 'selection' | 'expand';

type AnyColumn<T> = TableColumnType<T> | TableColumnGroupType<T>;

export interface ColumnNode<T> {
  key: string;
  kind: ColumnKind;
  column: AnyColumn<T>;
  fixed: 'start' | 'end' | undefined;
  children: ColumnNode<T>[] | undefined;
}

export interface LeafColumn<T> {
  key: string;
  kind: ColumnKind;
  column: TableColumnType<T>;
  fixed: 'start' | 'end' | undefined;
}

export interface HeaderCell<T> {
  node: ColumnNode<T>;
  /** What the column's `onHeaderCell` gave. */
  given: TableCellAttributes;
  colSpan: number;
  rowSpan: number;
  /** The first and the last leaf under the cell. */
  first: number;
  last: number;
}

export function isSelectionMarker(value: unknown): boolean {
  return value === SELECTION_COLUMN;
}

export function isExpandMarker(value: unknown): boolean {
  return value === EXPAND_COLUMN;
}

export function isGroup<T>(column: AnyColumn<T>): column is TableColumnGroupType<T> {
  return Array.isArray((column as TableColumnGroupType<T>).children);
}

/** `true` and `'left'` mean the start edge, `'right'` the end one (P7). */
export function normalizeFixed(fixed: TableFixed | undefined): 'start' | 'end' | undefined {
  if (fixed === true || fixed === 'start' || fixed === 'left') return 'start';
  if (fixed === 'end' || fixed === 'right') return 'end';
  return undefined;
}

/** The key of a column: its `key`, else its `dataIndex`, else its place. */
function ownKey<T>(column: AnyColumn<T>, place: string): string {
  if (column.key !== undefined && column.key !== null) return String(column.key);
  const dataIndex = (column as TableColumnType<T>).dataIndex;
  if (dataIndex !== undefined && dataIndex !== null) {
    return Array.isArray(dataIndex) ? dataIndex.join('.') : String(dataIndex);
  }
  return `__column-${place}`;
}

/** A span among the attributes of a cell, in either spelling. */
export function spanOf(attributes: TableCellAttributes | undefined, name: 'colSpan' | 'rowSpan'): number | undefined {
  if (!attributes) return undefined;
  const lower = name === 'colSpan' ? attributes.colspan : attributes.rowspan;
  const value = attributes[name] ?? lower;
  return value === undefined || value === null ? undefined : Number(value);
}

/** The given props of the column win over the shared ones (`column` of the table). */
function withShared<T>(column: TableColumnType<T>, shared: Partial<TableColumnType<T>> | undefined): TableColumnType<T> {
  if (!shared) return column;
  const merged: Record<string, unknown> = { ...shared };
  for (const [name, value] of Object.entries(column)) if (value !== undefined) merged[name] = value;
  return merged as TableColumnType<T>;
}

export interface ColumnTreeOptions<T> {
  shared?: Partial<TableColumnType<T>>;
  /** Whether a column is drawn (its `hidden` and `responsive`). */
  visible?: (column: AnyColumn<T>) => boolean;
  selection?: { column: TableColumnType<T>; fixed: 'start' | 'end' | undefined };
  expand?: { column: TableColumnType<T>; fixed: 'start' | 'end' | undefined };
}

/**
 * The tree of the columns that are drawn, with keys unique among them. The selection and expand columns go where their
 * markers stand, else at the start, the expand column first (as React). A group with nothing drawn under it is left out.
 */
export function buildColumnTree<T>(columns: TableColumnsType<T>, options: ColumnTreeOptions<T> = {}): ColumnNode<T>[] {
  const used = new Set<string>();
  const unique = (key: string, place: string) => {
    const result = used.has(key) ? `${key}__${place}` : key;
    used.add(result);
    return result;
  };
  const visible = options.visible ?? (() => true);
  let selectionPlaced = false;
  let expandPlaced = false;

  const special = (kind: 'selection' | 'expand'): ColumnNode<T> | undefined => {
    const given = kind === 'selection' ? options.selection : options.expand;
    if (!given) return undefined;
    if (kind === 'selection') selectionPlaced = true;
    else expandPlaced = true;
    const key = kind === 'selection' ? '__selection' : '__expand';
    used.add(key);
    return { key, kind, column: given.column, fixed: given.fixed, children: undefined };
  };

  // A column that is not drawn takes its key all the same: the key of a column does not depend on what is drawn, or its sort
  // and its filter would be looked up under the key of another column (T13).
  const walk = (
    list: TableColumnsType<T>,
    prefix: string,
    inherited: 'start' | 'end' | undefined,
    drawn: boolean
  ): ColumnNode<T>[] => {
    const nodes: ColumnNode<T>[] = [];
    list.forEach((item, index) => {
      const place = prefix ? `${prefix}-${index}` : String(index);
      if (isSelectionMarker(item)) {
        const node = selectionPlaced ? undefined : special('selection');
        if (node) nodes.push(node);
        return;
      }
      if (isExpandMarker(item)) {
        const node = expandPlaced ? undefined : special('expand');
        if (node) nodes.push(node);
        return;
      }
      const column = item as AnyColumn<T>;
      const fixed = normalizeFixed(column.fixed) ?? inherited;
      if (isGroup(column)) {
        const children = walk(column.children, place, fixed, drawn && visible(column));
        const key = unique(ownKey(column, place), place);
        if (children.length > 0) nodes.push({ key, kind: 'data', column, fixed, children });
        return;
      }
      const merged = withShared(column, options.shared);
      const key = unique(ownKey(merged, place), place);
      if (!drawn || !visible(merged)) return;
      nodes.push({ key, kind: 'data', column: merged, fixed: normalizeFixed(merged.fixed) ?? fixed, children: undefined });
    });
    return nodes;
  };

  const tree = walk(columns, '', undefined, true);
  // The columns of the table that the app did not place stand at the start: expand, then selection.
  const front: ColumnNode<T>[] = [];
  if (options.expand && !expandPlaced) front.push(special('expand')!);
  if (options.selection && !selectionPlaced) front.push(special('selection')!);
  // At the start, before a column fixed there, they are fixed too, so that nothing scrolls under them.
  const firstData = leavesOf(tree).find((leaf) => leaf.kind === 'data');
  if (firstData?.fixed === 'start') for (const node of front) node.fixed ??= 'start';
  return [...front, ...tree];
}

/** The columns under the tree, in order. */
export function leavesOf<T>(nodes: readonly ColumnNode<T>[]): LeafColumn<T>[] {
  const leaves: LeafColumn<T>[] = [];
  const walk = (list: readonly ColumnNode<T>[]) => {
    for (const node of list) {
      if (node.children) walk(node.children);
      else leaves.push({ key: node.key, kind: node.kind, column: node.column as TableColumnType<T>, fixed: node.fixed });
    }
  };
  walk(nodes);
  return leaves;
}

/** Every data column given, drawn or not (hidden, or out of its breakpoints): their states are kept (T13). */
export function allDataColumns<T>(
  columns: TableColumnsType<T>,
  shared?: Partial<TableColumnType<T>>
): LeafColumn<T>[] {
  return leavesOf(buildColumnTree(columns, { shared })).filter((leaf) => leaf.kind === 'data');
}

function depthOf<T>(nodes: readonly ColumnNode<T>[]): number {
  let depth = 0;
  for (const node of nodes) depth = Math.max(depth, node.children ? 1 + depthOf(node.children) : 1);
  return depth;
}

/**
 * The rows of the header (T3): a group spans the leaves under it, a leaf spans the rows below it. A leaf's `colSpan` widens
 * its header cell over the next ones; the spans its `onHeaderCell` gives win; a cell with a span of 0 is not drawn (T5).
 */
export function headerRowsOf<T>(nodes: readonly ColumnNode<T>[]): HeaderCell<T>[][] {
  const depth = depthOf(nodes);
  const rows: HeaderCell<T>[][] = Array.from({ length: depth }, () => []);
  let leaf = 0;
  const walk = (list: readonly ColumnNode<T>[], level: number) => {
    for (const node of list) {
      const first = leaf;
      const given: TableCellAttributes = node.column.onHeaderCell?.(node.column) ?? {};
      if (node.children) {
        walk(node.children, level + 1);
        const colSpan = spanOf(given, 'colSpan') ?? leaf - first;
        rows[level].push({ node, given, colSpan, rowSpan: spanOf(given, 'rowSpan') ?? 1, first, last: leaf - 1 });
      } else {
        leaf++;
        const own = spanOf(given, 'colSpan') ?? (node.column as TableColumnType<T>).colSpan;
        const colSpan = typeof own === 'number' && own >= 0 ? own : 1;
        const rowSpan = spanOf(given, 'rowSpan') ?? depth - level;
        rows[level].push({ node, given, colSpan, rowSpan, first, last: first + Math.max(colSpan, 1) - 1 });
      }
    }
  };
  walk(nodes, 0);
  return rows.map((row) => row.filter((cell) => cell.colSpan > 0 && cell.rowSpan > 0));
}

/** The leaf columns in the order of the tree, a flat list for `onHeaderRow`. */
export function columnsOfRow<T>(row: readonly HeaderCell<T>[]): TableColumnType<T>[] {
  return row.map((cell) => cell.node.column as TableColumnType<T>);
}

/**
 * The offsets of the fixed columns from their edge, px, by leaf index (T24): a column fixed at the start stands after the
 * widths of the ones fixed before it; at the end, before those after it.
 */
export function fixedOffsets<T>(leaves: readonly LeafColumn<T>[], widths: readonly number[]): (number | undefined)[] {
  const offsets: (number | undefined)[] = leaves.map(() => undefined);
  let start = 0;
  for (let index = 0; index < leaves.length; index++) {
    if (leaves[index].fixed !== 'start') continue;
    offsets[index] = start;
    start += widths[index] ?? 0;
  }
  let end = 0;
  for (let index = leaves.length - 1; index >= 0; index--) {
    if (leaves[index].fixed !== 'end') continue;
    offsets[index] = end;
    end += widths[index] ?? 0;
  }
  return offsets;
}

/** A width given in a column as a CSS length (`120` → `120px`). */
export function cssLength(value: number | string | undefined): string | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  return typeof value === 'number' ? `${value}px` : value;
}
