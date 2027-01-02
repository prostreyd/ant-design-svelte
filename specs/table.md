# Table specification

Status: **agreed with the maintainer on 2026-12-07 (workflow stage 2 done)**: Q1 B (virtual now), Q2 A, Q3 B, Q4 all three,
Q5 an Orca test after all, written last; P1 to P11 accepted; column resizing taken (see "Agreed decisions"). Step 0 (2026-12-07): every component and primitive of the plan
(`ai/dependencies.md`) is in `origin/main` (0.23.0); the deviations from the plan are in "Dependencies".

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read**. The comparison uses the documentation, the
changelogs, the names of the demo files and the description blocks of the Vue demos (text only), and black-box observation of
the public demo pages.

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) 6.7.3 | `components/table/index.en-US.md`; <https://ant.design/components/table/semantic.md> | 2026-12-07 |
| Ant Design Vue 4.2.6 | `components/table/index.en-US.md` in the repository; names of `components/table/demo/`, the `<docs>` blocks of six demos | 2026-12-07 |
| NG-ZORRO (Angular) 22.2.1 | `components/table/doc/index.en-US.md`; names of `components/table/demo/` | 2026-12-07 |
| Changelogs | React `CHANGELOG.en-US.md` (6.x) | 2026-12-07 |
| WAI-ARIA APG | <https://www.w3.org/WAI/ARIA/apg/patterns/table/> and its sortable table example | 2026-12-07 |
| Black-box | the Table demo pages of ant.design, antdv.com and ng.ant.design in Chromium under Playwright: the markup of a sortable header, a filter trigger, an expand button, the selection checkboxes | 2026-12-07 |

The geometry and the colors were measured on the React demos on 2026-12-07 ("Black-box findings"). **Implemented, tested and
documented on 2026-12-07 and 2026-12-08** (stages 3 to 6); what implementation found is in "Implementation notes". Not committed.

## What it is

Rows of data in columns. The rows can be sorted, filtered, split into pages, selected, expanded (a row of details, or child
rows of tree data); the header and columns can stay in place while the body scrolls.

Exports (proposed): **`Table`**; the markup forms **`TableColumn`**, **`TableColumnGroup`**; the summary parts
**`TableSummary`**, **`TableSummaryRow`**, **`TableSummaryCell`**; the constants **`SELECTION_COLUMN`**, **`EXPAND_COLUMN`**,
**`SELECTION_ALL`**, **`SELECTION_INVERT`**, **`SELECTION_NONE`**; the types. Files: `src/lib/Table/`.

## Black-box findings (2026-12-07)

The markup of the demos (Chromium, 1440 px):

| Part | React 6.7.3 | Vue 4.2.6 | Angular 22.2.1 |
|---|---|---|---|
| Sortable header | `<th tabindex="0" aria-label="Name" aria-description="sortable" scope="col">`; the carets `aria-hidden` | `<th tabindex="0">`, no name, no description; the carets `role="presentation"` | `<th>` without `tabindex`: **not reachable by keyboard** |
| Sorted header | `aria-sort="descending"` on the `th` | `aria-sort="descending"` | not seen (no sorted demo on load) |
| Filter trigger | `<span role="button" tabindex="-1">`: **not reachable by Tab** | the same | `<span>` without role or `tabindex`: **not reachable** |
| Expand button | `<button aria-label="Expand row" aria-expanded="false">` | the same | `<button>` with **no name**, no `aria-expanded` |
| Select-all checkbox | `<input type="checkbox" aria-label="Select current page">` | `aria-label="Select all"` | the label carries `aria-label="Select all"` |
| Row checkbox | `aria-label="Select row"` | **no name** | the label carries the name of the row (`nzLabel`) |
| Selection menu trigger | `<span role="button" aria-label="Selection menu" aria-haspopup="menu" aria-expanded="false" tabindex="0">` | a `span`, no role, not focusable | a `span`, no role, not focusable |
| `<table>` | no attributes | `style="table-layout: auto"` | no attributes |

