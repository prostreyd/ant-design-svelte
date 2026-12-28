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
| r-sticky-fast | edge [rapid] | `sticky` (api) | Scrolled sideways by 10 px in every frame, ten times by the table, then ten times by the bar at the bottom | the table and the bar are both at 100 px, then both at 200 px | ok | B4 (H2 F2 S2 R1) |
| r-sticky-box | edge [many-items] | `sticky` (api) | In a box with a border and a padding, scrolled | the header stands inside them, 18 px from the edge | ok |

<!-- three-views runs: basic-1=adbe8a1f137d basic-2=031aa6994197 basic-3=ee7dc1181686 basic-4=d5b84c99d761 basic-5=99a3c8009ec3 basic-6=4512a89ac471 basic-7=8e53b2c0e2e3 markup-1=f392dff78f9b markup-2=31ece9e540da markup-3=8c0f4e513286 markup-4=ce095b41fdb5 markup-5=3b838c550a1c markup-6=376bbdc3f7c4 markup-7=c70f7da9b4e3 selection-1=87ee90517eb1 selection-2=74b2cf0da3fe selection-3=2729915f5dd7 selection-4=3f654a0f74b8 selection-5=f31926bd56c9 selection-6=b0ec3e6c171e selection-7=ff7d4eece854 radio-1=be7dafec2796 radio-2=94fa11c5475b radio-3=9209e5b803e1 radio-4=ea6f0c43e424 radio-5=b141f30427b9 radio-6=76fa02452fe6 radio-7=c3559d9fc6fe sort-filter-1=430c707d78a6 sort-filter-2=374aea7a0016 sort-filter-3=72d583c99ff5 sort-filter-4=dd60e476b989 sort-filter-5=e72374bb69dc sort-filter-6=bd38131e0196 sort-filter-7=90a16fecc540 multiple-sorter-1=7859df39a6e6 multiple-sorter-2=8b3a828e3641 multiple-sorter-3=339953d17dcc multiple-sorter-4=345630ef3f98 multiple-sorter-5=bcf4db2cc982 multiple-sorter-6=8039add6b3a3 multiple-sorter-7=17a0bc9ba13e filter-tree-1=579577179622 filter-tree-2=30026172a986 filter-tree-3=35e7514c660e filter-tree-4=4a3b08c90355 filter-tree-5=ec61fa6be344 filter-tree-6=84b479820c82 filter-tree-7=95a411c5ea9b custom-filter-1=b1e69b40f1d3 custom-filter-2=13f8305015a4 custom-filter-3=187e3faafc33 custom-filter-4=b7d29354fdda custom-filter-5=6d141b255848 custom-filter-6=5728edbcb198 custom-filter-7=83ed0f1e2a2b ajax-1=37226d8dfd5a ajax-2=bb7f89558454 ajax-3=8931be9b4381 ajax-4=e0c4377d8d7c ajax-5=33044206abdd ajax-6=f2d5d7c13bb4 ajax-7=82716315a5c4 size-1=395a4a30d73e size-2=e83f81ab235c size-3=e74a1fb920a1 size-4=8d0758effbb3 size-5=561eca832dda size-6=8eef5eb69849 size-7=77938d015e32 expand-1=e9fae70d17bf expand-2=78cf261fd3de expand-3=a231f2516168 expand-4=1baa045966dc expand-5=eb215d588f04 expand-6=9ce997c1f94e expand-7=9bb5e98d3a4a tree-data-1=d56740c8dc65 tree-data-2=421a25d505b6 tree-data-3=53c16cad5513 tree-data-4=0a448b6e6453 tree-data-5=3517318b6197 tree-data-6=d23f08480ee5 tree-data-7=ef20ca0dbd7d fixed-1=0db6ac452e64 fixed-2=67cb84991601 fixed-3=5877f0a7b6d7 fixed-4=934a9a5bdfe8 fixed-5=e3df9a766873 fixed-6=8278e6a9f2bb fixed-7=a410a4ca2ae5 sticky-1=039c834bccbb sticky-2=028086e16135 sticky-3=f445cf45cd4d sticky-4=97c21e94904d sticky-5=419616be9d2d sticky-6=6e9352865e92 sticky-7=1ebbfd143f28 ellipsis-1=d3b1fa0ac52f ellipsis-2=0eb49a9d2870 ellipsis-3=4ac0d28ed685 ellipsis-4=b1d7a5c9765b ellipsis-5=3ace7bf00e39 ellipsis-6=3ba986a5b48f ellipsis-7=995db9cdbcb3 colspan-1=c282875e7516 colspan-2=f9274fb51f79 colspan-3=861062997647 colspan-4=b6011f30224b colspan-5=ebc9c961ce26 colspan-6=2a02c0da641f colspan-7=1eaf0e4fc06e editable-cells-1=c747b0f9c3ac editable-cells-2=7183ba0aadb7 editable-cells-3=f2aa670f275b editable-cells-4=9bd37351c6a5 editable-cells-5=f3da704fab3f editable-cells-6=266bc8f91287 editable-cells-7=450125ce2877 editable-rows-1=95899e4535df editable-rows-2=b290a798acee editable-rows-3=37e99a4d0c18 editable-rows-4=4e8a8b71cfd3 editable-rows-5=22dd5b380234 editable-rows-6=ddb018e2227d editable-rows-7=41f9eb45f2c0 summary-1=72501931bb0d summary-2=bdd5c297f984 summary-3=17f3e40adfbd summary-4=512139902ba2 summary-5=6071990e7c4c summary-6=7961119c8804 summary-7=03e57e2eda06 virtual-1=4883cf06a2d5 virtual-2=cc11a29c3be8 virtual-3=68caa7ea9fbb virtual-4=779cba5d4570 virtual-5=0523c5580a36 virtual-6=d5a43b06313b virtual-7=192a0165e47f resizable-1=089dab0df65c resizable-2=c4a8130dc67d resizable-3=47cfbf7de825 resizable-4=d2d245c619f4 resizable-5=c3dfdf0b21d4 resizable-6=e9569f002261 resizable-7=f74902e66306 responsive-1=27c08cd0e4da responsive-2=c500e179e6ae responsive-3=d5a5481a4cda responsive-4=c26d7de5d615 responsive-5=74fa324f7790 responsive-6=a1aa3b312be5 responsive-7=737d50c5322d pagination-1=10d6dfc50c30 pagination-2=2fcf834a1952 pagination-3=8ccb34e5e152 pagination-4=dca911f56577 pagination-5=0a6b1f7d1d41 pagination-6=b28790aa686f pagination-7=49f9b12a4fd3 empty-1=4c3a922c72fd empty-2=226c2d194d59 empty-3=305f4bcd5253 empty-4=a367e1724491 empty-5=0ff594083a25 empty-6=44810a1644e4 empty-7=151176e9ce39 semantic-1=d9253b03ec9d semantic-2=5bebcb514c8c semantic-3=f02bfa61e01e semantic-4=79bd3f663926 semantic-5=771163750b49 semantic-6=15c7a086db01 semantic-7=1bde9c39e3dc own-search-1=8397b4b4203f own-search-2=9ee5ab8cc40f own-search-3=51dffaa766d0 own-search-4=681f58f1d983 own-search-5=64c03974fdf1 own-search-6=7b42751885b1 own-search-7=60dc7020c249 v-title-texts=f72f3c5cca7e v-column-title-live=2372d4cf665e v-data-texts=b10c8c23802d v-data-live=aedf433cbf3e v-columns=b291a08b02c5 v-columns-live=4e80f922aa16 v-title=0656dba3bc15 v-title-live=2d950965c669 v-footer=283ed0e4ebc5 v-footer-live=e78211a7d36e v-error=e9ddfffa9d82 v-error-live=3ed032db4b17 v-size=212830419610 v-bordered=58d5b99e58f1 v-more=bc4df1e3fa4e v-row-key=a9fb047dcf97 v-row-key-live=575929e5e26f v-header-off=d04e8583d7ac v-header-long=228a038b46c5 v-loading=d51a9b5fc1e6 v-summary=8507cf92febf v-pagination=8a31c9edf946 v-row-selection=14d9657a6ce3 v-expandable=90777dedb25f v-scroll=913cc44e9d25 v-scroll-live=e2957ac82e89 v-sticky=3f1c0793b50a v-layout=e39178929aae v-directions=1ab72e9f599d v-directions-live=b0eb6be28ad4 v-sorter-tip=d16a9f0e4ece v-sorter-tip-live=c87b9aab5aeb v-row-class=ded292e06500 v-row-class-live=abf835502296 v-hoverable=aa91d2761be2 v-hoverable-selected=8000576f0d53 v-column=648b9a2a3bb6 v-column-live=9ff7dd1c6905 v-components=ce347ae94fc9 v-container=d9a550679411 v-container-box=e9806a95a27d v-locale=555a5007cf36 v-virtual=9686da295e41 v-virtual-tall=3a311850c575 v-body-cell=ca29f8644030 v-body-cell-live=348f9aa41ffc v-header-cell=4dac570699db v-header-cell-live=c39bfbe28403 v-children=a7e16113c695 v-class-names=8efc958c2cff v-styles=be847c5bf579 c-align=794d98be2f34 c-fixed=dc60717d7e98 c-responsive=be75bf08902d c-more=840063e3dabd c-hidden=5cdd82c4042b c-hidden-live=3f58e6344986 c-index=a50550be0d7d c-index-live=771e72dff5ab c-span=b0302cf4534f c-span-live=aea8ccfb6a0b c-width=481e3cac7cb0 c-width-live=c2505ead40ab c-sort-order=039dc6ac4de4 c-sort-order-live=532b0cf7e354 c-default-order=31377124a4d6 c-default-order-live=48e429f3b489 c-directions=540fadcfc5fe c-directions-live=28f6cbf3dbac c-sorter=a8472728da2b c-sorter-live=6c1aee07d33b c-tip=d4054604857b c-tip-live=ee0a745da72f c-filters=6dda09ec7bd1 c-filters-live=a75a3280a712 c-multiple=54171d7e357c c-multiple-live=5a1bf63847f3 c-mode=ab096c958fce c-mode-live=a441259fc55f c-search=cf35ae8d3991 c-search-live=5df199fc34d1 c-filtered-value=3bd0031b0bd5 c-filtered-value-live=0a7f9bd19ead c-default-filtered=47b48b26eca4 c-default-filtered-live=c0670dccdddf c-filtered=cc0bb412f361 c-filtered-live=42ac8ca8f0a1 c-reset=3186a44ee41b c-reset-live=ae1b2900dfe2 c-on-close=1397d8a0c2bb c-on-close-live=4a7c26bc851f c-filter-icon=2e06f8640625 c-filter-icon-none=0f16a204cd60 c-sort-icon=2401dc5c5107 c-sort-icon-none=d6d14bb557c0 c-dropdown=0755137fc953 c-dropdown-props=57f3ecfd52dd c-dropdown-props-live=d67152843b91 c-render=6cd4710fac3c c-custom=474ddb1a74f0 c-custom-live=febd187e8ad5 c-ellipsis=22caa5b7d03c c-ellipsis-live=9fca36d53f37 c-min=867835d7c4db c-min-live=1b1a93ed01dc c-max=d3385e54f799 c-max-live=996e29360229 c-resizable=fe3c9a40aa12 c-resizable-live=19650cad8816 c-scope=7215db349234 c-scope-live=9598bd8da422 c-on-filter=b5dadd4abc3b c-on-filter-live=d51e756e91d4 c-on-cell=f24249d48164 c-on-cell-live=5f3d47f71009 c-on-header=8d2d5385084e c-on-header-live=5f2d3819f37e e-more=89419cfe150b e-render=b76dced25222 e-keys=a3f04a45b18c e-keys-live=c15879f24fd0 e-default-keys=6c5f7ca631bf e-default-keys-live=85b91f25cca4 e-all=578ab3aa405c e-all-live=92ef9b68ec89 e-click=774c2dcdface e-click-live=e1f1175d4077 e-may=124b0f30e8d6 e-may-live=0324aaf8851d e-class=86b65021c9b1 e-class-live=db324d8d64fd e-children=abc2c59eaef0 e-children-live=8dbbc53be883 e-indent=4fdb7a59a252 e-indent-live=f2c72aafe273 e-title=1bb729ba204c e-title-live=ae368ccf66b7 e-width=39b065f3af4b e-width-live=6a1eb1138746 e-fixed=d9954f7b0de9 e-fixed-live=52895aaedb2d e-column=2f21b257bdc0 e-column-live=ff25d9203cb8 e-show-all=ea870d2639ac e-show-all-live=780fd0deb91d e-force=bb3eb76b2ed4 e-force-live=a506bcecb728 s-more=a1d58b287bd8 s-type=b565c3f7e62c s-type-live=f9c33972b9ed s-keys=3a02c3815fa3 s-keys-live=cac3ac42d875 s-default-keys=08390a12d1a1 s-default-keys-live=a5d01e93bb56 s-box=77a400f6da0f s-box-live=ab6e376c367a s-title-box=8fcde77caf81 s-title-box-live=90880226f7a5 s-menu=fcf83f6450a9 s-menu-live=9cacd502feb9 s-hide-all=6a68cdc63ebe s-hide-all-live=9d3c11f9adf4 s-strict=7a622996497c s-strict-live=a7624dd2af93 s-preserve=bead80f33844 s-preserve-live=9d2c1ba0352c s-title=14b1de1d5350 s-title-live=a43d54de49e8 s-width=a6668bfea28c s-width-live=0544229ee9ee s-fixed=c1b85a82dc08 s-fixed-live=a27de37fb223 s-align=7b500c0e88d2 s-align-live=167ba8ab0278 s-render=c94070df5873 s-render-live=fd6b0478e7de s-cell=0b04e23a5171 s-cell-live=aea69b949e9e l-all=c8de4fd84a78 l-emptyText=9635d27b9a29 l-emptyText-live=f11ed277193c l-filterTitle=851d9b329ef1 l-filterTitle-live=da09fd4c264e l-filterConfirm=7905716fce81 l-filterConfirm-live=5edf15960789 l-filterReset=13222385b960 l-filterReset-live=11fd9f77bb87 l-filterEmptyText=1c200dfc2db2 l-filterEmptyText-live=8ece590acf22 l-filterCheckAll=e963dffc497f l-filterCheckAll-live=abd23f90d593 l-filterSearchPlaceholder=3e6259fee81f l-filterSearchPlaceholder-live=ac82bb284688 l-selectAll=360140597dd2 l-selectAll-live=21fcbe76c323 l-selectInvert=6be08d403cdf l-selectInvert-live=a146b656f2ac l-selectNone=91e4fea7f14b l-selectNone-live=4a271e9f5991 l-selectionAll=509855ac0666 l-selectionAll-live=c2a2f334a860 l-selectRow=90e17a4a5ed7 l-selectRow-live=b587db9c3842 l-selectionMenu=fc4a03290d87 l-selectionMenu-live=c29ade8bb883 l-sortTitle=4a46ee204aea l-sortTitle-live=1b0eee5e0fa3 l-triggerAsc=ae3f829cfe0d l-triggerAsc-live=acdcf8dd2e2d l-triggerDesc=8141f6c209aa l-triggerDesc-live=46b892c83587 l-cancelSort=f925754bde8e l-cancelSort-live=1fcb67d8d200 l-expand=a0cbd33a8157 l-expand-live=b506d725af53 l-collapse=2eb118d30c3e l-collapse-live=c662507ff2ae l-expandAll=cf52ba7140d3 l-expandAll-live=e7bd7a9642b2 l-collapseAll=7b4d3ba6e483 l-collapseAll-live=7139e0aeecf2 l-resizeColumn=45ae75f8b7a0 l-resizeColumn-live=c0783e3f2afc l-loading=79dfff177013 l-loading-live=8a7bc827f2de g-placement=cc6215280ce6 g-placement-live=65e82214f2a0 g-current=e40b0cafff9f g-current-live=4465248e262f g-size=2cf867b30ec8 g-size-live=2985ee7dd676 g-default-size=3ed76e19bfef g-default-size-live=35a34ec8f979 g-default-current=61ccbb3cb6d8 g-default-current-live=bd203e59ce4d g-first=34cad3d315dd m-scroll=98f4bce6e46b m-scroll-wrong=05d2ecd2c436 m-scroll-none=e59692833b2e c-title-numbers=9962029af93b c-index-texts=b68d62c48f2c c-index-numbers=7f64e8136a91 c-width-texts=db51aeb3bc48 e-width-texts=deba2e04a318 s-width-texts=52a98cfeb49e e-row-class-texts=3f6c3634679b e-children-texts=7d45d4d68116 r-page-back=9c16a028d9da r-sort-back=72e32d6344a3 r-sort-given=a89e7c26e6c5 r-same-index=6b442d001a1d r-same-keys=339aba2922b0 r-key-index=5eb2981fef46 r-class-tree=7471d431e6d6 r-null=2141cbbcfbe9 r-total=46d032c2856d r-invert-tree=88991043189e r-linked-filter=199b49315b56 r-disabled-app=a5dfd9a9beb6 r-one-button=912c984d78df r-box-height=a18fdf4ec493 r-box-font=9ad16ccb2aed r-tree-search=89623c52d3b3 r-panel-applied=736a6545734c r-panel-untouched=7b69fdfab09c r-panel-kept=9e65916626d5 r-filter-cut=2f06f9cc96c3 r-filter-container=d96203c3fb0c r-rtl-icons=6c75d3594c6d r-modal=5c1eaf83e12c r-force-blank=32a6dcfdf70a r-center=b9d17bd1049a r-scroll-nested=321b483cbf84 r-summary-both=d977aa8d2135 r-nested-look=f02e0cf89f90 r-dir-shadow=3c9b7200160d r-cell-attributes=bf3c250cd2c2 r-header-spans=14bc7eb1e763 r-column-hidden=4d984d133d12 r-custom-title=ac649fc5a373 r-area-name=21971b1defb6 r-empty-color=5fc2ac41f439 r-empty-flex=c73e3d7d2a88 r-words-in-sight=19c1f614bf44 r-title-cut=2a44da6f7018 r-basic-links=91144ad65d28 r-focus-area=5cc8b8e5bb19 r-focus-covered=27ccdd78ee1f r-focus-fixed=ce86f2bb5e7c r-forced=46df25189d49 r-forced-handle=74aaefb284cc r-resize-same=66cbe2756da7 r-resize-last=32327224d424 r-resize-whole=9bb78ddde73c r-resize-phone=aa5d7699f498 r-resize-fixed=a3b1c29f0ca9 r-sticky-wide=04c8d68cdaf1 r-sticky-bar=99a56ec93f55 r-sticky-fast=680dd093cd94 r-sticky-box=1fba114e5b69 -->
