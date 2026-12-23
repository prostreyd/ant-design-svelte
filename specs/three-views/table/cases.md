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

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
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
| v-directions | edge [no-items, rapid] | `sortDirections` (api) | An empty list, one direction pressed five times | no error | ok |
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
| c-sort-order | edge [wrong-value] | `sortOrder` (column) | An unknown word, `null` | no mark | ok |
| c-sort-order-live | edge [live-change] | `sortOrder` (column) | Changed while in use | it follows, no error | ok |
| c-default-order | edge [wrong-value] | `defaultSortOrder` (column) | An unknown word | no mark | ok |
| c-default-order-live | edge [live-change] | `defaultSortOrder` (column) | Changed while in use | it follows, no error | ok |
| c-directions | edge [no-items, rapid] | `sortDirections` (column) | An empty list | a press does nothing | ok |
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
| c-sort-icon | edge [long-text, long-item] | `sortIcon` (column) | A text as the mark | the title keeps room | ok |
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

<!-- three-views runs: basic-1=e5d26ee16a94 basic-2=7c1369e6631c basic-3=50536b2f6203 basic-4=aa9846df0bf6 basic-5=b81288d9af52 basic-6=a5d31d4a5dbc basic-7=07d1f9126b12 markup-1=5c446d1b988b markup-2=a9dca930a32d markup-3=86abcdb18830 markup-4=117539540cba markup-5=da468e154eb7 markup-6=769474f8c576 markup-7=c8e745c8f35c selection-1=b84cf80c8da7 selection-2=9c228543ebcd selection-3=e252996c096d selection-4=27e65702554d selection-5=b50dba793582 selection-6=0d9ead613dbf selection-7=301f6d7b6e3e radio-1=0d9580068f38 radio-2=92144f28044f radio-3=71b0c1e5aed6 radio-4=fe40dfb2c646 radio-5=d0a542910353 radio-6=88b61c69e0b1 radio-7=bb539f502734 sort-filter-1=4dc104a72749 sort-filter-2=5201c4226ebc sort-filter-3=1f7a26af1c74 sort-filter-4=0370f7a50d98 sort-filter-5=5c7b6ae9fdbd sort-filter-6=16239d1ac424 sort-filter-7=fcd662756e42 multiple-sorter-1=226793fdbde2 multiple-sorter-2=9d62383b0b07 multiple-sorter-3=3d6333d35ae4 multiple-sorter-4=091a0d171917 multiple-sorter-5=342b835105ec multiple-sorter-6=a14c3ce71cc3 multiple-sorter-7=c0547a461527 filter-tree-1=a4a12d03bdfb filter-tree-2=8d4cdc452ee4 filter-tree-3=c55ae2442c26 filter-tree-4=03df181448f9 filter-tree-5=329082fbba73 filter-tree-6=9b16c61c9fef filter-tree-7=b1a11a61eff6 custom-filter-1=6a4a3501a1e7 custom-filter-2=ecc84c0f593d custom-filter-3=260395471ac9 custom-filter-4=5cee74bf31b8 custom-filter-5=b46e41d55a1e custom-filter-6=f61f0b3fa113 custom-filter-7=6b144892e600 ajax-1=845aec9b47ca ajax-2=ea7707745d13 ajax-3=aedd43ba12c2 ajax-4=a782a18fa9fc ajax-5=308b5f679bd6 ajax-6=4bc92db1e96d ajax-7=27f0a80e83d9 size-1=adfcdf1aca2d size-2=fa5493620b8d size-3=253c56abed10 size-4=fdce9b9471bb size-5=a521ab72edd4 size-6=f967b0d4f14f size-7=676f435f9355 expand-1=b3a083da2f21 expand-2=f85223b585d4 expand-3=386e17887b1b expand-4=5444bbc4211d expand-5=d7f76697ceb1 expand-6=31e824d1ec9a expand-7=40079b132175 tree-data-1=ef50257ecd34 tree-data-2=dc38a90d3949 tree-data-3=fe096bcaca5b tree-data-4=0a8871c2e3f2 tree-data-5=960819d43c29 tree-data-6=6f5c73bf0c8e tree-data-7=b9dcce387eb8 fixed-1=b526bdcdc4b0 fixed-2=9a6466f23a0f fixed-3=e193c6c39bed fixed-4=ac8cdc02de22 fixed-5=0ed301d93e41 fixed-6=171704b8d6b1 fixed-7=ecb385c20deb sticky-1=3f03d0ce861a sticky-2=72d9bfc206bc sticky-3=bbf4a9563543 sticky-4=f30121f2e127 sticky-5=8bb92676e442 sticky-6=3af077233dc1 sticky-7=cec322cf20d9 ellipsis-1=97cedfdda171 ellipsis-2=1d6419d35f04 ellipsis-3=c29c5c83517e ellipsis-4=1001c725341d ellipsis-5=e3e5c2769aa1 ellipsis-6=590bf8a38fa0 ellipsis-7=83ffdc83492d colspan-1=c9858bcb866e colspan-2=e73fbdb2f703 colspan-3=84747b4aacc2 colspan-4=d84a228e337b colspan-5=0e4550e2b3b8 colspan-6=2df4b44f0541 colspan-7=31b35b440021 editable-cells-1=736adb9098c4 editable-cells-2=a2778ebecaab editable-cells-3=9b24ff1a96c1 editable-cells-4=ae504e565038 editable-cells-5=59a43853bc4f editable-cells-6=3a3039712beb editable-cells-7=d05bbc3a4e3b editable-rows-1=550a6bb0cc62 editable-rows-2=5e7cb09ce67f editable-rows-3=2424584d6074 editable-rows-4=491c5c9a7ddb editable-rows-5=9f0aea23dbfd editable-rows-6=1a2382a5ba1e editable-rows-7=f43af824a0c1 summary-1=7394cf5b8f5b summary-2=e761112bc392 summary-3=f9d38c4fd4c6 summary-4=b81a9d9a40b0 summary-5=077254da4df0 summary-6=7db4cfc98228 summary-7=94e36e7b7cf7 virtual-1=ba22fdc59280 virtual-2=9568b59cdee8 virtual-3=a927ec5ebe93 virtual-4=853c0475fb75 virtual-5=346c8cb85460 virtual-6=c28f704fbb90 virtual-7=2fad815d8914 resizable-1=6fabeb4011d5 resizable-2=f15ce0d5c27c resizable-3=2a02a5a0e0e2 resizable-4=a5d05d564478 resizable-5=a127e2346e69 resizable-6=d323d1792e87 resizable-7=84195e9536d5 responsive-1=a8e5ecb7f423 responsive-2=b7b954f32ca6 responsive-3=9c2681c18822 responsive-4=b0392b279759 responsive-5=07729a9f6a5a responsive-6=0589ad47d24c responsive-7=9bd6e3c769f3 pagination-1=d78cb476c27c pagination-2=1209c051292e pagination-3=277ddbd52c2e pagination-4=e913969c0b57 pagination-5=1e4feb1dc90a pagination-6=65163924d9f8 pagination-7=6dd74d5f992a empty-1=96c180ae2024 empty-2=5678571bb0fb empty-3=a0f1bf63c236 empty-4=a6d973966b13 empty-5=5747ff691bdd empty-6=a11324ab50fe empty-7=db9694ada0eb semantic-1=e2e5b580d34d semantic-2=18acb329a689 semantic-3=09d2cef9064d semantic-4=bb7281842691 semantic-5=b4b8a9c983e6 semantic-6=be4979e06fa9 semantic-7=9bc72bc410d9 v-title-texts=b83a19bd3764 v-column-title-live=62c781656ba5 v-data-texts=ff66cac953d4 v-data-live=e2d3f59f7695 v-columns=cc8e0231284d v-columns-live=8080effcd39b v-title=76b0f7f12c0a v-title-live=ec8a8b9ea872 v-footer=78faf3d49ff1 v-footer-live=51e925de330a v-error=f0e797b2d100 v-error-live=069b677082b7 v-size=25cd1c56bea9 v-bordered=20a0d8e12f94 v-more=059c3bfa4db7 v-row-key=6544c230f006 v-row-key-live=c6f880acdefe v-header-off=0317f6e31fdb v-header-long=7d2a6e918648 v-loading=6ee60564843d v-summary=1225e82b3567 v-pagination=6e0c58c77bad v-row-selection=b0064f73663e v-expandable=9d15f8097919 v-scroll=305cd25985ba v-scroll-live=11a246b2c3e8 v-sticky=082d97219a0a v-layout=abff5dbba659 v-directions=5154ba3ba08f v-directions-live=a27ff161c388 v-sorter-tip=3a60dd0315f2 v-sorter-tip-live=f42936fc4c30 v-row-class=a62c759afee9 v-row-class-live=4d7ec7274302 v-hoverable=deceb26ff1d3 v-hoverable-selected=b7cfcba10edd v-column=ceba3f2ec66d v-column-live=f65368a68acc v-components=fd5ccd6cc7bf v-container=fa06b6e931f3 v-container-box=13b7245aced8 v-locale=1e7c28364c8d v-virtual=81554b093e61 v-virtual-tall=7e7b78693af8 v-body-cell=83fe9eea5e0e v-body-cell-live=4cdd6f03d513 v-header-cell=3032def6937e v-header-cell-live=15118dd0ab0e v-children=6e807a60d453 v-class-names=8105263c41d1 v-styles=b92703ba3421 c-align=112eebdb06c0 c-fixed=ba97a44f3fe7 c-responsive=ac4eb84aa984 c-more=8d85e5135a06 c-hidden=4ca78c99f659 c-hidden-live=f3a16f4ba87b c-index=88ec889ad1cc c-index-live=f642ff8c0829 c-span=48028ef34847 c-span-live=19bea99fe7b9 c-width=126738ae432f c-width-live=36633c621e4f c-sort-order=0eeb5643734f c-sort-order-live=f280558c73de c-default-order=184b69f93450 c-default-order-live=3d728d2c9163 c-directions=fd2060ecbf2b c-directions-live=5931fb8b105f c-sorter=0396bd9f0b9b c-sorter-live=0279c9b6f1c2 c-tip=d7e732ff26f9 c-tip-live=51d376889090 c-filters=c6837b91a172 c-filters-live=1df41aa4e863 c-multiple=dcea269a0295 c-multiple-live=5fbbb0ee7881 c-mode=2a53a45078ba c-mode-live=0b7b49a6106e c-search=be369893b10b c-search-live=1301c680e508 c-filtered-value=9cc02a092465 c-filtered-value-live=c059414ff142 c-default-filtered=30c6a78eebb2 c-default-filtered-live=552a8c68eb2e c-filtered=b4a65602e630 c-filtered-live=47c2159d84b4 c-reset=b188ed9391bd c-reset-live=f532b0fc712d c-on-close=6b9987321024 c-on-close-live=eb367cd344ec c-filter-icon=a18be4eeb5f1 c-filter-icon-none=c51cd3d5671e c-sort-icon=93db12a0f0d9 c-sort-icon-none=9bd204e49023 c-dropdown=05ad3914deaa c-dropdown-props=1867782514b9 c-dropdown-props-live=b3beccc7dbb4 c-render=f19946bc0569 c-custom=a4ca84949983 c-custom-live=6d1285814106 c-ellipsis=26c4b9ebc078 c-ellipsis-live=2d540ad7aa73 c-min=146e86f4d3b0 c-min-live=afab06854f25 c-max=283a4a08447e c-max-live=5dffbfb85bee c-resizable=03107465e26f c-resizable-live=acb9fb687bf0 c-scope=b2a5a6b42c33 c-scope-live=507a40c1ea89 c-on-filter=f89019acecf6 c-on-filter-live=d4dc9007f930 c-on-cell=7882c12a2b0c c-on-cell-live=d1bcb3dab0c0 c-on-header=a3c4a347ca6b c-on-header-live=0b8debe782fd e-more=e0c29237652a e-render=1242aa1d73bf e-keys=84cb179010d2 e-keys-live=fa1119631c12 e-default-keys=2701f7a72634 e-default-keys-live=8593ebb4e8da e-all=412f4209b575 e-all-live=b0acbb2d62dd e-click=bb03e8dc9552 e-click-live=b4a51122de32 e-may=6180388bbe9b e-may-live=9ff06a31983a e-class=817f50e4c8f7 e-class-live=1ee3c2996250 e-children=f40bc4baad71 e-children-live=6e9b6ddc4f77 e-indent=ddd63fdb5879 e-indent-live=a59621e486aa e-title=0e0e9f551e78 e-title-live=228f9d249503 e-width=859956aec571 e-width-live=2315ecc90806 e-fixed=2bcecfe1d517 e-fixed-live=6c7f07908919 e-column=d80101915bb4 e-column-live=7455aba8df27 e-show-all=459e9ba019cd e-show-all-live=9dabfda88d85 e-force=ec5442c53d97 e-force-live=bae81b1c36b5 s-more=bef54f5ab1dc s-type=d4b0f8ce4490 s-type-live=a0132e1617cd s-keys=cdd986a62002 s-keys-live=fc0055b5f147 s-default-keys=44c360c2a4af s-default-keys-live=e6f55c2ddc14 s-box=08e8cdf63a81 s-box-live=e86f96269857 s-title-box=76a84eb906df s-title-box-live=7c588ee487c5 s-menu=b859d5c7d836 s-menu-live=ab0ae34f791a s-hide-all=83da3e64fb85 s-hide-all-live=1b1c20f10215 s-strict=4475b672ed0c s-strict-live=bd6c8ac188fd s-preserve=07395d6071d9 s-preserve-live=3c8c4d1d2688 s-title=ced56df3897c s-title-live=e78b8efa141c s-width=c5a9ddfd935d s-width-live=60fb08ea2614 s-fixed=5012164fba51 s-fixed-live=b3b1f20376a6 s-align=ac9fcba80172 s-align-live=9e246fb13a3d s-render=99e5fa5c1e27 s-render-live=63346879c698 s-cell=7ea9b617b2f4 s-cell-live=34b49fbf6c31 l-all=7da2b7d8ba03 l-emptyText=82d14221b856 l-emptyText-live=e64f770e5619 l-filterTitle=9fae88294638 l-filterTitle-live=44e41a607d65 l-filterConfirm=6e6b133e6ba3 l-filterConfirm-live=6ec2f979bfd4 l-filterReset=ac5d557fb954 l-filterReset-live=86c65d95ea32 l-filterEmptyText=7f5a8ee6afe4 l-filterEmptyText-live=085cd02d0abc l-filterCheckAll=a3f6c041eb87 l-filterCheckAll-live=94b721dab665 l-filterSearchPlaceholder=04b525e61ede l-filterSearchPlaceholder-live=cf1bf7434c20 l-selectAll=ae80f31dd1f4 l-selectAll-live=920547943406 l-selectInvert=f62e502438e1 l-selectInvert-live=2a45ff19af5b l-selectNone=5cbab993086c l-selectNone-live=ecd2040d6e59 l-selectionAll=e58e27a96a3c l-selectionAll-live=953c42ad2646 l-selectRow=715f5e0492a3 l-selectRow-live=0b2941b52d7b l-selectionMenu=9971e07a3a0b l-selectionMenu-live=351787ccb47f l-sortTitle=de2bf74306ab l-sortTitle-live=3507f5fa9243 l-triggerAsc=eb59b2f8a12f l-triggerAsc-live=7c03f65209af l-triggerDesc=7f3844eb2122 l-triggerDesc-live=7458a46e8ec3 l-cancelSort=c2b18c6e2f54 l-cancelSort-live=c2f7103f3325 l-expand=e5bf356168ea l-expand-live=aa3e665862cb l-collapse=fca97da77c4c l-collapse-live=bf65130d8092 l-expandAll=9d64ffaa2e71 l-expandAll-live=e6367e1200d5 l-collapseAll=43e741f5288e l-collapseAll-live=c59783fdafa5 l-resizeColumn=46d82e80235f l-resizeColumn-live=5feb172c1e0a l-loading=9ce90f522094 l-loading-live=3e6497c21280 g-placement=a669f1f4b3ec g-placement-live=5d8baff248fd g-current=a4698764d88d g-current-live=5bdfc9a20513 g-size=424ecaa9b426 g-size-live=3ff55a2de023 g-default-size=21ac1e32598c g-default-size-live=e2115e6a7873 g-default-current=0f4f89f4a4e5 g-default-current-live=37ad9243cf5e g-first=2509ea7d2e6e m-scroll=0adb422b88c2 m-scroll-wrong=3dbf240f7947 m-scroll-none=d7d6a0f2696c c-title-numbers=d827b4bac8d0 c-index-texts=1872c0a46854 c-index-numbers=35c2bd664b50 c-width-texts=885b25a89211 e-width-texts=338fa6232fd4 s-width-texts=d67b595d7ab4 e-row-class-texts=4d76e7806bc2 e-children-texts=e9bba4577da2 -->
