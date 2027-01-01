/**
 * English: the calendar and texts of the pickers, and the texts of the other components. It is the language of the
 * library when no other is given (specs/config-provider.md, Q4).
 */
import picker from '../../internal/picker-core/locales/en.js';
import type { Locale } from '../../internal/config/locale.js';
import { defaultValidateMessages } from '../../internal/config/validateMessages.js';

const en: Locale = {
  ...picker,
  // The other components (specs/config-provider.md, Q4): the texts each one shows when no prop gives its own.
  empty: { description: 'No data' },
  modal: { okText: 'OK', cancelText: 'Cancel', close: 'Close' },
  popconfirm: { okText: 'OK', cancelText: 'Cancel' },
  pagination: {
    label: 'Pagination',
    prevPage: 'Previous Page',
    nextPage: 'Next Page',
    prev5: 'Previous 5 Pages',
    next5: 'Next 5 Pages',
    prev3: 'Previous 3 Pages',
    next3: 'Next 3 Pages',
    page: 'Page',
    pageNumber: (page: number) => `Page ${page}`,
    itemsPerPage: '/ page',
    pageSize: 'Page Size',
    jumpTo: 'Go to',
    jumpToUnit: 'Page',
    jumpToConfirm: 'OK'
  },
  table: {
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
  },
  tabs: { add: 'Add tab', remove: 'Close', more: 'More tabs' },
  select: {
    clear: 'Clear',
    remove: 'Remove',
    resultsText: (count: number) => (count === 1 ? '1 result' : `${count} results`)
  },
  input: { clear: 'Clear', showPassword: 'Show password' },
  typography: { copy: 'Copy', copied: 'Copied', edit: 'Edit', expand: 'Expand', collapse: 'Collapse' },
  form: { optional: '(optional)', tooltip: 'More information', validateMessages: defaultValidateMessages },
  alert: { info: 'Info', success: 'Success', warning: 'Warning', error: 'Error', close: 'Close' },
  checkbox: { required: 'required' },
  tag: { close: 'Close' },
  drawer: { close: 'Close', resize: 'Resize' },
  menu: { more: 'More' },
  message: { info: 'Info', success: 'Success', error: 'Error', warning: 'Warning', loading: 'Loading', close: 'Close' },
  notification: { open: '', info: 'Info', success: 'Success', error: 'Error', warning: 'Warning', close: 'Close' }
};

export default en;
