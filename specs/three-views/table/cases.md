# Three views: Table, scenarios

The scenarios of the check by eye: `typical` (the usual use), `middle` (a use in between) and `edge` (an attempt to
break it), first the usual, then the middle, then the edge. An edge scenario names its attacks, as
`edge [long-text, paste]`; the attacks are those of `scripts/three-views.mjs` (ATTACKS). At least: an example has
2 typical, 1 middle and 3 edge scenarios with 3 different attacks; a property or a method that shows something has
1 typical and 2 edge scenarios with 2 different attacks, one of them its own: it covers no other property. There a
text, a color and a number get the attacks of their kind (KINDS). `Covers` names what a scenario checks: `basic` (an
example), `value` (api) (a property of a table), `focus` (method); one scenario may cover several. The steps are in
`steps.mjs`; `npm run three-views:cases` runs them in the ten views, makes a sheet of pictures per scenario, to be
looked at, and writes `ok` and the line of runs at the end. `Result` is `ok` or the number of a fault described under
"Found" of `blocks.md`; no fault found is a fine result.

| Id | Level | Covers | Case | Expected | Result | Place |
| --- | --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `dataSource` (api), `columns` (api), `title` (column), `dataIndex` (column), `render` (column), `customRender` (column) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| basic-2 | typical | `basic`, `dataSource` (api), `columns` (api), `title` (column), `dataIndex` (column), `render` (column), `customRender` (column) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `dataSource` (api), `columns` (api), `title` (column), `dataIndex` (column), `render` (column), `customRender` (column) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button of the header pressed twice | no error | ok |
| markup-1 | typical | `markup`, `children` (api) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| markup-2 | typical | `markup`, `children` (api) | Use the example as it is meant | it does what it says | ok |
| markup-3 | middle | `markup` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| markup-4 | edge [rtl] | `markup`, `children` (api) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| markup-5 | edge [forced-colors, keyboard-only, tab-back] | `markup` | Tab through the example in forced colors and back | every stop has an outline | ok |
| markup-6 | edge [zoom-200, large-font] | `markup` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| markup-7 | edge [double-click, rapid] | `markup` | Every button of the header pressed twice | no error | ok |
| selection-1 | typical | `selection`, `rowSelection` (api), `selectedRowKeys` (selection), `getCheckboxProps` (selection), `selections` (selection), `selectAll` (locale), `selectInvert` (locale), `selectNone` (locale), `selectRow` (locale), `selectionMenu` (locale) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| selection-2 | typical | `selection`, `rowSelection` (api), `selectedRowKeys` (selection), `getCheckboxProps` (selection), `selections` (selection), `selectAll` (locale), `selectInvert` (locale), `selectNone` (locale), `selectRow` (locale), `selectionMenu` (locale) | Use the example as it is meant | it does what it says | ok |
| selection-3 | middle | `selection` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| selection-4 | edge [rtl] | `selection`, `rowSelection` (api), `selectedRowKeys` (selection), `getCheckboxProps` (selection), `selections` (selection), `selectAll` (locale), `selectInvert` (locale), `selectNone` (locale), `selectRow` (locale), `selectionMenu` (locale) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| selection-5 | edge [forced-colors, keyboard-only, tab-back] | `selection` | Tab through the example in forced colors and back | every stop has an outline | ok |
| selection-6 | edge [zoom-200, large-font] | `selection` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| selection-7 | edge [double-click, rapid] | `selection` | Every button of the header pressed twice | no error | ok |
| radio-1 | typical | `radio`, `type` (selection), `align` (column) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| radio-2 | typical | `radio`, `type` (selection), `align` (column) | Use the example as it is meant | it does what it says | ok |
| radio-3 | middle | `radio` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| radio-4 | edge [rtl] | `radio`, `type` (selection), `align` (column) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| radio-5 | edge [forced-colors, keyboard-only, tab-back] | `radio` | Tab through the example in forced colors and back | every stop has an outline | ok |
| radio-6 | edge [zoom-200, large-font] | `radio` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| radio-7 | edge [double-click, rapid] | `radio` | Every button of the header pressed twice | no error | ok |
| sort-filter-1 | typical | `sort-filter`, `sorter` (column), `defaultSortOrder` (column), `filters` (column), `onFilter` (column), `filterSearch` (column), `filterConfirm` (locale), `filterReset` (locale), `filterSearchPlaceholder` (locale), `triggerAsc` (locale), `triggerDesc` (locale), `cancelSort` (locale) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| sort-filter-2 | typical | `sort-filter`, `sorter` (column), `defaultSortOrder` (column), `filters` (column), `onFilter` (column), `filterSearch` (column), `filterConfirm` (locale), `filterReset` (locale), `filterSearchPlaceholder` (locale), `triggerAsc` (locale), `triggerDesc` (locale), `cancelSort` (locale) | Use the example as it is meant | it does what it says | ok |
| sort-filter-3 | middle | `sort-filter` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| sort-filter-4 | edge [rtl] | `sort-filter`, `sorter` (column), `defaultSortOrder` (column), `filters` (column), `onFilter` (column), `filterSearch` (column), `filterConfirm` (locale), `filterReset` (locale), `filterSearchPlaceholder` (locale), `triggerAsc` (locale), `triggerDesc` (locale), `cancelSort` (locale) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| sort-filter-5 | edge [forced-colors, keyboard-only, tab-back] | `sort-filter` | Tab through the example in forced colors and back | every stop has an outline | ok |
| sort-filter-6 | edge [zoom-200, large-font] | `sort-filter` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| sort-filter-7 | edge [double-click, rapid] | `sort-filter` | Every button of the header pressed twice | no error | ok |
| multiple-sorter-1 | typical | `multiple-sorter`, `sorter` (column) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| multiple-sorter-2 | typical | `multiple-sorter`, `sorter` (column) | Use the example as it is meant | it does what it says | ok |
| multiple-sorter-3 | middle | `multiple-sorter` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| multiple-sorter-4 | edge [rtl] | `multiple-sorter`, `sorter` (column) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| multiple-sorter-5 | edge [forced-colors, keyboard-only, tab-back] | `multiple-sorter` | Tab through the example in forced colors and back | every stop has an outline | ok |
| multiple-sorter-6 | edge [zoom-200, large-font] | `multiple-sorter` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| multiple-sorter-7 | edge [double-click, rapid] | `multiple-sorter` | Every button of the header pressed twice | no error | ok |
| filter-tree-1 | typical | `filter-tree`, `filterMode` (column), `filterSearch` (column), `filterCheckAll` (locale) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| filter-tree-2 | typical | `filter-tree`, `filterMode` (column), `filterSearch` (column), `filterCheckAll` (locale) | Use the example as it is meant | it does what it says | ok |
| filter-tree-3 | middle | `filter-tree` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| filter-tree-4 | edge [rtl] | `filter-tree`, `filterMode` (column), `filterSearch` (column), `filterCheckAll` (locale) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| filter-tree-5 | edge [forced-colors, keyboard-only, tab-back] | `filter-tree` | Tab through the example in forced colors and back | every stop has an outline | ok |
| filter-tree-6 | edge [zoom-200, large-font] | `filter-tree` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| filter-tree-7 | edge [double-click, rapid] | `filter-tree` | Every button of the header pressed twice | no error | ok |
| custom-filter-1 | typical | `custom-filter`, `filterDropdown` (column) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| custom-filter-2 | typical | `custom-filter`, `filterDropdown` (column) | Use the example as it is meant | it does what it says | ok |
| custom-filter-3 | middle | `custom-filter` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| custom-filter-4 | edge [rtl] | `custom-filter`, `filterDropdown` (column) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| custom-filter-5 | edge [forced-colors, keyboard-only, tab-back] | `custom-filter` | Tab through the example in forced colors and back | every stop has an outline | ok |
| custom-filter-6 | edge [zoom-200, large-font] | `custom-filter` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| custom-filter-7 | edge [double-click, rapid] | `custom-filter` | Every button of the header pressed twice | no error | ok |
| ajax-1 | typical | `ajax`, `loading` (api), `error` (api), `current` (pagination), `pageSize` (pagination), `loading` (locale) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| ajax-2 | typical | `ajax`, `loading` (api), `error` (api), `current` (pagination), `pageSize` (pagination), `loading` (locale) | Use the example as it is meant | it does what it says | ok |
| ajax-3 | middle | `ajax` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| ajax-4 | edge [rtl] | `ajax`, `loading` (api), `error` (api), `current` (pagination), `pageSize` (pagination), `loading` (locale) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| ajax-5 | edge [forced-colors, keyboard-only, tab-back] | `ajax` | Tab through the example in forced colors and back | every stop has an outline | ok |
| ajax-6 | edge [zoom-200, large-font] | `ajax` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| ajax-7 | edge [double-click, rapid] | `ajax` | Every button of the header pressed twice | no error | ok |
| size-1 | typical | `size`, `size` (api), `bordered` (api), `title` (api), `footer` (api) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| size-2 | typical | `size`, `size` (api), `bordered` (api), `title` (api), `footer` (api) | Use the example as it is meant | it does what it says | ok |
| size-3 | middle | `size` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| size-4 | edge [rtl] | `size`, `size` (api), `bordered` (api), `title` (api), `footer` (api) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| size-5 | edge [forced-colors, keyboard-only, tab-back] | `size` | Tab through the example in forced colors and back | every stop has an outline | ok |
| size-6 | edge [zoom-200, large-font] | `size` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| size-7 | edge [double-click, rapid] | `size` | Every button of the header pressed twice | no error | ok |
| expand-1 | typical | `expand`, `expandable` (api), `expandedRowRender` (expandable), `rowExpandable` (expandable), `showExpandAll` (expandable), `expand` (locale), `collapse` (locale), `expandAll` (locale), `collapseAll` (locale) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| expand-2 | typical | `expand`, `expandable` (api), `expandedRowRender` (expandable), `rowExpandable` (expandable), `showExpandAll` (expandable), `expand` (locale), `collapse` (locale), `expandAll` (locale), `collapseAll` (locale) | Use the example as it is meant | it does what it says | ok |
| expand-3 | middle | `expand` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| expand-4 | edge [rtl] | `expand`, `expandable` (api), `expandedRowRender` (expandable), `rowExpandable` (expandable), `showExpandAll` (expandable), `expand` (locale), `collapse` (locale), `expandAll` (locale), `collapseAll` (locale) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| expand-5 | edge [forced-colors, keyboard-only, tab-back] | `expand` | Tab through the example in forced colors and back | every stop has an outline | ok |
| expand-6 | edge [zoom-200, large-font] | `expand` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| expand-7 | edge [double-click, rapid] | `expand` | Every button of the header pressed twice | no error | ok |
| tree-data-1 | typical | `tree-data`, `checkStrictly` (selection), `indentSize` (expandable), `childrenColumnName` (expandable) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| tree-data-2 | typical | `tree-data`, `checkStrictly` (selection), `indentSize` (expandable), `childrenColumnName` (expandable) | Use the example as it is meant | it does what it says | ok |
| tree-data-3 | middle | `tree-data` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| tree-data-4 | edge [rtl] | `tree-data`, `checkStrictly` (selection), `indentSize` (expandable), `childrenColumnName` (expandable) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| tree-data-5 | edge [forced-colors, keyboard-only, tab-back] | `tree-data` | Tab through the example in forced colors and back | every stop has an outline | ok |
| tree-data-6 | edge [zoom-200, large-font] | `tree-data` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| tree-data-7 | edge [double-click, rapid] | `tree-data` | Every button of the header pressed twice | no error | ok |
| fixed-1 | typical | `fixed`, `scroll` (api), `fixed` (column), `width` (column) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| fixed-2 | typical | `fixed`, `scroll` (api), `fixed` (column), `width` (column) | Use the example as it is meant | it does what it says | ok |
| fixed-3 | middle | `fixed` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| fixed-4 | edge [rtl] | `fixed`, `scroll` (api), `fixed` (column), `width` (column) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| fixed-5 | edge [forced-colors, keyboard-only, tab-back] | `fixed` | Tab through the example in forced colors and back | every stop has an outline | ok |
| fixed-6 | edge [zoom-200, large-font] | `fixed` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| fixed-7 | edge [double-click, rapid] | `fixed` | Every button of the header pressed twice | no error | ok |
| sticky-1 | typical | `sticky`, `sticky` (api) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| sticky-2 | typical | `sticky`, `sticky` (api) | Use the example as it is meant | it does what it says | ok |
| sticky-3 | middle | `sticky` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| sticky-4 | edge [rtl] | `sticky`, `sticky` (api) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| sticky-5 | edge [forced-colors, keyboard-only, tab-back] | `sticky` | Tab through the example in forced colors and back | every stop has an outline | ok |
| sticky-6 | edge [zoom-200, large-font] | `sticky` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| sticky-7 | edge [double-click, rapid] | `sticky` | Every button of the header pressed twice | no error | ok |
| ellipsis-1 | typical | `ellipsis`, `ellipsis` (column), `width` (column) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| ellipsis-2 | typical | `ellipsis`, `ellipsis` (column), `width` (column) | Use the example as it is meant | it does what it says | ok |
| ellipsis-3 | middle | `ellipsis` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| ellipsis-4 | edge [rtl] | `ellipsis`, `ellipsis` (column), `width` (column) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| ellipsis-5 | edge [forced-colors, keyboard-only, tab-back] | `ellipsis` | Tab through the example in forced colors and back | every stop has an outline | ok |
| ellipsis-6 | edge [zoom-200, large-font] | `ellipsis` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| ellipsis-7 | edge [double-click, rapid] | `ellipsis` | Every button of the header pressed twice | no error | ok |
| colspan-1 | typical | `colspan`, `colSpan` (column), `onCell` (column), `onHeaderCell` (column) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| colspan-2 | typical | `colspan`, `colSpan` (column), `onCell` (column), `onHeaderCell` (column) | Use the example as it is meant | it does what it says | ok |
| colspan-3 | middle | `colspan` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| colspan-4 | edge [rtl] | `colspan`, `colSpan` (column), `onCell` (column), `onHeaderCell` (column) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| colspan-5 | edge [forced-colors, keyboard-only, tab-back] | `colspan` | Tab through the example in forced colors and back | every stop has an outline | ok |
| colspan-6 | edge [zoom-200, large-font] | `colspan` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| colspan-7 | edge [double-click, rapid] | `colspan` | Every button of the header pressed twice | no error | ok |
| editable-cells-1 | typical | `editable-cells`, `tableLayout` (api), `scroll` (api), `components` (api) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| editable-cells-2 | typical | `editable-cells`, `tableLayout` (api), `scroll` (api), `components` (api) | Use the example as it is meant | it does what it says | ok |
| editable-cells-3 | middle | `editable-cells` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| editable-cells-4 | edge [rtl] | `editable-cells`, `tableLayout` (api), `scroll` (api), `components` (api) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| editable-cells-5 | edge [forced-colors, keyboard-only, tab-back] | `editable-cells` | Tab through the example in forced colors and back | every stop has an outline | ok |
| editable-cells-6 | edge [zoom-200, large-font] | `editable-cells` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| editable-cells-7 | edge [double-click, rapid] | `editable-cells` | Every button of the header pressed twice | no error | ok |
| editable-rows-1 | typical | `editable-rows`, `tableLayout` (api), `pagination` (api) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| editable-rows-2 | typical | `editable-rows`, `tableLayout` (api), `pagination` (api) | Use the example as it is meant | it does what it says | ok |
| editable-rows-3 | middle | `editable-rows` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| editable-rows-4 | edge [rtl] | `editable-rows`, `tableLayout` (api), `pagination` (api) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| editable-rows-5 | edge [forced-colors, keyboard-only, tab-back] | `editable-rows` | Tab through the example in forced colors and back | every stop has an outline | ok |
| editable-rows-6 | edge [zoom-200, large-font] | `editable-rows` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| editable-rows-7 | edge [double-click, rapid] | `editable-rows` | Every button of the header pressed twice | no error | ok |
| summary-1 | typical | `summary`, `summary` (api) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| summary-2 | typical | `summary`, `summary` (api) | Use the example as it is meant | it does what it says | ok |
| summary-3 | middle | `summary` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| summary-4 | edge [rtl] | `summary`, `summary` (api) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| summary-5 | edge [forced-colors, keyboard-only, tab-back] | `summary` | Tab through the example in forced colors and back | every stop has an outline | ok |
| summary-6 | edge [zoom-200, large-font] | `summary` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| summary-7 | edge [double-click, rapid] | `summary` | Every button of the header pressed twice | no error | ok |
| virtual-1 | typical | `virtual`, `virtual` (api), `scroll` (api), `onscroll` (api) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| virtual-2 | typical | `virtual`, `virtual` (api), `scroll` (api), `onscroll` (api) | Use the example as it is meant | it does what it says | ok |
| virtual-3 | middle | `virtual` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| virtual-4 | edge [rtl] | `virtual`, `virtual` (api), `scroll` (api), `onscroll` (api) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| virtual-5 | edge [forced-colors, keyboard-only, tab-back] | `virtual` | Tab through the example in forced colors and back | every stop has an outline | ok |
| virtual-6 | edge [zoom-200, large-font] | `virtual` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| virtual-7 | edge [double-click, rapid] | `virtual` | Every button of the header pressed twice | no error | ok |
| resizable-1 | typical | `resizable`, `resizable` (column), `minWidth` (column), `maxWidth` (column), `resizeColumn` (locale) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| resizable-2 | typical | `resizable`, `resizable` (column), `minWidth` (column), `maxWidth` (column), `resizeColumn` (locale) | Use the example as it is meant | it does what it says | ok |
| resizable-3 | middle | `resizable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| resizable-4 | edge [rtl] | `resizable`, `resizable` (column), `minWidth` (column), `maxWidth` (column), `resizeColumn` (locale) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| resizable-5 | edge [forced-colors, keyboard-only, tab-back] | `resizable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| resizable-6 | edge [zoom-200, large-font] | `resizable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| resizable-7 | edge [double-click, rapid] | `resizable` | Every button of the header pressed twice | no error | ok |
| responsive-1 | typical | `responsive`, `responsive` (column) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| responsive-2 | typical | `responsive`, `responsive` (column) | Use the example as it is meant | it does what it says | ok |
| responsive-3 | middle | `responsive` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| responsive-4 | edge [rtl] | `responsive`, `responsive` (column) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| responsive-5 | edge [forced-colors, keyboard-only, tab-back] | `responsive` | Tab through the example in forced colors and back | every stop has an outline | ok |
| responsive-6 | edge [zoom-200, large-font] | `responsive` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| responsive-7 | edge [double-click, rapid] | `responsive` | Every button of the header pressed twice | no error | ok |
| pagination-1 | typical | `pagination`, `placement` (pagination), `defaultPageSize` (pagination) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| pagination-2 | typical | `pagination`, `placement` (pagination), `defaultPageSize` (pagination) | Use the example as it is meant | it does what it says | ok |
| pagination-3 | middle | `pagination` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| pagination-4 | edge [rtl] | `pagination`, `placement` (pagination), `defaultPageSize` (pagination) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| pagination-5 | edge [forced-colors, keyboard-only, tab-back] | `pagination` | Tab through the example in forced colors and back | every stop has an outline | ok |
| pagination-6 | edge [zoom-200, large-font] | `pagination` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| pagination-7 | edge [double-click, rapid] | `pagination` | Every button of the header pressed twice | no error | ok |
| empty-1 | typical | `empty`, `locale` (api), `loading` (api), `emptyText` (locale) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| empty-2 | typical | `empty`, `locale` (api), `loading` (api), `emptyText` (locale) | Use the example as it is meant | it does what it says | ok |
| empty-3 | middle | `empty` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| empty-4 | edge [rtl] | `empty`, `locale` (api), `loading` (api), `emptyText` (locale) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| empty-5 | edge [forced-colors, keyboard-only, tab-back] | `empty` | Tab through the example in forced colors and back | every stop has an outline | ok |
| empty-6 | edge [zoom-200, large-font] | `empty` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| empty-7 | edge [double-click, rapid] | `empty` | Every button of the header pressed twice | no error | ok |
| semantic-1 | typical | `semantic`, `styles` (api), `classNames` (api) | Look at the example | the table keeps to its place, what is wider scrolls in it | ok |
| semantic-2 | typical | `semantic`, `styles` (api), `classNames` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `styles` (api), `classNames` (api) | The page in `dir="rtl"`, used | the columns go from the right | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button of the header pressed twice | no error | ok |
| own-search-1 | typical | `own-search`, `current` (pagination) | Look at the example | the field above the table, four books, page 1 of 3 | ok | C4 (H3 F1 S2 R1) |
| own-search-2 | typical | `own-search`, `current` (pagination) | Page 2, then "the" typed | page 1: Gatsby, Hobbit, Time Machine, Trial | ok | A19 (H2 F1 S1 R1) |
| own-search-3 | middle | `own-search` | The theme of the site changed after that | the same books, every part in the colors of the other theme | ok | D1 (H3 F2 S2 R1) |
| own-search-4 | edge [rtl] | `own-search`, `current` (pagination) | The page in `dir="rtl"`, used | page 1 of the same four books, the columns go from the right | ok | D1 (H3 F2 S2 R1) |
| own-search-5 | edge [no-items, only-spaces] | `own-search` | Page 2, a word that no title has, then three spaces | no rows, then page 1 of all the books | ok | B4 (H2 F2 S2 R1) |
| own-search-6 | edge [zoom-200, large-font] | `own-search` | Zoom of 200 % (half of the width, not under 320 px), used | the same four books, nothing is cut | ok | D1 (H3 F2 S2 R1) |
| own-search-7 | edge [keyboard-only, forced-colors] | `own-search` | Page 2 by Enter, back to the field, typed and cleared by the keys, in forced colors | page 1 of all the books, the field keeps the focus | ok | B4 (H2 F2 S2 R1) |
| v-title-texts | edge [empty, only-spaces, long-text, no-spaces, rtl] | `title` (column) | Titles: an empty one, spaces, a sentence, Hebrew, with a sorter and a filter; a word of 60 letters | they wrap in their cells, the marks stay | ok |
| v-column-title-live | edge [live-change] | `title` (column) | Changed | the new title | ok |
| v-data-texts | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, many-items] | `dataSource` (api) | Cells with each text | they wrap, the wide table scrolls in its place | ok |
| v-data-live | edge [live-change, no-items] | `dataSource` (api) | All rows go and come back | the empty text, then the rows | ok |
| v-columns | edge [no-items, one-item] | `columns` (api) | None, one, twenty | no error, twenty scroll in the table | ok |
| v-columns-live | edge [live-change, rapid] | `columns` (api) | A column comes and goes five times | the cells follow | ok |
| v-title | edge [empty, only-spaces, long-text, no-spaces, rtl] | `title` (api) | An empty text, spaces, a sentence, a word, Hebrew | it wraps in the table | ok |
| v-title-live | edge [live-change] | `title` (api) | Taken away | it goes | ok |
| v-footer | edge [empty, only-spaces, long-text, no-spaces, rtl] | `footer` (api) | An empty text, spaces, a sentence, a word, Hebrew | it wraps in the table | ok |
| v-footer-live | edge [live-change] | `footer` (api) | Taken away | it goes | ok |
| v-error | edge [empty, only-spaces, long-text, no-spaces, rtl] | `error` (api) | An empty text, spaces, a sentence, a word, Hebrew | it wraps in the table | ok |
| v-error-live | edge [live-change] | `error` (api) | Comes and goes | the rows are back | ok |
| v-size | edge [wrong-value, live-change] | `size` (api) | An unknown size in the built site, changed | the usual one | ok |
| v-bordered | edge [live-change] | `bordered` (api) | Switched | the text moves by a pixel at most | ok |
| v-more | typical | `rowKey` (api), `showHeader` (api), `sortDirections` (api), `showSorterTooltip` (api), `rowClassName` (api), `rowHoverable` (api), `column` (api), `container` (api), `bodyCell` (api), `headerCell` (api) | The properties that no example shows, one after another | each does what it says | ok |
| v-row-key | edge [wrong-value] | `rowKey` (api) | A field that is not there, the same key twice | the rows are drawn | ok |
| v-row-key-live | edge [live-change] | `rowKey` (api) | Changed | the rows are drawn | ok |
| v-header-off | edge [live-change, no-items] | `showHeader` (api) | Switched off and on, with no rows | no gap | ok |
| v-header-long | edge [long-text] | `showHeader` (api) | Switched off with a scroll and long cells | the columns keep their widths | ok |
| v-loading | edge [no-items, live-change] | `loading` (api) | With no rows, switched | the height stays | ok |
| v-summary | edge [long-text, no-items] | `summary` (api) | A long text, no rows, a scroll | it wraps, it stays in the table | ok |
| v-pagination | edge [live-change, many-items] | `pagination` (api) | Taken away and put back on the third page | all the rows, then pages | ok |
| v-row-selection | edge [live-change, no-items] | `rowSelection` (api) | Taken away with rows chosen; with no rows | the column goes | ok |
| v-expandable | edge [live-change, long-text] | `expandable` (api) | A long text in the open row, taken away | it wraps in the table | ok |
| v-scroll | edge [zero, negative, huge, wrong-value] | `scroll` (api) | x and y of 0, -5, 100000 and not a number | the rows can be seen, the page does not scroll | ok |
| v-scroll-live | edge [live-change] | `scroll` (api) | Taken away after a scroll | the whole table | ok |
| v-sticky | edge [live-change, wrong-value] | `sticky` (api) | An offset of -5 and not a number, switched | the header is over its rows | ok |
| v-layout | edge [wrong-value, long-text, no-spaces] | `tableLayout` (api) | `fixed` with long words; an unknown one | the words wrap in the narrow cells | ok |
| v-directions | edge [no-items, rapid] | `sortDirections` (api) | An empty list, one direction pressed five times | the first is not sorted, the second is | ok |
| v-directions-live | edge [live-change] | `sortDirections` (api) | Changed after a sort | no error | ok |
| v-sorter-tip | edge [keyboard-only, long-text] | `showSorterTooltip` (api) | A focus on a long header | the tip is on the screen | ok |
| v-sorter-tip-live | edge [live-change] | `showSorterTooltip` (api) | Switched off | no tip | ok |
| v-row-class | edge [empty, wrong-value] | `rowClassName` (api) | An empty text; a function that gives nothing | the usual look | ok |
| v-row-class-live | edge [live-change] | `rowClassName` (api) | Changed | the new class | ok |
| v-hoverable | edge [live-change, rapid] | `rowHoverable` (api) | Switched off with the pointer on a row | no fill | ok |
| v-hoverable-selected | edge [disabled-mix] | `rowHoverable` (api) | `false` with a chosen row under the pointer | the fill of the choice stays | ok |
| v-column | edge [wrong-value, long-text] | `column` (api) | `{}`; `ellipsis` for every column with long cells | each cell is one line | ok |
| v-column-live | edge [live-change] | `column` (api) | The side changes | the text moves | ok |
| v-components | edge [wrong-value] | `components` (api) | `{}` and empty parts | the usual parts | ok |
| v-container | edge [wrong-value, live-change] | `container` (api) | A function that gives nothing | the filter opens in the body | ok |
| v-container-box | edge [long-item] | `container` (api) | A box of its own | the filter is on the screen | ok |
| v-locale | edge [long-text, live-change] | `locale` (api) | Long texts in the filter, changed | the buttons stay in the panel | ok |
| v-virtual | edge [live-change, no-items] | `virtual` (api) | Switched, with no rows, with one | no error | ok |
| v-virtual-tall | edge [long-text, many-items] | `virtual` (api) | Rows of very different heights, scrolled to the end | the last row is seen | ok |
| v-body-cell | edge [long-text, no-items] | `bodyCell` (api) | A long text; nothing | the cells wrap; empty cells | ok |
| v-body-cell-live | edge [live-change] | `bodyCell` (api) | Taken away | the values | ok |
| v-header-cell | edge [long-text, no-items] | `headerCell` (api) | A long text with a sorter; nothing | the title wraps | ok |
| v-header-cell-live | edge [live-change] | `headerCell` (api) | Taken away | the titles | ok |
| v-children | edge [live-change] | `children` (api) | Beside the columns by data | no error | ok |
| v-class-names | edge [empty, wrong-value] | `classNames` (api) | Empty names, an unknown part | no error | ok |
| v-styles | edge [large-font, live-change] | `styles` (api) | Letters of 28 px in the cells, taken away | they wrap, the wide table scrolls | ok |
| c-align | edge [wrong-value] | `align` (column) | An unknown side; `right` with a sorter and a filter | the marks stay at the end | ok |
| c-fixed | edge [live-change, many-items] | `fixed` (column) | Every column fixed; switched | the rest can be reached | ok |
| c-responsive | edge [no-items, wrong-value] | `responsive` (column) | An empty list, an unknown size | the other columns stay | ok |
| c-more | typical | `hidden` (column), `sortOrder` (column), `sortDirections` (column), `sortIcon` (column), `showSorterTooltip` (column), `filterMultiple` (column), `filteredValue` (column), `defaultFilteredValue` (column), `filtered` (column), `filterResetToDefaultFilteredValue` (column), `filterOnClose` (column), `filterIcon` (column), `filterDropdownProps` (column), `rowScope` (column) | The properties of a column that no example shows | each does what it says | ok |
| c-hidden | edge [no-items] | `hidden` (column) | Hidden | the others are drawn | ok |
| c-hidden-live | edge [live-change] | `hidden` (column) | Changed while in use | it follows, no error | ok |
| c-index | edge [wrong-value, empty] | `dataIndex` (column) | A field that is not there, a path, an empty one | empty cells | ok |
| c-index-live | edge [live-change] | `dataIndex` (column) | Changed while in use | it follows, no error | ok |
| c-span | edge [zero, negative, huge, wrong-value] | `colSpan` (column) | 0, -1, 1000000 and not a number | the header is drawn | ok |
| c-span-live | edge [live-change] | `colSpan` (column) | Changed while in use | it follows, no error | ok |
| c-width | edge [zero, negative, huge, wrong-value] | `width` (column) | 100, 0, -5, 1000000, not a number, a text | the cells keep their texts | ok |
| c-width-live | edge [live-change] | `width` (column) | Changed while in use | it follows, no error | ok |
| c-sort-order | edge [wrong-value] | `sortOrder` (column) | An unknown word, `null` | the header is not sorted | ok |
| c-sort-order-live | edge [live-change] | `sortOrder` (column) | Changed while in use | it follows, no error | ok |
| c-default-order | edge [wrong-value] | `defaultSortOrder` (column) | An unknown word | the header is not sorted | ok |
| c-default-order-live | edge [live-change] | `defaultSortOrder` (column) | Changed while in use | it follows, no error | ok |
| c-directions | edge [no-items, rapid] | `sortDirections` (column) | An empty list | a press sorts nothing, and no hint speaks of a sort to cancel | ok |
| c-directions-live | edge [live-change] | `sortDirections` (column) | Changed while in use | it follows, no error | ok |
| c-sorter | edge [wrong-value, rapid] | `sorter` (column) | Not a function | pressed without an error | ok |
| c-sorter-live | edge [live-change] | `sorter` (column) | Changed while in use | it follows, no error | ok |
| c-tip | edge [keyboard-only] | `showSorterTooltip` (column) | `false`, a focus | no tip | ok |
| c-tip-live | edge [live-change] | `showSorterTooltip` (column) | Changed while in use | it follows, no error | ok |
| c-filters | edge [no-items, many-items, long-text] | `filters` (column) | None, two hundred, long texts | the panel scrolls on the screen | ok |
| c-filters-live | edge [live-change] | `filters` (column) | Changed while in use | it follows, no error | ok |
| c-multiple | edge [double-click] | `filterMultiple` (column) | `false`, an entry pressed twice | one at most | ok |
| c-multiple-live | edge [live-change] | `filterMultiple` (column) | Changed while in use | it follows, no error | ok |
| c-mode | edge [wrong-value, no-items] | `filterMode` (column) | An unknown word; `tree` with no children | the panel opens | ok |
| c-mode-live | edge [live-change] | `filterMode` (column) | Changed while in use | it follows, no error | ok |
| c-search | edge [long-text, no-spaces] | `filterSearch` (column) | A search that finds nothing | the text of nothing in the panel | ok |
| c-search-live | edge [live-change] | `filterSearch` (column) | Changed while in use | it follows, no error | ok |
| c-filtered-value | edge [wrong-value, no-items] | `filteredValue` (column) | An unknown value, none | no rows; all the rows | ok |
| c-filtered-value-live | edge [live-change] | `filteredValue` (column) | Changed while in use | it follows, no error | ok |
| c-default-filtered | edge [wrong-value, no-items] | `defaultFilteredValue` (column) | An unknown value, none | no rows; all the rows | ok |
| c-default-filtered-live | edge [live-change] | `defaultFilteredValue` (column) | Changed while in use | it follows, no error | ok |
| c-filtered | edge [no-items] | `filtered` (column) | With no filter chosen | the mark has its color | ok |
| c-filtered-live | edge [live-change] | `filtered` (column) | Changed while in use | it follows, no error | ok |
| c-reset | edge [rapid] | `filterResetToDefaultFilteredValue` (column) | Reset pressed twice | no error | ok |
| c-reset-live | edge [live-change] | `filterResetToDefaultFilteredValue` (column) | Changed while in use | it follows, no error | ok |
| c-on-close | edge [keyboard-only] | `filterOnClose` (column) | `false`, an entry chosen, Escape | nothing is filtered | ok |
| c-on-close-live | edge [live-change] | `filterOnClose` (column) | Changed while in use | it follows, no error | ok |
| c-filter-icon | edge [long-text, long-item] | `filterIcon` (column) | A text as the mark | the title keeps room | ok |
| c-filter-icon-none | edge [no-items] | `filterIcon` (column) | A snippet that draws nothing | the button can still be focused | ok |
| c-sort-icon | edge [long-text, long-item] | `sortIcon` (column) | A text as the mark | it is seen, in the size of the carets, and the title keeps room | ok |
| c-sort-icon-none | edge [no-items] | `sortIcon` (column) | A snippet that draws nothing | a press still sorts | ok |
| c-dropdown | edge [long-text, long-item] | `filterDropdown` (column) | A panel of 900 px | it is on the screen | ok |
| c-dropdown-props | edge [wrong-value] | `filterDropdownProps` (column) | `{}`, open from the start | the panel is on the screen | ok |
| c-dropdown-props-live | edge [live-change] | `filterDropdownProps` (column) | Changed while in use | it follows, no error | ok |
| c-render | edge [long-text, no-items] | `render` (column) | A long word; nothing | the word wraps or the table scrolls | ok |
| c-custom | edge [empty, no-items] | `customRender` (column) | Nothing, `null`, 0 | empty cells, a zero | ok |
| c-custom-live | edge [live-change] | `customRender` (column) | Changed while in use | it follows, no error | ok |
| c-ellipsis | edge [long-text, long-item] | `ellipsis` (column) | With a long title and a sorter | one line, the mark is seen | ok |
| c-ellipsis-live | edge [live-change] | `ellipsis` (column) | Changed while in use | it follows, no error | ok |
| c-min | edge [zero, negative, huge, wrong-value] | `minWidth` (column) | 50, 0, -5, 1000000, not a number | the table scrolls in its place | ok |
| c-min-live | edge [live-change] | `minWidth` (column) | Changed while in use | it follows, no error | ok |
| c-max | edge [zero, negative, huge, wrong-value] | `maxWidth` (column) | 200, 0, -5, 100000, not a number, with a drag | the column can be seen | ok |
| c-max-live | edge [live-change] | `maxWidth` (column) | Changed while in use | it follows, no error | ok |
| c-resizable | edge [keyboard-only, rapid] | `resizable` (column) | Sixty presses to the start | the column can still be seen | ok |
| c-resizable-live | edge [live-change] | `resizable` (column) | Changed while in use | it follows, no error | ok |
| c-scope | edge [wrong-value] | `rowScope` (column) | An unknown word | no error | ok |
| c-scope-live | edge [live-change] | `rowScope` (column) | Changed while in use | it follows, no error | ok |
| c-on-filter | edge [wrong-value] | `onFilter` (column) | Always false | no rows after a choice | ok |
| c-on-filter-live | edge [live-change] | `onFilter` (column) | Changed while in use | it follows, no error | ok |
| c-on-cell | edge [wrong-value, zero] | `onCell` (column) | Nothing, spans of 0 in every row | the other cells are drawn | ok |
| c-on-cell-live | edge [live-change] | `onCell` (column) | Changed while in use | it follows, no error | ok |
| c-on-header | edge [wrong-value] | `onHeaderCell` (column) | Nothing | the header is drawn | ok |
| c-on-header-live | edge [live-change] | `onHeaderCell` (column) | Changed while in use | it follows, no error | ok |
| e-more | typical | `expandedRowKeys` (expandable), `defaultExpandedRowKeys` (expandable), `defaultExpandAllRows` (expandable), `expandRowByClick` (expandable), `expandedRowClassName` (expandable), `columnTitle` (expandable), `columnWidth` (expandable), `fixed` (expandable), `showExpandColumn` (expandable), `forceRender` (expandable) | The properties that no example shows | each does what it says | ok |
| e-render | edge [long-text, no-spaces, long-item] | `expandedRowRender` (expandable) | A long word, a table inside | it stays in the table | ok |
| e-keys | edge [wrong-value, no-items] | `expandedRowKeys` (expandable) | Unknown keys, none | nothing is open | ok |
| e-keys-live | edge [live-change] | `expandedRowKeys` (expandable) | Changed while in use | it follows, no error | ok |
| e-default-keys | edge [wrong-value, no-items] | `defaultExpandedRowKeys` (expandable) | Unknown keys, none | nothing is open | ok |
| e-default-keys-live | edge [live-change] | `defaultExpandedRowKeys` (expandable) | Changed while in use | it follows, no error | ok |
| e-all | edge [many-items] | `defaultExpandAllRows` (expandable) | With two hundred rows | all are open | ok |
| e-all-live | edge [live-change] | `defaultExpandAllRows` (expandable) | Changed while in use | it follows, no error | ok |
| e-click | edge [double-click, rapid] | `expandRowByClick` (expandable) | A row pressed twice | open and closed | ok |
| e-click-live | edge [live-change] | `expandRowByClick` (expandable) | Changed while in use | it follows, no error | ok |
| e-may | edge [no-items] | `rowExpandable` (expandable) | No row may open | no buttons | ok |
| e-may-live | edge [live-change] | `rowExpandable` (expandable) | Changed while in use | it follows, no error | ok |
| e-class | edge [empty] | `expandedRowClassName` (expandable) | An empty class | the usual look | ok |
| e-class-live | edge [live-change] | `expandedRowClassName` (expandable) | Changed while in use | it follows, no error | ok |
| e-children | edge [wrong-value, empty] | `childrenColumnName` (expandable) | A field that is not there | the rows without children | ok |
| e-children-live | edge [live-change] | `childrenColumnName` (expandable) | Changed while in use | it follows, no error | ok |
| e-indent | edge [zero, negative, huge, wrong-value] | `indentSize` (expandable) | 15, 0, -50, 100000, not a number | the names can be read | ok |
| e-indent-live | edge [live-change] | `indentSize` (expandable) | Changed while in use | it follows, no error | ok |
| e-title | edge [empty, only-spaces, long-text, no-spaces, rtl] | `columnTitle` (expandable) | A sentence, an empty text, spaces, a word, Hebrew | it wraps, the other columns keep room | ok |
| e-title-live | edge [live-change] | `columnTitle` (expandable) | Changed while in use | it follows, no error | ok |
| e-width | edge [zero, negative, huge, wrong-value] | `columnWidth` (expandable) | 0, -5, 1000000, not a number | the button can be pressed | ok |
| e-width-live | edge [live-change] | `columnWidth` (expandable) | Changed while in use | it follows, no error | ok |
| e-fixed | edge [wrong-value] | `fixed` (expandable) | An unknown word | the table is drawn | ok |
| e-fixed-live | edge [live-change] | `fixed` (expandable) | Changed while in use | it follows, no error | ok |
| e-column | edge [no-items] | `showExpandColumn` (expandable) | `false` | no column of buttons | ok |
| e-column-live | edge [live-change] | `showExpandColumn` (expandable) | Changed while in use | it follows, no error | ok |
| e-show-all | edge [rapid, double-click] | `showExpandAll` (expandable) | Pressed twice | open and closed | ok |
| e-show-all-live | edge [live-change] | `showExpandAll` (expandable) | Changed while in use | it follows, no error | ok |
| e-force | edge [many-items] | `forceRender` (expandable) | With two hundred rows | nothing is seen | ok |
| e-force-live | edge [live-change] | `forceRender` (expandable) | Changed while in use | it follows, no error | ok |
| s-more | typical | `defaultSelectedRowKeys` (selection), `getTitleCheckboxProps` (selection), `hideSelectAll` (selection), `preserveSelectedRowKeys` (selection), `columnTitle` (selection), `columnWidth` (selection), `fixed` (selection), `align` (selection), `renderCell` (selection), `onCell` (selection) | The properties that no example shows | each does what it says | ok |
| s-type | edge [wrong-value] | `type` (selection) | An unknown word | checkboxes | ok |
| s-type-live | edge [live-change] | `type` (selection) | Changed while in use | it follows, no error | ok |
| s-keys | edge [wrong-value, no-items] | `selectedRowKeys` (selection) | Unknown keys, none | no row is chosen | ok |
| s-keys-live | edge [live-change] | `selectedRowKeys` (selection) | Changed while in use | it follows, no error | ok |
| s-default-keys | edge [wrong-value, no-items] | `defaultSelectedRowKeys` (selection) | Unknown keys, none | no row is chosen | ok |
| s-default-keys-live | edge [live-change] | `defaultSelectedRowKeys` (selection) | Changed while in use | it follows, no error | ok |
| s-box | edge [disabled-mix] | `getCheckboxProps` (selection) | Every row disabled | the one of the header does nothing | ok |
| s-box-live | edge [live-change] | `getCheckboxProps` (selection) | Changed while in use | it follows, no error | ok |
| s-title-box | edge [disabled-mix] | `getTitleCheckboxProps` (selection) | Disabled | a press does nothing | ok |
| s-title-box-live | edge [live-change] | `getTitleCheckboxProps` (selection) | Changed while in use | it follows, no error | ok |
| s-menu | edge [many-items, long-text] | `selections` (selection) | Thirty entries, long ones among them | the menu is on the screen | ok |
| s-menu-live | edge [live-change] | `selections` (selection) | Changed while in use | it follows, no error | ok |
| s-hide-all | edge [no-items] | `hideSelectAll` (selection) | Hidden | an empty header | ok |
| s-hide-all-live | edge [live-change] | `hideSelectAll` (selection) | Changed while in use | it follows, no error | ok |
| s-strict | edge [rapid] | `checkStrictly` (selection) | `false` with flat rows | no error | ok |
| s-strict-live | edge [live-change] | `checkStrictly` (selection) | Changed while in use | it follows, no error | ok |
| s-preserve | edge [wrong-value] | `preserveSelectedRowKeys` (selection) | With an unknown key | no error | ok |
| s-preserve-live | edge [live-change] | `preserveSelectedRowKeys` (selection) | Changed while in use | it follows, no error | ok |
| s-title | edge [empty, only-spaces, long-text, no-spaces, rtl] | `columnTitle` (selection) | A sentence, an empty text, spaces, a word, Hebrew | it wraps, the other columns keep room | ok |
| s-title-live | edge [live-change] | `columnTitle` (selection) | Changed while in use | it follows, no error | ok |
| s-width | edge [zero, negative, huge, wrong-value] | `columnWidth` (selection) | 0, -5, 1000000, not a number | the box can be pressed | ok |
| s-width-live | edge [live-change] | `columnWidth` (selection) | Changed while in use | it follows, no error | ok |
| s-fixed | edge [wrong-value] | `fixed` (selection) | An unknown word | the table is drawn | ok |
| s-fixed-live | edge [live-change] | `fixed` (selection) | Changed while in use | it follows, no error | ok |
| s-align | edge [wrong-value] | `align` (selection) | An unknown word | the boxes are in their column | ok |
| s-align-live | edge [live-change] | `align` (selection) | Changed while in use | it follows, no error | ok |
| s-render | edge [long-text, no-items] | `renderCell` (selection) | A long text, nothing | the other columns keep room | ok |
| s-render-live | edge [live-change] | `renderCell` (selection) | Taken away | the boxes | ok |
| s-cell | edge [wrong-value, zero] | `onCell` (selection) | A span of 0 | the table is drawn | ok |
| s-cell-live | edge [live-change] | `onCell` (selection) | Changed while in use | it follows, no error | ok |
| l-all | typical | `emptyText` (locale), `filterTitle` (locale), `filterConfirm` (locale), `filterReset` (locale), `filterEmptyText` (locale), `filterCheckAll` (locale), `filterSearchPlaceholder` (locale), `selectAll` (locale), `selectInvert` (locale), `selectNone` (locale), `selectionAll` (locale), `selectRow` (locale), `selectionMenu` (locale), `sortTitle` (locale), `triggerAsc` (locale), `triggerDesc` (locale), `cancelSort` (locale), `expand` (locale), `collapse` (locale), `expandAll` (locale), `collapseAll` (locale), `resizeColumn` (locale), `loading` (locale) | Every text in Russian | each fits in its place | ok |
| l-emptyText | edge [empty, only-spaces, long-text, no-spaces, rtl] | `emptyText` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-emptyText-live | edge [live-change] | `emptyText` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-filterTitle | edge [empty, only-spaces, long-text, no-spaces, rtl] | `filterTitle` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-filterTitle-live | edge [live-change] | `filterTitle` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-filterConfirm | edge [empty, only-spaces, long-text, no-spaces, rtl] | `filterConfirm` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-filterConfirm-live | edge [live-change] | `filterConfirm` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-filterReset | edge [empty, only-spaces, long-text, no-spaces, rtl] | `filterReset` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-filterReset-live | edge [live-change] | `filterReset` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-filterEmptyText | edge [empty, only-spaces, long-text, no-spaces, rtl] | `filterEmptyText` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-filterEmptyText-live | edge [live-change] | `filterEmptyText` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-filterCheckAll | edge [empty, only-spaces, long-text, no-spaces, rtl] | `filterCheckAll` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-filterCheckAll-live | edge [live-change] | `filterCheckAll` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-filterSearchPlaceholder | edge [empty, only-spaces, long-text, no-spaces, rtl] | `filterSearchPlaceholder` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-filterSearchPlaceholder-live | edge [live-change] | `filterSearchPlaceholder` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-selectAll | edge [empty, only-spaces, long-text, no-spaces, rtl] | `selectAll` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-selectAll-live | edge [live-change] | `selectAll` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-selectInvert | edge [empty, only-spaces, long-text, no-spaces, rtl] | `selectInvert` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-selectInvert-live | edge [live-change] | `selectInvert` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-selectNone | edge [empty, only-spaces, long-text, no-spaces, rtl] | `selectNone` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-selectNone-live | edge [live-change] | `selectNone` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-selectionAll | edge [empty, only-spaces, long-text, no-spaces, rtl] | `selectionAll` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-selectionAll-live | edge [live-change] | `selectionAll` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-selectRow | edge [empty, only-spaces, long-text, no-spaces, rtl] | `selectRow` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-selectRow-live | edge [live-change] | `selectRow` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-selectionMenu | edge [empty, only-spaces, long-text, no-spaces, rtl] | `selectionMenu` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-selectionMenu-live | edge [live-change] | `selectionMenu` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-sortTitle | edge [empty, only-spaces, long-text, no-spaces, rtl] | `sortTitle` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-sortTitle-live | edge [live-change] | `sortTitle` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-triggerAsc | edge [empty, only-spaces, long-text, no-spaces, rtl] | `triggerAsc` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-triggerAsc-live | edge [live-change] | `triggerAsc` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-triggerDesc | edge [empty, only-spaces, long-text, no-spaces, rtl] | `triggerDesc` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-triggerDesc-live | edge [live-change] | `triggerDesc` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-cancelSort | edge [empty, only-spaces, long-text, no-spaces, rtl] | `cancelSort` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-cancelSort-live | edge [live-change] | `cancelSort` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-expand | edge [empty, only-spaces, long-text, no-spaces, rtl] | `expand` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-expand-live | edge [live-change] | `expand` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-collapse | edge [empty, only-spaces, long-text, no-spaces, rtl] | `collapse` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-collapse-live | edge [live-change] | `collapse` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-expandAll | edge [empty, only-spaces, long-text, no-spaces, rtl] | `expandAll` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-expandAll-live | edge [live-change] | `expandAll` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-collapseAll | edge [empty, only-spaces, long-text, no-spaces, rtl] | `collapseAll` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-collapseAll-live | edge [live-change] | `collapseAll` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-resizeColumn | edge [empty, only-spaces, long-text, no-spaces, rtl] | `resizeColumn` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-resizeColumn-live | edge [live-change] | `resizeColumn` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| l-loading | edge [empty, only-spaces, long-text, no-spaces, rtl] | `loading` (locale) | A sentence, a word, Hebrew, spaces, an empty text | it stays in its place, the panel on the screen | ok |
| l-loading-live | edge [live-change] | `loading` (locale) | Changed with the filter open | the new text, the panel stays | ok |
| g-placement | edge [wrong-value, no-items] | `placement` (pagination) | An unknown place, none | no error | ok |
| g-placement-live | edge [live-change] | `placement` (pagination) | Changed | the rows follow | ok |
| g-current | edge [zero, negative, huge, wrong-value] | `current` (pagination) | 0, -1, 1000000, not a number | a page with rows | ok |
| g-current-live | edge [live-change] | `current` (pagination) | Changed | the rows follow | ok |
| g-size | edge [zero, negative, huge, wrong-value] | `pageSize` (pagination) | 0, -1, 100000, not a number | rows are shown | ok |
| g-size-live | edge [live-change] | `pageSize` (pagination) | Changed | the rows follow | ok |
| g-default-size | edge [zero, negative, huge, wrong-value] | `defaultPageSize` (pagination) | 0, -1, 100000, not a number | rows are shown | ok |
| g-default-size-live | edge [live-change] | `defaultPageSize` (pagination) | Changed | the rows follow | ok |
| g-default-current | edge [zero, negative, huge, wrong-value] | `defaultCurrent` (pagination) | 0, -1, 1000000, not a number | a page with rows | ok |
| g-default-current-live | edge [live-change] | `defaultCurrent` (pagination) | Changed | the rows follow | ok |
| g-first | typical | `defaultCurrent` (pagination) | The second page from the start | its rows | ok |
| m-scroll | typical | `scrollTo` (method), `nativeElement` (method) | To the hundredth row | it is seen | ok |
| m-scroll-wrong | edge [wrong-value, rapid] | `scrollTo` (method) | An unknown key, an index of 5000, -1 | no error | ok |
| m-scroll-none | edge [no-items, huge] | `scrollTo` (method) | `top` of a million | the last row | ok |
| c-title-numbers | edge [zero, negative, huge] | `title` (column) | 0, -5 and 1000000 as titles | the headers are drawn | ok |
| c-index-texts | edge [only-spaces, long-text, rtl] | `dataIndex` (column) | Spaces, a sentence and Hebrew as the name of a field | the cells of that field | ok |
| c-index-numbers | edge [zero, negative, huge] | `dataIndex` (column) | 0, -5 and 1000000 as the index of rows that are lists | the cell of 0, no error | ok |
| c-width-texts | edge [empty, only-spaces, long-text, rtl] | `width` (column) | Texts that are no length | the cells keep their texts | ok |
| e-width-texts | edge [empty, only-spaces, long-text, rtl] | `columnWidth` (expandable) | Texts that are no length | the button can be seen | ok |
| s-width-texts | edge [empty, only-spaces, long-text, rtl] | `columnWidth` (selection) | Texts that are no length | the box can be seen | ok |
| e-row-class-texts | edge [only-spaces, long-text, rtl] | `expandedRowClassName` (expandable) | Spaces, a sentence, Hebrew | the usual look | ok |
| e-children-texts | edge [only-spaces, long-text, rtl] | `childrenColumnName` (expandable) | Fields with such names | the rows without children | ok |
| r-page-back | edge [live-change] | `current` (pagination) | Page 2 pressed; the app takes it and goes back to page 1 | the first row is Name 0 again | ok |
| r-sort-back | edge [live-change] | `sortOrder` (column) | A press sorts; the app takes the order and drops it | Ann, Bob, Cid as at the start | ok |
| r-sort-given | edge [live-change] | `sortOrder` (column) | Sorted by Name, then the app gives an order to Age | only Age is marked, the ages go up | ok |
| r-same-index | edge [no-items] | `hidden` (column) | Two columns of one field, the first hidden; the other pressed | the ages go up: 22, 32, 42 | ok |
| r-same-keys | edge [wrong-value] | `rowKey` (api) | Two rows with one key | Ann and Bob, each with their own data | ok |
| r-key-index | edge [many-items] | `rowKey` (api) | Keys by the index, the second page | Name 10 to Name 19 | ok |
| r-class-tree | edge [live-change] | `dataSource` (api) | A tree of objects with `$state` fields, sorted | A parent and its child stay in sight | ok |
| r-null | edge [wrong-value] | `dataSource` (api) | `null` in dataSource, loading, error, title, footer, sticky, sortDirections and showSorterTooltip | "No data"; the second table has its three rows | ok |
| r-total | edge [live-change] | `pagination` (api) | `total` of the data, a filter leaves twelve | two pages, the second with two rows | ok |
| r-invert-tree | edge [rapid] | `checkStrictly` (selection) | A linked tree, one child chosen, inverted | the parent is half, the other child and Other are on | ok |
| r-linked-filter | edge [double-click] | `checkStrictly` (selection) | A linked tree under a filter: the parent pressed, then again | only the child in sight is chosen, and taken back | ok |
| r-disabled-app | edge [disabled-mix] | `rowSelection` (api) | In a disabled ConfigProvider | the box of the header and the menu are disabled as the rows are | ok |
| r-one-button | edge [one-item] | `expandedRowRender` (expandable) | With records that have `children` | one button in a row, no row of a child | ok |
| r-box-height | edge [one-item] | `rowSelection` (api) | A header with a box, one with a menu, radio buttons | every header is as high as one without a box | ok |
| r-box-font | edge [large-font] | `rowSelection` (api) | The text of the table is 20 px | the box is in the middle of its line | ok |
| r-tree-search | edge [rapid] | `filterSearch` (column) | A tree: "yel" typed, "Select all items", OK | only Yellow is applied | ok |
| r-panel-applied | edge [live-change] | `filterDropdownProps` (column) | The app opens the panel of an applied filter | London is chosen in it | ok |
| r-panel-untouched | edge [escape-midway, live-change] | `filteredValue` (column) | The value changed by the app under an open panel, then Escape | the value of the app stays: London only | ok |
| r-panel-kept | edge [escape-midway, live-change] | `filterDropdownProps` (column) | A panel kept open: London chosen, Escape, then the app gives Paris | Paris is chosen in the panel | ok |
| r-filter-cut | edge [long-text] | `filters` (column) | A sentence as a value | it ends with "…" in the panel and has its text as a title | ok |
| r-filter-container | edge [touch-only] | `filterDropdownProps` (column) | A `container` of its own | the panel is drawn in it | ok |
| r-rtl-icons | edge [rtl] | `filterIcon` (column) | A sorter and a filter in a table from right to left | the funnel stands beside the arrows, 4 px away at least | ok |
| r-modal | edge [mid-animation] | `fixed` (column) | In a Modal that opens with its animation, scrolled both ways | no gap between the fixed columns nor between the rows of the header | ok |
| r-force-blank | edge [many-items] | `virtual` (api) | With `forceRender`, scrolled far | rows to the bottom of the area, no blank place | ok |
| r-center | edge [many-items] | `scrollTo` (method) | `align: 'center'`, a plain and a virtual table | the row is in the middle under the header | ok |
| r-scroll-nested | edge [many-items] | `scrollTo` (method) | To key 30, which a table in the open first row has too | the row of the outer table is seen | ok |
| r-summary-both | edge [many-items] | `summary` (api) | Two rows fixed at the top and two at the bottom, scrolled | two under the header, two at the bottom, none over another | ok |
| r-nested-look | edge [long-item] | `expandedRowRender` (expandable) | A plain table in an open row of a bordered one with fixed columns | the inner one has no lines between its columns, its header is over its rows | ok |
| r-dir-shadow | edge [rtl, live-change] | `fixed` (column) | The direction of the page turned | the shadow of the fixed columns falls to the other side | ok |
| r-cell-attributes | edge [long-text] | `onCell` (column) | A `title` and a `scope` for the cells | the first cell has them | ok |
| r-header-spans | edge [one-item] | `onHeaderCell` (column) | A `colSpan` of 2, the next header with 0 | two headers over three columns | ok |
| r-column-hidden | edge [no-items] | `column` (api) | `hidden` for every column but the Name | one column | ok |
| r-custom-title | edge [long-text] | `customRender` (column) | A sentence in a cut cell | its title is the text that is drawn | ok |
| r-area-name | edge [keyboard-only] | `title` (api) | A title and a table that scrolls | the area that takes the focus is named "People" | ok |
| r-empty-color | edge [no-items] | `emptyText` (locale) | An own text | it has the color of the words of Empty | ok |
| r-empty-flex | edge [live-change, long-text] | `emptyText` (locale) | A table without rows in a flex row, then a longer text | the text is on one line, and the table grows with it | ok |
| r-words-in-sight | edge [no-items] | `error` (api) | No rows, and an error, in a table wider than the screen, scrolled | the words are in the middle of what is seen | ok |
| r-title-cut | edge [long-item] | `ellipsis` (column) | A sentence as a title, with a sorter, a filter and a handle | it ends with "…" before the marks | ok |
| r-basic-links | middle | `render` (column) | The links of a row on a phone | the first one begins where the cell does | ok |
| r-focus-area | edge [keyboard-only] | `scroll` (api) | The area reached by Tab | a ring on every side of it | ok |
| r-focus-covered | edge [keyboard-only, tab-back] | `scroll` (api) | Boxes by Tab and Shift + Tab in a table with a fixed header and total | none is under the header or the total | ok |
| r-focus-fixed | edge [keyboard-only, tab-back] | `fixed` (column) | Buttons by Tab past the fixed columns | each one is seen whole | ok |
| r-forced | edge [forced-colors] | `rowSelection` (api) | A chosen row with links and texts, under the pointer | everything in it can be read | ok |
| r-forced-handle | edge [forced-colors, keyboard-only] | `resizable` (column) | The handle with the focus | a line of the color of the system | ok |
| r-resize-same | edge [keyboard-only, rapid] | `onresizecolumn` (api) | Five presses at the least width | not told: the width stays the same | ok |
| r-resize-last | edge [touch-only] | `resizable` (column) | The last column has a handle | the table has nothing to scroll | ok |
| r-resize-whole | edge [touch-only] | `resizable` (column) | With `sticky`, with `scroll.y` and in a fixed column | each handle can be pressed at both of its ends | ok |
| r-resize-phone | edge [keyboard-only] | `resizable` (column) | Columns pressed together by a phone, one made 60 px wider | the width that is told is the one that is drawn | ok |
| r-resize-fixed | edge [keyboard-only] | `resizable` (column) | The first of two fixed columns made 100 px wider, scrolled | the second one stands beside it | ok |
| r-sticky-wide | edge [touch-only] | `sticky` (api) | Eight columns on a phone | the table scrolls, not the page | ok |
| r-sticky-bar | edge [keyboard-only] | `sticky` (api) | A column made 300 px wider, scrolled to the end | the bar at the bottom ends where the table does | ok |
| r-sticky-box | edge [many-items] | `sticky` (api) | In a box with a border and a padding, scrolled | the header stands inside them, 18 px from the edge | ok |

<!-- three-views runs: basic-1=68dd328f5399 basic-2=31cde31dd260 basic-3=f09f08d050cf basic-4=5b4f94850cc9 basic-5=34a014e1d34e basic-6=422620500b2f basic-7=790e66b9ec1a markup-1=dc14abb43428 markup-2=96b6a0bbbff6 markup-3=3a998a6cbdd4 markup-4=9b71e581d44c markup-5=f5cf0affcb38 markup-6=9eb3e2649aee markup-7=b1c7c25045e0 selection-1=a88eb778d5c9 selection-2=123e8d327fdf selection-3=5481356b4640 selection-4=634b61334636 selection-5=6647d46af7e1 selection-6=ff4b1a5aaa99 selection-7=f79e3bcd3ed0 radio-1=68a4072f16af radio-2=05c09b2b9180 radio-3=4588701722e7 radio-4=cdd53a725fd8 radio-5=03c5d47639c4 radio-6=c9e638193ace radio-7=f7c918385c74 sort-filter-1=999766d88598 sort-filter-2=d02144160ac6 sort-filter-3=0890e0f4f62e sort-filter-4=ec1af0ed2137 sort-filter-5=6f86f6a60eae sort-filter-6=a92f8da17099 sort-filter-7=fb84709cdcc2 multiple-sorter-1=67cb386a0dc2 multiple-sorter-2=182713d38501 multiple-sorter-3=94e81ea8034a multiple-sorter-4=3d3550b041a8 multiple-sorter-5=92b17061bbc2 multiple-sorter-6=5ae761df0365 multiple-sorter-7=a6f9a76e0afc filter-tree-1=17cbaee2e817 filter-tree-2=7bfed1c24705 filter-tree-3=4f0a7ff878ac filter-tree-4=d875b448ac41 filter-tree-5=7aae233e5930 filter-tree-6=49c1f3f3d8f7 filter-tree-7=a9e417c300fb custom-filter-1=6956e24556c6 custom-filter-2=ea14fe972832 custom-filter-3=54a5604c0b67 custom-filter-4=0871657f950c custom-filter-5=a2c9b33e4136 custom-filter-6=66915908bf71 custom-filter-7=27f825035648 ajax-1=eab826d8524c ajax-2=044f041dc7ac ajax-3=fa9984a8bfed ajax-4=5f81ecfb3fe0 ajax-5=a50b5a669c6a ajax-6=b77db72ecda4 ajax-7=c0c15828cf8f size-1=b1c314e60a01 size-2=1a19395f42ce size-3=3f758a1c972d size-4=a2943e0d24ed size-5=b78d50ddfab2 size-6=17221b09be73 size-7=66b9e0432844 expand-1=f64e49c86fe8 expand-2=975ff7351ad6 expand-3=b622e668df7b expand-4=8675cc713b04 expand-5=52aaaff7c1cb expand-6=dd9f904affec expand-7=aca58e835c93 tree-data-1=7cab97935900 tree-data-2=f308c3041aca tree-data-3=a87b9049732e tree-data-4=4ca2d379cf16 tree-data-5=07ddf8e11bf3 tree-data-6=eec814e30926 tree-data-7=18d9bfdc5fb3 fixed-1=d5ce5efa4023 fixed-2=e9d48a49a638 fixed-3=a7fd25a8e178 fixed-4=f2177e85eb15 fixed-5=68944077d238 fixed-6=510eb2fb2cdf fixed-7=5e416d01da0a sticky-1=20261b5f1d97 sticky-2=209105264000 sticky-3=850128b32127 sticky-4=f93a199a96ba sticky-5=512a5ddabcad sticky-6=8f8fe271e3c3 sticky-7=9d77b66b508d ellipsis-1=a14e918ce72d ellipsis-2=1da1943183c5 ellipsis-3=3ea8f9260ab8 ellipsis-4=8d0757a397b9 ellipsis-5=fc9d321157b1 ellipsis-6=86ed8b2fb9b4 ellipsis-7=3eebccd1eaaa colspan-1=0ab2c923576d colspan-2=6b852e7d4a27 colspan-3=ea4f8b3e4f67 colspan-4=8fbfd1889e64 colspan-5=822c6f3e69e0 colspan-6=1c834c4cf5ef colspan-7=497de89ffff4 editable-cells-1=bc61df82cc7b editable-cells-2=ce3481ceba49 editable-cells-3=6b8fadc8921e editable-cells-4=6658c8a05b9a editable-cells-5=2b52e161fec1 editable-cells-6=7e833870fc67 editable-cells-7=0a557704a4e5 editable-rows-1=cf07e0559d72 editable-rows-2=fd0bfdde7132 editable-rows-3=5de5a6397cc2 editable-rows-4=7999b6748b84 editable-rows-5=11ce70ffce93 editable-rows-6=1367968f3a7e editable-rows-7=4d83c20e6520 summary-1=603899730cff summary-2=7bbd31a69e05 summary-3=ae7ce362862a summary-4=b1acadec47a9 summary-5=dd271415a2b8 summary-6=1ee9d07db766 summary-7=5f64e83e155f virtual-1=d059d56f15de virtual-2=d391d5d10377 virtual-3=a6cfeaa096d4 virtual-4=baf97080d03b virtual-5=2d598d0c5e8c virtual-6=6ec1c779d372 virtual-7=bd28584510b8 resizable-1=3259fd85d609 resizable-2=d204e3342126 resizable-3=86df652caaef resizable-4=799e18a43c31 resizable-5=d5cd1250549a resizable-6=24ac8458b909 resizable-7=c9334efed1b5 responsive-1=46e5947089bb responsive-2=23fe1c43abe5 responsive-3=46230c3bd611 responsive-4=a20ab0e8e25b responsive-5=6f25a1e7a08a responsive-6=1a83932f795a responsive-7=9b2224581eed pagination-1=582b81131a3f pagination-2=2d4c6739d0b4 pagination-3=6ac2c1ccaa7f pagination-4=19db680d2a87 pagination-5=115c155c3719 pagination-6=fb6e31660610 pagination-7=b4d035b85025 empty-1=3a1b4a98b8b6 empty-2=8d4c0c21b59b empty-3=4f8b327aa0b5 empty-4=1a9b3defab25 empty-5=6f048b0c5be9 empty-6=23156254c972 empty-7=7d937c9db74c semantic-1=5fadf62170a7 semantic-2=9718b7863a21 semantic-3=846b8acf9969 semantic-4=f33087b4d434 semantic-5=4a886ce00707 semantic-6=eb108b1154a3 semantic-7=41a2069d8955 own-search-1=28d4e18dda2c own-search-2=1f5af3851dcb own-search-3=e063e2475c13 own-search-4=29e8cf33839a own-search-5=82a22077edb0 own-search-6=4ff66e7c6796 own-search-7=1168e1fc3b89 v-title-texts=09a34e355aa5 v-column-title-live=a8fcedeb3252 v-data-texts=c08dc0921473 v-data-live=c703b784be1d v-columns=70533f2c74ae v-columns-live=507288c697ff v-title=04b6f077c4d7 v-title-live=6b6e1ba9c7e2 v-footer=47f946aee4fd v-footer-live=d91d4d8d7347 v-error=27bc4ea5c3e0 v-error-live=6f1cd8bd00ec v-size=07e9e49aa9c5 v-bordered=2133cf7d7acd v-more=ba469f51542e v-row-key=d1156d5179fb v-row-key-live=7489fc38e2f8 v-header-off=00f8e10dda25 v-header-long=cc98057db437 v-loading=3f3b56439720 v-summary=c21e8a59622e v-pagination=6c6c770f202e v-row-selection=913811a6b28a v-expandable=bdb1593bb8b1 v-scroll=5d04a425c064 v-scroll-live=00d1d732b376 v-sticky=60a8af9e1cd5 v-layout=81cc95ab07fb v-directions=2bf6fc776fb8 v-directions-live=69973fc8ef55 v-sorter-tip=93ef8da52d6b v-sorter-tip-live=005658c5cb1f v-row-class=18b231701eb0 v-row-class-live=2212fcc48248 v-hoverable=8c76443515e5 v-hoverable-selected=71515b5f0476 v-column=0c7b593a0955 v-column-live=8104a385b1bc v-components=33c9335ab4df v-container=b026b181d123 v-container-box=0ed4fbbf5d19 v-locale=ab6732eaa120 v-virtual=b414cc690a0a v-virtual-tall=ff3f5a6d501a v-body-cell=4a64dc8674c2 v-body-cell-live=c399336d3d4f v-header-cell=61e782ce4dfb v-header-cell-live=85e62485316d v-children=6fb5114b4116 v-class-names=adb183f3d638 v-styles=70f0dc41a12c c-align=6d662b7f43b3 c-fixed=fdf98dbcef8d c-responsive=f374106394a5 c-more=e1984cf30893 c-hidden=9fa5e4c0cfa6 c-hidden-live=35ff1086b367 c-index=5164c3008e6d c-index-live=5a6db3ec5437 c-span=d67b1e0e9c8e c-span-live=00a4591076af c-width=3a724b1b5010 c-width-live=a2be1718249e c-sort-order=2ebf3aca396c c-sort-order-live=ef5332239bdd c-default-order=c1f28bd633b0 c-default-order-live=02b7f80a8d1f c-directions=54a87c1e59b8 c-directions-live=b3f5d597b858 c-sorter=2620b957fba8 c-sorter-live=60e9c9f9c207 c-tip=e1334fef312e c-tip-live=63d90b9ab000 c-filters=5ca9286c29ff c-filters-live=983f46f9de66 c-multiple=c191f56f9a6a c-multiple-live=70522dc5d71c c-mode=f09b7e88e648 c-mode-live=4ca7b3da4b62 c-search=338a2b5c19d1 c-search-live=f4be8372c4a3 c-filtered-value=612dfc6979f0 c-filtered-value-live=51ef31629bb4 c-default-filtered=e0e056a170e6 c-default-filtered-live=afe52750e5fd c-filtered=32634651dc6d c-filtered-live=54807537bc3b c-reset=2b56ab2541b9 c-reset-live=04c110af3ae6 c-on-close=fe3b5aa63352 c-on-close-live=84f0cd57c04c c-filter-icon=5aa76afbbc55 c-filter-icon-none=06ca956b6cb7 c-sort-icon=b7419851ed64 c-sort-icon-none=5353d73fb838 c-dropdown=f43240fb8654 c-dropdown-props=b71733b47a63 c-dropdown-props-live=7eca94653954 c-render=e404e9d42864 c-custom=ecfb80a7322d c-custom-live=d33bdc709d7c c-ellipsis=a4d3f644f988 c-ellipsis-live=9212d16a83af c-min=026012d6b3ae c-min-live=90e102759523 c-max=504eef5a5830 c-max-live=11fa018812f7 c-resizable=ac03dd587f54 c-resizable-live=ce555be78308 c-scope=8dd5c53fd4ed c-scope-live=28c06f5326e9 c-on-filter=3381cb9be7b0 c-on-filter-live=d98f65fd23ce c-on-cell=7990bf413737 c-on-cell-live=8435bc54d81a c-on-header=cfefc0751f3c c-on-header-live=16f3acd40761 e-more=54c996df47bb e-render=c89f2f4a9681 e-keys=f3e2dcff0f1e e-keys-live=6d67878361c6 e-default-keys=fee643fa68f1 e-default-keys-live=365c0fa6d510 e-all=04cca2e0d3de e-all-live=de6294977911 e-click=070a23789b11 e-click-live=1d5e9a303ec5 e-may=4d0efabdf193 e-may-live=c190a50bde2e e-class=ca70f7f18297 e-class-live=0f08bb655036 e-children=079385ea0826 e-children-live=f488265aeaf4 e-indent=714af97dc062 e-indent-live=92d50910f674 e-title=2801bae7c505 e-title-live=1e40313d7a0c e-width=a9da17c94bc6 e-width-live=8a1e5af8a251 e-fixed=4162a2d83dc4 e-fixed-live=739e93f3f55d e-column=8b982a0edcc6 e-column-live=71b38bd27347 e-show-all=51e6f0b358b4 e-show-all-live=7de6183a9c0f e-force=15fc2cf55c01 e-force-live=d93959643b22 s-more=1bf070a2ef0b s-type=00792a14f21a s-type-live=98618ecb0428 s-keys=61370c50421d s-keys-live=49e9c43aeeb7 s-default-keys=1e78932d2346 s-default-keys-live=862016a4f87d s-box=be7031ae1254 s-box-live=67cdd0e8235a s-title-box=4b95fd7848c3 s-title-box-live=c84520057e42 s-menu=bf4ee05b949f s-menu-live=4857963c931b s-hide-all=5c50553bd93e s-hide-all-live=1bf4f01282b7 s-strict=d90775a53b59 s-strict-live=0824e8cff7a8 s-preserve=4418dcfe9382 s-preserve-live=0284fec32e39 s-title=de513082a329 s-title-live=183d0d809c93 s-width=ebd199702252 s-width-live=d95f154d32eb s-fixed=b2856263c37b s-fixed-live=b6496b651d7e s-align=1e60ef1ed024 s-align-live=77c545ea1848 s-render=d5af2d374131 s-render-live=edabd1806bbc s-cell=83e1f72fb712 s-cell-live=1989f8d24347 l-all=6daf44603633 l-emptyText=30a4f1e9e614 l-emptyText-live=774558e546c7 l-filterTitle=51cbee70ba8f l-filterTitle-live=3ff94fd86ae4 l-filterConfirm=c38533daeb19 l-filterConfirm-live=867d2be4726e l-filterReset=06133eaf7303 l-filterReset-live=a452aa089bc9 l-filterEmptyText=d916e1f3e577 l-filterEmptyText-live=7d8930875985 l-filterCheckAll=f3e8b7a279a4 l-filterCheckAll-live=c944c5622925 l-filterSearchPlaceholder=cb65cfe6f618 l-filterSearchPlaceholder-live=bbeb8ba7b5c5 l-selectAll=95e8555ef66c l-selectAll-live=774043b18cec l-selectInvert=a0a7bec73f41 l-selectInvert-live=1b68c322696c l-selectNone=120d1cdcce65 l-selectNone-live=f6328608e968 l-selectionAll=7f3ebe22f8d1 l-selectionAll-live=9e658704e630 l-selectRow=b062ff1a519d l-selectRow-live=aaa4fc31f781 l-selectionMenu=fcc4f4d2ea94 l-selectionMenu-live=b05fa7ad664a l-sortTitle=7336a682a62f l-sortTitle-live=9b2b003a2f71 l-triggerAsc=daab886da8bf l-triggerAsc-live=60b3c7bdfcd7 l-triggerDesc=36a73de2d613 l-triggerDesc-live=2b9e28c6f0d0 l-cancelSort=ce49e3d5f176 l-cancelSort-live=49f5c1a3021c l-expand=bfc389727a38 l-expand-live=33912c74dc18 l-collapse=4d13e084462e l-collapse-live=55579e057b41 l-expandAll=f5efe58bad34 l-expandAll-live=ce578597b4fe l-collapseAll=6ca2a7db54ba l-collapseAll-live=a2890fcac80f l-resizeColumn=3f23a0b90575 l-resizeColumn-live=395177928fc5 l-loading=5e6507dbb147 l-loading-live=8b37ff3db67b g-placement=1604dac4a212 g-placement-live=94f943cae8a3 g-current=cd3631bd6f34 g-current-live=2aa1d2316a29 g-size=fa60763ed9ad g-size-live=309150200dd6 g-default-size=12028f87ab84 g-default-size-live=d4136f5616b8 g-default-current=b47dab3c702b g-default-current-live=77aef2b13773 g-first=26ceb0b47a73 m-scroll=717c58368573 m-scroll-wrong=82e53535067a m-scroll-none=311531c2dd79 c-title-numbers=b7542f2beb61 c-index-texts=0bb9e1345882 c-index-numbers=0ad4fafd3a66 c-width-texts=02cab8d57a39 e-width-texts=4ee3a2c85c6c s-width-texts=661d113feae5 e-row-class-texts=8926c3b51ba8 e-children-texts=9130f6b40538 r-page-back=39b7589ea233 r-sort-back=5fe201663c2e r-sort-given=45f6bd9d965f r-same-index=ab51debcbf4b r-same-keys=98843169f8bf r-key-index=a2c9ee0fa16a r-class-tree=b9ca2caf9a81 r-null=dba0f90a73ee r-total=cc3bfabd9252 r-invert-tree=4b0633acbe39 r-linked-filter=4efc4a43a6a0 r-disabled-app=1a9ec368a002 r-one-button=631e75029985 r-box-height=31bf9d0b8a33 r-box-font=45c862dadf68 r-tree-search=7d4d9034c4dd r-panel-applied=f310c18fab2f r-panel-untouched=7b030dc711a5 r-panel-kept=70eacfc59e9d r-filter-cut=4f5cc6cf35e1 r-filter-container=a27f9ad4048c r-rtl-icons=9bdd76895f58 r-modal=8459a21d81ad r-force-blank=7bfc3f8860b8 r-center=814d78354711 r-scroll-nested=3ea948d12bc7 r-summary-both=a885c4b92e77 r-nested-look=0f0663c07e6a r-dir-shadow=c196bedd0829 r-cell-attributes=a94c19293a65 r-header-spans=a18b936648e2 r-column-hidden=25d5ea6d47dd r-custom-title=c25867a2cc5a r-area-name=e0ea2388e8f1 r-empty-color=f529379354d8 r-empty-flex=c1bc4b2075dd r-words-in-sight=7a1ac1bb303c r-title-cut=23b0df05edb1 r-basic-links=1afddd80cf07 r-focus-area=20e79f926f4e r-focus-covered=10108ac7b45a r-focus-fixed=c88cab70bc39 r-forced=bff600cee59f r-forced-handle=ccfb6f52274d r-resize-same=c2a26e9a60b2 r-resize-last=785be595edf9 r-resize-whole=d989758893f2 r-resize-phone=3e88c4dfe9ac r-resize-fixed=de8575880214 r-sticky-wide=e9cfe1b71957 r-sticky-bar=2237c4c5a5cf r-sticky-box=9be982ea3fec -->