React's changelog adds: the `aria-description` on sortable columns (6.x, #53087); `aria-*` given to the table reach it even
when `scroll` splits it into two tables (#58339); localized names of the selection checkboxes and keyboard access to the
selection menu (6.7, #58969); the filter panel wrapper marked presentational (#58164); focus must not land in the hidden
measuring row (6.7.3, #60045); scrolling to the top after paging, sorting or filtering honours reduced motion (#59864).

Observed in stage 3 (React 6.7.3, 1440 px, Chromium):

- A large cell: `padding: 16px`, 14 px / 22 px, a row 55 px; medium `12px 8px` (47 px), small `8px` (39 px). Header
  `#fafafa`, weight 600, a 1 px `#f0f0f0` line under each row, a short `#f0f0f0` line between header cells. Corners 8 px.
- Hover `#fafafa`; selected `#e6f4ff`, selected and hovered `#bae0ff`; the sorted column `#fafafa`, its header `#f0f0f0`;
  an expanded row `rgba(0, 0, 0, 0.02)`; the footer `#fafafa`.
- Sort carets 12 px, `rgba(0, 0, 0, 0.29)`, the active one `#1677ff`; the filter funnel 12 px with `padding: 0 4px` and
  `margin: -4px -8px -4px 4px`, hover `rgba(0, 0, 0, 0.06)`; the filter panel at least 120 px, buttons in a `7px 8px` bar with a
  top line; the selection column 32 px (`padding: 16px 8px`); the expand button 17 px, 1 px border, 6 px corners.
- Fixed cells are `position: sticky`; the shadow is drawn beside the last start-fixed and the first end-fixed one.
- Texts: "Click to sort ascending", "Click to sort descending", "Click to cancel sorting", "Search in filters", "Select all
  items", "Select all data", "Invert current page", "Clear all data", "Expand row", "Collapse row", "Expand all rows".
- `sorter.multiple`: a **larger** number is compared first, whatever the order of the clicks (the documented demo gives 3, 2,
  1 and sorts by the 3 first).
- Space on a sortable header does nothing in React (the `th` is not a button); Enter sorts. Several sorted columns each carry
  `aria-sort`.
- Reset clears the choice and the panel stays open; closing it (Escape, a press outside) applies the choice
  (`filterOnClose`); a choice in a filter of one value does not close the panel.
- The default order of the added columns: the expand column first, then the selection column.

## Public record (changelogs)

Bugs in React 6.x that become requirements here (rule 9.2, "public traces"): outdated sorters kept after the columns change
(#59763, T12); `defaultSortOrder` ignored on a grouping column (#59611) and on a column hidden by `responsive` (#58008), and
`filteredValue` ignored on a hidden column (#59198) (T13); the custom `filterSearch` given a lowercased and trimmed text
(#59735, T21); the filter panel not reset to the current values when opened again (#58657, T19); `summary` that returns `0`
not drawn (#60045, T33); "Select all data" missing child rows of tree data and selecting disabled rows on other pages
(#59342, #58843, #59570, T27); `onSelect` with `undefined` rows for kept keys (#59449, T28); duplicate filter panels and
tooltips with `scroll.y` (#54910, #57342: one table here, T35); the header out of line at the end of a horizontal scroll
(#59963, T35); the first-row corners with `bordered` and no header (#57035).

## Differences React / Vue / Angular (CLAUDE.md section 5.2)

| Level | React 6 | Vue 4 | Angular | Proposal |
|---|---|---|---|---|
| **Presence** | `Table`, `Table.Column`, `Table.ColumnGroup`, `Table.Summary` (`.Row`, `.Cell`) | `a-table`, `a-table-column`, `a-table-column-group`, `a-table-summary` (`-row`, `-cell`) | `nz-table` with the app's own `<thead>`, `<tr>`, `<th>`, `<td>`, plus directives | React and Vue: data and columns, columns as markup too |
| **Model** | `dataSource` + `columns`; the table draws every cell | the same | `nzData`; the app writes the rows in a template, the table only pages, sorts and filters the data it hands back | React and Vue; Angular's template mode not taken |
| **Cells** | `column.render(value, record, index)` → node | `column.customRender({ text, record, index, column })` → VNode, or the table slot `bodyCell` / `headerCell` | the app's `<td>` | both: `render` and `bodyCell` / `headerCell` (Q2 A) |
| **Size** | `large` (default) \| `medium` \| `small`; `middle` renamed `medium` in 6.0 | `large` (default) \| `middle` \| `small` | `default` \| `middle` \| `small` | `large` \| `medium` \| `small`, `middle` accepted (as every component here) |
| **Borders** | `bordered` | `bordered` | `nzBordered`, `nzOuterBordered` | `bordered` |
| **Loading** | `loading: boolean \| SpinProps` | the same | `nzLoading`, `nzLoadingIndicator`, `nzLoadingDelay` | React (Spin's `delay` covers the delay) |
| **Empty** | `locale.emptyText` (node) | `emptyText` slot, `locale.emptyText` | `nzNoResult` | `locale.emptyText: string \| Snippet` |
| **Title, footer** | `title(currentPageData)`, `footer(currentPageData)` → node | function or slot | `string \| TemplateRef` | `string \| Snippet<[pageData]>` |
| **Summary** | `summary(currentData)` → node, with `Table.Summary`, `fixed` | `summary` slot with `a-table-summary`, `fixed` | `<tfoot nzSummary nzFixed>` | React and Vue |
| **Pagination** | `pagination: false \| PaginationProps & { placement }`; `position` deprecated for `placement` | `pagination`, `position` | `nzShowPagination`, `nzPageIndex`, `nzPageSize`, `nzFrontPagination`, `nzTotal`, `nzPaginationPosition` and a copy of Pagination's props | React (`placement`) |
| **Sorting** | `column.sorter` (function, `true`, `{ compare, multiple }`), `sortOrder`, `defaultSortOrder`, `sortDirections`, `sortIcon`, `showSorterTooltip` (table and column) | `sorter` (function, `true`; `multiple` in a demo), `sortOrder`, `defaultSortOrder`, `sortDirections`, `showSorterTooltip` (table only); no `sortIcon` | `nzSortFn`, `nzSortOrder`, `nzSortDirections` (with `null`), `nzShowSort`, multiple in a demo | React |
| **Filtering** | `filters`, `onFilter`, `filterMultiple`, `filterMode` (menu, tree), `filterSearch`, `filteredValue`, `defaultFilteredValue`, `filtered`, `filterIcon`, `filterDropdown`, `filterDropdownProps`, `filterOnClose`, `filterResetToDefaultFilteredValue` | the same without `filterDropdownProps` and `filterOnClose`; `filterDropdownOpen` and `onFilterDropdownOpenChange` (React's deprecated names); `customFilterDropdown` slot | `nzFilters`, `nzFilterFn`, `nzFilterMultiple`, `nz-filter-trigger` | React |
| **Selection** | `rowSelection`: `type`, `selectedRowKeys`, `defaultSelectedRowKeys`, `onChange(keys, rows, { type })`, `onSelect`, `getCheckboxProps`, `getTitleCheckboxProps`, `selections`, `hideSelectAll`, `checkStrictly`, `preserveSelectedRowKeys`, `columnTitle`, `columnWidth`, `fixed`, `align`, `renderCell`, `onCell` | the same core; plus `onSelectAll`, `onSelectInvert`, `onSelectNone`, `hideDefaultSelections` (React dropped them for `onChange`'s `info.type`); no `getTitleCheckboxProps`, `align`, `renderCell`, `onCell` | `nzShowCheckbox`, `nzChecked` on `th` and `td`, `nzSelections`; the app keeps the state | React |
| **Expansion** | `expandable` object: `expandedRowRender`, `expandedRowKeys`, `defaultExpandedRowKeys`, `defaultExpandAllRows`, `expandRowByClick`, `rowExpandable`, `childrenColumnName`, `indentSize`, `columnTitle`, `columnWidth`, `fixed`, `showExpandColumn`, `expandedRowClassName`, `showExpandAll`, `forceRender`, `onExpand`, `onExpandAll`, `onExpandedRowsChange`; `components.ExpandIcon` | the same as flat props of the table (`expandedRowKeys` with `v-model`, `expandFixed`, `expandColumnTitle`, `expandIcon`); no `showExpandAll`, `forceRender`, `expandedRowClassName` | `nzShowExpand`, `nzExpand` on `td` and `tr` | React's object |
| **Tree data** | `children` field, `childrenColumnName`, `indentSize`, `checkStrictly` | the same | `nzIndentSize`, the app flattens the rows | React and Vue |
| **Scrolling** | `scroll: { x, y, scrollToFirstRowOnChange }`, `sticky: { offsetHeader, offsetScroll, getContainer }`; `scroll.y` draws the header as a second table | the same | `nzScroll: { x, y }`, `tfoot nzFixed` | React's props; one table (P2) |
| **Fixed columns** | `fixed: true \| 'start' \| 'end'` (logical since 6.0) | `fixed: true \| 'left' \| 'right'` | `nzLeft`, `nzRight` | React; `left`, `right` accepted (P7) |
| **Column look** | `align`, `className`, `width`, `minWidth` (auto layout), `ellipsis` (`{ showTitle }`), `colSpan`, `rowScope`, `responsive`, `hidden`, `onCell`, `onHeaderCell` | `align`, `width`, `ellipsis`, `colSpan`, `rowScope`, `responsive`, `customCell`, `customHeaderCell`; `minWidth`, `maxWidth`, `resizable` mean **dragging** the width | `nzWidth`, `nzAlign`, `nzEllipsis`, `nzBreakWord`, `nzWidthConfig`, `nzCustomColumn` | React (`minWidth` with React's meaning) |
| **Row hooks** | `onRow(record, index)`, `onHeaderRow(columns, index)`, `rowClassName` | `customRow`, `customHeaderRow`, `rowClassName` | the app's `<tr>` | React names (P6) |
| **Element override** | `components` (table, header, body: wrapper, row, cell; `ExpandIcon`) | `components` | not needed (the app writes the markup) | React and Vue |
| **Virtual** | `virtual` (5.9), `scrollTo` works in it | none in Table (a demo points to a paid product) | `nzVirtualItemSize` and buffers | React, now (Q1 B) |
| **Column resize** | none (a demo with a third-party library) | `resizable`, `minWidth`, `maxWidth`, `resizeColumn` event | none | taken (maintainer, 2026-12-07); one `minWidth` for both meanings (R1) |
| **Other events** | `onChange(pagination, filters, sorter, { currentDataSource, action })`, `onScroll` | `change`, `expand`, `expandedRowsChange`, `resizeColumn` | `nzQueryParams`, `nzPageIndexChange`, `nzCurrentPageDataChange` and others | React |
| **Methods** | ref: `nativeElement`, `scrollTo({ index, key, top, offset, align })` | none listed | none listed | React |
| **Constants** | `Table.SELECTION_COLUMN`, `EXPAND_COLUMN`, `SELECTION_ALL`, `SELECTION_INVERT`, `SELECTION_NONE` | the same (used in the demos) | none | React and Vue |
| **Shared defaults** | `column` (6.4: props every column gets unless it sets them) | none | none | cheap React addition |
| **Locale** | `locale` (filter, sort, selection, expand texts) | `locale` | through the global i18n | React keys |
| **Keyboard** | header `th` focusable, Enter sorts; filter trigger unreachable; expand and checkboxes native | header focusable; filter and selection menu unreachable | sort and filter unreachable | every control reachable (A1 to A9) |
| **A11y** | names on the controls, `aria-sort`, `aria-description` | `aria-sort`; no names on row checkboxes | names through `nzLabel`; no `aria-sort` seen | richer than any (A1 to A9) |
| **Customization** | `classNames`, `styles` (object or function): `root`, `section`, `title`, `footer`, `content`, `header.{wrapper,row,cell}`, `body.{wrapper,row,cell}`, `pagination.{root,item}` | none | none | React, objects only |

**Deprecated, not taken (rule 5.3):** `pagination.position` (replacement `placement`); `expandable.expandIcon` (replacement
`components.ExpandIcon`); `expandable.expandedRowOffset` (replacement `EXPAND_COLUMN` in `columns`); `filterDropdownOpen`,
`onFilterDropdownOpenChange`, `filterDropdownVisible` (replacement `filterDropdownProps.open` and `onopenchange`);
`rowSelection.onSelectAll`, `onSelectInvert`, `onSelectNone`, `hideDefaultSelections` (gone from React 6; replacement the
`info.type` of `onChange` and `selections`); `size="middle"` keeps working as everywhere here, `medium` is the name.

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Svelte (proposed) | Narrower? |
|---|---|---|---|---|---|
| `column.title` | node, or function `({ sortColumns, filters })` | string, `headerCell` slot | text in `<th>` | `string \| number \| Snippet<[TableTitleInfo]>` | no |
| `column.render` | function → node | function → VNode, `bodyCell` slot | the app's `<td>` | `Snippet<[TableCellInfo<T>]>`; the function form is `customRender` (Q6) | no |
| `column.customRender` | none (`render`) | `({ text, record, index, column })` → VNode | none | `(info: TableCellInfo<T>) => string \| number \| null \| undefined` | no (text only; markup through `render`) |
| `bodyCell`, `headerCell` (table) | none | slots | none | `Snippet<[TableCellInfo<T>]>`, `Snippet<[TableHeaderCellInfo<T>]>` | no |
| `title`, `footer` | function of the page data | function, slot | `string \| TemplateRef` | `string \| Snippet<[readonly T[]]>` | no |
| `summary` | function of the data | slot | `<tfoot>` | `Snippet<[readonly T[]]>` | no |
| `locale.emptyText` | node | slot, string | `string \| TemplateRef` | `string \| Snippet` | no |
| `loading` | `boolean \| SpinProps` | the same | `boolean` | the same as React | no |
| `pagination` | `false \| object` | the same | flat props | `false \| TablePaginationConfig` (Pagination's props and `placement`) | no |
| `rowKey` | `string \| (record) => key` | `string \| (record, index) => key` | `track` in the template | `string \| ((record, index) => string \| number)` | no |
| `rowClassName` | `(record, index) => string` | the same | none | `string \| ((record, index, indent) => string)` | no (wider) |
| `scroll.x` | `number \| string \| true` (`'max-content'`) | the same | string | the same | no |
| `scroll.y` | `number \| string` | the same | string | the same | no |
| `sticky` | `boolean \| { offsetHeader, offsetScroll, getContainer }` | the same | none | `boolean \| { offsetHeader?, offsetScroll?, container? }` | no (P8) |
| `showSorterTooltip` | `boolean \| TooltipProps & { target }` | `boolean \| TooltipProps` | none | the same as React | no |
| `column.fixed` | `boolean \| 'start' \| 'end'` | `boolean \| 'left' \| 'right'` | `nzLeft`, `nzRight` | `boolean \| 'start' \| 'end' \| 'left' \| 'right'` | no |
| `column.sorter` | function, `boolean`, `{ compare?, multiple }` | function, `boolean`, `{ compare?, multiple }` (demo) | function, `boolean` | the same as React | no |
| `column.filters[].text` | node | string, VNode | string | `string \| Snippet` | no |
| `column.filterDropdown` | node, or function of `FilterDropdownProps` | the same, slot | template | `Snippet<[TableFilterDropdownProps]>` | no: a fixed panel without the props is the same snippet ignoring them |
| `column.filterIcon` | node, or function `(filtered)` | function, slot | none | `Snippet<[{ filtered: boolean }]>` | no |
| `column.sortIcon` | function `({ sortOrder })` | none | none | `Snippet<[{ sortOrder }]>` | no |
| `column.ellipsis` | `boolean \| { showTitle }` | the same | `boolean` | the same | no |
| `expandable.expandedRowRender` | function → node | function, slot | template | `Snippet<[TableExpandInfo<T>]>` | no |
| `expandable.columnTitle`, `rowSelection.columnTitle` | node, or function | slot, string | none | `string \| Snippet<[…]>` | no |
| `rowSelection.renderCell` | function → node | none | none | `Snippet<[TableSelectionCellInfo<T>]>` | no |
| `rowSelection.selections` | `true \| (object \| constant)[]` | the same | `nzSelections` | the same | no |
| `selections[].text` | node | string, VNode | string | `string \| Snippet` | no |
| `components.*` | React component or tag name | Vue component | none | Svelte component | no |
| `classNames`, `styles` | object or function | none | none | object | **yes**: no function form, as everywhere in the library (compute the object in `$derived`) |

## API

The generic parameter `T` is the type of a record (`<script generics="T">`).

### Props of `Table`

| Prop | Type | Default | Contract |
|---|---|---|---|
| `dataSource` | `readonly T[]` | `[]` | The records. |
| `columns` | `TableColumnsType<T>` | none | The columns (`TableColumn<T> \| TableColumnGroup<T> \| SELECTION_COLUMN \| EXPAND_COLUMN`). Without it, the `TableColumn` markup is used. |
| `rowKey` | `string \| ((record: T, index: number) => string \| number)` | `'key'` | The key of a record; `index` is its place in the data (T4). A missing or repeated key warns once in development and the row falls back to its index (T4). |
| `size` | `'large' \| 'medium' \| 'middle' \| 'small'` | `'large'` | The padding of the cells. |
| `bordered` | `boolean` | `false` | Lines around every cell and the table. |
| `showHeader` | `boolean` | `true` | |
| `loading` | `boolean \| SpinProps` | `false` | A Spin over the table; the table is `aria-busy`. |
| `error` | `string \| Snippet` | none | Ours (Q8): a failure shown in place of the rows; Pagination is hidden. An empty string is none. |
| `title`, `footer` | `string \| Snippet<[readonly T[]]>` | none | Above and below the table; the snippet gets the records of the page. `title` names the table (A1). |
| `summary` | `Snippet<[readonly T[]]>` | none | Rows at the end (`TableSummary`, `TableSummaryRow`, `TableSummaryCell`). |
| `pagination` | `false \| TablePaginationConfig` | `{}` | Pagination's props plus `placement: ('topStart' \| 'topCenter' \| 'topEnd' \| 'bottomStart' \| 'bottomCenter' \| 'bottomEnd' \| 'none')[]`, default `['bottomEnd']`. `false`: every record on one page. |
| `rowSelection` | `TableRowSelection<T>` | none | Below. |
| `expandable` | `TableExpandable<T>` | none | Below. |
| `scroll` | `{ x?, y?, scrollToFirstRowOnChange? }` | none | `y`: the greatest height of the body, the header stays; `x`: the width of the scroll area. |
| `sticky` | `boolean \| { offsetHeader?, offsetScroll?, container? }` | `false` | The header sticks to the top of the page (or of `container`) while the table is in view. |
| `tableLayout` | `'auto' \| 'fixed'` | `fixed` with fixed columns, a fixed header or an ellipsis; `auto` else | The CSS `table-layout`. |
| `sortDirections` | `('ascend' \| 'descend')[]` | `['ascend', 'descend']` | The order a click goes through; after the last, back to unsorted. |
| `showSorterTooltip` | `boolean \| TooltipProps & { target?: 'full-header' \| 'sorter-icon' }` | `{ target: 'full-header' }` | A Tooltip with the next direction. |
| `rowClassName` | `string \| ((record, index, indent) => string)` | none | |
| `rowHoverable` | `boolean` | `true` | Rows light up under the pointer. |
| `onRow`, `onHeaderRow` | `(record, index) => HTMLAttributes<HTMLTableRowElement>`; `(columns, index) => …` | none | Attributes and handlers of a row (`onclick`, `ondblclick`, …). |
| `column` | `Partial<TableColumn<T>>` | none | Props every column gets unless it sets them. |
| `components` | `TableComponents` | none | Svelte components instead of the `table`, header and body `wrapper`, `row`, `cell`, and `ExpandIcon`. A part passes the attributes it gets to its element: the `table` gets its `id`, size and layout this way. |
| `container` | `HTMLElement \| ((anchor) => HTMLElement)` | `document.body` | Where the filter panels and the selection menu go (React `getPopupContainer`; the name of Dropdown and Select here). |
| `locale` | `Partial<TableLocale>` | English | The texts (below). |
| `virtual` | `boolean` | `false` | With a numeric `scroll.y`, only the rows near the view are in the page (V1 to V6). |
| `bodyCell` | `Snippet<[TableCellInfo<T>]>` | none | Draws every body cell whose column has no `render` (Vue). Gets `{ column, record, value, index }`. |
| `headerCell` | `Snippet<[TableHeaderCellInfo<T>]>` | none | Draws every header title whose column has no snippet title (Vue). Gets `{ column, title }`. |
| `onresizecolumn` | `(width: number, column) => void` | | A column's width was changed by the user (R1). |
| `classNames`, `styles` | objects: `root`, `section`, `title`, `footer`, `content`, `header: { wrapper, row, cell }`, `body: { wrapper, row, cell }`, `pagination: { root, item }` | | |
| `onchange` | `(pagination, filters, sorter, { currentDataSource, action: 'paginate' \| 'sort' \| 'filter' }) => void` | | After a user's change of page, sort or filter. `sorter` is one object, or an array with `multiple`. |
| `onscroll` | `(event: Event) => void` | | The body scrolls. |
| `class`, `style`, other attributes | | | `class`, `style` and the rest go to the root; `aria-label`, `aria-labelledby`, `aria-describedby` go to the `<table>` (A1). |

Methods: `scrollTo({ index?, key?, top?, offset?, align?: 'start' | 'center' | 'end' | 'nearest' })` (scrolls the body with
`scroll.y`, else the page), `nativeElement()` (the root).

### Column (`TableColumn<T>`, also the props of the `TableColumn` markup)

`key`, `dataIndex` (`string | number | readonly (string | number)[]`, a path), `title`, `render` (a snippet), `customRender`
(a function that returns text, Q6), `align`
(`'left' | 'right' | 'center'`), `class`, `width`, `minWidth`, `maxWidth`, `resizable`, `colSpan` (of the header), `fixed`, `ellipsis`, `responsive`
(`Breakpoint[]`), `rowScope` (`'row' | 'rowgroup'`), `hidden`, `onCell(record, index)`, `onHeaderCell(column)` (attributes,
`colSpan` and `rowSpan` included).

Sorting: `sorter`, `sortOrder` (`'ascend' | 'descend' | null`), `defaultSortOrder`, `sortDirections`, `sortIcon`,
`showSorterTooltip`.

Filtering: `filters` (`{ text, value, children? }[]`), `onFilter(value, record) => boolean`, `filterMultiple` (`true`),
`filterMode` (`'menu' | 'tree'`), `filterSearch` (`boolean | (input, filter) => boolean`), `filteredValue`,
`defaultFilteredValue`, `filtered`, `filterResetToDefaultFilteredValue`, `filterOnClose` (`true`), `filterIcon`,
`filterDropdown`, `filterDropdownProps` (Dropdown's props; its `container` wins over the one of the table).

`TableColumnGroup`: `title`, `children` (columns), and the look props of a header (`align`, `class`, `fixed`, `onHeaderCell`).

`TableFilterDropdownProps` (what a custom panel gets): `selectedKeys`, `setSelectedKeys(keys)`, `confirm({ closeDropdown? })`,
`clearFilters({ confirm?, closeDropdown? })`, `close()`, `filters`, `open`, `column`.

### `rowSelection`

`type` (`'checkbox' | 'radio'`), `selectedRowKeys`, `defaultSelectedRowKeys`, `onchange(keys, rows, { type: 'all' | 'none' | 'invert' |
'single' | 'multiple' })`, `onselect(record, selected, selectedRows, event)`, `getCheckboxProps(record)` (Checkbox's or Radio's
props, `disabled` and `aria-label` included), `getTitleCheckboxProps()`, `selections` (`true` or a list of `SELECTION_ALL`,
`SELECTION_INVERT`, `SELECTION_NONE` and `{ key, text, onselect(changeableKeys) }`), `hideSelectAll`, `checkStrictly`
(`true`), `preserveSelectedRowKeys`, `columnTitle`, `columnWidth` (32 px), `fixed`, `align`, `renderCell`, `onCell`.

### `expandable`

`expandedRowRender`, `expandedRowKeys`, `defaultExpandedRowKeys`, `defaultExpandAllRows`, `expandRowByClick`, `rowExpandable(record)`,
`expandedRowClassName`, `childrenColumnName` (`'children'`), `indentSize` (15), `columnTitle`, `columnWidth`, `fixed`,
`showExpandColumn` (`true`), `showExpandAll`, `forceRender`, `onexpand(expanded, record)`, `onexpandall(expanded)`,
`onexpandedrowschange(keys)`.

### Values and their `default*` twins (Q3 B)

Each value can be given in two ways, as in React: **`x`** (`selectedRowKeys`, `expandedRowKeys`, `sortOrder`,
`filteredValue`, `pagination.current`, `pagination.pageSize`) is the starting value **and is followed** when the app gives
another one; **`defaultX`** (`defaultSelectedRowKeys`, `defaultExpandedRowKeys`, `defaultSortOrder`, `defaultFilteredValue`,
`pagination.defaultCurrent`, `pagination.defaultPageSize`) is only the starting value, used when `x` is not given, never
followed. The one who spoke last is shown: once the app gives a value other than the one it gave before the user's change, that
change is over, also when the app comes back to the old value (page 1, the user goes to 3, the app takes 3 and then gives 1).
The user's changes take effect at once and are reported by the callbacks. The same value given again (a number, a string) is
no change and refuses nothing (decided on 2026-12-25: a table with `current: 1` and no handler still turns its pages). An app
that wants to refuse a change takes it, waits and gives the old value back: `page = next; await tick(); page = 1`; for keys
and filters a new array with the old content is enough. The other way round, an array written in place (`selectedRowKeys:
['1']`) in an object that is made again for another reason gives the old keys back too, so keep the array in the state.
Better still is a control that cannot be pressed: `disabled` of Pagination, `getCheckboxProps`. `sortOrder: null` and
`filteredValue: null` mean "none" and are followed too; `undefined` means "not given".

### Locale (`TableLocale`, English by default, observed 2026-12-07)

`emptyText` ("No data"), `filterTitle`, `filterConfirm` ("OK"), `filterReset` ("Reset"), `filterEmptyText`,
`filterCheckAll`, `filterSearchPlaceholder`, `selectAll` ("Select current page"), `selectInvert`, `selectNone`,
`selectionAll`, `selectRow` ("Select row"), `selectionMenu` ("Selection menu"), `sortTitle`, `triggerAsc`, `triggerDesc`,
`cancelSort`, `expand` ("Expand row"), `collapse` ("Collapse row"), `expandAll`, `collapseAll`, `resizeColumn` ("Resize
column", ours: React and Vue have no name for it), `loading` ("Loading", ours: the name of the spinner).

## Behavior

- **T1** The cell shows `record[dataIndex]` (a path follows the array); `render` replaces it. `null` and `undefined` show
  nothing.
- **T2** `columns` or the markup, not both: with `columns` given, the markup is ignored and development warns.
- **T3** Grouped headers: a group spans its leaves, the header gets as many rows as the deepest group, a leaf spans the rows
  below it.
- **T4** Keys: `rowKey`; missing or repeated keys warn once in development, the row is still drawn (by its index), each with its own
  record. The index a `rowKey` function gets is the place of the record in the data (among its siblings in tree data), so a key
  stays the same on every page and after a sort or a filter.
- **T5** `colSpan` / `rowSpan` from `onCell` and `onHeaderCell` (and the header `colSpan`, which `onHeaderCell` wins over); a cell with `0` is not drawn.
- **T6** Sorting by a click (or Enter, Space) on a sortable header goes through `sortDirections`, then back to unsorted. A
  function sorter sorts the data here; `true` only reports (`onchange`) for a server. A press that would change nothing (an empty
  `sortDirections`) has no hint. An order that is not one of the three is as none given, with a warning while developing.
- **T7** Several sorters (`multiple`): every one is kept, applied by priority; a column without `multiple` clears the others.
  A new `sortOrder` of the app does the same with what the user, or a `defaultSortOrder`, sorted by; orders the app gives stay.
- **T8** Sorting and filtering are stable and keep tree children under their parent (children are sorted among themselves).
- **T9** Filtering: the panel lists `filters` (checkboxes, radios with `filterMultiple: false`, a tree with `filterMode:
  'tree'`), OK applies, Reset clears; `onFilter` decides each record; the filtered column's icon is highlighted.
- **T10** A filter or sort change goes back to page 1; a page out of range after a change goes to the last page.
- **T11** `pagination`: the data is cut into pages here unless `pagination.total` is set and larger than the data (server
  mode: the data is the page). A `total` that is not larger does not count, also while a filter leaves fewer records: the
  pages are those of the records left. `total` counts the records of the first level. A `total` larger than the data means a
  server, so ten records with `total: 100` and a filter that works in the table keep ten pages. `pageSize` 10. `placement`
  puts one or more Paginations.
- **T12** A change of `columns` drops sort and filter states of columns that are gone (React #59763).
- **T13** `defaultSortOrder`, `sortOrder`, `filteredValue` work on a grouping column's leaves and on columns hidden by
  `responsive` or `hidden` (React #59611, #58008, #59198). A column that is not drawn keeps its key, so of two columns with one
  `dataIndex` (one for a phone, one for a wide screen) the one in sight sorts and filters.
- **T14** `responsive` hides a column below its breakpoints (public `Breakpoints` of Grid); `hidden` always.
- **T15** `onchange` once per user action, with the full state (`currentDataSource` is the sorted, filtered data before paging).
- **T16** Selection: a checkbox (or radio) per row; the header box selects the changeable rows of the page and is
  indeterminate when some are selected; disabled rows keep their state. In a disabled Form or ConfigProvider the header box and
  the menu of `selections` are disabled as the rows are, unless a row has a `disabled: false` of its own.
- **T17** Shift + click on a row checkbox selects the range from the last one clicked (React and Vue).
- **T18** Selection with tree data: `checkStrictly: false` links parents and children (the logic of Tree's check passing).
  Inverting turns over the records without children; the parents follow them.
  While a filter hides some children, a press is about what is in sight (decided on 2026-12-25, as T21 is for the filter
  panel): the box of the header, the box of a parent and a Shift range change the records in sight only, what was selected
  before and is hidden stays, and a parent is selected only when every child is, else it is indeterminate. A press on a
  parent whose children in sight are all selected takes them back. A parent with no child in sight stands for all that
  is under it; when its children in sight are all disabled, a press changes nothing. A choice of `selections` written by the
  app gets the keys of the page, a parent among them: a parent it puts into the selection selects the hidden children too.
  `SELECTION_ALL` is still about all the data (T27).
- **T19** The filter panel opens with the current applied values every time (React #58657), also when the app opens it, and follows
  them until the user chooses something; closing it without OK applies
  when `filterOnClose` (React default) and discards otherwise. A panel the app keeps open follows the
  applied values again after that.
- **T20** Expansion: a button in the expand column toggles the row of `expandedRowRender`; `rowExpandable` hides it;
  `expandRowByClick` toggles by a click on the row (not on its controls). With `expandedRowRender` the child records of tree data
  are no rows: they have no button and take no part in the selection.
- **T21** `filterSearch` filters the panel's items by the text as typed (React #59735: a function gets it unchanged).
  While a search is on, a choice is about what it shows (decided by the maintainer on 2026-12-25): "Select all items" of a tree
  checks and clears the found values only, its box tells their state, a press on a parent takes its children in sight, and a
  parent is chosen only when every value under it is. What was chosen before and is hidden stays.
- **T22** Tree data: children rows indented by `indentSize` per level, the expand button in the first column.
- **T23** `scroll.y`: the body scrolls under a header that stays; `scroll.x`: the table scrolls sideways.
- **T24** Fixed columns stay at their edge while scrolling sideways, with a shadow when content is under them; several fixed
  columns stack. Their widths are those of the layout, so a dialog that zooms in while the table is measured changes nothing; the
  shadows turn with a `dir` that changes on the page.
- **T24a** Fixed columns that would take more than half of the width the table is seen in are not fixed: they scroll with the
  others, so a phone shows the columns that scroll (found on 320 px, decided by the maintainer on 2026-12-09; React fixes
  them whatever the width). Nothing changes before the area is measured (a server render fixes them).
- **T25** `sticky`: the header sticks to the viewport, to the nearest box around the table that scrolls, or to
  `container`, with `offsetHeader`; the horizontal bar sticks to the bottom with `offsetScroll` and is as long as the table, also after a column was
  made wider. The table moves the bar and the bar the table, at any speed: neither takes the other back. A table wider than its
  place scrolls by itself, also without `scroll.x`, and does not widen the page. Only a summary fixed at
  the bottom, or a table with a `sticky` of its own in an open row, keeps such a table as wide as its columns, since both stick
  to the page: give it `scroll.x`. A table inside an open row takes nothing
  from the one around it: neither the place of its header nor its lines, hover, corners and shadows.
- **T26** `ellipsis`: one line cut with "…"; `showTitle` (default) adds the full text as `title`, of `customRender` too; a `title`
  from `onCell` wins. In the header the title is cut, before the icons.
- **T26a** `null` in `dataSource`, `loading`, `error`, `title`, `footer`, `sticky`, `sortDirections` and
  `showSorterTooltip` is as not given, without a warning: an app often has it before a server answers. The types still ask
  for a value, and tell of a `null` where the app is written.
- **T27** `selections`: SELECTION_ALL selects every changeable record of the data (children of tree data included, disabled
  rows on other pages not, React #59342, #58843); SELECTION_INVERT inverts the page; SELECTION_NONE clears all.
- **T28** `preserveSelectedRowKeys` keeps keys of records gone from the data; callbacks get the rows they still know (React
  #59449).
- **T29** `loading` keeps the table in place and its size (no jump).
- **T30** No data: the empty row with `Empty` (simple), as wide as the table and its scroll area; its
  words (and those of `error`) stay in the part of a wide table that is in sight. With no records there is no Pagination either (as React, observed 2026-12-09).
- **T31** `scrollToFirstRowOnChange`: the body goes to the top after a page, sort or filter change, without animation when
  the user asks for reduced motion.
- **T32** `rowHoverable: false`: no hover color.
- **T33** `summary` draws what it returns, `0` included (React #60045); `TableSummary fixed` sticks it with `scroll.y`:
  `fixed="top"` under the header, before the records, and `fixed` at the bottom; several rows stack. A server draws the top rows
  after the records, where they are written; the page moves them when it starts.
- **T34** Server render: the table, header and the rows of the page; nothing measured on the server; no error at hydration.
- **T35** One `<table>` in every mode: the header and body columns are the same cells, no second table, no hidden measuring
  row (React #54910, #57342, #59963, #60045).
- **T36** `error` (ours, Q8): while it is a snippet or a non-empty string, the body shows it in one row across the columns,
  in place of the records and of `locale.emptyText`, inside `role="alert"` in the danger text color; Pagination is not
  drawn; `title`, `footer` and `summary` get no records, and the selection of the page is empty. It takes no part in
  `onchange`: the app sets and clears it.

- **R1** Column resizing (Vue): a column with `resizable` and a numeric `width` gets a handle at the end of its header
  cell. Dragging it (mouse, pen, touch) changes the width at once, between `minWidth` (else 50 px, Vue's default) and
  `maxWidth` (else no limit); `onresizecolumn(width, column)` reports each change, and nothing at a width that stays (the least one). The new width is kept by the table and
  replaced when the app gives the column another `width`. A narrow screen squeezes the columns below their `width`: the
  handle starts from the width that is drawn, and a column the user changed is never drawn narrower than asked, so the
  table scrolls (the app can give `scroll.x` to keep every width). When the app answers `onresizecolumn` with a width of its
  own, a rounded one, that is the width asked for. A width saved and given back on the next visit is a `width` as any other: a
  narrow screen squeezes it again. Columns stretched by a wide screen are drawn wider than
  the handle tells. `minWidth` keeps its React meaning as well: the column is never narrower in an automatic layout. A
  double click does nothing (no auto-fit in Vue). The handle of the last column lies inside its cell, so that it gives the
  table nothing to scroll; so does a handle in a header that stays or in a fixed column, where the next cell would cover half
  of it.
- **R2** The handle works from the keyboard (A10). Resizing never sorts the column and never selects text.

### Virtual (Q1 B, React)

- **V1** `virtual` with a numeric `scroll.y`: only the rows near the view and a margin are in the page (fewer than 60 of
  10 000), in the same single `<table>`: the room of the rows left out is two spacer rows (`aria-hidden`) before and after.
  Without a numeric `scroll.y` (or with `virtual: false`) every row of the page is drawn. An area scrolled before the scripts of
  the page ran shows the rows of that place.
- **V2** Rows may differ in height (expanded rows, wrapped text): drawn rows are measured, the others estimated; a new measure
  above the view does not move it; a change of the data keeps the first row in view in its place.
- **V2a** A new order or other data (a sort, a filter) keeps the scroll position, so the same place of the list is shown; only a
  new height of a row keeps that row in its place (the window of `internal/vlist` with `anchor: 'position'`; decided by the
  maintainer on 2026-12-09 after the review).
- **V3** The layout is `fixed` (column widths cannot follow rows that are not drawn); columns without a width share the rest.
- **V4** Fixed columns, the sticky header, tree data, expanded rows, selection and the summary work as without `virtual`.
- **V4a** The closed content that `forceRender` keeps in the page is drawn with its row and is no row of the list: it takes no room
  and is not counted.
- **V5** The focused row and the row being resized stay in the page when scrolled away (focus is never lost).
- **V6** The table carries `aria-rowcount` (header rows + all rows of the page) and every drawn row `aria-rowindex`.
- **V7** `scrollTo({ index | key, align, offset })` ends at the row even when the heights above were estimates; it stops beside a
  header or a summary that stays, not under it (virtual or not).
- The arithmetic and the keeping of the place come from `internal/vlist` (VL3 to VL8): its windowing logic is taken out of
  `VirtualList.svelte` into a part both use, so the Table does not copy it ([vlist.md](vlist.md)); `Tree` keeps its tests.

## A11y

- **A1** A native `<table>` with `<thead>`, `<tbody>`, `<tfoot>` (summary); headers are `<th scope="col">` (`colgroup` for a
  group), `rowScope` gives `<th scope="row">` cells. `aria-label` / `aria-labelledby` reach the `<table>`; `title` labels it
  when nothing else does.
- **A2** Sorting: a `<button>` inside the `th` holds the title and the carets (the APG sortable table); `aria-sort` on
  each sorted header. ARIA 1.2 says that it should be on one header at a time; with several sorted columns we depart from it
  (decided on 2026-12-25), because the other sorts would be seen and not heard; their priority is not told. The carets
  hidden; the tooltip's text as the button's description.
- **A3** Filter: a `<button>` with the name `filterTitle` + the column title, `aria-haspopup`, `aria-expanded`, **in the Tab
  order** (all three libraries leave it out). Focus goes into the panel when it opens and back to the button when it closes;
  Escape closes.
- **A4** Expand: a `<button aria-expanded>` named "Expand row" / "Collapse row"; with tree data the
  level of a row is seen by its indent and **not told** to a screen reader (no `treegrid` role: the table stays a table, and
  `aria-level` is not allowed on its rows). A text for the level is a new key of the locale, not decided yet.
- **A5** Selection: row checkboxes named "Select row" (the app can give its own `aria-label` through `getCheckboxProps`), the
  header box "Select current page", radios in one group per page; the selection menu a button with `aria-haspopup="menu"`.
- **A6** `loading`: `aria-busy="true"` on the table.
- **A7** Selected rows: `aria-selected` is not used (a static table, not a grid); the checkbox carries the state.
- **A8** No arrow-key grid navigation: the table is static (APG table pattern); its controls are in the Tab order.
- **A10** The resize handle is `role="separator"`, `aria-orientation="vertical"`, focusable, named "Resize column" + the
  column title, with `aria-valuenow` (the width; of a squeezed column the one that is drawn), `aria-valuemin`,
  `aria-valuemax`; Left and Right change the width by 10 px (Shift: 50 px), Home and End go to the least and greatest
  width (the APG window splitter).
- **A11** A scroll area that scrolls (`scroll`, or a table wider than its place) takes the keyboard focus (`tabindex="0"`,
  `role="group"`, with the name of the table; none when the table has none), its ring around the area, so that the arrows scroll it even when it holds no control (axe
  `scrollable-region-focusable`, found by the site test on 2026-12-09). An area that does not scroll is no Tab stop.
- **A12** The Pagination of a table is named after the table (`Pagination: People`), with its number when there are two, so
  that the landmarks of a page with several tables differ (axe `landmark-unique`). `pagination['aria-label']` wins.
- **A13** A header cell is never empty: the radio column and a column with `hideSelectAll` say "Select row", the expand column
  "Expand row", in text a screen reader reads and the page does not show (axe `empty-table-header`).
- **A14** On a touch screen the hint of sorting does not open for a tap: a tap leaves the focus on the button and the hint
  would cover the table until a tap elsewhere. The mouse and the keyboard show it as before (decided 2026-12-09).
- **A15** A control reached by Tab or Shift + Tab is not under what stays over the rows: the header (`scroll.y`, `sticky`), a fixed
  summary, a fixed column (WCAG 2.4.11).
- **A9** Focus is not lost when sorting, filtering, paging or expanding: the control that was pressed keeps it (or, when its row
  is gone, the table's first control).

## Scope v1.0 (CLAUDE.md section 5.4)

- **Core (React and Vue, same meaning):** data and columns, column markup, groups, keys, size, borders, header, loading,
  empty, title, footer, summary, pagination, sorting (single and multiple), filtering (menu, tree, search, custom panel),
  selection (checkbox, radio, selections, tree data), expansion (rows and tree data), `scroll`, `sticky`, fixed columns,
  `tableLayout`, ellipsis, `responsive`, `rowScope`, `onRow`, `onCell` and the header ones, `rowClassName`, `components`,
  `container`, `locale`, `onchange`, the constants.
- **Cheap React additions:** `column` (shared defaults), `rowHoverable`, `hidden`, `minWidth`, `sortIcon`, column
  `showSorterTooltip` and `target`, `filterOnClose`, `filterDropdownProps`, `getTitleCheckboxProps`, selection `align`,
  `renderCell`, selection `onCell`, `expandedRowClassName`, `showExpandAll` and `onexpandall`, `forceRender`,
  `components.ExpandIcon`, `onscroll`, `scrollTo`, `nativeElement`, `classNames`, `styles`, `virtual` (Q1 B, the
  maintainer: now), React's `default*` twins (Q3 B).
- **Vue additions taken by the maintainer:** the table snippets `bodyCell` and `headerCell` (Q2 A); column resizing
  (`resizable`, `maxWidth`, `onresizecolumn`).
- **Our addition taken by the maintainer:** `error` (Q8, T36).
- **Postponed to v1.1+:** nothing.
- **Not taken (Vue / Angular only):** `transformCellText`, the
  `customFilterDropdown` slot (the `filterDropdown` snippet covers it), Angular's template mode and its own props
  (`nzFrontPagination`, `nzTotal`, `nzQueryParams`, `nzOuterBordered`, `nzWidthConfig`, `nzBreakWord`, `nzCustomColumn`,
  virtual buffers).
- **Not taken (React only, not for Svelte):** `shouldCellUpdate` (Svelte updates only what changed); the function form of
  `classNames` and `styles` (as everywhere here).

## Dependencies

- **Whole (public components), by the plan:** `Button` (OK, Reset of the filter panel), `Checkbox` (selection, filter items),
  `Radio` (radio selection, single-choice filter), `Dropdown` (filter panel, selection menu), `Menu` (filter items, selection
  menu), `Tree` (`filterMode: 'tree'`), `Input` (`filterSearch`), `Empty` (no data, no filters), `Spin` (`loading`),
  `Pagination`, `Tooltip` (sort hint), `Grid` (`Breakpoints` for `responsive`).
- **Whole, against the plan (owner's decision, Q4):** `Icon`: the sort carets, the filter funnel, the selection menu arrow,
  the search mark are the ready icons of the Icon family (as Pagination and Tree take them).
- **Parts (`internal/`):** `checkbox-box/` (the marks of a filter of several values), `radio-box/` (new, taken out of `Radio`,
  Q7: the marks of a filter of one value); `tree-core/` (tree data: rows with level, expansion, check passing for `checkStrictly: false`) and
  `markup/` (`TableColumn`, `TableColumnGroup`, the summary parts) — **against the plan** (Q4, taken); `vlist/` (Q1 B):
  its windowing logic becomes a part that `VirtualList.svelte` and the Table both use (V7); `semantic.ts`, `env.ts`,
  `anim/` (`motionAllowed`).
- **Shared state:** none.
- **Packages:** none.
- New entries in `DEPENDENCIES` of `scripts/check-architecture.mjs`: `Table` → each component above, with the reason.
- **`internal/config`** (2026-12-18, with ConfigProvider): `size` defaults to the `componentSize` of the providers above (`specs/config-provider.md`, C1, C7, C8).

## Agreed decisions (2026-12-07)

- **Q1 B.** Virtual scrolling now, in 1.0 (V1 to V7).
- **Q2 A.** A column's `render` (a snippet or a function that returns text) and the table-wide snippets `bodyCell` and
  `headerCell` (Vue).
- **Q3 B.** React's objects; a value given there is the starting one and is followed; React's `default*` twins too, for
  copied React code ("Values and their `default*` twins").
- **Q4.** `Icon` whole, `tree-core` and `markup` as parts.
- **Q6 (2026-12-07, found in stage 3).** A compiled snippet is a plain function with no mark, so `render` cannot take both a
  snippet and a function that returns text. `render` takes a **snippet**; the function form is Vue's **`customRender:
  ({ value, record, index, column }) => string | number | null | undefined`**. `bodyCell` and `headerCell` stay.
- **Q7 (2026-12-07, found in stage 3).** A filter of one value draws radio marks as React does: the drawn circle of a radio is
  taken out of `Radio` into `internal/radio-box/` (as the checkbox box was with Tree), on this branch; `Radio` keeps its look
  and its tests.
- **Q8 (2026-12-09, asked by the maintainer after the page review).** A prop of our own, **`error: string | Snippet`**, shows
  a failure (a request that failed) in place of the rows (T36); React and Vue have none, and `locale.emptyText` means "no
  data". The Ajax example fails on a switch, not at random.
- **Q5.** The Table **gets an Orca test** (`screen-reader/table.spec.ts`), an exception to rule 9.2 by the maintainer. It is
  written and run in Docker **last**, after the implementation, before the final test runs.
- **Column resizing** (Vue only) is taken (R1, R2, A10); the clash of `minWidth` is settled by one meaning, the least width,
  for both the automatic layout and the drag.
- **P1 to P11** below are accepted.

## Accepted proposals

- **P1** One branch and one release with everything of the scope (as Tree).
- **P2** One `<table>` in every mode: the header stays by `position: sticky`, fixed columns too (T35). React draws a second
  table for the header.
- **P3** Sorting by a `<button>` in the header (Enter and Space); React makes the `th` focusable.
- **P4** The filter and selection-menu triggers are buttons in the Tab order (all three leave the filter out).
- **P5** Callbacks in lower case as everywhere here (`onchange`, `rowSelection.onselect`, `expandable.onexpand`).
- **P6** Functions that are not events keep React's names: `onRow`, `onHeaderRow`, `onCell`, `onHeaderCell`, `onFilter`
  (Vue's `customRow` not taken).
- **P7** `fixed` takes `'start'`, `'end'`, `true` (React 6) and also `'left'`, `'right'` (Vue, older React).
- **P8** `container` for React's `getPopupContainer` and `sticky.getContainer`, the name of Dropdown and Select.
- **P9** `class` for a column's `className`, as Tree's nodes.
- **P10** The constants as named exports with React's names (`import { SELECTION_ALL } from 'svelte-ant-design'`).
- **P11** `aria-*` given to `Table` reach the `<table>`; `title` labels it (A1).

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/TableA11y.test.ts` (axe-core on every mode; A1 to A5, A10, V6 against the APG table and sortable table), `e2e/table.spec.ts` (keys of sorting, the filter and resizing, focus) |
| Forced colors | test | `e2e/forced-colors.spec.ts` (the Table case, three engines: a selected row, under the mouse too, and the links and our text in it, the active caret, the expand mark and the focus of a resize handle keep a system color) |
| IME | n/a | the only text field is the filter search, an `Input` with its own IME tests; the Table acts on its text, never on Enter |
| Touch | test | `e2e/table-touch.chromium.spec.ts` (emulated touch, Chromium: taps sort, select, filter and expand; a touch drag resizes). A real device is **not checked** |
| Browsers | test | `npm run test:e2e` (Chromium, Firefox and WebKit): `e2e/table.spec.ts` |
| Browser floor | test | `npm run test:floor`: the Table checks (`tablePage` in `scripts/floor/smoke.cjs`); run by CI. Run here on 2026-12-08 only on a current Chromium, to check the script itself |
| Screen reader | test | `screen-reader/table.spec.ts` (Orca with Firefox through Guidepup, run in Docker on 2026-12-09, Q5): the table by its title and size, the sort buttons with the hint, a sorted header reached again, the filter and its menu, the expand buttons and the boxes with their states. The moment of a sort is not spoken (a change of `aria-sort` under the focus); NVDA, JAWS, VoiceOver and a phone are **not checked**; the page and the README say so |

## Список тестов

`tests/Table.test.ts` (cells, header, keys, empty, sorting, pages, selection, expansion, the table element),
`tests/TableParts.test.ts` (markup, summary, `components`, the props not covered elsewhere), `tests/TableFilter.test.ts` (the
filter panel), `tests/TableLayout.test.ts` (measuring, sticky headers, virtual rows, `scrollTo`, resizing, the rarer forms of the
props: jsdom is given the widths, scroll positions and the direction), `tests/tableCore.test.ts` (`columns.ts`, `data.ts`, the
followed values), `tests/TableA11y.test.ts`, `tests/TableServer.test.ts` (T34), `tests/docs/table-page.test.ts` (the page
against the sources), `e2e/table.spec.ts`, `e2e/table-touch.chromium.spec.ts`, the Table cases of `e2e/forced-colors.spec.ts`.
Unit coverage of `src/lib/Table/` on 2026-12-09: 100 % of the branches, 99.8 % of the lines (the threshold of the library is
100 % of the branches).

## The page on the documentation site

Done (stage 6): `/components/table/`, 26 examples (most take a whole row; editable cells, editable rows and Ajax were added
on 2026-12-09 at the owner's request, the Ajax example in place of the server one; a search of the app above the table on 2026-12-27), the API tables of `Table`, columns, `rowSelection`,
`expandable`, `pagination`, locale and the summary parts, methods, keys, tokens and accessibility. Looked at on 2026-12-08 at
320, 390, 768, 1024, 1100 and 1440 px, light and dark: nothing wider than the window. A real phone and tablet are **not
checked**.

## Implementation notes (2026-12-07, 2026-12-08)

- **One table.** The header stays by `position: sticky` on its cells, with the top of each header row measured; fixed
  columns by `position: sticky` with offsets from the measured widths of the leaf headers (no hidden measuring row, React
  #60045). A header that sticks to the page while the table scrolls sideways (`sticky` and `scroll.x`) cannot be sticky across
  the scroll area: it is moved by a transform as the page scrolls.
- **Virtual rows** come from `internal/vlist/window.svelte.ts`, taken out of `VirtualList.svelte` (which keeps its look and
  tests): rows are `tr` with two spacer rows instead of margins, and the height of the sticky header is left out of the view.
- **Followed values** (Q3 B) are `$state` overrides compared with the value the app gave, not a writable `$derived`: the
  package promises Svelte `^5.0.0` and a writable `$derived` needs 5.25.
- **A selection box** stands at the top of its line (`vertical-align: top`): on the baseline it made a row 3 px taller than
  React's 55 px.
- **The selection column** is 18 px wider when it has the menu of `selections` (as React): the arrow sat under the next
  header.
- **The spinner** of `loading` is named by the locale (`loading`, ours): the Spin warns without a name.
- **"Select all data"** selects every record of `dataSource` that can change, those hidden by a filter included (as its
  name says). **Not measurable on the React demos** (6.7.5, 2027-01-02): the only demo with the menu ("Custom selection") has no
  filter, and the only one with boxes and a filter ("Dynamic Settings") has no menu. Measured beside it: the item selects the rows
  of every page; a row that was ticked and then hidden by a filter is ticked again when the filter goes; with no rows left the box
  of the header is disabled.
- **Found by the branch coverage (2026-12-09):** a record without a key of its own showed another record after a sort (its key
  is its place, and the place changes): it is now drawn as it comes. And a value the app gave as an array (`selectedRowKeys`,
  `filteredValue`) was wrapped in a proxy when the user changed it, so it never matched again and the change was lost at once
  when the app did not update it: the overrides are raw state now. Both have regression tests that fail without the fix.
- Defensive checks that cannot happen were removed instead of tested (an element read before the mount, the offset of a fixed
  column, an entity missing from the model of tree data, a menu key that matches no value).
- **Found by the manual review of the page (2026-12-09):** an app's filter panel that confirms on Enter applied the filter but
  stayed open, and the next press of the funnel closed it: closing gave the focus back to the funnel during the press, and
  Chromium and WebKit sent the rest of the Enter to it. Closing from inside the panel now waits for the end of a key press
  (`e2e/table.spec.ts`, fails without the fix in Chromium and WebKit). Also: no Pagination under an empty table (T30), a sort
  of a virtual table keeps the scroll position (V2a), and fixes of the page (the sticky example had an offset for a header
  the site does not fix, the server example did not sort, texts of the import line, `bodyCell`, `columnWidth`, `scrollTo`).
- **Found by the check on phones and tablets (2026-12-09):** fixed columns took the whole width of a table on 320 px (T24a),
  the virtual example squeezed a column without a width to a few pixels on 320 px (the example now gives `scroll.x`; the page
  says why), and the hint of sorting stayed open after a tap (A14).
- **Found by the owner (2026-12-09):** the field of the own filter panel example touched the edges of the panel, which cut
  off its focus ring (the example now gives its panel a padding: the table adds none around `filterDropdown`, as in React);
  Edit of the fixed columns example was plain text. The new editable examples hit the same Enter as the filter panel: the
  editor saved, the focus went back to the cell, and the rest of the Enter opened it again; the examples stop that Enter
  (`docs/e2e/site.spec.ts`, Table page).
- Not done: dragging rows or columns to reorder (React shows it in demos with a third-party library, it is no prop).

## Implementation notes (2026-12-24): the three views check

- **`scroll` of 0, a negative number or NaN** is as none given, with a warning while developing: an area 0 px high hid every row.
  A warning and not an error: an app that measures its page may give 0 for the first moment.
- **`pagination`**: a `current`, `defaultCurrent`, `pageSize`, `defaultPageSize` or `total` that is no number is as none given, a
  fraction loses its part after the point: the table was empty, or a page began in the middle of another.
- **The title and the footer** wrap a word longer than the table. **The buttons of a filter** go to a second line when their texts
  are long.
- **Left as it is:** a word longer than its column makes a table without a fixed layout wider, in a cell and in an expanded row.
- **Ids of rows** (`data-row-id`) join their parts with U+E000; a NUL stood there until 2026-12-24 and is not allowed in HTML (`tests/TableServer.test.ts`).

## Implementation notes (2026-12-25): sorting out the found faults

- **The records are held as nodes** (the record, its key, its child records), made once from the data; sorting, filtering and
  paging put the nodes in another order. The rows are drawn from the nodes: no record is looked up by a key that another may have,
  and none is copied, which lost the `$state` fields of a class. `onchange`, `title`, `footer` and `summary` still get a copy of a
  parent whose children were sorted or filtered; a record of a class, which cannot be copied, is given as it is, with all its
  children.
- **A `dir` is watched** with an observer of the attribute on the document while the table has fixed columns: nothing is resized
  when it changes.
- **What covers the rows** (the header, a fixed summary) is a `scroll-margin` of the rows and of what is in them. Fixed columns are
  not: Chromium leaves a control where it is when a part of it is in sight, whatever its margin, so the area is scrolled in the
  next frame.
- **The styles that a prop of one table turns on** go by the way from its root to its own cells, so `components.table` has to draw
  the `<table>` as its root element to get them.
- **A header that sticks over a table wider than its place** cannot be left to CSS: an area that scrolls sideways is the
  box its header sticks to. The header is moved by hand then, as with `scroll.x`: inside the border and the padding of the
  box, as CSS does it. Each box around the table is listened to by itself, since the scroll of a box does not leave a shadow
  root. With room for all the columns it is CSS again. A fixed summary and a sticky table in an open row would stop sticking,
  so with them the area does not scroll by itself.
- **The links and our text of a selected row** in forced colors get the color of its text and its fill, also over a `style`
  of their own: the row turns the colors of the browser off for all that is in it. Buttons and tags with a fill keep theirs;
  other components with a color of their own are not covered.

## Implementation notes (2026-12-28): a fast scroll sideways

- **The table and the bar at its bottom** move each other, and the event of a move that a script made comes a frame later. The answer
  to it took the one that leads back to where it had been: a fast wheel over the table, and a fast drag of the bar, lost half of the
  way (320 px asked, 160 made). Each now remembers where it was put by the other and does not answer that event. A move to the
  same place later, by the user, is answered: the memory ends with the first move of its own.
- Of the five ways to choose cases, the state transitions should have found it (the next step before the answer to the last one).
  The cases: a step in every frame by the table and by the bar, in both directions of writing, back to the place given last
  (`e2e/table.spec.ts`), late events and a bar drawn again (`tests/TableLayout.test.ts`).
