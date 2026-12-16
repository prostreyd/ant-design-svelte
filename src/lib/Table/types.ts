import type { Component, ComponentProps, Snippet } from 'svelte';
import type { HTMLAttributes, HTMLTdAttributes, HTMLThAttributes } from 'svelte/elements';
import type { DropdownProps } from '../Dropdown/types.js';
import type { Breakpoint } from '../Grid/types.js';
import type { SemanticStyle } from '../internal/semantic.js';
import type { PaginationProps } from '../Pagination/types.js';
import type Spin from '../Spin/Spin.svelte';
import type Tooltip from '../Tooltip/Tooltip.svelte';
import type {
  EXPAND_COLUMN,
  SELECTION_ALL,
  SELECTION_COLUMN,
  SELECTION_INVERT,
  SELECTION_NONE
} from './constants.js';

/** The key of a record or of a column. */
export type TableKey = string | number;

/** `medium` is the name; `middle` (Vue, React before 6) is accepted. */
export type TableSize = 'large' | 'medium' | 'middle' | 'small';

export type TableSortOrder = 'ascend' | 'descend' | null;

export type TableSortDirection = 'ascend' | 'descend';

/** The field of a record a column shows; an array is a path (`['address', 'city']`). */
export type TableDataIndex = string | number | readonly (string | number)[];

/** `'start'` and `true` fix the column at the start edge, `'end'` at the end one; `'left'`, `'right'` are accepted. */
export type TableFixed = boolean | 'start' | 'end' | 'left' | 'right';

export type TableAlign = 'left' | 'right' | 'center';

export type TableLayout = 'auto' | 'fixed';

/** A value of a filter. */
export type TableFilterKey = string | number | boolean;

/** The applied filters by column key; `null` means "not filtered". */
export type TableFilters = Record<string, TableFilterKey[] | null>;

export interface TableColumnFilterItem {
  text: string | Snippet;
  value: TableFilterKey;
  /** Sub-items: a group in the menu, a branch with `filterMode: 'tree'`. */
  children?: readonly TableColumnFilterItem[];
}

export interface TableSorterObject<T> {
  /** Compares two records for the ascending order; without it the column only reports (a server sorts). */
  compare?: (a: T, b: T, sortOrder: TableSortDirection) => number;
  /** The priority of this column when several are sorted: a larger number is compared first. */
  multiple?: number;
}

/** `true`: the column only reports a sort (a server sorts); a function sorts here. */
export type TableColumnSorter<T> = boolean | ((a: T, b: T, sortOrder: TableSortDirection) => number) | TableSorterObject<T>;

export type TableShowSorterTooltip = boolean | (Omit<ComponentProps<typeof Tooltip>, 'children' | 'title'> & {
  /** What shows the tip: the whole header (default) or the carets only. */
  target?: 'full-header' | 'sorter-icon';
});

export type TableEllipsis = boolean | { showTitle?: boolean };

/** What a cell's `render` snippet and the table's `bodyCell` snippet get. */
export interface TableCellInfo<T> {
  /** `record[dataIndex]`. */
  value: unknown;
  record: T;
  /** The place of the record among the records of the page. */
  index: number;
  column: TableColumnType<T>;
}

/** What a header title snippet gets. */
export interface TableTitleInfo<T> {
  column: TableColumnType<T> | TableColumnGroupType<T>;
  sortColumns: TableSortColumn<T>[];
  filters: TableFilters;
}

/** What the table's `headerCell` snippet gets. */
export interface TableHeaderCellInfo<T> {
  column: TableColumnType<T> | TableColumnGroupType<T>;
  /** The column's own title when it is text. */
  title: string | number | undefined;
}

export interface TableSortColumn<T> {
  column: TableColumnType<T>;
  order: TableSortDirection;
}

