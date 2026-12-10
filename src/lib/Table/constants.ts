// The markers and choices of the table (specs/table.md, P10): named exports with the names of React's statics.

/** Where the selection column stands when written in `columns`. */
export const SELECTION_COLUMN = Object.freeze({ __tableColumn: 'selection' as const });

/** Where the expand column stands when written in `columns`. */
export const EXPAND_COLUMN = Object.freeze({ __tableColumn: 'expand' as const });

/** In `rowSelection.selections`: select every record that can change, on every page. */
export const SELECTION_ALL = 'SELECT_ALL' as const;

/** In `rowSelection.selections`: invert the records of the page. */
export const SELECTION_INVERT = 'SELECT_INVERT' as const;

/** In `rowSelection.selections`: clear the selection. */
export const SELECTION_NONE = 'SELECT_NONE' as const;

export const TABLE_SIZES = ['large', 'medium', 'middle', 'small'] as const;

export const TABLE_PAGINATION_PLACEMENTS = [
  'topStart',
  'topCenter',
  'topEnd',
  'bottomStart',
  'bottomCenter',
  'bottomEnd',
  'none'
] as const;
