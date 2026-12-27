# Three views: Table, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `dataSource` | api | `basic`, `markup`, `selection` |  |
| `columns` | api | `basic`, `selection`, `radio` |  |
| `rowKey` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-row-key`, `v-row-key-live` |
| `size` | api | `custom-filter`, `ajax`, `size` |  |
| `bordered` | api | `size`, `fixed`, `colspan` |  |
| `showHeader` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-header-off`, `v-header-long` |
| `loading` | api | `ajax`, `empty` |  |
| `error` | api | `ajax` |  |
| `title` | api | `basic`, `markup`, `selection` |  |
| `footer` | api | `size` |  |
| `summary` | api | `summary` |  |
| `pagination` | api | `markup`, `selection`, `radio` |  |
| `rowSelection` | api | `selection`, `radio`, `tree-data` |  |
| `expandable` | api | `expand` |  |
| `scroll` | api | `fixed`, `editable-cells`, `editable-rows` |  |
| `sticky` | api | `sticky` |  |
| `tableLayout` | api | `editable-cells`, `editable-rows` |  |
| `sortDirections` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-directions`, `v-directions-live`, `c-more` |
| `showSorterTooltip` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-sorter-tip`, `v-sorter-tip-live`, `c-more` |
| `rowClassName` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-row-class`, `v-row-class-live` |
| `rowHoverable` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-hoverable`, `v-hoverable-selected` |
| `onRow` | api | not visual | gives handlers and attributes to a row, draws nothing by itself |
| `onHeaderRow` | api | not visual | gives handlers and attributes to the row of the header, draws nothing by itself |
| `column` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-column`, `v-column-live` |
| `components` | api | `editable-cells` |  |
| `container` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-container`, `v-container-box` |
| `locale` | api | `empty` |  |
| `virtual` | api | `virtual` |  |
| `bodyCell` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-body-cell`, `v-body-cell-live` |
| `headerCell` | api | not visual | in no example; its scenarios draw it: `v-more`, `v-header-cell`, `v-header-cell-live` |
| `children` | api | `filter-tree`, `tree-data` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | not visual | a class, a style or an attribute of the application, put on the element |
| `onchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `onscroll` | api | not visual | a call to the application; what it is given is held by the tests |
| `onresizecolumn` | api | not visual | a call to the application; what it is given is held by the tests |
| `native attributes` | api | not visual | a class, a style or an attribute of the application, put on the element |
| `key` | column | not visual | names the entry, draws nothing by itself |
| `title` | column | `basic`, `markup`, `selection` |  |
| `align` | column | `radio`, `tree-data` |  |
| `class` | column | not visual | a class of the application, put on the element |
| `fixed` | column | `fixed` |  |
| `onHeaderCell` | column | `colspan` |  |
| `responsive` | column | `responsive` |  |
| `hidden` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-hidden`, `c-hidden-live` |
| `dataIndex` | column | `basic`, `markup`, `selection` |  |
| `render` | column | `basic`, `fixed`, `editable-cells` |  |
| `customRender` | column | `basic` |  |
| `width` | column | `basic`, `markup`, `selection` |  |
| `minWidth` | column | `resizable` |  |
| `maxWidth` | column | `resizable` |  |
| `resizable` | column | `resizable` |  |
| `rowScope` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-scope`, `c-scope-live` |
| `colSpan` | column | `colspan`, `summary` |  |
| `ellipsis` | column | `ellipsis` |  |
| `onCell` | column | `colspan` |  |
| `sorter` | column | `sort-filter`, `multiple-sorter`, `ajax` |  |
| `sortOrder` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-sort-order`, `c-sort-order-live` |
| `defaultSortOrder` | column | `sort-filter` |  |
| `sortDirections` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-directions`, `c-directions-live` |
| `sortIcon` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-sort-icon`, `c-sort-icon-none` |
| `showSorterTooltip` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-tip`, `c-tip-live` |
| `filters` | column | `sort-filter`, `filter-tree`, `ajax` |  |
| `onFilter` | column | `sort-filter`, `filter-tree`, `custom-filter` |  |
| `filterMultiple` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-multiple`, `c-multiple-live` |
| `filterMode` | column | `filter-tree` |  |
| `filterSearch` | column | `sort-filter`, `filter-tree` |  |
| `filteredValue` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-filtered-value`, `c-filtered-value-live` |
| `defaultFilteredValue` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-default-filtered`, `c-default-filtered-live` |
| `filtered` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-filtered`, `c-filtered-live` |
| `filterResetToDefaultFilteredValue` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-reset`, `c-reset-live` |
| `filterOnClose` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-on-close`, `c-on-close-live` |
| `filterIcon` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-filter-icon`, `c-filter-icon-none` |
| `filterDropdown` | column | `custom-filter` |  |
| `filterDropdownProps` | column | not visual | in no example; its scenarios draw it: `c-more`, `c-dropdown-props`, `c-dropdown-props-live` |
| `expandedRowRender` | expandable | `expand` |  |
| `expandedRowKeys` | expandable | not visual | in no example; its scenarios draw it: `e-more`, `e-keys`, `e-keys-live` |
| `defaultExpandedRowKeys` | expandable | not visual | in no example; its scenarios draw it: `e-more`, `e-default-keys`, `e-default-keys-live` |
| `defaultExpandAllRows` | expandable | not visual | in no example; its scenarios draw it: `e-more`, `e-all`, `e-all-live` |
| `expandRowByClick` | expandable | not visual | in no example; its scenarios draw it: `e-more`, `e-click`, `e-click-live` |
| `rowExpandable` | expandable | `expand` |  |
| `expandedRowClassName` | expandable | not visual | in no example; its scenarios draw it: `e-more`, `e-class`, `e-class-live`, `e-row-class-texts` |
| `childrenColumnName` | expandable | `tree-data` |  |
| `indentSize` | expandable | `tree-data` |  |
| `columnTitle` | expandable | not visual | in no example; its scenarios draw it: `e-more`, `e-title`, `e-title-live` |
| `columnWidth` | expandable | not visual | in no example; its scenarios draw it: `e-more`, `e-width`, `e-width-live`, `e-width-texts` |
| `fixed` | expandable | `fixed` |  |
| `showExpandColumn` | expandable | not visual | in no example; its scenarios draw it: `e-more`, `e-column`, `e-column-live` |
| `showExpandAll` | expandable | `expand` |  |
| `forceRender` | expandable | not visual | in no example; its scenarios draw it: `e-more`, `e-force`, `e-force-live` |
| `onexpand` | expandable | not visual | a call to the application; what it is given is held by the tests |
| `onexpandall` | expandable | not visual | a call to the application; what it is given is held by the tests |
| `onexpandedrowschange` | expandable | not visual | a call to the application; what it is given is held by the tests |
| `emptyText` | locale | `empty` |  |
| `filterTitle` | locale | not visual | in no example; its scenarios draw it: `l-all`, `l-filterTitle`, `l-filterTitle-live` |
| `filterConfirm` | locale | `sort-filter` |  |
| `filterReset` | locale | `sort-filter` |  |
| `filterEmptyText` | locale | not visual | in no example; its scenarios draw it: `l-all`, `l-filterEmptyText`, `l-filterEmptyText-live` |
| `filterCheckAll` | locale | `filter-tree` |  |
| `filterSearchPlaceholder` | locale | `sort-filter` |  |
| `selectAll` | locale | `selection` |  |
| `selectInvert` | locale | `selection` |  |
| `selectNone` | locale | `selection` |  |
| `selectionAll` | locale | not visual | in no example; its scenarios draw it: `l-all`, `l-selectionAll`, `l-selectionAll-live` |
| `selectRow` | locale | `selection` |  |
| `selectionMenu` | locale | `selection` |  |
| `sortTitle` | locale | not visual | in no example; its scenarios draw it: `l-all`, `l-sortTitle`, `l-sortTitle-live` |
| `triggerAsc` | locale | `sort-filter` |  |
| `triggerDesc` | locale | `sort-filter` |  |
| `cancelSort` | locale | `sort-filter` |  |
| `expand` | locale | `expand` |  |
| `collapse` | locale | `expand` |  |
| `expandAll` | locale | `expand` |  |
| `collapseAll` | locale | `expand` |  |
| `resizeColumn` | locale | `resizable` |  |
| `loading` | locale | `ajax`, `empty` |  |
| `placement` | pagination | `pagination` |  |
| `current` | pagination | `ajax`, `own-search` |  |
| `pageSize` | pagination | `selection`, `ajax`, `editable-rows`, `own-search` |  |
| `defaultCurrent` | pagination | not visual | in no example; its scenarios draw it: `g-default-current`, `g-default-current-live`, `g-first` |
| `defaultPageSize` | pagination | `pagination` |  |
| `type` | selection | not visual | names the entry, draws nothing by itself |
| `selectedRowKeys` | selection | `selection`, `radio` |  |
| `defaultSelectedRowKeys` | selection | not visual | in no example; its scenarios draw it: `s-more`, `s-default-keys`, `s-default-keys-live` |
| `onchange` | selection | not visual | a call to the application; what it is given is held by the tests |
| `onselect` | selection | not visual | a call to the application; what it is given is held by the tests |
| `getCheckboxProps` | selection | `selection` |  |
| `getTitleCheckboxProps` | selection | not visual | in no example; its scenarios draw it: `s-more`, `s-title-box`, `s-title-box-live` |
| `selections` | selection | `selection` |  |
| `hideSelectAll` | selection | not visual | in no example; its scenarios draw it: `s-more`, `s-hide-all`, `s-hide-all-live` |
| `checkStrictly` | selection | `tree-data` |  |
| `preserveSelectedRowKeys` | selection | not visual | in no example; its scenarios draw it: `s-more`, `s-preserve`, `s-preserve-live` |
| `columnTitle` | selection | not visual | in no example; its scenarios draw it: `s-more`, `s-title`, `s-title-live` |
| `columnWidth` | selection | not visual | in no example; its scenarios draw it: `s-more`, `s-width`, `s-width-live`, `s-width-texts` |
| `fixed` | selection | `fixed` |  |
| `align` | selection | `radio`, `tree-data` |  |
| `renderCell` | selection | not visual | in no example; its scenarios draw it: `s-more`, `s-render`, `s-render-live` |
| `onCell` | selection | `colspan` |  |
