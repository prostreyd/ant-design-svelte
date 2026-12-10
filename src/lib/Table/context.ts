// What the parts written inside a Table (columns as markup, the summary) share with it (specs/table.md).
import { getContext, setContext } from 'svelte';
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

/** What a summary cell needs from the table: where a fixed column stands. */
export interface SummaryTable {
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
