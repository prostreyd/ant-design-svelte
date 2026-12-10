import type { TableLocale } from './types.js';

/**
 * The texts of a Table in English, as the React demos show them (observed 2026-12-07), until there is a global setting.
 * `resizeColumn` and `loading` are ours: React and Vue give the resize handle and the spinner no name.
 */
export const TABLE_LOCALE: Readonly<TableLocale> = Object.freeze({
  emptyText: 'No data',
  filterTitle: 'Filter menu',
  filterConfirm: 'OK',
  filterReset: 'Reset',
  filterEmptyText: 'No filters',
  filterCheckAll: 'Select all items',
  filterSearchPlaceholder: 'Search in filters',
  selectAll: 'Select current page',
  selectInvert: 'Invert current page',
  selectNone: 'Clear all data',
  selectionAll: 'Select all data',
  selectRow: 'Select row',
  selectionMenu: 'Selection menu',
  sortTitle: 'Sort',
  triggerAsc: 'Click to sort ascending',
  triggerDesc: 'Click to sort descending',
  cancelSort: 'Click to cancel sorting',
  expand: 'Expand row',
  collapse: 'Collapse row',
  expandAll: 'Expand all rows',
  collapseAll: 'Collapse all rows',
  resizeColumn: 'Resize column',
  loading: 'Loading'
});