/** What a custom filter panel (`filterDropdown`) gets. */
export interface TableFilterDropdownProps<T> {
  /** The values chosen in the panel, not applied yet. */
  selectedKeys: TableFilterKey[];
  setSelectedKeys: (keys: readonly TableFilterKey[]) => void;
  /** Applies the chosen values; closes the panel unless `closeDropdown: false`. */
  confirm: (options?: { closeDropdown?: boolean }) => void;
  /** Clears the chosen values; applies them unless `confirm: false`, closes unless `closeDropdown: false`. */
  clearFilters: (options?: { confirm?: boolean; closeDropdown?: boolean }) => void;
  /** Closes the panel without applying. */
  close: () => void;
  filters: readonly TableColumnFilterItem[] | undefined;
  /** Whether the panel is open. */
  open: boolean;
  column: TableColumnType<T>;
}

/** Attributes and handlers of a cell (`onCell`, `onHeaderCell`). `colSpan` or `rowSpan` 0 removes the cell. */
export type TableCellAttributes = Omit<HTMLTdAttributes, 'children'> & {
  /** React's spelling of `colspan`. */
  colSpan?: number;
  /** React's spelling of `rowspan`. */
  rowSpan?: number;
} & Record<`data-${string}`, unknown>;

export type TableHeaderCellAttributes = Omit<HTMLThAttributes, 'children'> & {
  colSpan?: number;
  rowSpan?: number;
} & Record<`data-${string}`, unknown>;

/** Attributes and handlers of a row (`onRow`, `onHeaderRow`). */
export type TableRowAttributes = Omit<HTMLAttributes<HTMLTableRowElement>, 'children'> & Record<`data-${string}`, unknown>;

interface TableColumnCommon<T> {
  /** Unique among the columns; the `dataIndex` stands in for it. */
  key?: TableKey;
  title?: string | number | Snippet<[TableTitleInfo<T>]>;
  align?: TableAlign;
  /** A class on the column's cells. */
  class?: string;
  fixed?: TableFixed;
  /** Attributes of the header cell. */
  onHeaderCell?: (column: TableColumnType<T> | TableColumnGroupType<T>) => TableHeaderCellAttributes;
  /** The column is shown only at these breakpoints. */
  responsive?: readonly Breakpoint[];
  hidden?: boolean;
}

export interface TableColumnType<T> extends TableColumnCommon<T> {
  dataIndex?: TableDataIndex;
  /** Draws the cell (a snippet). */
  render?: Snippet<[TableCellInfo<T>]>;
  /** The text of the cell, from a function (Vue's name; `render` draws markup). */
  customRender?: (info: TableCellInfo<T>) => string | number | null | undefined;
  width?: number | string;
  /** The least width: in an automatic layout, and for resizing (default 50 px there). */
  minWidth?: number;
  /** The greatest width a user can resize to. */
  maxWidth?: number;
  /** The user can drag the end of the header cell (with a numeric `width`). */
  resizable?: boolean;
  /** Draws the column's cells as row headers (`<th scope="row">`). */
  rowScope?: 'row' | 'rowgroup';
  /** How many columns the header cell spans; 0 removes it. */
  colSpan?: number;
  ellipsis?: TableEllipsis;
  onCell?: (record: T, index: number) => TableCellAttributes;

  sorter?: TableColumnSorter<T>;
  /** The order: the starting one, followed when it changes. `null`: not sorted. */
  sortOrder?: TableSortOrder;
  /** The starting order only. */
  defaultSortOrder?: TableSortOrder;
  sortDirections?: readonly TableSortDirection[];
  sortIcon?: Snippet<[{ sortOrder: TableSortOrder }]>;
  showSorterTooltip?: TableShowSorterTooltip;

