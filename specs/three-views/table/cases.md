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

<!-- three-views runs: basic-1=7edb76114855 basic-2=14aa5fc6bc31 basic-3=8eb531ba3cc5 basic-4=6dc1684d5876 basic-5=a72ee8850147 basic-6=3153a9b73bc5 basic-7=c5f65f2692bc markup-1=3183fd37701d markup-2=28ed8bc3beeb markup-3=dab1f8631d68 markup-4=15ebfab1a963 markup-5=d77cdac7115a markup-6=524bfe709716 markup-7=31b3bd5ee210 selection-1=0840bf6323bb selection-2=34640f28a5db selection-3=def83859535f selection-4=a87e019df516 selection-5=db68665fba4c selection-6=9d6654a8b31f selection-7=196169de1862 radio-1=7202b10a960b radio-2=31e15a792e2c radio-3=cd1304a9f249 radio-4=c0f9edfca938 radio-5=5113b3b64376 radio-6=1b64f30df3f2 radio-7=4f5c84e583a8 sort-filter-1=c4acb1514d96 sort-filter-2=b3422b9b0a7d sort-filter-3=90dd288a1cf0 sort-filter-4=6d9ba5ef33bf sort-filter-5=470dcc0b0d4c sort-filter-6=9f165b661322 sort-filter-7=09dd4daa00e0 multiple-sorter-1=52d513aa9e8b multiple-sorter-2=16a092f58bed multiple-sorter-3=a7bdf3c6457b multiple-sorter-4=079e6c599cef multiple-sorter-5=203dd4695378 multiple-sorter-6=c99a55215701 multiple-sorter-7=f092d93b80ec filter-tree-1=b32ed40683cc filter-tree-2=6b09f98653e5 filter-tree-3=8e49be0b29c8 filter-tree-4=da89803d0409 filter-tree-5=88e53bfd2867 filter-tree-6=16b66db96ec4 filter-tree-7=b3436f4f6fdc custom-filter-1=11213e212544 custom-filter-2=1aae0e8136d0 custom-filter-3=c413e575b460 custom-filter-4=925aa2f47cbb custom-filter-5=77bc85192d3d custom-filter-6=30594b7ec9ef custom-filter-7=0fd2dae7771a ajax-1=b138adb9a518 ajax-2=2457f3a60021 ajax-3=c862439fe06b ajax-4=bbc45c1b69ba ajax-5=e02c2beb1283 ajax-6=ddff5bee5444 ajax-7=1a33340fe5a1 size-1=dc633af6ce8e size-2=328950faf069 size-3=7052b841b927 size-4=69072b9ca16b size-5=803a76bc1ddc size-6=8badd650a2af size-7=4550f6da9c22 expand-1=9369beaf20b4 expand-2=508814efda1b expand-3=e6b15768e1a7 expand-4=3330e38a6f33 expand-5=d9afe0bc959f expand-6=ef78d8f69f36 expand-7=543df060f6c4 tree-data-1=bd78082f1ad3 tree-data-2=d86a3f76f1e5 tree-data-3=f4ab2d332fb2 tree-data-4=7f3dab188b46 tree-data-5=e73190ce3670 tree-data-6=7566c3a5802f tree-data-7=09ce8d4d05f1 fixed-1=b91d11e01148 fixed-2=2796cb9231f1 fixed-3=563cd0d21cb5 fixed-4=f46ba54fdb28 fixed-5=97dd0f009a41 fixed-6=25bb90253623 fixed-7=76c122ff96a3 sticky-1=025f3a89efcf sticky-2=bc7b89dc2669 sticky-3=25ffa61d2355 sticky-4=e2f2a3c63adb sticky-5=002cbd9e5eaa sticky-6=81b4d12c7e6e sticky-7=2885fe2c131f ellipsis-1=1a5eb3ca63d5 ellipsis-2=e605198a1378 ellipsis-3=789bf9dea70e ellipsis-4=a046306f3a82 ellipsis-5=26ba7cce4215 ellipsis-6=a2d574ae0373 ellipsis-7=92b186ca1644 colspan-1=1a61cc9424e9 colspan-2=5372c9b26ea9 colspan-3=5e3fb1f63980 colspan-4=e7eccfd283b0 colspan-5=bf68865cdb9c colspan-6=0a26bb416179 colspan-7=a7425948390b editable-cells-1=983cd3d92219 editable-cells-2=f2045385ec7b editable-cells-3=6b95f290dd58 editable-cells-4=6dafedf47318 editable-cells-5=c34eea2f8ce8 editable-cells-6=3a606f89f493 editable-cells-7=a56a0372c7af editable-rows-1=158d776e50df editable-rows-2=cb1715bda45b editable-rows-3=0df8170587fd editable-rows-4=d9081ed80df2 editable-rows-5=3d1319f64272 editable-rows-6=db50ed2d37e2 editable-rows-7=2c6ea4a4e7bc summary-1=b3eac16d0da7 summary-2=4a406dc1f61a summary-3=e61bf5d26e58 summary-4=28e7d07d740a summary-5=da3821435602 summary-6=d9440de938d7 summary-7=55ab670c37f2 virtual-1=885ff097b83e virtual-2=fa313207c458 virtual-3=039a1335a694 virtual-4=ebd0244a6c74 virtual-5=8795d122ce9a virtual-6=a4f14782988b virtual-7=9e80964c1f48 resizable-1=c827076308b1 resizable-2=be6bcb0876b8 resizable-3=01ebcb20be6d resizable-4=9f4dc114860e resizable-5=e7c3d6042484 resizable-6=00894cbe0c46 resizable-7=4d2c1b9fdb8c responsive-1=9655bd384fc7 responsive-2=5b890720bf52 responsive-3=ab29e4559386 responsive-4=bf35a4622afd responsive-5=a952c9bd6999 responsive-6=c48401195bc5 responsive-7=301c5578cd4d pagination-1=a8363fc3d7dd pagination-2=a2df27625ef8 pagination-3=cd4d850a94df pagination-4=c0673e311cfc pagination-5=19e642316d99 pagination-6=adf1e154bd31 pagination-7=22acefe3f88a empty-1=d655361861d4 empty-2=1be3f9f4de1e empty-3=783cfe59405f empty-4=2bcf05089794 empty-5=2eef49899cfc empty-6=74758115f49e empty-7=8f183bb9b18b semantic-1=eab931d4e04a semantic-2=f85ea97061d3 semantic-3=e02d8988805d semantic-4=775c38d8b159 semantic-5=9b8d07a16f19 semantic-6=180661bfdcd7 semantic-7=f50e4dfd3360 v-title-texts=ddf39d33d957 v-column-title-live=a99d5af0b29f v-data-texts=0f094a4d6de3 v-data-live=398a1762f350 v-columns=602cbea05648 v-columns-live=af9d8e7df4dc v-title=7df8ad34a737 v-title-live=a95dd3cf379b v-footer=18bad13b35e5 v-footer-live=fd91f70a4aa5 v-error=bb5d3c53c86f v-error-live=529a636145f7 v-size=c1c3699d1c83 v-bordered=490c1ad2c38e v-more=1c20fafe9dcc v-row-key=8ef872596a11 v-row-key-live=c6aac20b1981 v-header-off=ea5d46ff630d v-header-long=7307176bc47a v-loading=a99e70b5741f v-summary=828fcfeada2f v-pagination=d0f146db1a05 v-row-selection=7774cf5cdd52 v-expandable=10376c042d18 v-scroll=1a19c1b568b5 v-scroll-live=cbf1ccc3c618 v-sticky=dda94fccf992 v-layout=96e04a58749d v-directions=4294680f66ce v-directions-live=5d1040d4bfb6 v-sorter-tip=256c6cf0ee28 v-sorter-tip-live=7e08dd85af07 v-row-class=b8d7d485a435 v-row-class-live=5c43ac2ceacf v-hoverable=ad60583b73ae v-hoverable-selected=81684b5bb10e v-column=611932bc5751 v-column-live=4c29fa7fda26 v-components=0ab273c8c346 v-container=efb8f4b982e7 v-container-box=53a9e015105c v-locale=980471232891 v-virtual=f55d5fe45d2e v-virtual-tall=2fffec9ef125 v-body-cell=7e582cc47f5a v-body-cell-live=af53fc584f22 v-header-cell=50c28bc27049 v-header-cell-live=446fdb35c045 v-children=4c23c1f50f32 v-class-names=97d58a3a8dd3 v-styles=e06c10bad73d c-align=ab7273de4dd0 c-fixed=b2918b705f76 c-responsive=75b4c0b76c9d c-more=9613327435ab c-hidden=d4898813dda9 c-hidden-live=24e5c940a7db c-index=426cfb7c2866 c-index-live=393e3a75dc81 c-span=5ef61a83db0f c-span-live=6af391f9a267 c-width=3f21d2fadd98 c-width-live=d70924517456 c-sort-order=d76be6d938d8 c-sort-order-live=c0966e119ba7 c-default-order=8391c43b7edd c-default-order-live=6bfde1ae9593 c-directions=957056799a97 c-directions-live=8852f58524e9 c-sorter=c64b43072e9a c-sorter-live=714207efa863 c-tip=5fc29b88dbb0 c-tip-live=560131e1ed74 c-filters=a1ee38ed12cf c-filters-live=ce79f0d96b7d c-multiple=f0d9bc091674 c-multiple-live=2fe1fc5f91d6 c-mode=a572932be4ce c-mode-live=e8f3f446cf87 c-search=e0f2045e8538 c-search-live=0ed8d4e70728 c-filtered-value=1b28f821fa9c c-filtered-value-live=9ccf600b0a4c c-default-filtered=da916544a9c9 c-default-filtered-live=82cf45b46279 c-filtered=12b507f87114 c-filtered-live=8c370cf1d96b c-reset=0c36beb17e23 c-reset-live=23ed00790ebe c-on-close=5424ebe569aa c-on-close-live=71278aea6d75 c-filter-icon=0b9200247064 c-filter-icon-none=b6193ba0ef3c c-sort-icon=0b133466e86b c-sort-icon-none=1ce6459a8176 c-dropdown=0c406e831a04 c-dropdown-props=a5ec0a3cb56f c-dropdown-props-live=81ab9aefdb18 c-render=ef8c38eafd10 c-custom=17421bdfcf6b c-custom-live=df6ae9f8aff6 c-ellipsis=1ae48270b4b0 c-ellipsis-live=1c9b720ed64b c-min=775d04b141b3 c-min-live=3e36b00a7beb c-max=7f0c1e77b802 c-max-live=cc4da28659fb c-resizable=09b41838809b c-resizable-live=51da3a444db1 c-scope=badb8dff36fa c-scope-live=e195610eedfb c-on-filter=ff906bd66e7c c-on-filter-live=4f1b044bf4c0 c-on-cell=05f79e03774c c-on-cell-live=f6a49ce95ec8 c-on-header=486a52d1ebd7 c-on-header-live=13acc4f76577 e-more=fc56a250acf5 e-render=c61047b0b907 e-keys=0153361635b6 e-keys-live=ceba0d061ee3 e-default-keys=c3d826c99140 e-default-keys-live=8e9dc0597f5f e-all=c7b3a2af4b43 e-all-live=0387049061a5 e-click=462894a1616d e-click-live=0be338abb523 e-may=1f5cb4dac542 e-may-live=fdf5d11d24de e-class=809e0b2f74bb e-class-live=ef32a1aad736 e-children=63ea14a78119 e-children-live=88c0be005663 e-indent=f807b48cb495 e-indent-live=1df86ca92406 e-title=c597df1a29dc e-title-live=67e91404b5ac e-width=44578bebfb4f e-width-live=3de1720f781d e-fixed=712b6ebd1358 e-fixed-live=c5821b7be5e7 e-column=ad0a9e59b0f4 e-column-live=521756cee7c3 e-show-all=43b3ca20fb5c e-show-all-live=0e5f4828c30f e-force=2888c061bc96 e-force-live=b2c75650a7b4 s-more=b8ff2a5b898f s-type=a8faa18e7040 s-type-live=7ce86f4b09c5 s-keys=99e4eefb7ff2 s-keys-live=72bc0b21e268 s-default-keys=95e48031e4f6 s-default-keys-live=f545a3518c5a s-box=ec99b18d4fdf s-box-live=fba35805f4e4 s-title-box=27ba8d3e51ef s-title-box-live=82d9d8c55bb1 s-menu=cf9773fe2fa1 s-menu-live=f8997b09417c s-hide-all=73cad4469f83 s-hide-all-live=5800982e8a38 s-strict=8ebc34523370 s-strict-live=1b68e183e4a2 s-preserve=ad65b24febc5 s-preserve-live=6d48cfcf70ad s-title=7d781a891a9c s-title-live=2afe5f05244e s-width=090527a1ef12 s-width-live=ed3bd2f8acfc s-fixed=540a8c664068 s-fixed-live=b3b2503f8795 s-align=db1759e839f5 s-align-live=14d3c6fa3341 s-render=98bf25337089 s-render-live=43293db7011c s-cell=2d5ac46917d7 s-cell-live=dc6b4954a15c l-all=18c88d4aeae4 l-emptyText=3e440470ba43 l-emptyText-live=692c5fa1244d l-filterTitle=0282891c2cf7 l-filterTitle-live=b8dff2d7c4be l-filterConfirm=78920b15a0ab l-filterConfirm-live=52ac9e48a056 l-filterReset=48c021b5315b l-filterReset-live=2abaa900a38b l-filterEmptyText=60f49447a98f l-filterEmptyText-live=885127520d61 l-filterCheckAll=e9dba865e113 l-filterCheckAll-live=1e4b1d9e546a l-filterSearchPlaceholder=2ee8639d8f3e l-filterSearchPlaceholder-live=83a1a48d94ba l-selectAll=b3a4c70f3a07 l-selectAll-live=b4e1fd34becf l-selectInvert=89a72c39aae3 l-selectInvert-live=169a156dc6e6 l-selectNone=f92fe4d47447 l-selectNone-live=f15b2d74da44 l-selectionAll=3e94155ba11c l-selectionAll-live=9c8328a89820 l-selectRow=e2fd3cda042c l-selectRow-live=28ffac82d741 l-selectionMenu=f48512d43940 l-selectionMenu-live=3aedf04c275a l-sortTitle=6df8d9fe9c8a l-sortTitle-live=04320f63b0c1 l-triggerAsc=3a5f814a3a30 l-triggerAsc-live=dd4c2ff1404f l-triggerDesc=30e1d31fd123 l-triggerDesc-live=e671e5d21dde l-cancelSort=c6447b56ae31 l-cancelSort-live=c6e870ec6c14 l-expand=6060f8721b1d l-expand-live=0bb18f7cd7a5 l-collapse=b4feaccaa897 l-collapse-live=f4e999e76b11 l-expandAll=b08c05667887 l-expandAll-live=5819afb02109 l-collapseAll=e90afd398dbf l-collapseAll-live=e6914cb436bc l-resizeColumn=192b8f53f105 l-resizeColumn-live=18cbe4f5d298 l-loading=7ddac16f6684 l-loading-live=92439a9efbe4 g-placement=a6cfb97b6956 g-placement-live=085aa0160af3 g-current=317d561b3979 g-current-live=083a2519bb48 g-size=e0423a2519d1 g-size-live=f38997cbc98a g-default-size=b96b03aed088 g-default-size-live=40978212453f g-default-current=59dc86b77f31 g-default-current-live=4e4af45a2fd7 g-first=84599e6d849b m-scroll=691f16fafa3d m-scroll-wrong=d812525411a4 m-scroll-none=d9ba264c7496 c-title-numbers=5eef5882e943 c-index-texts=23ac35dc17b0 c-index-numbers=615e9923f373 c-width-texts=cc32c4392393 e-width-texts=ba1c9673e448 s-width-texts=245b6210e0bb e-row-class-texts=b3c7749a3e54 e-children-texts=079c8b78a525 r-page-back=4b5e15af0bc8 r-sort-back=7fa8b51202a8 r-sort-given=5fe84fd007bb r-same-index=482a8fa24c0d r-same-keys=b67ef34abd5f r-key-index=e5478c773079 r-class-tree=881c270b32c3 r-null=8fb1bde36c99 r-total=4cffab2aa5c3 r-invert-tree=86ee7ca6bc5d r-linked-filter=8c139648366d r-disabled-app=aa712d612e76 r-one-button=377d2c1c00a2 r-box-height=112bbd553a54 r-box-font=3f3f473c71af r-tree-search=e06ce4abca45 r-panel-applied=98f8725b605b r-panel-untouched=717a4bbf13ec r-panel-kept=c9f6fc78087d r-filter-cut=9500b9fc4322 r-filter-container=68523df8d25b r-rtl-icons=1dfb9d75b7fa r-modal=de6cac1ac4a2 r-force-blank=53d83ef55ddc r-center=542f6ba1906b r-scroll-nested=d2f11f503361 r-summary-both=bbdd645ce06a r-nested-look=a1218a341aca r-dir-shadow=689e442f8c95 r-cell-attributes=b4fdad08049e r-header-spans=b3c9c3abaf31 r-column-hidden=49dd2a89bcd6 r-custom-title=017a6deb5123 r-area-name=fb9ecdd420d9 r-empty-color=054364aeef0b r-empty-flex=d8c95aeaf6ab r-words-in-sight=5b4fc23e527b r-title-cut=fbd1210dae38 r-basic-links=d935db301e1a r-focus-area=40bb3529e09c r-focus-covered=5af233be6c52 r-focus-fixed=ce0fee0808a0 r-forced=0ee3f925c797 r-forced-handle=6c6f004daa1a r-resize-same=04efdf82a979 r-resize-last=24ebd63823f6 r-resize-whole=408fe054c787 r-resize-phone=3d6401afda0f r-resize-fixed=ec0bf61c19db r-sticky-wide=704aa9e64256 r-sticky-bar=215a95213787 r-sticky-box=f5b37318e586 -->
