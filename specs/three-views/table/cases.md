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

<!-- three-views runs: basic-1=42292fffdb13 basic-2=a89945fdd15c basic-3=5217ad384251 basic-4=99c8cc3771f3 basic-5=310064959cd4 basic-6=1b66a5fdd3af basic-7=37c9385f0ee8 markup-1=c2593d082eef markup-2=cd1c615d7ebc markup-3=0ce51d0f0d58 markup-4=bea38b2ecb48 markup-5=32b7cd9bdcb7 markup-6=f5a9ed835d27 markup-7=99055d176c2a selection-1=498bf6a4d5d1 selection-2=571d3b701e90 selection-3=ce043ac4e833 selection-4=f65301e90438 selection-5=d22354fe70fe selection-6=ca37aacc7d99 selection-7=60ae234569f6 radio-1=a00cb791fd3a radio-2=0b76d239c647 radio-3=a88080b34c46 radio-4=047150815cf6 radio-5=4afb5971ab64 radio-6=6e9a5831ae8e radio-7=af54eff0312a sort-filter-1=8b3f6dbf4ac4 sort-filter-2=c6ccc811194d sort-filter-3=6c5aa6e89b37 sort-filter-4=ccd4f4e183ca sort-filter-5=ea9ccefa477f sort-filter-6=c0f93606a03b sort-filter-7=c608bf5be042 multiple-sorter-1=f0a1b0971b94 multiple-sorter-2=e3cf28c62b0a multiple-sorter-3=60817fe97982 multiple-sorter-4=713b4d8b71f2 multiple-sorter-5=055dbcd076ea multiple-sorter-6=5a89071fec4c multiple-sorter-7=f6a2efa0b0b9 filter-tree-1=dbd032dc0b17 filter-tree-2=09c9a6e55536 filter-tree-3=84cac5593ca6 filter-tree-4=527fa3879675 filter-tree-5=97e2ddca8d09 filter-tree-6=98dbfd79aa07 filter-tree-7=d0c136a2bd18 custom-filter-1=48fbd57a59bd custom-filter-2=93ea52d772ab custom-filter-3=ec1890166be1 custom-filter-4=fd9685d1a304 custom-filter-5=b15e1bbb585b custom-filter-6=3569caea641c custom-filter-7=0e81c3c6c6dc ajax-1=ac24f02d1991 ajax-2=33873d2066e1 ajax-3=7281e3a967d6 ajax-4=4cde64062331 ajax-5=f93cf24e7b81 ajax-6=4c4341d8ca9f ajax-7=c8ebdf9535cc size-1=695a0bcbed70 size-2=d5707727b5be size-3=1c5139ee10fb size-4=7c0b5e5b4f3c size-5=6fab92035e88 size-6=ed76f51fea8c size-7=38afa26b7516 expand-1=d92131782319 expand-2=af79ab2e7597 expand-3=1adccad009ad expand-4=0feaab7e1b37 expand-5=eb223a775c31 expand-6=6ac799b2b6b2 expand-7=43404f8f03c0 tree-data-1=e0f9ee763e75 tree-data-2=40fcc001c325 tree-data-3=e5acee1ae5d9 tree-data-4=262b5629bde2 tree-data-5=25548705a105 tree-data-6=7d62b358733d tree-data-7=e8837c9e7c09 fixed-1=fd6e2d87ce53 fixed-2=748bc93ab86b fixed-3=8f0a0ab3eb67 fixed-4=e87715b7ee35 fixed-5=73367c1ae7ef fixed-6=a821736db047 fixed-7=1f33514c8bbf sticky-1=0273bcdb5177 sticky-2=34bb3b8199de sticky-3=b508a288912f sticky-4=3979c3ea1fed sticky-5=2ea6c665c009 sticky-6=6196ec372860 sticky-7=75fa6dd8fcd3 ellipsis-1=a03eefea9c73 ellipsis-2=fa032e59af9b ellipsis-3=8f8fccf260cc ellipsis-4=cdfb21d0a3c5 ellipsis-5=00f3d9e5a140 ellipsis-6=4ccac473df64 ellipsis-7=6dbcbd0519d8 colspan-1=12096aef9154 colspan-2=77740635da22 colspan-3=6627b0929ac8 colspan-4=d7e7c7b98bf5 colspan-5=8dec1678c24b colspan-6=3ac9ff1a7f67 colspan-7=7fe929254855 editable-cells-1=b6e192b78e9d editable-cells-2=e972ce71f42e editable-cells-3=27cbf3875b39 editable-cells-4=21474c95efae editable-cells-5=6625d4996099 editable-cells-6=e198565afa1c editable-cells-7=058935ce9f96 editable-rows-1=44b6fa0d9096 editable-rows-2=3859fcf56782 editable-rows-3=452bf73227d4 editable-rows-4=aaf0d0ddb9c0 editable-rows-5=5e743ef4ad1d editable-rows-6=98335cd14bec editable-rows-7=89003afc1a2b summary-1=61a031a303b5 summary-2=0d699760e7d0 summary-3=a93da83c8515 summary-4=c9417d8c4a5b summary-5=eab96c25d525 summary-6=d73d5070ad0e summary-7=b78bf54b20e4 virtual-1=c550d3a355ef virtual-2=5f0d85961c3c virtual-3=913c4d6d2b4f virtual-4=9ab64a7d43b9 virtual-5=4d32caad7219 virtual-6=8d9ed087b569 virtual-7=26f1ea4e5a18 resizable-1=03c57ef668e9 resizable-2=1534657cdc2f resizable-3=2be6efbfb487 resizable-4=4a0453b25ed5 resizable-5=db19f5872128 resizable-6=9c3b3ba30dd6 resizable-7=543a6f733b62 responsive-1=c39c020f3015 responsive-2=d30ed4702aa2 responsive-3=fcfeeb787aae responsive-4=6bf86e2bd289 responsive-5=7f38189f0374 responsive-6=e7bf8b984c27 responsive-7=112d8f481e74 pagination-1=5fbcfe1065f9 pagination-2=e880252cb2bc pagination-3=fd688f35c099 pagination-4=cc855515a28e pagination-5=d56f998fddc5 pagination-6=797599b722ae pagination-7=d1b9841f6cd7 empty-1=36af2a5b1831 empty-2=4b6a39130dae empty-3=8d77c9a84dcf empty-4=5d9782c06d5f empty-5=b66813ac8a5c empty-6=a3be63641a94 empty-7=056001839d3f semantic-1=b4931ea4ec03 semantic-2=48872b371b3b semantic-3=4e5091f780f3 semantic-4=cba5b902fe7a semantic-5=bcbf34ea54c2 semantic-6=f0e115744308 semantic-7=9a43794e68ad v-title-texts=28901ffb493c v-column-title-live=029035f4de0d v-data-texts=1faf6366cd96 v-data-live=117903a32b78 v-columns=e5580d1d62e5 v-columns-live=c34d99905c00 v-title=71938dad6d5e v-title-live=9359a51962fb v-footer=f0e6b08828b9 v-footer-live=9bd04cdc8969 v-error=7101847ca8af v-error-live=68b8c218db38 v-size=c8f56afd8834 v-bordered=840cc8addc16 v-more=24222ef67658 v-row-key=dc4d37738a93 v-row-key-live=9a60be4bbd3a v-header-off=4932aba7461a v-header-long=efbc6c5cefd5 v-loading=5311b243698b v-summary=18fe73e0657b v-pagination=a61d05d3711e v-row-selection=47c1a61be912 v-expandable=1c7a3fd348b8 v-scroll=c5317ac45a9f v-scroll-live=3720969cab94 v-sticky=cd6ac363a67a v-layout=0831d5e51677 v-directions=fae1a41dfd0a v-directions-live=95cc7ef83634 v-sorter-tip=555f66a9f25b v-sorter-tip-live=b4ffe5b2a84e v-row-class=1806649ca79e v-row-class-live=5caa216d5573 v-hoverable=bd886d872c00 v-hoverable-selected=6e8f87b95b9d v-column=8edb9ede4f1c v-column-live=d791942db950 v-components=660aa70fe1f6 v-container=84142df7d79c v-container-box=d9f81ace6814 v-locale=c86b47d036f7 v-virtual=d682460d06de v-virtual-tall=4cef1fca418e v-body-cell=9391f6a9c37a v-body-cell-live=8c8e2c6207c4 v-header-cell=8807ce6b97fd v-header-cell-live=cf29065149ff v-children=d916e80922aa v-class-names=a11b11dedaca v-styles=a3bda8f142ac c-align=62d30bdf51f7 c-fixed=14c3f0de79b0 c-responsive=4d656ef8b039 c-more=d56c73fafb55 c-hidden=30afe737c9c6 c-hidden-live=55260c01f23e c-index=fc5c0f9eca02 c-index-live=5bc4624387fb c-span=f6a52d5387bd c-span-live=5038a65d7853 c-width=c406bf291080 c-width-live=10e39a6c45e6 c-sort-order=01f6d6b90ab2 c-sort-order-live=80ef4871d178 c-default-order=6c97d0a7244b c-default-order-live=3602f716c284 c-directions=6f2012c15542 c-directions-live=d1074e406fd0 c-sorter=cbbea75490ad c-sorter-live=ee12b45cf185 c-tip=1cb66270b584 c-tip-live=4c2655422921 c-filters=a7c09fcda058 c-filters-live=36b8f3e931b0 c-multiple=682996c245ed c-multiple-live=ffd17e88d492 c-mode=004cbaefe5d8 c-mode-live=81f0e17c394c c-search=85ff3a0d1595 c-search-live=d4607eedf76e c-filtered-value=a33d164cdf85 c-filtered-value-live=375801d0117b c-default-filtered=3ad66c44fb34 c-default-filtered-live=3eb7cc7ca3eb c-filtered=58f3876bd0f6 c-filtered-live=524027e2e59f c-reset=7e891eb95790 c-reset-live=c1b5e6177d2c c-on-close=fc762c7e8806 c-on-close-live=d41cbcdb697f c-filter-icon=227776e6d566 c-filter-icon-none=c6228ba74c2d c-sort-icon=5d60e311d14a c-sort-icon-none=056d39b9adbb c-dropdown=a6eb1d018bdb c-dropdown-props=844c84f79cec c-dropdown-props-live=c44b9d89a7f4 c-render=4a9eda5aee48 c-custom=b23646fd8411 c-custom-live=5cb4dfd0df4f c-ellipsis=c7c00f09e6e4 c-ellipsis-live=e42fe94e0dc6 c-min=e5f7cdc934fb c-min-live=c5f549d6f925 c-max=7de10d1171c7 c-max-live=06269e3aff57 c-resizable=c6c47df2ea9c c-resizable-live=51322cc8483f c-scope=3fd9eeb5dba0 c-scope-live=8ed579d3606a c-on-filter=832bacc5534d c-on-filter-live=1305308a283a c-on-cell=41b5df566370 c-on-cell-live=debcccdebace c-on-header=7e5b06fcb304 c-on-header-live=dcbd89b93cc7 e-more=4b4fb8f39f83 e-render=b81fcfabda2e e-keys=710ef149d376 e-keys-live=318fb882eb4a e-default-keys=e2d5b6c3e48d e-default-keys-live=a322e641d3d1 e-all=ab5b3fab82a9 e-all-live=ccc68151693b e-click=bbb4746df7d0 e-click-live=5f58bbd8d744 e-may=da16bd233df0 e-may-live=33ac180f14b0 e-class=a987f254b991 e-class-live=758fdda19025 e-children=aec15cdaad46 e-children-live=6eba8d2846bd e-indent=b139fb0596f1 e-indent-live=171efff9459e e-title=429a5d9de962 e-title-live=07a58f4989a6 e-width=16acd4b3dbb9 e-width-live=c5efc6466591 e-fixed=71de581f5ddb e-fixed-live=b49ebbbb85f6 e-column=80737108e8e7 e-column-live=869288f4a306 e-show-all=f4b75593bf98 e-show-all-live=682f6f098e1a e-force=a34e0267e486 e-force-live=835d204e6fe0 s-more=89ee6fd9fe06 s-type=3c972f5ad84b s-type-live=3279b54f8624 s-keys=a02b2e5f17ea s-keys-live=602ab3403e1b s-default-keys=cb5c45dc5342 s-default-keys-live=48c80ae68030 s-box=efc3e01c6e60 s-box-live=fdccca6501df s-title-box=59621680f62c s-title-box-live=4daf469f4da2 s-menu=e19e4c3cf370 s-menu-live=1e090db7b0b2 s-hide-all=79a3684608fc s-hide-all-live=25bb4e32545f s-strict=a197f6cc4e00 s-strict-live=e21bbc4b038d s-preserve=3629982ea10f s-preserve-live=0e772251530c s-title=c16085b84e3e s-title-live=dbf5094257b3 s-width=6fa6c5a07dbd s-width-live=79be98a700fd s-fixed=c1dd412119e8 s-fixed-live=7f69ee424e26 s-align=3ff6fb2125fd s-align-live=716c9f705647 s-render=ef99327cd4dc s-render-live=2a5b6b3b3b7a s-cell=12846db6b2c8 s-cell-live=96d550bf04d7 l-all=bc5257a71a5d l-emptyText=a5ba20e54b56 l-emptyText-live=2678d898399b l-filterTitle=48270ae61074 l-filterTitle-live=3fc0121cbfde l-filterConfirm=ea0397629333 l-filterConfirm-live=515d2c6289b9 l-filterReset=c8bf34a231f9 l-filterReset-live=c2536b181c6a l-filterEmptyText=54b292f4562a l-filterEmptyText-live=b37b42193ee1 l-filterCheckAll=da830a33442a l-filterCheckAll-live=fcc23a49fb3e l-filterSearchPlaceholder=f9ad16b1ee84 l-filterSearchPlaceholder-live=72abce6d05da l-selectAll=66a6335b88b2 l-selectAll-live=76dc8dda8029 l-selectInvert=2c0e77e1a874 l-selectInvert-live=297fee1227cc l-selectNone=fbd27dbba55d l-selectNone-live=61cfea80f912 l-selectionAll=985f77b744bf l-selectionAll-live=8a3b50eae711 l-selectRow=e7c03d6953ab l-selectRow-live=f70df054b7b7 l-selectionMenu=2136d81d7d60 l-selectionMenu-live=760dc8a59bc4 l-sortTitle=3ce2eaaf14e2 l-sortTitle-live=cebfcca9c082 l-triggerAsc=1522a3c8f153 l-triggerAsc-live=6af585d0325b l-triggerDesc=d2c707f4171b l-triggerDesc-live=ec1a6aab56eb l-cancelSort=94128776ac3d l-cancelSort-live=7ce6c5172d80 l-expand=0c506533bfbb l-expand-live=6b702a0b0f3c l-collapse=af05bc16f203 l-collapse-live=8f1162586115 l-expandAll=b626802c674d l-expandAll-live=660485530e48 l-collapseAll=b5cdc162a644 l-collapseAll-live=4fe171c06cd4 l-resizeColumn=911fd091ef4b l-resizeColumn-live=c6524a7a6024 l-loading=0bec6113eb0c l-loading-live=089bfada8aba g-placement=1d15997ebd65 g-placement-live=2979d6d236a9 g-current=67cc8aabef24 g-current-live=72d30ddc98d9 g-size=85a7beac18b8 g-size-live=a8e70a81354e g-default-size=bba93b738770 g-default-size-live=05d87321df19 g-default-current=2feb19844e41 g-default-current-live=01af385f4bd1 g-first=051d50430798 m-scroll=c18a0be665c9 m-scroll-wrong=2c9566648db6 m-scroll-none=f243b2932d5d c-title-numbers=89ce17678d6c c-index-texts=eb3fd5d67861 c-index-numbers=bc48b13d16ab c-width-texts=b52a0c4e3fb2 e-width-texts=4110f8fc3568 s-width-texts=96474f4c0bd2 e-row-class-texts=a5fe7d653a82 e-children-texts=fd93b0d9349d -->