  filters?: readonly TableColumnFilterItem[];
  /** Whether a record stays for an applied value. */
  onFilter?: (value: TableFilterKey, record: T) => boolean;
  /** `false`: one value at a time (radios). */
  filterMultiple?: boolean;
  filterMode?: 'menu' | 'tree';
  /** A search field in the panel; a function decides which items match the text. */
  filterSearch?: boolean | ((input: string, item: TableColumnFilterItem) => boolean);
  /** The applied values: the starting ones, followed when they change. `null`: none. */
  filteredValue?: readonly TableFilterKey[] | null;
  /** The starting values only. */
  defaultFilteredValue?: readonly TableFilterKey[] | null;
  /** Shows the filter icon as active whatever is applied (for a custom panel). */
  filtered?: boolean;
  /** Reset goes back to `defaultFilteredValue`, not to nothing. */
  filterResetToDefaultFilteredValue?: boolean;
  /** Closing the panel without OK applies what is chosen. Default `true`. */
  filterOnClose?: boolean;
  filterIcon?: Snippet<[{ filtered: boolean }]>;
  /** A panel of its own. */
  filterDropdown?: Snippet<[TableFilterDropdownProps<T>]>;
  /** Props of the Dropdown of the panel (`open`, `onopenchange`, `placement`, …). */
  filterDropdownProps?: Partial<Omit<DropdownProps, 'children' | 'menu'>>;
}

export interface TableColumnGroupType<T> extends TableColumnCommon<T> {
  children: TableColumnsType<T>;
}

export type TableSelectionColumnMarker = typeof SELECTION_COLUMN;
export type TableExpandColumnMarker = typeof EXPAND_COLUMN;

export type TableColumnsType<T> = ReadonlyArray<
  TableColumnType<T> | TableColumnGroupType<T> | TableSelectionColumnMarker | TableExpandColumnMarker
>;

export type TablePaginationPlacement = 'topStart' | 'topCenter' | 'topEnd' | 'bottomStart' | 'bottomCenter' | 'bottomEnd' | 'none';

/** The props of the table's Pagination, and where it goes. */
export type TablePaginationConfig = Omit<PaginationProps, 'current' | 'pageSize'> & {
  /** The page: the starting one, followed when it changes. */
  current?: number;
  /** The page size: the starting one, followed when it changes. */
  pageSize?: number;
  defaultCurrent?: number;
  defaultPageSize?: number;
  /** One or more places; default `['bottomEnd']`. */
  placement?: readonly TablePaginationPlacement[];
};

/** The state of the pages that `onchange` reports. */
export interface TablePaginationState {
  current: number;
  pageSize: number;
  total: number;
}

export interface TableSorterResult<T> {
  column: TableColumnType<T> | undefined;
  columnKey: TableKey | undefined;
  field: TableDataIndex | undefined;
  order: TableSortOrder;
}

export interface TableChangeExtra<T> {
  /** The records after filtering and sorting, before paging. */
  currentDataSource: T[];
  action: 'paginate' | 'sort' | 'filter';
}

export type TableSelectionType = 'checkbox' | 'radio';

export type TableSelectionChangeType = 'single' | 'multiple' | 'all' | 'none' | 'invert';

