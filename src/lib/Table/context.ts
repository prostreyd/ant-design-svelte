// What the parts written inside a Table (columns as markup, the summary) share with it (specs/table.md).
import { getContext, setContext, type Snippet } from 'svelte';
import type { MarkupEntry, MarkupRegistry } from '../internal/markup/registry.svelte.js';

/** A `TableColumn` or `TableColumnGroup` written in the markup. */
export interface ColumnEntry extends MarkupEntry {
  parent: ColumnEntry | undefined;
  group: boolean;
  props: () => Record<string, unknown>;
}

const COLUMNS = Symbol('ads-table-columns');
const PARENT = Symbol('ads-table-column-parent');
const SUMMARY = Symbol('ads-table-summary');
const SUMMARY_PART = Symbol('ads-table-summary-part');

export function setColumnRegistry(registry: MarkupRegistry<ColumnEntry>): void {
  setContext(COLUMNS, registry);
}

export function getColumnRegistry(): MarkupRegistry<ColumnEntry> | undefined {
  return getContext<MarkupRegistry<ColumnEntry> | undefined>(COLUMNS);
}

export function setParentColumn(entry: ColumnEntry): void {
  setContext(PARENT, entry);
}

export function getParentColumn(): ColumnEntry | undefined {
  return getContext<ColumnEntry | undefined>(PARENT);
}

/** What the summary needs from the table: where a fixed column and a fixed row stand, and a place under the header. */
export interface SummaryTable {
  /** The body scrolls: the rows of `fixed="top"` go under the header. */
  readonly raises: boolean;
  /** Draws the rows under the header until the function it returns is called. */
  raise(content: Snippet): () => void;
  /** The height of the fixed rows between `row` and the edge it sticks to, px, once it is measured. */
  inset(row: Element): number | undefined;
  /** The class and style of a cell that starts at leaf `index` and spans `colSpan` leaves. */
  cell(index: number, colSpan: number): { class: string | undefined; style: string | undefined };
}

export function setSummaryTable(table: SummaryTable): void {
  setContext(SUMMARY, table);
}

export function getSummaryTable(): SummaryTable | undefined {
  return getContext<SummaryTable | undefined>(SUMMARY);
}

/** The `fixed` of the `TableSummary` around a row. */
export interface SummaryPart {
  readonly fixed: 'top' | 'bottom' | undefined;
}

export function setSummaryPart(part: SummaryPart): void {
  setContext(SUMMARY_PART, part);
}

export function getSummaryPart(): SummaryPart | undefined {
  return getContext<SummaryPart | undefined>(SUMMARY_PART);
}