/** Props of a selection box (`getCheckboxProps`). */
export interface TableSelectionBoxProps {
  disabled?: boolean;
  name?: string;
  title?: string;
  id?: string;
  class?: string;
  style?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

export interface TableSelectionItemObject {
  key: string;
  text: string | Snippet;
  /** Gets the keys that can change on the page (not disabled). */
  onselect?: (changeableRowKeys: TableKey[]) => void;
}

export type TableSelectionItem =
  | typeof SELECTION_ALL
  | typeof SELECTION_INVERT
  | typeof SELECTION_NONE
  | TableSelectionItemObject;

export interface TableSelectionCellInfo<T> {
  checked: boolean;
  record: T;
  index: number;
  /** Draws the box the table would draw. */
  origin: Snippet;
}

export interface TableRowSelection<T> {
  type?: TableSelectionType;
  /** The selected keys: the starting ones, followed when they change. */
  selectedRowKeys?: readonly TableKey[];
  /** The starting keys only. */
  defaultSelectedRowKeys?: readonly TableKey[];
  onchange?: (selectedRowKeys: TableKey[], selectedRows: T[], info: { type: TableSelectionChangeType }) => void;
  /** One row's box changed by the user. */
  onselect?: (record: T, selected: boolean, selectedRows: T[], event: Event) => void;
  getCheckboxProps?: (record: T) => TableSelectionBoxProps;
  getTitleCheckboxProps?: () => TableSelectionBoxProps;
  /** `true`: the three built-in choices. */
  selections?: boolean | readonly TableSelectionItem[];
  hideSelectAll?: boolean;
  /** `false`: with tree data, parents and children are selected together. Default `true`. */
  checkStrictly?: boolean;
  /** Keep keys of records that are no longer in the data. */
  preserveSelectedRowKeys?: boolean;
  columnTitle?: string | Snippet<[{ origin: Snippet }]>;
  columnWidth?: number | string;
  fixed?: boolean | 'start' | 'left';
  align?: TableAlign;
  renderCell?: Snippet<[TableSelectionCellInfo<T>]>;
  onCell?: (record: T, index: number) => TableCellAttributes;
}

export interface TableExpandInfo<T> {
  record: T;
  index: number;
  /** The level of the record in tree data, 0 at the top. */
  indent: number;
  expanded: boolean;
}

/** What `components.ExpandIcon` gets, for a row and for the expand-all control. */
export interface TableExpandIconProps<T = unknown> {
  expanded: boolean;
  /** Whether there is anything to expand. */
  expandable: boolean;
  /** The row's record; `undefined` for the expand-all control. */
  record: T | undefined;
  /** The accessible name the table would give (`Expand row`, `Collapse all rows`, …). */
  label: string;
  onexpand: (event: Event) => void;
}

export interface TableExpandable<T> {
  expandedRowRender?: Snippet<[TableExpandInfo<T>]>;
  /** The expanded keys: the starting ones, followed when they change. */
  expandedRowKeys?: readonly TableKey[];
  /** The starting keys only. */
  defaultExpandedRowKeys?: readonly TableKey[];
  defaultExpandAllRows?: boolean;
  expandRowByClick?: boolean;
  rowExpandable?: (record: T) => boolean;
  expandedRowClassName?: string | ((record: T, index: number, indent: number) => string);
  /** The field of a record with its child records. Default `'children'`. */
  childrenColumnName?: string;
  /** The indent of a level of tree data, px. Default 15. */
  indentSize?: number;
  columnTitle?: string | Snippet<[{ expandAll: Snippet | undefined }]>;
  columnWidth?: number | string;
  fixed?: boolean | 'start' | 'end' | 'left' | 'right';
  showExpandColumn?: boolean;
  /** An expand-all control in the header of the expand column. */
  showExpandAll?: boolean;
  /** Draw the expanded content of every row, hidden while collapsed. */
  forceRender?: boolean;
  onexpand?: (expanded: boolean, record: T) => void;
  onexpandall?: (expanded: boolean) => void;
  onexpandedrowschange?: (expandedKeys: TableKey[]) => void;
}

/** A part drawn by the app: it gets the attributes of the element and its content as `children`. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- any component that takes the element's attributes
export type TablePartComponent = Component<any>;

export interface TableComponents {
  table?: TablePartComponent;
  header?: { wrapper?: TablePartComponent; row?: TablePartComponent; cell?: TablePartComponent };
  body?: { wrapper?: TablePartComponent; row?: TablePartComponent; cell?: TablePartComponent };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the record type of the app
  ExpandIcon?: Component<TableExpandIconProps<any>>;
}

export interface TableSticky {
  /** The distance from the top of the page (or `container`) where the header sticks, px. */
  offsetHeader?: number;
  /** The distance from the bottom where the horizontal bar sticks, px. */
  offsetScroll?: number;
  /** The element that scrolls, when it is not the page. */
  container?: HTMLElement | (() => HTMLElement);
}

export interface TableScroll {
  /** The width of the scroll area: a number of px, a CSS width, `true` (as wide as needed). */
  x?: number | string | true;
  /** The greatest height of the body; the header stays above it. */
  y?: number | string;
  /** Go to the first row after a change of page, sort or filter. */
  scrollToFirstRowOnChange?: boolean;
}

export interface TableLocale {
  emptyText: string | Snippet;
  filterTitle: string;
  filterConfirm: string;
  filterReset: string;
  filterEmptyText: string;
  filterCheckAll: string;
  filterSearchPlaceholder: string;
  selectAll: string;
  selectInvert: string;
  selectNone: string;
  selectionAll: string;
  selectRow: string;
  selectionMenu: string;
  sortTitle: string;
  triggerAsc: string;
  triggerDesc: string;
  cancelSort: string;
  expand: string;
  collapse: string;
  expandAll: string;
  collapseAll: string;
  resizeColumn: string;
  /** The name of the spinner while `loading` (ours: a spinner needs a name). */
  loading: string;
}

export type TableSemanticName = 'root' | 'section' | 'title' | 'footer' | 'content';

export interface TableClassNames {
  root?: string;
  section?: string;
  title?: string;
  footer?: string;
  content?: string;
  header?: { wrapper?: string; row?: string; cell?: string };
  body?: { wrapper?: string; row?: string; cell?: string };
  pagination?: { root?: string; item?: string };
}

export interface TableStyles {
  root?: SemanticStyle;
  section?: SemanticStyle;
  title?: SemanticStyle;
  footer?: SemanticStyle;
  content?: SemanticStyle;
  header?: { wrapper?: SemanticStyle; row?: SemanticStyle; cell?: SemanticStyle };
  body?: { wrapper?: SemanticStyle; row?: SemanticStyle; cell?: SemanticStyle };
  pagination?: { root?: SemanticStyle; item?: SemanticStyle };
}

export interface TableScrollToOptions {
  index?: number;
  key?: TableKey;
  /** A position of the body, px. */
  top?: number;
  /** The distance from the top of the area where the row ends up, px. */
  offset?: number;
  align?: 'start' | 'center' | 'end' | 'nearest';
}

export type TableSpinProps = Omit<ComponentProps<typeof Spin>, 'children'>;

export type TableProps<T> = Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'style' | 'title' | 'children' | 'onchange' | 'onscroll'> & {
  dataSource?: readonly T[];
  columns?: TableColumnsType<T>;
  rowKey?: string | ((record: T, index: number) => TableKey);
  size?: TableSize;
  bordered?: boolean;
  showHeader?: boolean;
  loading?: boolean | TableSpinProps;
  /** A failure to show in place of the rows, such as a request that failed; Pagination is hidden while it is shown. An empty string is none. Not in Ant Design. */
  error?: string | Snippet;
  title?: string | Snippet<[readonly T[]]>;
  footer?: string | Snippet<[readonly T[]]>;
  summary?: Snippet<[readonly T[]]>;
  pagination?: false | TablePaginationConfig;
  rowSelection?: TableRowSelection<T>;
  expandable?: TableExpandable<T>;
  scroll?: TableScroll;
  sticky?: boolean | TableSticky;
  tableLayout?: TableLayout;
  sortDirections?: readonly TableSortDirection[];
  showSorterTooltip?: TableShowSorterTooltip;
  rowClassName?: string | ((record: T, index: number, indent: number) => string);
  rowHoverable?: boolean;
  onRow?: (record: T, index: number) => TableRowAttributes;
  onHeaderRow?: (columns: readonly TableColumnType<T>[], index: number) => TableRowAttributes;
  /** Props every column gets unless it sets them. */
  column?: Partial<TableColumnType<T>>;
  components?: TableComponents;
  /** Where the filter panels and the selection menu go. */
  container?: HTMLElement | ((anchor: HTMLElement | null) => HTMLElement);
  locale?: Partial<TableLocale>;
  /** With a numeric `scroll.y`: only the rows near the view are in the page. */
  virtual?: boolean;
  bodyCell?: Snippet<[TableCellInfo<T>]>;
  headerCell?: Snippet<[TableHeaderCellInfo<T>]>;
  /** `TableColumn` and `TableColumnGroup` markup. */
  children?: Snippet;
  classNames?: TableClassNames;
  styles?: TableStyles;
  class?: string;
  style?: string;
  onchange?: (
    pagination: TablePaginationState,
    filters: TableFilters,
    sorter: TableSorterResult<T> | TableSorterResult<T>[],
    extra: TableChangeExtra<T>
  ) => void;
  onscroll?: (event: Event) => void;
  onresizecolumn?: (width: number, column: TableColumnType<T>) => void;
};
