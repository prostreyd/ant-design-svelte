<script lang="ts" generics="T">
  import { localeSection } from '../internal/config/locale.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  /**
   * The Table (specs/table.md): rows of records in columns, sorted, filtered, split into pages, selected and expanded, in
   * one native `<table>` whatever scrolls (P2, T35).
   */
  import { tick, untrack, type Snippet } from 'svelte';
  import Checkbox from '../Checkbox/Checkbox.svelte';
  import Dropdown from '../Dropdown/Dropdown.svelte';
  import Empty from '../Empty/Empty.svelte';
  import { Breakpoints } from '../Grid/Breakpoints.js';
  import CaretDownOutlined from '../Icon/icons/CaretDownOutlined.svelte';
  import CaretUpOutlined from '../Icon/icons/CaretUpOutlined.svelte';
  import DownOutlined from '../Icon/icons/DownOutlined.svelte';
  import { isProduction } from '../internal/env.js';
  import { createMarkupRegistry } from '../internal/markup/registry.svelte.js';
  import { resolveOption } from '../internal/options.js';
  import { classList, styleText, type SemanticStyle } from '../internal/semantic.js';
  import { buildModel, type TreeSource } from '../internal/tree-core/model.js';
  import { VirtualWindow } from '../internal/vlist/window.svelte.js';
  import { createAttachmentKey } from 'svelte/attachments';
  import { completeChecked, orderedKeys, toggleEach } from '../internal/tree-core/check.js';
  import { rowsBetween } from '../internal/tree-core/move.js';
  import type { MenuItems } from '../Menu/types.js';
  import Pagination from '../Pagination/Pagination.svelte';
  import { PAGINATION_LOCALE } from '../Pagination/locale.js';
  import Radio from '../Radio/Radio.svelte';
  import Spin from '../Spin/Spin.svelte';
  import Tooltip from '../Tooltip/Tooltip.svelte';
  import {
    allDataColumns,
    buildColumnTree,
    cssLength,
    fixedOffsets,
    headerRowsOf,
    leavesOf,
    spanOf,
    type HeaderCell,
    type LeafColumn
  } from './columns.js';
  import { SELECTION_ALL, SELECTION_INVERT, SELECTION_NONE, TABLE_SIZES } from './constants.js';
  import { setColumnRegistry, setSummaryTable, type ColumnEntry } from './context.js';
  import {
    childrenOf,
    filterRecords,
    flattenAll,
    keyOf,
    multipleOf,
    pageCount,
    pageOf,
    recordsOf,
    sortRecords,
    switchKeys,
    valueAt,
    type ActiveFilter,
    type ActiveSorter,
    type RecordNode
  } from './data.js';
  import FilterPanel from './FilterPanel.svelte';
  import { FollowedValue, FollowedValues } from './followed.svelte.js';
  import { TABLE_LOCALE } from './locale.js';
  import TableSummaryTop from './TableSummaryTop.svelte';
  import type {
    TableCellAttributes,
    TableColumnGroupType,
    TableColumnsType,
    TableColumnType,
    TableExpandIconProps,
    TableFilterKey,
    TableFilters,
    TableKey,
    TablePaginationPlacement,
    TableProps,
    TableScrollToOptions,
    TableSelectionChangeType,
    TableSelectionItem,
    TableSortColumn,
    TableSortDirection,
    TableSorterResult,
    TableSortOrder
  } from './types.js';

  let {
    dataSource: givenData = [],
    columns = undefined,
    rowKey: rowKeyOwn = undefined,
    size: sizeProp = undefined,
    bordered = false,
    showHeader = true,
    loading: givenLoading = false,
    error: givenError = undefined,
    title: givenTitle = undefined,
    footer: givenFooter = undefined,
    summary = undefined,
    pagination = undefined,
    rowSelection = undefined,
    expandable: expandableOwn = undefined,
    scroll: scrollOwn = undefined,
    sticky: givenSticky = false,
    tableLayout = undefined,
    sortDirections: givenDirections = ['ascend', 'descend'],
    showSorterTooltip: givenTooltip = { target: 'full-header' },
    rowClassName = undefined,
    rowHoverable = true,
    onRow = undefined,
    onHeaderRow = undefined,
    column: sharedColumn = undefined,
    components = undefined,
    container = undefined,
    locale: givenLocale = undefined,
    virtual = false,
    bodyCell = undefined,
    headerCell = undefined,
    children = undefined,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    onchange = undefined,
    onscroll = undefined,
    onresizecolumn = undefined,
    ...rest
  }: TableProps<T> = $props();

  // `null` is as not given: an app has it before a server answers (`dataSource`, `error`).
  const dataSource = $derived(givenData ?? []);
  const loading = $derived(givenLoading ?? false);
  const error = $derived(givenError ?? undefined);
  const title = $derived(givenTitle ?? undefined);
  const footer = $derived(givenFooter ?? undefined);
  const sticky = $derived(givenSticky ?? false);
  const sortDirections = $derived(givenDirections ?? (['ascend', 'descend'] as const));
  const showSorterTooltip = $derived(givenTooltip ?? true);

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'table'));
  // The look of the `table` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.table as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const expandable = $derived(pick(expandableOwn, preset?.expandable as typeof expandableOwn, undefined));
  const rowKey = $derived(pick(rowKeyOwn, preset?.rowKey as typeof rowKeyOwn, 'key'));
  const scroll = $derived(pick(scrollOwn, preset?.scroll as typeof scrollOwn, undefined));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  // The empty state of the providers above (ConfigProvider `renderEmpty`), drawn when the table has no text of its own.
  const renderEmpty = $derived(config.current.renderEmpty as Snippet<[componentName: string]> | undefined);
  const size = $derived(sizeProp ?? fromList(config.current.componentSize, TABLE_SIZES) ?? 'large');

  const uid = $props.id();

  // ---- Options --------------------------------------------------------------------------------------------------

  const locale = $derived({ ...TABLE_LOCALE, ...lang, ...givenLocale });
  const sizeName = $derived.by(() => {
    const resolved = resolveOption('Table', 'size', size, TABLE_SIZES, 'large');
    return resolved === 'middle' ? 'medium' : resolved;
  });
  /** `aria-*` go to the `<table>` (P11); everything else to the root. */
  const tableAria = $derived(Object.fromEntries(Object.entries(rest).filter(([name]) => name.startsWith('aria-'))));
  const rootRest = $derived(Object.fromEntries(Object.entries(rest).filter(([name]) => !name.startsWith('aria-'))));

  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- read by no template: the warnings said already
  const warned = new Set<string>();
  function warnOnce(message: string): void {
    if (isProduction() || warned.has(message)) return;
    warned.add(message);
    console.warn(`Table: ${message}`);
  }

  // ---- Columns ---------------------------------------------------------------------------------------------------

  const registry = createMarkupRegistry<ColumnEntry>();
  setColumnRegistry(registry);
  let markupHost: HTMLElement | undefined = $state();
  // After the mount, so the element of the markup is there.
  $effect(() => registry.watch(markupHost!));

  const markupColumns = $derived.by((): TableColumnsType<T> => {
    const entries = registry.entries();
    const build = (parent: ColumnEntry | undefined): (TableColumnType<T> | TableColumnGroupType<T>)[] =>
      entries
        .filter((entry) => entry.parent === parent)
        .map((entry) =>
          entry.group
            ? ({ ...entry.props(), children: build(entry) } as TableColumnGroupType<T>)
            : (entry.props() as TableColumnType<T>)
        );
    return build(undefined);
  });

  const sourceColumns = $derived.by((): TableColumnsType<T> => {
    if (columns) {
      if (registry.entries().length > 0) warnOnce('both `columns` and column markup are given; the markup is ignored (T2).');
      return columns;
    }
    return markupColumns;
  });

  const screens = new Breakpoints({ fallback: 'lg' });
  function visible(column: TableColumnType<T> | TableColumnGroupType<T>): boolean {
    if (column.hidden) return false;
    const breakpoints = column.responsive;
    return !breakpoints || breakpoints.length === 0 || breakpoints.some((breakpoint) => screens[breakpoint]);
  }

  const childrenName = $derived(expandable?.childrenColumnName ?? 'children');
  const indentSize = $derived(expandable?.indentSize ?? 15);
  const rowExpandMode = $derived(expandable?.expandedRowRender !== undefined);
  const showExpandColumn = $derived(rowExpandMode && expandable?.showExpandColumn !== false);
  /** With `expandedRowRender` a row opens its details: the child records are drawn nowhere, so the data is no tree. */
  const isTree = $derived(!rowExpandMode && dataSource.some((record) => (childrenOf(record, childrenName)?.length ?? 0) > 0));

  const selectionColumn = $derived.by((): TableColumnType<T> | undefined => {
    if (!rowSelection) return undefined;
    return {
      key: '__selection',
      // A menu of choices beside the header box makes the column wider (as React).
      width:
        rowSelection.columnWidth ??
        (rowSelection.selections && rowSelection.type !== 'radio' && !rowSelection.hideSelectAll
          ? 'calc(var(--ads-table-selection-width) + var(--ads-table-selection-extra-width))'
          : 'var(--ads-table-selection-width)'),
      align: rowSelection.align ?? 'center'
    };
  });
  const expandColumn = $derived.by((): TableColumnType<T> | undefined => {
    if (!showExpandColumn) return undefined;
    return { key: '__expand', width: expandable?.columnWidth ?? 'var(--ads-table-expand-width)', align: 'center' };
  });

  const columnTree = $derived(
    buildColumnTree(sourceColumns, {
      shared: sharedColumn,
      visible,
      selection: selectionColumn
        ? { column: selectionColumn, fixed: rowSelection?.fixed ? 'start' : undefined }
        : undefined,
      expand: expandColumn
        ? {
            column: expandColumn,
            fixed:
              expandable?.fixed === 'end' || expandable?.fixed === 'right'
                ? 'end'
                : expandable?.fixed
                  ? 'start'
                  : undefined
          }
        : undefined
    })
  );
  const leaves = $derived(leavesOf(columnTree));
  const headerRows = $derived(headerRowsOf(columnTree));
  /** Every data column, drawn or not: sort and filter states are kept for all (T13). */
  const stateColumns = $derived(allDataColumns(sourceColumns, sharedColumn));
  /** The column that holds the expand button of tree data: the first data column. */
  const treeColumnKey = $derived(isTree ? leaves.find((leaf) => leaf.kind === 'data')?.key : undefined);

  // ---- Keys of the records ---------------------------------------------------------------------------------------

  /** The key of a record; a missing one warns and falls back to its place (T4). */
  function recordKey(record: T, index: number, place: string): TableKey {
    const key = keyOf(record, index, rowKey);
    if (key !== undefined) return key;
    warnOnce('a record has no key; give each record a `key` or set `rowKey` (T4).');
    return `__row-${place}`;
  }

  /**
   * The records with their keys, in the order of the data. The index `rowKey` gets is the place in the data, so a key stays
   * the same when the records are sorted, filtered or cut into pages.
   */
  const nodes = $derived.by(() => {
    const walk = (list: readonly T[], prefix: string): RecordNode<T>[] =>
      list.map((record, index) => {
        const place = prefix ? `${prefix}-${index}` : String(index);
        const kids = isTree ? childrenOf(record, childrenName) : undefined;
        return { record, key: recordKey(record, index, place), children: kids && walk(kids, place) };
      });
    return walk(dataSource, '');
  });

  /** Every record of the data by key, in the order of the data; of two with one key, the first. */
  const known = $derived.by(() => {
    const all = flattenAll(nodes);
    // The last one given to a map stays, so the list is given backwards.
    const firsts = new Map([...all].reverse().map((node) => [node.key, node]));
    for (const node of all) {
      if (firsts.get(node.key) !== node) warnOnce(`two records have the key "${String(node.key)}"; keys must be unique (T4).`);
    }
    return new Map(all.filter((node) => firsts.get(node.key) === node).map((node) => [node.key, node]));
  });

  // Records seen once stay known for the callbacks of a kept selection (React #59449). Not reactive: a cache.
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- a cache read by callbacks, not by a template
  const seen = new Map<TableKey, T>();
  $effect.pre(() => {
    for (const [key, info] of known) seen.set(key, info.record);
  });
  const recordOf = (key: TableKey): T | undefined => known.get(key)?.record ?? seen.get(key);

  // ---- Sorting and filtering -------------------------------------------------------------------------------------

  const sortValues = new FollowedValues<TableSortOrder>();
  const filterValues = new FollowedValues<readonly TableFilterKey[] | null>();

  function orderOf(leaf: LeafColumn<T>): TableSortOrder {
    const { sorter, sortOrder, defaultSortOrder } = leaf.column;
    if (!sorter) return null;
    return knownOrder('sortOrder', sortValues.get(leaf.key, sortOrder, () => knownOrder('defaultSortOrder', defaultSortOrder)));
  }

  /** An order the table knows: with any other word the column would look sorted, while no caret says how. */
  function knownOrder(prop: 'sortOrder' | 'defaultSortOrder', order: TableSortOrder | undefined): TableSortOrder {
    if (order === 'ascend' || order === 'descend') return order;
    if (order) warnOnce(`\`${prop}\` must be "ascend", "descend" or null; "${order}" is ignored.`);
    return null;
  }

  const filterable = (column: TableColumnType<T>) =>
    Boolean(column.filters || column.filterDropdown || column.filterIcon || column.onFilter);

  function appliedOf(leaf: LeafColumn<T>): readonly TableFilterKey[] | null {
    return filterValues.get(leaf.key, leaf.column.filteredValue, () => leaf.column.defaultFilteredValue ?? null);
  }

  // A change of the columns drops the states of the columns that are gone (T12, React #59763).
  $effect(() => {
    const keys = new Set(stateColumns.map((leaf) => leaf.key));
    untrack(() => {
      sortValues.retain(keys);
      filterValues.retain(keys);
    });
  });

  const sortedColumns = $derived.by(() => {
    const sorted = stateColumns
      .map((leaf) => ({ leaf, order: orderOf(leaf) }))
      .filter((entry): entry is { leaf: LeafColumn<T>; order: TableSortDirection } => entry.order !== null);
    // Several sorters: a larger `multiple` is compared first (observed in the React demo, 2026-12-07).
    return sorted.sort((a, b) => (multipleOf(b.leaf.column.sorter) ?? 0) - (multipleOf(a.leaf.column.sorter) ?? 0));
  });

  const activeSorters = $derived<ActiveSorter<T>[]>(
    sortedColumns.map(({ leaf, order }) => ({ column: leaf.column, order }))
  );

  const activeFilters = $derived<ActiveFilter<T>[]>(
    stateColumns
      .filter((leaf) => filterable(leaf.column))
      .map((leaf) => ({ column: leaf.column, values: appliedOf(leaf) ?? [] }))
  );

  const filtersRecord = $derived.by((): TableFilters => {
    const result: TableFilters = {};
    for (const leaf of stateColumns) {
      if (!filterable(leaf.column)) continue;
      const values = appliedOf(leaf);
      result[leaf.key] = values && values.length > 0 ? [...values] : null;
    }
    return result;
  });

  const processed = $derived(sortRecords(filterRecords(nodes, activeFilters), activeSorters));

  /**
   * A new `sortOrder` of the app is a sort of its own: without `multiple` it takes the place of what the user, or a starting
   * order, sorted by before (T7). An order the app itself gives another column stays.
   */
  let givenOrders: Map<string, TableSortOrder | undefined> | undefined;
  $effect.pre(() => {
    const before = givenOrders;
    givenOrders = new Map(stateColumns.map((leaf) => [leaf.key, leaf.column.sortOrder]));
    if (!before) return;
    const fresh = stateColumns.filter((leaf) => knownOrder('sortOrder', leaf.column.sortOrder) && leaf.column.sortOrder !== before.get(leaf.key));
    untrack(() => {
      for (const leaf of fresh) clearOtherSorts(leaf, (other) => orderOf(other) !== other.column.sortOrder);
    });
  });

  /** One sort at a time, but for the columns that have `multiple` (T7). */
  function clearOtherSorts(leaf: LeafColumn<T>, clears: (other: LeafColumn<T>) => boolean = () => true): void {
    const many = multipleOf(leaf.column.sorter) !== undefined;
    for (const other of stateColumns) {
      if (other.key === leaf.key || orderOf(other) === null || !clears(other)) continue;
      if (!(many && multipleOf(other.column.sorter) !== undefined)) sortValues.set(other.key, other.column.sortOrder, null);
    }
  }

  // ---- Pages -----------------------------------------------------------------------------------------------------

  const paging = $derived(pagination === false ? undefined : (pagination ?? {}));
  const pageValue = new FollowedValue<number>(
    () => paging?.current,
    () => paging?.defaultCurrent ?? 1
  );
  const sizeValue = new FollowedValue<number>(
    () => paging?.pageSize,
    () => paging?.defaultPageSize ?? 10
  );
  /** A whole number from 1; the default for what is no number. */
  const countFrom1 = (value: number, fallback: number): number =>
    Number.isFinite(value) ? Math.max(1, Math.trunc(value)) : fallback;
  const pageSize = $derived(countFrom1(sizeValue.current, 10));
  /** The total a server gave: a number larger than the data. Any other does not count, the pages are cut here (T11). */
  const givenTotal = $derived(Number.isFinite(paging?.total) && paging!.total! > dataSource.length ? paging!.total : undefined);
  const total = $derived(givenTotal ?? processed.length);
  /** The data is the page itself when a server says there are more records than it gave (T11). */
  const serverPage = $derived(givenTotal !== undefined && processed.length <= pageSize);
  const current = $derived(paging ? Math.min(countFrom1(pageValue.current, 1), pageCount(total, pageSize)) : 1);
  /** A failure the app reports: it takes the place of the records and of the pages (T36). An empty string is none. */
  const failed = $derived(error !== undefined && error !== '');
  const pageNodes = $derived(failed ? [] : !paging || serverPage ? processed : pageOf(processed, current, pageSize));
  /** The records of the page, for the title, the footer and the summary. */
  const pageData = $derived(recordsOf(pageNodes, childrenName));

  const placements = $derived.by((): TablePaginationPlacement[] => {
    // No records, no pages: React draws no Pagination under an empty table (observed 2026-12-09).
    if (!paging || total === 0 || failed) return [];
    const given = paging.placement ?? ['bottomEnd'];
    return given.filter((placement) => placement !== 'none');
  });

  // ---- Rows ------------------------------------------------------------------------------------------------------

  const expandedValue = new FollowedValue<readonly TableKey[]>(
    () => expandable?.expandedRowKeys,
    () =>
      expandable?.defaultExpandedRowKeys ??
      (expandable?.defaultExpandAllRows ? [...known.values()].filter(canExpand).map((node) => node.key) : [])
  );
  const expandedSet = $derived(new Set(expandedValue.current));

  function canExpand({ record, children: kids }: RecordNode<T>): boolean {
    if (rowExpandMode) return expandable?.rowExpandable ? expandable.rowExpandable(record) : true;
    return (kids?.length ?? 0) > 0;
  }

  interface Row {
    record: T;
    key: TableKey;
    /** Unique among the rows, for the keyed list. */
    id: string;
    level: number;
    index: number;
    expandable: boolean;
    expanded: boolean;
    hasChildren: boolean;
  }

  /**
   * Between the parts of the id of a row. A character of the private use area, so that a key of an application does not hold
   * it. The ids go into the HTML (`data-row-id`), where a control character is not allowed.
   */
  const ID_SEPARATOR = '\uE000';

  const rows = $derived.by(() => {
    const result: Row[] = [];
    // eslint-disable-next-line svelte/prefer-svelte-reactivity -- lives for this one computation
    const ids = new Set<string>();
    const walk = (list: readonly RecordNode<T>[], level: number, prefix: string) => {
      list.forEach((node, index) => {
        const { record, key, children: kids } = node;
        const place = prefix ? `${prefix}-${index}` : String(index);
        let id = `${typeof key}:${String(key)}`;
        if (ids.has(id)) id = `${id}${ID_SEPARATOR}${place}`;
        ids.add(id);
        const hasChildren = (kids?.length ?? 0) > 0;
        const expanded = expandedSet.has(key);
        result.push({ record, key, id, level, index, expandable: canExpand(node), expanded, hasChildren });
        if (hasChildren && expanded) walk(kids!, level + 1, place);
      });
    };
    walk(pageNodes, 0, '');
    return result;
  });

  /**
   * What the body draws, in order: rows, and the expanded content after its row. The closed content `forceRender` keeps in the
   * page has no height: the window of a virtual table does not count it, it is drawn with its row (`closedContent`).
   */
  interface Item {
    id: string;
    row: Row;
    expandedContent: boolean;
  }

  const items = $derived.by(() => {
    const list: Item[] = [];
    for (const row of rows) {
      list.push({ id: row.id, row, expandedContent: false });
      if (rowExpandMode && row.expandable && (row.expanded || (expandable?.forceRender && !windowed))) {
        list.push({ id: `${row.id}${ID_SEPARATOR}expanded`, row, expandedContent: true });
      }
    }
    return list;
  });

  const closedContent = (row: Row): Item[] =>
    expandable?.forceRender && rowExpandMode && row.expandable && !row.expanded
      ? [{ id: `${row.id}${ID_SEPARATOR}expanded`, row, expandedContent: true }]
      : [];

  // ---- Selection -------------------------------------------------------------------------------------------------

  const selectedValue = new FollowedValue<readonly TableKey[]>(
    () => rowSelection?.selectedRowKeys,
    () => rowSelection?.defaultSelectedRowKeys ?? []
  );
  const radio = $derived(rowSelection?.type === 'radio');

  const boxProps = $derived.by(() => {
    // eslint-disable-next-line svelte/prefer-svelte-reactivity -- lives for this one computation
    const map = new Map<TableKey, ReturnType<NonNullable<NonNullable<typeof rowSelection>['getCheckboxProps']>>>();
    if (!rowSelection?.getCheckboxProps) return map;
    for (const [key, info] of known) map.set(key, rowSelection.getCheckboxProps(info.record) ?? {});
    return map;
  });
  /** As the box of the row is: its own `disabled`, else the one of the providers above (C1). */
  const disabledKey = (key: TableKey) => pick(boxProps.get(key)?.disabled, config.current.componentDisabled, false);
  /** The providers disable the selection and no record of the data takes itself out of it. */
  const selectionOff = $derived(Boolean(config.current.componentDisabled) && [...known.keys()].every(disabledKey));

  /** Parents and children selected together (`checkStrictly: false` with tree data, T18). */
  const linked = $derived(Boolean(rowSelection) && rowSelection?.checkStrictly === false && isTree && !radio);
  const model = $derived.by(() => {
    if (!linked) return undefined;
    // A form that is disabled still shows what is selected: only a record's own `disabled` parts it from its parent.
    const toSource = ({ key, children: kids }: RecordNode<T>): TreeSource => ({
      key,
      disabled: boxProps.get(key)?.disabled,
      children: kids?.map(toSource)
    });
    return buildModel(nodes.map(toSource));
  });

  const checkState = $derived.by(() => {
    const keys = selectedValue.current;
    if (model) return completeChecked(model, keys);
    return { checked: new Set(keys), half: new Set<TableKey>() };
  });

  /** Every record of the page, children included, in the order of the page. */
  const pageRecords = $derived(new Map(flattenAll(pageNodes).map((node) => [node.key, node])));
  const pageKeys = $derived([...pageRecords.keys()]);
  const changeablePage = $derived(pageKeys.filter((key) => !disabledKey(key)));

  const changeable = <R extends { key: TableKey }>(records: readonly R[]) => records.filter((each) => !disabledKey(each.key));
  /** A linked record that stands for all that is under it: no child of it is in sight, or none can change (T18). */
  const isEnd = (node: RecordNode<T>) =>
    !node.children?.length || changeable(model!.byKey.get(node.key)!.children).length === 0;
  /** The ends of a linked branch in sight: what a press on its box is about, so that it changes nothing a filter hides. */
  const endsOf = (node: RecordNode<T>): TableKey[] =>
    isEnd(node) ? [node.key] : changeable(node.children!).flatMap(endsOf);
  /** What the box of the header is about. */
  const pageTargets = $derived(model ? changeablePage.filter((key) => isEnd(pageRecords.get(key)!)) : changeablePage);
  const allPageSelected = $derived(pageTargets.length > 0 && pageTargets.every((key) => checkState.checked.has(key)));
  const somePageSelected = $derived(
    !allPageSelected && changeablePage.some((key) => checkState.checked.has(key) || checkState.half.has(key))
  );

  let lastSelected: TableKey | undefined;
  let shiftHeld = false;

  function commitSelection(
    next: readonly TableKey[],
    type: TableSelectionChangeType,
    single?: { record: T; selected: boolean; event: Event }
  ): void {
    let keys = [...next];
    if (!rowSelection?.preserveSelectedRowKeys) keys = keys.filter((key) => known.has(key));
    selectedValue.current = keys;
    const selectedRows = keys.map(recordOf).filter((record): record is T => record !== undefined);
    if (single) rowSelection?.onselect?.(single.record, single.selected, selectedRows, single.event);
    rowSelection?.onchange?.(keys, selectedRows, { type });
  }

  /** A box shows what the table says: a press that leaves it as it was (a parent partly checked) does not check it by itself. */
  const stay = () => {};

  /** `keys` checked or unchecked, with what is linked to them. */
  function changed(keys: readonly TableKey[], on: (key: TableKey) => boolean): TableKey[] {
    const { checked } = checkState;
    // Every key of the page has an entity: the model is made from the same records.
    const next = model ? toggleEach(checked, keys.map((key) => model.byKey.get(key)!), on) : switchKeys(checked, keys, on);
    return orderedOrPlain(next);
  }

  function selectRow(row: Row, pressed: boolean, event: Event): void {
    if (radio) {
      lastSelected = row.key;
      commitSelection([row.key], 'single', { record: row.record, selected: true, event });
      return;
    }
    const under = (key: TableKey) => (model ? endsOf(pageRecords.get(key)!) : [key]);
    // The children in sight are disabled and a filter hides the others: there is nothing to change.
    if (under(row.key).length === 0) return;
    // A parent partly checked because of what a filter hides is unchecked when all of it in sight is checked.
    const on = model ? !under(row.key).every((key) => checkState.checked.has(key)) : pressed;
    if (shiftHeld && lastSelected !== undefined && lastSelected !== row.key && pageKeys.includes(lastSelected)) {
      const range = rowsBetween(pageKeys, lastSelected, row.key).filter((key) => !disabledKey(key));
      lastSelected = row.key;
      commitSelection(changed(range.flatMap(under), () => on), 'multiple');
      return;
    }
    lastSelected = row.key;
    let next: TableKey[];
    if (model) {
      next = changed(under(row.key), () => on);
    } else {
      next = on
        ? [...selectedValue.current.filter((key) => key !== row.key), row.key]
        : selectedValue.current.filter((key) => key !== row.key);
    }
    commitSelection(next, 'single', { record: row.record, selected: on, event });
  }

  /** Keys in the order of the tree when linked, else the old ones first and the new ones after. */
  function orderedOrPlain(keys: Set<TableKey>): TableKey[] {
    if (model) return orderedKeys(model, completeChecked(model, keys).checked, selectedValue.current);
    const old = selectedValue.current.filter((key) => keys.has(key));
    return [...old, ...[...keys].filter((key) => !old.includes(key))];
  }

  function selectPage(on: boolean): void {
    commitSelection(changed(pageTargets, () => on), on ? 'all' : 'none');
  }

  const selectionItems = $derived.by((): TableSelectionItem[] => {
    const given = rowSelection?.selections;
    if (!given) return [];
    return given === true ? [SELECTION_ALL, SELECTION_INVERT, SELECTION_NONE] : [...given];
  });

  function runSelection(item: TableSelectionItem): void {
    if (item === SELECTION_ALL) {
      // Every record that can change, children of tree data included; disabled ones keep their state (React #59342, #58843).
      // eslint-disable-next-line svelte/prefer-svelte-reactivity -- a new value, written to state as an array
      const next = new Set(checkState.checked);
      for (const key of known.keys()) if (!disabledKey(key)) next.add(key);
      commitSelection(orderedOrPlain(next), 'all');
    } else if (item === SELECTION_INVERT) {
      // A linked parent is what its children are: turned over itself, it would check them all again (T18).
      const { checked } = checkState;
      commitSelection(changed(pageTargets, (key) => !checked.has(key)), 'invert');
    } else if (item === SELECTION_NONE) {
      commitSelection(
        selectedValue.current.filter((key) => disabledKey(key)),
        'none'
      );
    } else {
      item.onselect?.([...changeablePage]);
    }
  }

  const selectionMenu = $derived.by((): MenuItems =>
    selectionItems.map((item, index) => {
      // The key is the place of the choice: a click finds it again.
      const key = String(index);
      if (item === SELECTION_ALL) return { key, label: locale.selectionAll };
      if (item === SELECTION_INVERT) return { key, label: locale.selectInvert };
      if (item === SELECTION_NONE) return { key, label: locale.selectNone };
      return { key, label: item.text };
    })
  );

  // ---- Expansion -------------------------------------------------------------------------------------------------

  function setExpanded(keys: TableKey[]): void {
    expandedValue.current = keys;
    expandable?.onexpandedrowschange?.(keys);
  }

  function toggleExpand(row: Row): void {
    const on = !row.expanded;
    const keys = on
      ? [...expandedValue.current.filter((key) => key !== row.key), row.key]
      : expandedValue.current.filter((key) => key !== row.key);
    expandedValue.current = keys;
    expandable?.onexpand?.(on, row.record);
    expandable?.onexpandedrowschange?.(keys);
  }

  const expandablePage = $derived(rows.filter((row) => row.expandable).map((row) => row.key));
  const allExpanded = $derived(expandablePage.length > 0 && expandablePage.every((key) => expandedSet.has(key)));

  function toggleExpandAll(): void {
    const on = !allExpanded;
    const keys = on
      ? [...expandedValue.current, ...expandablePage.filter((key) => !expandedSet.has(key))]
      : expandedValue.current.filter((key) => !expandablePage.includes(key));
    expandable?.onexpandall?.(on);
    setExpanded(keys);
  }

  // ---- What `onchange` reports -----------------------------------------------------------------------------------

  function sorterResult(): TableSorterResult<T> | TableSorterResult<T>[] {
    const results = sortedColumns.map(({ leaf, order }) => ({
      column: leaf.column,
      columnKey: leaf.column.key ?? leaf.key,
      field: leaf.column.dataIndex,
      order
    }));
    if (results.length > 1) return results;
    return results[0] ?? { column: undefined, columnKey: undefined, field: undefined, order: null };
  }

  function emitChange(action: 'paginate' | 'sort' | 'filter'): void {
    onchange?.({ current, pageSize, total }, filtersRecord, sorterResult(), {
      currentDataSource: recordsOf(processed, childrenName),
      action
    });
    if (scroll?.scrollToFirstRowOnChange) contentElement!.scrollTop = 0;
  }

  function toggleSort(leaf: LeafColumn<T>): void {
    const directions = leaf.column.sortDirections ?? sortDirections;
    const now = orderOf(leaf);
    const at = now ? directions.indexOf(now) : -1;
    const next: TableSortOrder = directions[at + 1] ?? null;
    clearOtherSorts(leaf);
    sortValues.set(leaf.key, leaf.column.sortOrder, next);
    if (paging) pageValue.current = 1;
    emitChange('sort');
  }

  function applyFilter(leaf: LeafColumn<T>, values: TableFilterKey[] | null): void {
    filterValues.set(leaf.key, leaf.column.filteredValue, values);
    if (paging) pageValue.current = 1;
    emitChange('filter');
  }

  function changePage(page: number, size: number, info?: { recommendPage: number }): void {
    pageValue.current = page;
    sizeValue.current = size;
    paging?.onchange?.(page, size, info);
    emitChange('paginate');
  }

  // ---- Layout: widths, fixed columns, scrolling ------------------------------------------------------------------

  let rootElement: HTMLDivElement | undefined = $state();
  let contentElement: HTMLDivElement | undefined = $state();
  let tableElement: HTMLTableElement | undefined = $state();
  // A table drawn by the app (`components.table`) is found where it stands.
  $effect(() => {
    if (components?.table) tableElement = contentElement!.querySelector('table') ?? undefined;
  });

  /** Widths of the leaf columns as drawn, px. */
  let measured: number[] = $state([]);
  /** The top of each header row, px, for a header that sticks. */
  let headTops: number[] = $state([]);
  let headHeight = $state(0);
  /** The rows of a fixed summary, each with the height of those between it and its edge, px: they stack (T33). */
  let summaryInsets: ReadonlyMap<Element, number> = $state.raw(new Map());
  let summaryTopHeight = $state(0);
  let summaryBottomHeight = $state(0);

  const resizedWidths = new FollowedValues<number | undefined>();
  function widthOf(leaf: LeafColumn<T>): number | string | undefined {
    const given = leaf.column.width;
    if (!leaf.column.resizable) return given;
    return resizedWidths.get(leaf.key, typeof given === 'number' ? given : undefined, () => undefined) ?? given;
  }

  /** The widths the user gave: a column keeps its own on a narrow screen too, and the table scrolls (R1). */
  let draggedWidths: Readonly<Record<string, number>> = $state.raw({});
  /** The width of the column is still the one the user gave, also when the app took it as the `width`. */
  const isDragged = (leaf: LeafColumn<T>) => draggedWidths[leaf.key] !== undefined && draggedWidths[leaf.key] === widthOf(leaf);

  const givenWidths = $derived(leaves.map((leaf) => {
    const width = widthOf(leaf);
    return typeof width === 'number' ? width : 0;
  }));
  const offsets = $derived(
    fixedOffsets(
      leaves,
      leaves.map((_, index) => measured[index] || givenWidths[index])
    )
  );
  const hasFixed = $derived(leaves.some((leaf) => leaf.fixed));
  /** The width of the area the table is seen in, px; 0 before it is measured. */
  let areaWidth = $state(0);
  /**
   * The widest the content of the empty row may be, px: the area, once the table is wider than it. A table that fits has no
   * limit, else one that is as wide as its content (in a flex row) could not grow with its text. The limit stays while the area
   * does not grow: it may be what makes the table fit.
   */
  let emptyWidth: number | undefined = $state();
  /**
   * Fixed columns that would take more than half of the area are not fixed: on a phone they would hide every column that
   * scrolls (found on 320 px, 2026-12-09). They scroll with the others; nothing is fixed before the area is measured.
   */
  const fixingOff = $derived(hasFixed && areaWidth > 0 && fixedWidth('start') + fixedWidth('end') > areaWidth / 2);
  /** The width of the columns fixed at one side, px. */
  function fixedWidth(side: 'start' | 'end'): number {
    return leaves.reduce((sum, leaf, index) => sum + (leaf.fixed === side ? measured[index] || givenWidths[index] : 0), 0);
  }
  const lastStart = $derived(leaves.reduce((last, leaf, index) => (leaf.fixed === 'start' ? index : last), -1));
  const firstEnd = $derived(leaves.findIndex((leaf) => leaf.fixed === 'end'));

  /** A size of the scroll. A number that is not above 0 would hide the rows, so it is as none given. */
  function scrollSize<V>(side: 'x' | 'y', value: V): V | undefined {
    if (typeof value !== 'number' || value > 0) return value;
    warnOnce(`\`scroll.${side}\` must be above 0; ${value} is ignored.`);
    return undefined;
  }
  const scrollX = $derived(scrollSize('x', scroll?.x));
  const scrollY = $derived(scrollSize('y', scroll?.y));
  const stickyOptions = $derived(typeof sticky === 'object' ? sticky : sticky ? {} : undefined);
  /** The header sticks to the page with CSS when nothing between the table and the page scrolls. */
  const pageSticky = $derived(stickyOptions !== undefined && scrollY === undefined);
  /** How far the area can be scrolled sideways, px. */
  let scrollMax = $state(0);
  /** Something in the body sticks to the page by CSS, which an area that scrolls would end: a fixed summary, a table in an open row. */
  let sticksInside = $state(false);
  /** The table is wider than its place, by `scroll.x` or by itself: its area scrolls, not the page, and the header is moved by hand. */
  const stickyShifted = $derived(pageSticky && (scrollX !== undefined || (scrollMax > 0.5 && !sticksInside)));
  const hasEllipsis = $derived(leaves.some((leaf) => leaf.column.ellipsis));
  const layout = $derived(
    tableLayout ?? (hasFixed || scrollY !== undefined || hasEllipsis ? 'fixed' : 'auto')
  );

  let scrollLeft = $state(0);
  /** The area scrolls: it takes the keyboard focus, so that the keys can scroll it (WCAG 2.1.1). */
  let scrollable = $state(false);
  /** The writing direction, read when the table is measured and when a `dir` changes: the shadows of fixed columns face the other way. */
  let rtl = $state(false);
  const pingStart = $derived(Math.abs(scrollLeft) > 0.5);
  const pingEnd = $derived(Math.abs(scrollLeft) < scrollMax - 0.5);

  /** Called once the table is in the page. */
  function readScroll(): void {
    const content = contentElement!;
    scrollLeft = content.scrollLeft;
    scrollMax = Math.max(0, content.scrollWidth - content.clientWidth);
    scrollable = scrollMax > 0.5 || content.scrollHeight - content.clientHeight > 0.5;
    areaWidth = content.clientWidth;
    if (scrollMax > 0.5) emptyWidth = areaWidth;
    else if (emptyWidth !== undefined && areaWidth > emptyWidth) emptyWidth = undefined;
    scrollWidth = content.scrollWidth;
  }

  /**
   * A size in the layout, px. A transform of an ancestor (a dialog that zooms in) does not scale it, as it does the box on the
   * screen, and the fraction of a pixel is kept, as `offsetWidth` does not.
   */
  function layoutSize(element: HTMLElement, side: 'width' | 'height'): number {
    const size = parseFloat(getComputedStyle(element)[side]);
    return Number.isNaN(size) ? element.getBoundingClientRect()[side] : size;
  }

  /** The heights of the rows that stick to one edge, `rows` from that edge on. */
  function stackSummary(rows: HTMLElement[], insets: Map<Element, number>): number {
    let height = 0;
    for (const row of rows) {
      insets.set(row, height);
      height += layoutSize(row, 'height');
    }
    return height;
  }

  function measureSummary(table: HTMLTableElement): void {
    const rowsAt = (edge: 'top' | 'bottom') =>
      [...table.querySelectorAll<HTMLElement>(':scope > .ads-table-summary > tr')].filter((row) =>
        row.querySelector(`:scope > .ads-table-summary-fixed-${edge}`)
      );
    const insets = new Map<Element, number>();
    summaryTopHeight = stackSummary(rowsAt('top'), insets);
    summaryBottomHeight = stackSummary(rowsAt('bottom').reverse(), insets);
    if (insets.size !== summaryInsets.size || [...insets].some(([row, inset]) => summaryInsets.get(row) !== inset)) {
      summaryInsets = insets;
    }
  }

  const STICKS_BY_CSS = '.ads-table-content-visible, :scope > .ads-table-summary > tr > .ads-table-summary-fixed-bottom';

  function measure(): void {
    if (!tableElement) return;
    const next: number[] = [];
    const cells = tableElement.querySelectorAll<HTMLElement>(
      showHeader ? ':scope > thead > tr > [data-leaf]' : ':scope > tbody > tr:first-child > [data-leaf]'
    );
    for (const cell of cells) {
      const index = Number(cell.dataset.leaf);
      if (Number(cell.getAttribute('colspan') ?? 1) === 1) next[index] = layoutSize(cell, 'width');
    }
    if (next.length !== measured.length || next.some((width, index) => Math.abs(width - measured[index]) > 0.25)) {
      measured = next;
    }
    const headRows = tableElement.querySelectorAll<HTMLElement>(':scope > thead > tr');
    const tops: number[] = [];
    let top = 0;
    for (const row of headRows) {
      tops.push(top);
      top += layoutSize(row, 'height');
    }
    if (tops.join() !== headTops.join()) headTops = tops;
    if (Math.abs(top - headHeight) > 0.25) headHeight = top;
    measureSummary(tableElement);
    sticksInside = tableElement.querySelector(STICKS_BY_CSS) !== null;
    readDirection();
    readScroll();
  }

  function readDirection(): void {
    rtl = getComputedStyle(rootElement!).direction === 'rtl';
  }

  // A `dir` that changes on the page, or on a ConfigProvider, resizes nothing: the shadows would stay on the old side.
  $effect(() => {
    if (!hasFixed) return;
    const observer = new MutationObserver(readDirection);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'], subtree: true });
    return () => observer.disconnect();
  });

  $effect(() => {
    if (!tableElement || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(tableElement);
    observer.observe(contentElement!);
    return () => observer.disconnect();
  });

  // Draws that change the columns or the rows are measured again.
  $effect(() => {
    void leaves;
    void items;
    void givenWidths;
    void showHeader;
    void summary;
    void topSummaries;
    untrack(() => measure());
  });

  // ---- What covers the rows: the header, a fixed summary, fixed columns -----------------------------------------

  /** The room of the focus ring beside a fixed column, px. */
  const RING = 4;

  /**
   * A control the keys reach may stop under a fixed column: sideways a browser scrolls only to what is out of the area, and
   * Chromium leaves it even when a part is in sight, whatever `scroll-margin` says. Read in the next frame, after its scroll.
   */
  function uncoverFocus(event: FocusEvent): void {
    const target = event.target as HTMLElement;
    if (!hasFixed || fixingOff || !target.matches(':focus-visible')) return;
    requestAnimationFrame(() => {
      let cell = target.closest('.ads-table-cell');
      // The cell of this table: the control may be in a table inside an open row, over which no fixed column stands.
      while (cell && cell.closest('table') !== tableElement) cell = cell.parentElement!.closest('.ads-table-cell');
      if (!cell || cell.matches('.ads-table-cell-fix, .ads-table-expanded-row > *')) return;
      const content = contentElement!;
      const box = target.getBoundingClientRect();
      const areaLeft = content.getBoundingClientRect().left;
      const left = areaLeft + fixedWidth(rtl ? 'end' : 'start') + RING;
      const right = areaLeft + content.clientWidth - fixedWidth(rtl ? 'start' : 'end') - RING;
      if (box.left < left) content.scrollLeft += box.left - left;
      else if (box.right > right) content.scrollLeft += Math.min(box.right - right, box.left - left);
    });
  }

  /** The px at each edge of the view where the rows go under a header, or a summary, that stays. */
  const coveredTop = $derived(
    scrollY !== undefined ? headHeight + summaryTopHeight : pageSticky ? headHeight + (stickyOptions!.offsetHeader ?? 0) : 0
  );
  const coveredBottom = $derived(scrollY !== undefined || pageSticky ? summaryBottomHeight : 0);

  // ---- A header that sticks to the page while the table scrolls sideways ----------------------------------------

  let headShift = $state(0);
  $effect(() => {
    if (!stickyShifted || !tableElement) {
      headShift = 0;
      return;
    }
    const given = stickyOptions?.container;
    const own = typeof given === 'function' ? given() : given;
    const around = ancestorsOf(rootElement!);
    const table = tableElement;
    const update = () => {
      // As with CSS the header sticks to the nearest box that scrolls, else to the window. A box may begin to scroll later.
      const scroller = own ?? around.find((box) => box.scrollHeight > box.clientHeight && /auto|scroll/.test(getComputedStyle(box).overflowY));
      const top = (scroller ? innerTop(scroller) : 0) + (stickyOptions?.offsetHeader ?? 0);
      const box = table.getBoundingClientRect();
      headShift = Math.max(0, Math.min(top - box.top, box.height - headHeight));
    };
    update();
    // The scroll of a box does not bubble, nor does it leave a shadow root: each box is listened to by itself.
    const sources = [window, ...around];
    for (const source of sources) source.addEventListener('scroll', update, { passive: true, capture: true });
    window.addEventListener('resize', update);
    return () => {
      for (const source of sources) source.removeEventListener('scroll', update, { capture: true });
      window.removeEventListener('resize', update);
    };
  });

  /** The top of what a box shows inside its border and padding, where CSS lets a header stick. */
  function innerTop(box: HTMLElement): number {
    return box.getBoundingClientRect().top + box.clientTop + parseFloat(getComputedStyle(box).paddingTop);
  }

  /** The elements around one below the body, the nearest first, also through a shadow root. */
  function ancestorsOf(element: HTMLElement): HTMLElement[] {
    const parentOf = (node: Element) => (node.assignedSlot ?? node.parentElement ?? (node.getRootNode() as ShadowRoot).host) as HTMLElement | undefined;
    const boxes: HTMLElement[] = [];
    for (let box = parentOf(element); box && box !== document.body; box = parentOf(box)) boxes.push(box);
    return boxes;
  }

  /** A horizontal bar that sticks to the bottom while the table is longer than the view (`sticky`, T25). */
  let stickyBar: HTMLDivElement | undefined = $state();
  const showStickyBar = $derived(stickyOptions !== undefined && (scrollX !== undefined || stickyShifted) && scrollMax > 0);
  let scrollWidth = $state(0);
  /**
   * Where the table has put the bar, and the bar the table. The event of such a move comes a frame later, when the one that leads
   * may be further on: an answer to it would take the leader back. NaN: the last move was not of the other one.
   */
  let barPut = NaN;
  let tablePut = NaN;
  /** Less than a pixel apart: a browser may round the place it was given. */
  const samePlace = (a: number, b: number) => Math.abs(a - b) < 1;
  // After the bar has got the width of a table that became wider: a narrower one would stop short of the end.
  $effect(() => {
    void scrollWidth;
    if (!stickyBar) tablePut = NaN;
    else if (!samePlace(scrollLeft, tablePut)) {
      tablePut = NaN;
      stickyBar.scrollLeft = scrollLeft;
      barPut = stickyBar.scrollLeft;
    }
  });

  function handleBarScroll(): void {
    const { scrollLeft: left } = stickyBar!;
    if (samePlace(left, barPut)) return;
    barPut = NaN;
    contentElement!.scrollLeft = left;
    tablePut = contentElement!.scrollLeft;
  }

  function handleContentScroll(event: Event): void {
    view.scrolled((event.currentTarget as HTMLElement).scrollTop);
    readScroll();
    onscroll?.(event);
  }

  // ---- Virtual rows (V1 to V7) -----------------------------------------------------------------------------------

  /** The id of the row that holds the focus: it stays in the page when scrolled away (V5). */
  let focusedId: string | undefined = $state();
  const virtualHeight = $derived(virtual && typeof scrollY === 'number' ? scrollY : undefined);
  const view = new VirtualWindow<Item>({
    items: () => items,
    getKey: (item) => item.id,
    height: () => virtualHeight,
    virtual: () => virtual,
    itemHeight: () => undefined,
    keep: () => (focusedId === undefined ? [] : [focusedId]),
    scroller: () => contentElement,
    // Asked only by the effects of the window, once the table is in the page.
    rowElements: () => [...(tableElement?.querySelectorAll<HTMLElement>(':scope > tbody > tr[data-vlist-index]') ?? [])],
    // The rows of a phone are 45.42 px high: rounded, the drawn ones would push the row of `scrollTo` out of its place.
    rowSize: (row) => parseFloat(getComputedStyle(row).height) || row.offsetHeight,
    origin: () => coveredTop + coveredBottom,
    // A sort or a filter shows the same place of the list, not the row that was at the top.
    anchor: 'position'
  });
  const windowed = $derived(view.windowed);
  const watchRow = createAttachmentKey();
  /** The rows of the window in the page, each with its place in the list, and after it its closed content, which has none. */
  const drawnItems = $derived(
    view.drawn.rows.flatMap(({ index, before }): { item: Item; at: number | undefined; before: number }[] => {
      const item = items[index];
      const closed = item.expandedContent ? [] : closedContent(item.row);
      return [{ item, at: index, before }, ...closed.map((content) => ({ item: content, at: undefined, before: 0 }))];
    })
  );

  function trackFocus(event: FocusEvent): void {
    // The row of this table: the focus may be in a table inside an open row.
    let node = event.target as HTMLElement | null;
    while (node && node.parentElement !== event.currentTarget) node = node.parentElement;
    focusedId = node?.dataset.rowId;
  }

  // ---- Cells -----------------------------------------------------------------------------------------------------

  /** Classes and style of a cell spanning leaves `first` to `last`, for fixed columns (T24). */
  function fixedCell(first: number, last: number): { class: string | undefined; style: string | undefined } {
    if (fixingOff) return { class: undefined, style: undefined };
    const startLeaf = leaves[first];
    const endLeaf = leaves[last];
    if (startLeaf?.fixed === 'start') {
      return {
        class: classList(
          'ads-table-cell-fix ads-table-cell-fix-start',
          last === lastStart && 'ads-table-cell-fix-start-last'
        ),
        style: `inset-inline-start: ${offsets[first]}px`
      };
    }
    if (endLeaf?.fixed === 'end') {
      return {
        class: classList('ads-table-cell-fix ads-table-cell-fix-end', first === firstEnd && 'ads-table-cell-fix-end-first'),
        style: `inset-inline-end: ${offsets[last]}px`
      };
    }
    return { class: undefined, style: undefined };
  }

  /** The rows of `TableSummary fixed="top"`: they stand under the header, not after the records (T33). */
  let topSummaries: readonly { content: Snippet }[] = $state.raw([]);

  setSummaryTable({
    get raises() {
      return scrollY !== undefined;
    },
    raise(content) {
      const entry = { content };
      untrack(() => (topSummaries = [...topSummaries, entry]));
      return () => untrack(() => (topSummaries = topSummaries.filter((each) => each !== entry)));
    },
    inset: (row) => summaryInsets.get(row),
    cell: (index, colSpan) => fixedCell(index, Math.min(leaves.length - 1, index + Math.max(1, colSpan) - 1))
  });

  function alignClass(column: TableColumnType<T> | TableColumnGroupType<T>): string | undefined {
    return column.align ? `ads-table-cell-align-${column.align}` : undefined;
  }

  function ellipsisOf(column: TableColumnType<T>): { on: boolean; showTitle: boolean } {
    const ellipsis = column.ellipsis;
    if (!ellipsis) return { on: false, showTitle: false };
    return { on: true, showTitle: typeof ellipsis === 'object' ? ellipsis.showTitle !== false : true };
  }

  /** The text a cut cell shows, in full (T26). What a `render` draws is no text. */
  function cellText({ record, index }: Row, { column }: LeafColumn<T>): string | undefined {
    if (column.render) return undefined;
    const value = valueAt(record, column.dataIndex);
    const shown = column.customRender ? column.customRender({ value, record, index, column }) : value;
    return typeof shown === 'string' || typeof shown === 'number' ? String(shown) : undefined;
  }

  /** The text of a title, for names. */
  function titleText(column: TableColumnType<T> | TableColumnGroupType<T>): string {
    const own = column.title;
    if (typeof own === 'string' || typeof own === 'number') return String(own);
    const dataIndex = (column as TableColumnType<T>).dataIndex;
    return typeof dataIndex === 'string' ? dataIndex : '';
  }

  function cellAttributes(attributes: TableCellAttributes | undefined): Record<string, unknown> {
    if (!attributes) return {};
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- the spans are written by the table
    const { colSpan, rowSpan, colspan, rowspan, class: _class, style: _style, ...others } = attributes;
    return others;
  }

  const sortColumns = $derived<TableSortColumn<T>[]>(
    sortedColumns.map(({ leaf, order }) => ({ column: leaf.column, order }))
  );

  /** What the next press does; empty (no hint) when it changes nothing, as with no `sortDirections`. */
  function nextSortHint(leaf: LeafColumn<T>): string {
    const directions = leaf.column.sortDirections ?? sortDirections;
    const now = orderOf(leaf);
    const next = directions[(now ? directions.indexOf(now) : -1) + 1] ?? null;
    if (next === 'ascend') return locale.triggerAsc;
    if (next === 'descend') return locale.triggerDesc;
    return now ? locale.cancelSort : '';
  }

  function tooltipOf(leaf: LeafColumn<T>): { on: boolean; props: Record<string, unknown>; target: 'full-header' | 'sorter-icon' } {
    const given = leaf.column.showSorterTooltip ?? showSorterTooltip;
    if (given === false) return { on: false, props: {}, target: 'full-header' };
    if (given === true) return { on: true, props: {}, target: 'full-header' };
    const { target = 'full-header', ...props } = given;
    return { on: true, props, target };
  }

  // ---- The hint of sorting on a touch screen ------------------------------------------------------------------

  /**
   * The sort button that a finger pressed: its hint stays closed while it keeps the focus. A tap leaves the focus on the
   * button and the hint would cover the table until a tap somewhere else (found 2026-12-09); the mouse and the keys keep it.
   */
  let touchedSort: string | undefined = $state();
  let tips: Record<string, boolean> = $state({});
  const tipShown = (key: string) => touchedSort !== key && tips[key] === true;
  function showTip(key: string, next: boolean): void {
    if (next && touchedSort === key) return;
    tips = { ...tips, [key]: next };
  }

  // ---- Column resizing (R1, R2, A10) -----------------------------------------------------------------------------

  const minOf = (leaf: LeafColumn<T>) => leaf.column.minWidth ?? 50;
  const maxOf = (leaf: LeafColumn<T>) => leaf.column.maxWidth ?? Number.POSITIVE_INFINITY;

  function currentWidth(leaf: LeafColumn<T>, index: number): number {
    const width = widthOf(leaf);
    const drawn = Math.round(measured[index] ?? 0);
    if (typeof width !== 'number') return drawn;
    // A narrow screen squeezes the columns: a drag starts from the width that is seen.
    return drawn > 0 && !isDragged(leaf) ? Math.min(width, Math.max(minOf(leaf), drawn)) : width;
  }

  function resizeTo(leaf: LeafColumn<T>, index: number, width: number): void {
    const next = Math.round(Math.min(maxOf(leaf), Math.max(minOf(leaf), width)));
    if (next === currentWidth(leaf, index)) return;
    const given = leaf.column.width;
    resizedWidths.set(leaf.key, typeof given === 'number' ? given : undefined, next);
    draggedWidths = { ...draggedWidths, [leaf.key]: next };
    onresizecolumn?.(next, leaf.column);
    // The app may answer with a width of its own, a rounded one: it is the one the user gets.
    void tick().then(() => {
      const answered = leaves.find((each) => each.key === leaf.key);
      const taken = answered && widthOf(answered);
      if (typeof taken === 'number') draggedWidths = { ...draggedWidths, [leaf.key]: taken };
    });
  }

  let resizing: string | undefined = $state();

  function startResize(event: PointerEvent, leaf: LeafColumn<T>, index: number): void {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const handle = event.currentTarget as HTMLElement;
    handle.setPointerCapture?.(event.pointerId);
    const startX = event.clientX;
    const startWidth = currentWidth(leaf, index);
    const direction = rootElement && getComputedStyle(rootElement).direction === 'rtl' ? -1 : 1;
    resizing = leaf.key;
    const move = (moved: PointerEvent) => resizeTo(leaf, index, startWidth + (moved.clientX - startX) * direction);
    const end = () => {
      resizing = undefined;
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', end);
      handle.removeEventListener('pointercancel', end);
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }

  function resizeKey(event: KeyboardEvent, leaf: LeafColumn<T>, index: number): void {
    const width = currentWidth(leaf, index);
    const step = event.shiftKey ? 50 : 10;
    const rtl = rootElement && getComputedStyle(rootElement).direction === 'rtl';
    let next: number | undefined;
    if (event.key === 'ArrowRight') next = width + (rtl ? -step : step);
    else if (event.key === 'ArrowLeft') next = width - (rtl ? -step : step);
    else if (event.key === 'Home') next = minOf(leaf);
    else if (event.key === 'End' && Number.isFinite(maxOf(leaf))) next = maxOf(leaf);
    if (next === undefined) return;
    event.preventDefault();
    resizeTo(leaf, index, next);
  }

  // ---- Rows: events ----------------------------------------------------------------------------------------------

  const INTERACTIVE = 'button, a, input, select, textarea, label, [role="button"], [role="checkbox"], [contenteditable]';

  function rowClick(event: MouseEvent, row: Row): void {
    if (!expandable?.expandRowByClick || !row.expandable) return;
    const target = event.target as Element | null;
    if (target?.closest(INTERACTIVE) && target.closest(INTERACTIVE) !== event.currentTarget) return;
    toggleExpand(row);
  }

  // ---- Methods ---------------------------------------------------------------------------------------------------

  /** Scrolls the body (with `scroll.y`) or the page to a row or a position. */
  export function scrollTo(options: TableScrollToOptions): void {
    const content = contentElement!;
    if (options.top !== undefined && options.index === undefined && options.key === undefined) {
      content.scrollTop = options.top;
      return;
    }
    const key = options.key ?? (options.index !== undefined ? rows[options.index]?.key : undefined);
    if (key === undefined) return;
    const row = rows.find((each) => each.key === key);
    if (!row) return;
    if (windowed) {
      const align = options.align === 'start' ? 'top' : options.align === 'end' ? 'bottom' : options.align === 'center' ? 'center' : 'auto';
      view.scrollTo({ key: row.id, align: options.offset !== undefined ? 'top' : align, offset: options.offset ?? 0 });
      return;
    }
    const element = tableElement?.querySelector<HTMLElement>(`:scope > tbody > tr[data-row-id="${CSS.escape(row.id)}"]`);
    if (!element) return;
    if (scrollY === undefined) {
      element.scrollIntoView({ block: options.align === 'center' ? 'center' : options.align === 'end' ? 'end' : options.align === 'start' ? 'start' : 'nearest' });
      return;
    }
    const top = element.offsetTop - coveredTop;
    const visible = content.clientHeight - coveredTop - coveredBottom;
    const size = element.offsetHeight;
    const align = options.align ?? 'nearest';
    let position = content.scrollTop;
    if (options.offset !== undefined) position = top - options.offset;
    else if (align === 'start') position = top;
    else if (align === 'end') position = top + size - visible;
    else if (align === 'center') position = top - (visible - size) / 2;
    else if (top < position) position = top;
    else if (top + size > position + visible) position = top + size - visible;
    content.scrollTop = Math.max(0, position);
  }

  /** The root element. */
  export function nativeElement(): HTMLDivElement | undefined {
    return rootElement;
  }

  // ---- Derived look ----------------------------------------------------------------------------------------------

  const spinProps = $derived(typeof loading === 'object' ? loading : {});
  const spinning = $derived(typeof loading === 'object' ? loading.spinning !== false : Boolean(loading));
  const titleId = `${uid}-title`;
  const tableId = `${uid}-table`;
  /** The text that names the table, for the names of its Pagination. */
  const tableName = $derived(
    typeof tableAria['aria-label'] === 'string' ? tableAria['aria-label'] : typeof title === 'string' ? title : undefined
  );
  const labelledBy = $derived(
    title !== undefined && tableAria['aria-label'] === undefined && tableAria['aria-labelledby'] === undefined
      ? titleId
      : undefined
  );
  const emptyGiven = $derived(givenLocale?.emptyText !== undefined);
  const columnCount = $derived(Math.max(1, leaves.length));
  const headerRowCount = $derived(showHeader ? headerRows.length : 0);
  const paginationSize = $derived(sizeName === 'large' ? undefined : 'small');
  const tableWidth = $derived(
    scrollX === undefined ? undefined : scrollX === true ? 'auto' : cssLength(scrollX)
  );
  /** The attributes of the `<table>`, also of one drawn by the app. */
  const tableAttributes = $derived({
    ...tableAria,
    id: tableId,
    'aria-labelledby': (tableAria['aria-labelledby'] as string | undefined) ?? labelledBy,
    'aria-busy': spinning ? ('true' as const) : undefined,
    'aria-rowcount': windowed ? headerRowCount + items.length : undefined,
    style: styleText({
      'table-layout': layout,
      width: tableWidth ?? '',
      // Always written: a table inside an open row does not take those of the table around it.
      '--ads-table-sticky-top': `${pageSticky && !stickyShifted ? (stickyOptions!.offsetHeader ?? 0) : 0}px`,
      '--ads-table-head-shift': `${stickyShifted ? headShift : 0}px`,
      '--ads-table-head-height': `${headHeight}px`,
      // Written only when something covers the rows: a table inside an open row is under the header of the one around it.
      '--_covered-top': coveredTop > 0 ? `${coveredTop}px` : '',
      '--_covered-bottom': coveredBottom > 0 ? `${coveredBottom}px` : ''
    })
  });
  const contentStyle = $derived(
    styleText(
      scrollY !== undefined && `max-height: ${cssLength(scrollY)}`,
      styles?.content
    )
  );

  /** The props of the table's Pagination, without what the table itself decides. */
  function paginationProps(): Omit<NonNullable<typeof paging>, 'placement' | 'current' | 'pageSize' | 'defaultCurrent' | 'defaultPageSize' | 'onchange'> {
    const given: Record<string, unknown> = { ...paging };
    for (const name of ['placement', 'current', 'pageSize', 'defaultCurrent', 'defaultPageSize', 'onchange']) delete given[name];
    return given;
  }

  /**
   * The name of a Pagination of the table: the name of the table after the one of Pagination, so that every landmark of
   * the page has a name of its own; with two Paginations, their number too. Without either, Pagination's own name.
   */
  function paginationName(number: number): string | undefined {
    if (tableName === undefined && placements.length < 2) return undefined;
    const base = paging?.locale?.label ?? PAGINATION_LOCALE.label;
    const named = tableName === undefined ? base : `${base}: ${tableName}`;
    return placements.length > 1 ? `${named} ${number}` : named;
  }

  function partStyle(style: SemanticStyle | undefined, extra?: string | false): string | undefined {
    return styleText(extra || undefined, style);
  }
</script>

<!-- ======================================================================================================== -->

{#snippet titleContent(column: TableColumnType<T> | TableColumnGroupType<T>)}
  {@const own = column.title}
  {#if typeof own === 'function'}
    {@render own({ column, sortColumns, filters: filtersRecord })}
  {:else if headerCell}
    {@render headerCell({ column, title: own })}
  {:else if own !== undefined && own !== null}
    {own}
  {/if}
{/snippet}

{#snippet sorterIcon(leaf: LeafColumn<T>)}
  {@const order = orderOf(leaf)}
  {@const directions = leaf.column.sortDirections ?? sortDirections}
  <span class={classList('ads-table-column-sorter', leaf.column.sortIcon && 'ads-table-column-sorter-own')} aria-hidden="true">
    {#if leaf.column.sortIcon}
      {@render leaf.column.sortIcon({ sortOrder: order })}
    {:else}
      <span class="ads-table-column-sorter-inner">
        {#if directions.includes('ascend')}
          <span class={classList('ads-table-column-sorter-up', order === 'ascend' && 'ads-table-column-sorter-active')}
            ><CaretUpOutlined /></span
          >
        {/if}
        {#if directions.includes('descend')}
          <span class={classList('ads-table-column-sorter-down', order === 'descend' && 'ads-table-column-sorter-active')}
            ><CaretDownOutlined /></span
          >
        {/if}
      </span>
    {/if}
  </span>
{/snippet}

{#snippet sortButton(leaf: LeafColumn<T>)}
  {@const tip = tooltipOf(leaf)}
  {#snippet button()}
    <button
      type="button"
      class="ads-table-column-sorters"
      onclick={() => toggleSort(leaf)}
      onpointerdown={(event) => (touchedSort = event.pointerType === 'touch' ? leaf.key : undefined)}
      onfocusout={() => {
        if (touchedSort === leaf.key) touchedSort = undefined;
      }}
    >
      <span class="ads-table-column-title">{@render titleContent(leaf.column)}</span>
      {#if tip.on && tip.target === 'sorter-icon'}
        <Tooltip {...tip.props} title={nextSortHint(leaf)} bind:open={() => tipShown(leaf.key), (next) => showTip(leaf.key, next)}
          >{@render sorterIcon(leaf)}</Tooltip
        >
      {:else}
        {@render sorterIcon(leaf)}
      {/if}
    </button>
  {/snippet}
  {#if tip.on && tip.target === 'full-header'}
    <Tooltip {...tip.props} title={nextSortHint(leaf)} bind:open={() => tipShown(leaf.key), (next) => showTip(leaf.key, next)}
      >{@render button()}</Tooltip
    >
  {:else}
    {@render button()}
  {/if}
{/snippet}

{#snippet expandIcon(expanded: boolean, can: boolean, record: T | undefined, label: string, toggle: (event: Event) => void)}
  {#if components?.ExpandIcon}
    {@const Custom = components.ExpandIcon}
    <Custom {...{ expanded, expandable: can, record, label, onexpand: toggle } satisfies TableExpandIconProps<T>} />
  {:else if can}
    <button
      type="button"
      class={classList('ads-table-row-expand-icon', expanded ? 'ads-table-row-expand-icon-expanded' : 'ads-table-row-expand-icon-collapsed')}
      aria-label={label}
      aria-expanded={expanded}
      onclick={(event) => {
        event.stopPropagation();
        toggle(event);
      }}
    ></button>
  {:else}
    <span class="ads-table-row-expand-icon ads-table-row-expand-icon-spaced" aria-hidden="true"></span>
  {/if}
{/snippet}

{#snippet selectionHeader()}
  {@const titleProps = rowSelection?.getTitleCheckboxProps?.() ?? {}}
  {#snippet origin()}
    {#if !radio && !rowSelection?.hideSelectAll}
      <div class="ads-table-selection">
        <Checkbox
          class="ads-table-selection-box"
          aria-label={locale.selectAll}
          {...titleProps}
          bind:checked={() => allPageSelected, stay}
          indeterminate={somePageSelected}
          disabled={titleProps.disabled || changeablePage.length === 0}
          onchange={(on) => selectPage(on)}
        />
        {#if selectionItems.length > 0}
          <span class="ads-table-selection-extra">
            <Dropdown
              trigger={['click']}
              {container}
              menu={{
                items: selectionMenu,
                onclick: ({ key }) => runSelection(selectionItems[Number(key)])
              }}
            >
              <button type="button" class="ads-table-selection-down" disabled={selectionOff} aria-label={locale.selectionMenu}><DownOutlined /></button>
            </Dropdown>
          </span>
        {/if}
      </div>
    {/if}
  {/snippet}
  {@const columnTitle = rowSelection?.columnTitle}
  {#if typeof columnTitle === 'string'}
    {columnTitle}
  {:else if columnTitle}
    {@render columnTitle({ origin })}
  {:else if radio || rowSelection?.hideSelectAll}
    <!-- A header cell is never empty for a screen reader. -->
    <span class="ads-table-hidden">{locale.selectRow}</span>
  {:else}
    {@render origin()}
  {/if}
{/snippet}

{#snippet expandHeader()}
  {#snippet expandAll()}
    {@render expandIcon(allExpanded, expandablePage.length > 0, undefined, allExpanded ? locale.collapseAll : locale.expandAll, () =>
      toggleExpandAll()
    )}
  {/snippet}
  {@const columnTitle = expandable?.columnTitle}
  {#if typeof columnTitle === 'string'}
    {columnTitle}
  {:else if columnTitle}
    {@render columnTitle({ expandAll: expandable?.showExpandAll ? expandAll : undefined })}
  {:else if expandable?.showExpandAll}
    {@render expandAll()}
  {:else}
    <span class="ads-table-hidden">{locale.expand}</span>
  {/if}
{/snippet}

{#snippet headerCellContent(cell: HeaderCell<T>)}
  {@const node = cell.node}
  {#if node.kind === 'selection'}
    {@render selectionHeader()}
  {:else if node.kind === 'expand'}
    {@render expandHeader()}
  {:else if node.children}
    {@render titleContent(node.column)}
  {:else}
    {@const leaf = leaves[cell.first]}
    {@const column = node.column as TableColumnType<T>}
    {#if column.sorter || filterable(column)}
      <div class="ads-table-filter-column">
        {#if column.sorter}
          {@render sortButton(leaf)}
        {:else}
          <span class="ads-table-column-title">{@render titleContent(column)}</span>
        {/if}
        {#if filterable(column) && (column.filters || column.filterDropdown)}
          <FilterPanel
            {column}
            label={titleText(column)}
            applied={appliedOf(leaf)}
            {locale}
            {container}
            onapply={(values) => applyFilter(leaf, values)}
          />
        {/if}
      </div>
    {:else if column.ellipsis}
      <span class="ads-table-column-title">{@render titleContent(column)}</span>
    {:else}
      {@render titleContent(column)}
    {/if}
    {#if column.resizable}
      {@const width = currentWidth(leaf, cell.first)}
      <!-- A focusable separator is a control in WAI-ARIA (the window splitter pattern, A10). -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
      <span
        class={classList('ads-table-resize-handle', resizing === leaf.key && 'ads-table-resize-handle-active', cell.last === leaves.length - 1 && 'ads-table-resize-handle-last')}
        role="separator"
        aria-orientation="vertical"
        tabindex="0"
        aria-label={`${locale.resizeColumn}: ${titleText(column)}`}
        aria-valuenow={width}
        aria-valuemin={minOf(leaf)}
        aria-valuemax={Number.isFinite(maxOf(leaf)) ? maxOf(leaf) : undefined}
        onpointerdown={(event) => startResize(event, leaf, cell.first)}
        onkeydown={(event) => resizeKey(event, leaf, cell.first)}
        onclick={(event) => event.stopPropagation()}
      ></span>
    {/if}
  {/if}
{/snippet}

{#snippet part(
  Custom: unknown,
  tag: string,
  attributes: Record<string, unknown>,
  content: Snippet<[never]>,
  argument?: unknown
)}
  {@const draw = content as Snippet<[unknown]>}
  {#if Custom}
    {@const Given = Custom as import('svelte').Component<Record<string, unknown>>}
    <Given {...attributes}>{@render draw(argument)}</Given>
  {:else}
    <svelte:element this={tag} {...attributes}>{@render draw(argument)}</svelte:element>
  {/if}
{/snippet}

{#snippet bodyCellPart(target: { row: Row; leaf: LeafColumn<T>; index: number })}
  {@render bodyCellContent(target.row, target.leaf)}
{/snippet}

{#snippet header()}
  {#snippet headRows()}
    {#each headerRows as row, rowIndex (rowIndex)}
      {@const rowAttributes = onHeaderRow?.(row.map((cell) => cell.node.column as TableColumnType<T>), rowIndex) ?? {}}
      {#snippet headCells()}
        {#each row as cell (cell.node.key)}
          {@const node = cell.node}
          {@const column = node.column}
          {@const given = cell.given}
          {@const fixed = fixedCell(cell.first, cell.last)}
          {@const leafColumn = node.children ? undefined : (column as TableColumnType<T>)}
          {@const order = leafColumn?.sorter ? orderOf(leaves[cell.first]) : null}
          {@const sticky = scrollY !== undefined || pageSticky}
          {@const leaf = leaves[cell.first]}
          {@const minWidth = leafColumn && isDragged(leaf) ? draggedWidths[leaf.key] : leafColumn?.minWidth}
          {@render part(
            components?.header?.cell,
            'th',
            {
              ...cellAttributes(given),
              colspan: cell.colSpan > 1 ? cell.colSpan : undefined,
              rowspan: cell.rowSpan > 1 ? cell.rowSpan : undefined,
              scope: given.scope ?? (node.children || cell.colSpan > 1 ? 'colgroup' : 'col'),
              'aria-sort': order === 'ascend' ? 'ascending' : order === 'descend' ? 'descending' : given['aria-sort'],
              'data-leaf': node.children ? undefined : cell.first,
              class: classList(
                'ads-table-cell',
                fixed.class,
                node.kind === 'selection' && 'ads-table-selection-column',
                node.kind === 'expand' && 'ads-table-row-expand-icon-cell',
                leafColumn?.sorter && 'ads-table-column-has-sorters',
                order && 'ads-table-column-sort',
                leafColumn?.ellipsis && 'ads-table-cell-ellipsis',
                leafColumn?.resizable && 'ads-table-cell-resizable',
                sticky && 'ads-table-cell-sticky',
                alignClass(column),
                column.class,
                classNames?.header?.cell,
                given.class as string | undefined
              ),
              style: styleText(
                fixed.style,
                sticky && `top: calc(${headTops[rowIndex] ?? 0}px + var(--ads-table-sticky-top, 0px))`,
                minWidth !== undefined && `min-width: ${minWidth}px`,
                styles?.header?.cell,
                given.style as string | undefined
              ),
              onclick: (event: MouseEvent) => {
                (given.onclick as ((event: MouseEvent) => void) | undefined)?.(event);
                // A click on the padding of a sortable header sorts as the button does.
                if (leafColumn?.sorter && event.target === event.currentTarget) toggleSort(leaves[cell.first]);
              }
            },
            headerCellContent,
            cell
          )}
        {/each}
      {/snippet}
      {@render part(
        components?.header?.row,
        'tr',
        {
          ...rowAttributes,
          class: classList(classNames?.header?.row, rowAttributes.class as string | undefined),
          style: styleText(styles?.header?.row, rowAttributes.style as string | undefined)
        },
        headCells
      )}
    {/each}
  {/snippet}
  {@render part(
    components?.header?.wrapper,
    'thead',
    { class: classList('ads-table-thead', classNames?.header?.wrapper), style: partStyle(styles?.header?.wrapper) },
    headRows
  )}
{/snippet}

{#snippet bodyCellContent(row: Row, leaf: LeafColumn<T>)}
  {#if leaf.kind === 'selection'}
    {@const props = boxProps.get(row.key) ?? {}}
    {@const checked = checkState.checked.has(row.key)}
    {#snippet origin()}
      {#if radio}
        <Radio
          class="ads-table-selection-box"
          name={`${uid}-selection`}
          aria-label={locale.selectRow}
          {...props}
          {checked}
          onchange={(on, event) => on && selectRow(row, true, event)}
        />
      {:else}
        <Checkbox
          class="ads-table-selection-box"
          aria-label={locale.selectRow}
          {...props}
          bind:checked={() => checked, stay}
          indeterminate={checkState.half.has(row.key)}
          onchange={(on, event) => selectRow(row, on, event)}
        />
      {/if}
    {/snippet}
    {#if rowSelection?.renderCell}
      {@render rowSelection.renderCell({ checked, record: row.record, index: row.index, origin })}
    {:else}
      {@render origin()}
    {/if}
  {:else if leaf.kind === 'expand'}
    {@render expandIcon(row.expanded, row.expandable, row.record, row.expanded ? locale.collapse : locale.expand, () =>
      toggleExpand(row)
    )}
  {:else}
    {@const column = leaf.column}
    {@const value = valueAt(row.record, column.dataIndex)}
    {#if leaf.key === treeColumnKey}
      <span class="ads-table-row-indent" style:padding-inline-start={`${row.level * indentSize}px`}></span>
      {@render expandIcon(row.expanded, row.hasChildren, row.record, row.expanded ? locale.collapse : locale.expand, () =>
        toggleExpand(row)
      )}
    {/if}
    {#if column.render}
      {@render column.render({ value, record: row.record, index: row.index, column })}
    {:else if column.customRender}
      {column.customRender({ value, record: row.record, index: row.index, column }) ?? ''}
    {:else if bodyCell}
      {@render bodyCell({ value, record: row.record, index: row.index, column })}
    {:else if value !== undefined && value !== null}
      {String(value)}
    {/if}
  {/if}
{/snippet}

{#snippet bodyRow(row: Row, at: number | undefined)}
  {@const attributes = onRow?.(row.record, row.index) ?? {}}
  {@const selected = checkState.checked.has(row.key)}
  {#snippet cells()}
    {#each leaves as leaf, index (leaf.key)}
      {@const given = leaf.kind === 'selection' ? rowSelection?.onCell?.(row.record, row.index) : leaf.kind === 'data' ? leaf.column.onCell?.(row.record, row.index) : undefined}
      {@const colSpan = spanOf(given, 'colSpan')}
      {@const rowSpan = spanOf(given, 'rowSpan')}
      {#if colSpan !== 0 && rowSpan !== 0}
        {@const last = Math.min(leaves.length - 1, index + Math.max(1, colSpan ?? 1) - 1)}
        {@const fixed = fixedCell(index, last)}
        {@const ellipsis = leaf.kind === 'data' ? ellipsisOf(leaf.column) : { on: false, showTitle: false }}
        {@render part(
          components?.body?.cell,
          leaf.column.rowScope ? 'th' : 'td',
          {
            ...cellAttributes(given),
            colspan: colSpan !== undefined && colSpan > 1 ? colSpan : undefined,
            rowspan: rowSpan !== undefined && rowSpan > 1 ? rowSpan : undefined,
            scope: leaf.column.rowScope ?? given?.scope,
            'data-leaf': index,
            title: given?.title ?? (ellipsis.showTitle ? cellText(row, leaf) : undefined),
            class: classList(
              'ads-table-cell',
              fixed.class,
              leaf.kind === 'selection' && 'ads-table-selection-column',
              leaf.kind === 'expand' && 'ads-table-row-expand-icon-cell',
              leaf.kind === 'data' && orderOf(leaf) && 'ads-table-column-sort',
              ellipsis.on && 'ads-table-cell-ellipsis',
              leaf.key === treeColumnKey && 'ads-table-cell-with-append',
              alignClass(leaf.column),
              leaf.kind === 'data' && leaf.column.class,
              classNames?.body?.cell,
              given?.class as string | undefined
            ),
            style: styleText(
              fixed.style,
              leaf.kind === 'data' && leaf.column.minWidth !== undefined && `min-width: ${leaf.column.minWidth}px`,
              styles?.body?.cell,
              given?.style as string | undefined
            ),
            onclick: (event: MouseEvent) => {
              if (leaf.kind === 'selection') shiftHeld = event.shiftKey;
              (given?.onclick as ((event: MouseEvent) => void) | undefined)?.(event);
            }
          },
          bodyCellPart,
          { row, leaf, index }
        )}
      {/if}
    {/each}
  {/snippet}
  {@render part(
    components?.body?.row,
    'tr',
    {
      ...attributes,
      'data-row-key': String(row.key),
      'data-row-id': row.id,
      ...(at !== undefined ? { 'data-vlist-index': at, 'aria-rowindex': headerRowCount + at + 1, [watchRow]: view.watched } : {}),
      class: classList(
        'ads-table-row',
        `ads-table-row-level-${row.level}`,
        selected && 'ads-table-row-selected',
        typeof rowClassName === 'function' ? rowClassName(row.record, row.index, row.level) : rowClassName,
        classNames?.body?.row,
        attributes.class as string | undefined
      ),
      style: styleText(styles?.body?.row, attributes.style as string | undefined),
      onclick: (event: MouseEvent) => {
        (attributes.onclick as ((event: MouseEvent) => void) | undefined)?.(event);
        rowClick(event, row);
      }
    },
    cells
  )}
{/snippet}

{#snippet expandedRow(row: Row, at: number | undefined)}
  {@const extra =
    typeof expandable?.expandedRowClassName === 'function'
      ? expandable.expandedRowClassName(row.record, row.index, row.level)
      : expandable?.expandedRowClassName}
  <tr
    class={classList('ads-table-expanded-row', `ads-table-expanded-row-level-${row.level + 1}`, extra)}
    hidden={!row.expanded}
    data-row-id={`${row.id}${ID_SEPARATOR}expanded`}
    data-vlist-index={at}
    aria-rowindex={at !== undefined ? headerRowCount + at + 1 : undefined}
    {@attach at !== undefined ? view.watched : undefined}
  >
    <td class="ads-table-cell" colspan={columnCount}>
      <!-- Drawn only with an expandedRowRender. -->
      {@render expandable!.expandedRowRender!({ record: row.record, index: row.index, indent: row.level, expanded: row.expanded })}
    </td>
  </tr>
{/snippet}

{#snippet spacer(height: number)}
  <tr class="ads-table-virtual-space" aria-hidden="true">
    <td colspan={columnCount} style:height={`${height}px`}></td>
  </tr>
{/snippet}

{#snippet body()}
  {#snippet bodyRows()}
    {#if items.length === 0}
      <tr class="ads-table-placeholder">
        <td class="ads-table-cell" colspan={columnCount}>
          <!-- In the part of a wide table that is seen, wherever it is scrolled. -->
          <div
            class="ads-table-placeholder-content"
            style:max-width={emptyWidth === undefined ? undefined : `calc(${emptyWidth}px - 2 * var(--_cell-padding-inline))`}
          >
            {#if failed}
              <!-- An alert: the failure is said when it comes, wherever the focus is. -->
              <div class="ads-table-error" role="alert">
                {#if typeof error === 'string'}{error}{:else}{@render error!()}{/if}
              </div>
            {:else if emptyGiven}
              {#if typeof locale.emptyText === 'string'}{locale.emptyText}{:else}{@render locale.emptyText()}{/if}
            {:else if renderEmpty}
              {@render renderEmpty('Table')}
            {:else}
              <Empty image="simple" description={locale.emptyText as string} />
            {/if}
          </div>
        </td>
      </tr>
    {:else if windowed}
      {#each drawnItems as { item, at, before } (item.id)}
        {#if before > 0}{@render spacer(before)}{/if}
        {#if item.expandedContent}
          {@render expandedRow(item.row, at)}
        {:else}
          {@render bodyRow(item.row, at)}
        {/if}
      {/each}
      {#if view.drawn.after > 0}{@render spacer(view.drawn.after)}{/if}
    {:else}
      {#each items as item (item.id)}
        {#if item.expandedContent}
          {@render expandedRow(item.row, undefined)}
        {:else}
          {@render bodyRow(item.row, undefined)}
        {/if}
      {/each}
    {/if}
  {/snippet}
  {@render part(
    components?.body?.wrapper,
    'tbody',
    {
      class: classList('ads-table-tbody', classNames?.body?.wrapper),
      style: partStyle(styles?.body?.wrapper),
      onfocusin: trackFocus
    },
    bodyRows
  )}
{/snippet}

{#snippet tableElementSnippet()}
  {#snippet tableContent()}
    <colgroup>
      {#each leaves as leaf (leaf.key)}
        <col style:width={cssLength(widthOf(leaf))} />
      {/each}
    </colgroup>
    {#if showHeader}{@render header()}{/if}
    {#if topSummaries.length > 0}
      <tbody class="ads-table-summary">
        {#each topSummaries as entry (entry)}<TableSummaryTop content={entry.content} />{/each}
      </tbody>
    {/if}
    {@render body()}
    {#if summary}
      <tfoot class="ads-table-summary">{@render summary(pageData)}</tfoot>
    {/if}
  {/snippet}
  {#if components?.table}
    {@const Custom = components.table as import('svelte').Component<Record<string, unknown>>}
    <Custom {...tableAttributes}>{@render tableContent()}</Custom>
  {:else}
    <table bind:this={tableElement} {...tableAttributes}>{@render tableContent()}</table>
  {/if}
{/snippet}

{#snippet pager(placement: TablePaginationPlacement, number: number)}
  {@const align = placement.endsWith('Start') ? 'start' : placement.endsWith('Center') ? 'center' : 'end'}
  {@const given = paginationProps()}
  {@const named = given['aria-label'] ?? paginationName(number)}
  <Pagination
    size={paginationSize}
    {...given}
    aria-label={named}
    {align}
    {current}
    {pageSize}
    {total}
    class={classList('ads-table-pagination', `ads-table-pagination-${align}`, classNames?.pagination?.root, given.class)}
    classNames={{ root: undefined, item: classNames?.pagination?.item, ...given.classNames }}
    styles={{ root: styles?.pagination?.root, item: styles?.pagination?.item, ...given.styles }}
    onchange={(page, size, info) => changePage(page, size, info)}
  />
{/snippet}

<div
  {...rootRest}
  bind:this={rootElement}
  class={classList('ads-table-wrapper', customClass, classNames?.root)}
  style={styleText(customStyle, styles?.root)}
>
  <span hidden bind:this={markupHost}>{@render children?.()}</span>
  <Spin aria-label={locale.loading} {...spinProps} spinning={spinning}>
    {#each placements.filter((each) => each.startsWith('top')) as placement, index (placement)}
      {@render pager(placement, index + 1)}
    {/each}
    <div
      class={classList(
        'ads-table',
        `ads-table-${sizeName}`,
        bordered && 'ads-table-bordered',
        rowHoverable && 'ads-table-hoverable',
        hasFixed && 'ads-table-has-fix',
        pingStart && 'ads-table-ping-start',
        pingEnd && 'ads-table-ping-end',
        scrollY !== undefined && 'ads-table-fixed-header',
        title !== undefined && 'ads-table-has-title',
        footer !== undefined && 'ads-table-has-footer',
        !showHeader && 'ads-table-no-header',
        stickyShifted && 'ads-table-sticky-shifted',
        rtl && 'ads-table-rtl'
      )}
    >
      {#if title !== undefined}
        <div id={titleId} class={classList('ads-table-title', classNames?.title)} style={partStyle(styles?.title)}>
          {#if typeof title === 'string'}{title}{:else}{@render title(pageData)}{/if}
        </div>
      {/if}
      <div class={classList('ads-table-container', classNames?.section)} style={partStyle(styles?.section)}>
        <!-- A scroll area without a control inside is reached by Tab, named by the table (A1). -->
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div
          bind:this={contentElement}
          class={classList(
            'ads-table-content',
            scrollY !== undefined && 'ads-table-content-scroll-y',
            pageSticky && !stickyShifted && 'ads-table-content-visible',
            showStickyBar && 'ads-table-content-bar-hidden',
            classNames?.content
          )}
          style={contentStyle}
          tabindex={scrollable ? 0 : undefined}
          role={scrollable ? 'group' : undefined}
          aria-label={scrollable ? (tableAria['aria-label'] as string | undefined) : undefined}
          aria-labelledby={scrollable ? tableAttributes['aria-labelledby'] : undefined}
          onscroll={handleContentScroll}
          onfocusin={uncoverFocus}
          {@attach view.userInput}
        >
          {@render tableElementSnippet()}
        </div>
        {#if showStickyBar}
          <div
            bind:this={stickyBar}
            class="ads-table-sticky-scroll"
            style:bottom={`${stickyOptions?.offsetScroll ?? 0}px`}
            aria-hidden="true"
            onscroll={handleBarScroll}
          >
            <div style:width={`${scrollWidth}px`} style:height="1px"></div>
          </div>
        {/if}
      </div>
      {#if footer !== undefined}
        <div class={classList('ads-table-footer', classNames?.footer)} style={partStyle(styles?.footer)}>
          {#if typeof footer === 'string'}{footer}{:else}{@render footer(pageData)}{/if}
        </div>
      {/if}
    </div>
    {#each placements.filter((each) => each.startsWith('bottom')) as placement, index (placement)}
      {@render pager(placement, placements.filter((each) => each.startsWith('top')).length + index + 1)}
    {/each}
  </Spin>
</div>

<style>
  .ads-table-wrapper {
    max-width: 100%;
    min-width: 0;
  }

  .ads-table {
    position: relative;
    box-sizing: border-box;
    font-family: var(--ads-font-family);
    font-size: var(--ads-table-font-size);
    line-height: var(--ads-table-line-height);
    color: var(--ads-color-text);
    background: var(--ads-table-bg);
    border-radius: var(--ads-table-radius) var(--ads-table-radius) 0 0;
    --_cell-padding-block: var(--ads-table-cell-padding-block);
    --_cell-padding-inline: var(--ads-table-cell-padding-inline);
    /* Of the fixed columns. Written on every table, so that one inside an open row does not take those of the table around it. */
    --_shadow-side: 1;
    --_shadow-start: none;
    --_shadow-end: none;
  }

  .ads-table-medium {
    --_cell-padding-block: var(--ads-table-cell-padding-block-md);
    --_cell-padding-inline: var(--ads-table-cell-padding-inline-md);
  }

  .ads-table-small {
    --_cell-padding-block: var(--ads-table-cell-padding-block-sm);
    --_cell-padding-inline: var(--ads-table-cell-padding-inline-sm);
  }

  .ads-table-container {
    position: relative;
    border-radius: inherit;
  }

  .ads-table-content {
    position: relative;
    overflow-x: auto;
    border-radius: inherit;
  }

  .ads-table-content-scroll-y {
    overflow-y: auto;
  }

  /* A header that sticks to the page needs no scroll area between the table and the page. */
  .ads-table-content-visible {
    overflow: visible;
  }

  .ads-table-content-bar-hidden {
    scrollbar-width: none;
  }

  .ads-table-content-bar-hidden::-webkit-scrollbar {
    display: none;
  }

  .ads-table-sticky-scroll {
    position: sticky;
    z-index: 4;
    overflow-x: auto;
    overflow-y: hidden;
  }

  .ads-table-content > :global(table) {
    width: 100%;
    min-width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    text-align: start;
    border-radius: inherit;
  }

  .ads-table-title {
    padding: var(--_cell-padding-block) var(--_cell-padding-inline);
    overflow-wrap: anywhere;
    border-radius: var(--ads-table-radius) var(--ads-table-radius) 0 0;
  }

  .ads-table-has-title > .ads-table-container {
    border-start-start-radius: 0;
    border-start-end-radius: 0;
  }

  .ads-table-footer {
    padding: var(--_cell-padding-block) var(--_cell-padding-inline);
    color: var(--ads-color-text);
    overflow-wrap: anywhere;
    background: var(--ads-table-footer-bg);
    border-radius: 0 0 var(--ads-table-radius) var(--ads-table-radius);
  }

  /*
   * ---- Cells: also the parts drawn by the app (components, summary) ----
   * What a prop of one table does (`bordered`, `rowHoverable`, `title`, `sticky`) is told by the way from its root down to its
   * own cells: an open row may hold another table. `:where` keeps the weight of the selectors as it is without the way.
   */

  .ads-table :global(.ads-table-cell) {
    position: relative;
    box-sizing: border-box;
    padding: var(--_cell-padding-block) var(--_cell-padding-inline);
    overflow-wrap: break-word;
    border-bottom: var(--ads-border-width) solid var(--ads-table-border-color);
    text-align: start;
  }

  .ads-table :global(thead > tr > .ads-table-cell) {
    font-weight: var(--ads-table-header-font-weight);
    color: var(--ads-table-header-color);
    background: var(--ads-table-header-bg);
    transition: background-color var(--ads-motion-duration) ease;
  }

  /* The thin line between header cells of a table without borders. */
  .ads-table:not(.ads-table-bordered) > :global(:where(.ads-table-container) > :where(.ads-table-content) > :where(table) > thead > tr > .ads-table-cell:not(:last-child)::before) {
    position: absolute;
    top: 50%;
    inset-inline-end: 0;
    width: var(--ads-border-width);
    height: 1.6em;
    content: '';
    background: var(--ads-table-header-split-color);
    transform: translateY(-50%);
  }

  .ads-table :global(thead > tr:first-child > .ads-table-cell:first-child) {
    border-start-start-radius: var(--ads-table-radius);
  }

  .ads-table :global(thead > tr:first-child > .ads-table-cell:last-child) {
    border-start-end-radius: var(--ads-table-radius);
  }

  .ads-table-has-title > :global(:where(.ads-table-container) > :where(.ads-table-content) > :where(table) > thead > tr:first-child > .ads-table-cell:first-child),
  .ads-table-has-title > :global(:where(.ads-table-container) > :where(.ads-table-content) > :where(table) > thead > tr:first-child > .ads-table-cell:last-child) {
    border-radius: 0;
  }

  .ads-table :global(.ads-table-cell-align-center) {
    text-align: center;
  }

  .ads-table :global(.ads-table-cell-align-right) {
    text-align: end;
  }

  .ads-table :global(tbody > tr > .ads-table-cell) {
    background: var(--ads-table-bg);
    transition: background-color var(--ads-motion-duration) ease;
  }

  .ads-table-hoverable > :global(:where(.ads-table-container) > :where(.ads-table-content) > :where(table) > tbody > tr.ads-table-row:hover > .ads-table-cell) {
    background: var(--ads-table-row-hover-bg);
  }

  .ads-table :global(tbody > tr > .ads-table-cell.ads-table-column-sort) {
    background: var(--ads-table-body-sort-bg);
  }

  .ads-table :global(tbody > tr.ads-table-row-selected > .ads-table-cell) {
    background: var(--ads-table-row-selected-bg);
  }

  .ads-table-hoverable > :global(:where(.ads-table-container) > :where(.ads-table-content) > :where(table) > tbody > tr.ads-table-row-selected:hover > .ads-table-cell) {
    background: var(--ads-table-row-selected-hover-bg);
  }

  .ads-table :global(.ads-table-expanded-row > .ads-table-cell) {
    background: var(--ads-table-expanded-row-bg);
  }

  .ads-table :global(.ads-table-placeholder > .ads-table-cell) {
    color: var(--ads-empty-description-color);
    text-align: center;
  }

  .ads-table-placeholder-content {
    position: sticky;
    inset-inline-start: var(--_cell-padding-inline);
  }

  .ads-table-error {
    color: var(--ads-color-danger-text);
  }

  .ads-table-hoverable > :global(:where(.ads-table-container) > :where(.ads-table-content) > :where(table) > tbody > tr.ads-table-placeholder:hover > .ads-table-cell) {
    background: var(--ads-table-bg);
  }

  .ads-table :global(.ads-table-summary .ads-table-cell) {
    background: var(--ads-table-bg);
  }

  .ads-table-virtual-space > td {
    padding: 0;
    border: 0;
  }

  .ads-table :global(.ads-table-cell-ellipsis) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: keep-all;
  }

  /* A header cell cuts its title, not itself: the icons after the title and the resize handle on the edge stay whole. */
  .ads-table :global(thead > tr > .ads-table-cell-ellipsis) {
    overflow: visible;
  }

  .ads-table :global(thead > tr > .ads-table-cell-ellipsis .ads-table-column-title) {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ---- Borders ---- */

  .ads-table-bordered > .ads-table-container {
    border-inline-start: var(--ads-border-width) solid var(--ads-table-border-color);
    border-top: var(--ads-border-width) solid var(--ads-table-border-color);
  }

  .ads-table-bordered > :global(:where(.ads-table-container) > :where(.ads-table-content) > :where(table) > :where(*) > :where(tr) > .ads-table-cell) {
    border-inline-end: var(--ads-border-width) solid var(--ads-table-border-color);
  }

  .ads-table-bordered > .ads-table-title {
    border: var(--ads-border-width) solid var(--ads-table-border-color);
    border-bottom: 0;
  }

  .ads-table-bordered > .ads-table-footer {
    border: var(--ads-border-width) solid var(--ads-table-border-color);
    border-top: 0;
  }

  /* ---- A header that stays ---- */

  .ads-table :global(.ads-table-cell-sticky) {
    position: sticky;
    z-index: 2;
  }

  /* A row, or a control in a cell, that is brought into view does not stop under the header or a summary that stays. */
  :global(:where(.ads-table-tbody > tr, .ads-table-tbody > tr *)) {
    scroll-margin-block: var(--_covered-top, 0px) var(--_covered-bottom, 0px);
  }

  .ads-table-sticky-shifted > :global(:where(.ads-table-container) > :where(.ads-table-content) > :where(table) > thead > tr > .ads-table-cell) {
    z-index: 3;
    transform: translateY(var(--ads-table-head-shift, 0px));
  }

  .ads-table :global(.ads-table-summary-fixed-bottom) {
    position: sticky;
    bottom: var(--_summary-inset, 0px);
    z-index: 2;
  }

  .ads-table :global(.ads-table-summary-fixed-top) {
    position: sticky;
    top: calc(var(--ads-table-head-height, 0px) + var(--_summary-inset, 0px));
    z-index: 2;
  }

  /* ---- Fixed columns (T24) ---- */

  .ads-table :global(.ads-table-cell-fix) {
    position: sticky;
    z-index: 2;
  }

  .ads-table :global(thead .ads-table-cell-fix.ads-table-cell-sticky) {
    z-index: 3;
  }

  .ads-table :global(.ads-table-cell-fix-start-last::after),
  .ads-table :global(.ads-table-cell-fix-end-first::after) {
    position: absolute;
    top: 0;
    bottom: -1px;
    width: 30px;
    pointer-events: none;
    content: '';
    transition: box-shadow var(--ads-motion-duration);
  }

  .ads-table :global(.ads-table-cell-fix-start-last::after) {
    inset-inline-end: 0;
    box-shadow: var(--_shadow-start);
    transform: translateX(calc(var(--_shadow-side) * 100%));
  }

  .ads-table :global(.ads-table-cell-fix-end-first::after) {
    inset-inline-start: 0;
    box-shadow: var(--_shadow-end);
    transform: translateX(calc(var(--_shadow-side) * -100%));
  }

  .ads-table-rtl {
    --_shadow-side: -1;
  }

  .ads-table-ping-start {
    --_shadow-start: inset calc(var(--_shadow-side) * 10px) 0 8px -8px var(--ads-table-fixed-shadow);
  }

  .ads-table-ping-end {
    --_shadow-end: inset calc(var(--_shadow-side) * -10px) 0 8px -8px var(--ads-table-fixed-shadow);
  }

  /* ---- Sorting ---- */

  .ads-table-filter-column {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-width: 0;
  }

  .ads-table-filter-column > :global(:first-child) {
    flex: 1 1 auto;
    min-width: 0;
  }

  .ads-table-column-sorters {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-width: 0;
    padding: 0;
    margin: 0;
    font: inherit;
    color: inherit;
    text-align: inherit;
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: var(--ads-radius-sm, 4px);
  }

  .ads-table-column-sorters:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  .ads-table-column-title {
    flex: 1 1 auto;
    min-width: 0;
  }

  .ads-table-column-sorter {
    flex: none;
    margin-inline-start: 4px;
    color: var(--ads-table-sorter-color);
    font-size: 0;
    transition: color var(--ads-motion-duration);
  }

  .ads-table-column-sorter-own {
    font-size: var(--ads-table-sorter-size);
  }

  .ads-table-column-sorter-inner {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
  }

  .ads-table-column-sorter-up,
  .ads-table-column-sorter-down {
    display: inline-flex;
    font-size: var(--ads-table-sorter-size);
    line-height: 1;
  }

  .ads-table-column-sorter-up + .ads-table-column-sorter-down {
    margin-top: -0.3em;
  }

  .ads-table-column-sorter-active {
    color: var(--ads-color-primary);
  }

  .ads-table :global(thead > tr > .ads-table-column-has-sorters) {
    cursor: pointer;
  }

  .ads-table :global(thead > tr > .ads-table-column-has-sorters:hover) {
    background: var(--ads-table-header-sort-hover-bg);
  }

  .ads-table :global(thead > tr > .ads-table-column-sort) {
    background: var(--ads-table-header-sort-active-bg);
  }

  /* ---- Filter trigger ---- */

  .ads-table :global(.ads-table-filter-trigger) {
    position: relative;
    display: flex;
    flex: none;
    align-items: center;
    align-self: stretch;
    padding: 0 4px;
    margin-block: -4px;
    margin-inline: 4px calc(-1 * var(--_cell-padding-inline) / 2);
    font-size: var(--ads-table-filter-icon-size);
    color: var(--ads-table-sorter-color);
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: var(--ads-radius-sm, 4px);
    transition: all var(--ads-motion-duration);
  }

  .ads-table :global(.ads-table-filter-trigger:hover) {
    color: var(--ads-color-text-secondary);
    background: var(--ads-table-filter-hover-bg);
  }

  .ads-table :global(.ads-table-filter-trigger-active) {
    color: var(--ads-color-primary);
  }

  .ads-table :global(.ads-table-filter-trigger:focus-visible) {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: -2px;
  }

  /* ---- Selection ---- */

  .ads-table :global(.ads-table-selection-column) {
    padding-inline: var(--ads-table-selection-padding-inline);
    text-align: center;
  }

  /*
   * The box stands at the top of the line, not on its baseline: the row keeps the height of a row of text. Its own line is the
   * one of the table, so the box is in the middle of it whatever the size of the text.
   */
  .ads-table :global(.ads-table-selection-box) {
    --ads-checkbox-font-size: var(--ads-table-font-size);
    --ads-checkbox-line-height: var(--ads-table-line-height);
    --ads-radio-font-size: var(--ads-table-font-size);
    --ads-radio-line-height: var(--ads-table-line-height);

    vertical-align: top;
  }

  .ads-table-selection {
    position: relative;
    display: inline-flex;
    align-items: center;
    vertical-align: top;
  }

  .ads-table-selection-extra {
    position: absolute;
    z-index: 1;
    top: 50%;
    inset-inline-start: 100%;
    display: flex;
    transform: translateY(-50%);
  }

  .ads-table-selection-down {
    display: inline-flex;
    align-items: center;
    padding: 0 2px;
    margin-inline-start: 2px;
    font-size: 10px;
    color: var(--ads-color-text-tertiary);
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: var(--ads-radius-sm, 4px);
  }

  .ads-table-selection-down:disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-table-selection-down:not(:disabled):hover {
    color: var(--ads-color-text-secondary);
  }

  .ads-table-selection-down:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
  }

  /* ---- Expansion ---- */

  .ads-table :global(.ads-table-row-expand-icon-cell) {
    text-align: center;
  }

  .ads-table-row-expand-icon {
    position: relative;
    box-sizing: border-box;
    display: inline-flex;
    width: var(--ads-table-expand-icon-size);
    height: var(--ads-table-expand-icon-size);
    padding: 0;
    margin: 0;
    vertical-align: -3px;
    color: inherit;
    cursor: pointer;
    background: var(--ads-table-bg);
    border: var(--ads-border-width) solid var(--ads-table-border-color);
    border-radius: var(--ads-radius-sm, 4px);
    transition: all var(--ads-motion-duration);
  }

  .ads-table-row-expand-icon:hover,
  .ads-table-row-expand-icon:focus-visible {
    border-color: currentColor;
  }

  .ads-table-row-expand-icon:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 1px;
  }

  .ads-table-row-expand-icon::before,
  .ads-table-row-expand-icon::after {
    position: absolute;
    content: '';
    background: currentColor;
    transition: transform var(--ads-motion-duration) ease-out;
  }

  .ads-table-row-expand-icon::before {
    top: calc(50% - 0.5px);
    inset-inline: 3px;
    height: 1px;
  }

  .ads-table-row-expand-icon::after {
    inset-block: 3px;
    inset-inline-start: calc(50% - 0.5px);
    width: 1px;
    transform: rotate(90deg);
  }

  .ads-table-row-expand-icon-collapsed::before {
    transform: rotate(-180deg);
  }

  .ads-table-row-expand-icon-collapsed::after {
    transform: rotate(0deg);
  }

  .ads-table-row-expand-icon-spaced {
    visibility: hidden;
    border: 0;
  }

  .ads-table-row-expand-icon-spaced::before,
  .ads-table-row-expand-icon-spaced::after {
    display: none;
  }

  .ads-table :global(.ads-table-cell-with-append .ads-table-row-expand-icon) {
    margin-inline-end: 8px;
  }

  .ads-table-row-indent {
    display: inline-block;
    height: 1px;
  }

  /* ---- Resizing ---- */

  .ads-table-resize-handle {
    position: absolute;
    top: 0;
    bottom: 0;
    inset-inline-end: -5px;
    z-index: 1;
    width: 10px;
    cursor: col-resize;
    touch-action: none;
  }

  .ads-table-resize-handle::after {
    position: absolute;
    top: 25%;
    bottom: 25%;
    inset-inline-start: 4px;
    width: 2px;
    content: '';
    background: transparent;
    border-radius: 1px;
    transition: background-color var(--ads-motion-duration);
  }

  /*
   * Of the last column it stays in the cell: past the edge it would give the table something to scroll. In a header that stays
   * and in a fixed column too: the next cell would cover the part past the edge. It takes no more than the padding, so it is
   * not over the icon of the filter.
   */
  .ads-table-resize-handle-last,
  :global(:is(.ads-table-cell-sticky, .ads-table-cell-fix)) > .ads-table-resize-handle {
    inset-inline-end: 0;
    width: min(10px, var(--_cell-padding-inline));
  }

  .ads-table-resize-handle-last::after,
  :global(:is(.ads-table-cell-sticky, .ads-table-cell-fix)) > .ads-table-resize-handle::after {
    inset-inline-start: auto;
    inset-inline-end: 0;
  }

  .ads-table-resize-handle:hover::after,
  .ads-table-resize-handle-active::after,
  .ads-table-resize-handle:focus-visible::after {
    background: var(--ads-color-primary);
  }

  .ads-table-resize-handle:focus-visible {
    outline: none;
  }

  /* Read by a screen reader, not shown. */
  .ads-table-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  .ads-table-content:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    /* Around the area: the cells that stay would lie over a ring inside it. */
    outline-offset: 0;
  }

  /* ---- Pagination ---- */

  .ads-table-wrapper :global(.ads-table-pagination) {
    margin: var(--ads-table-pagination-margin) 0;
  }

  /* ---- Forced colors: states that are shown by a fill keep a mark ---- */

  @media (forced-colors: active) {
    .ads-table :global(tbody > tr.ads-table-row-selected > .ads-table-cell),
    .ads-table-hoverable > :global(:where(.ads-table-container) > :where(.ads-table-content) > :where(table) > tbody > tr.ads-table-row-selected:hover > .ads-table-cell) {
      background: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    /* A link and our text keep a color of their own there, which is lost on the fill; buttons and tags have a fill of their own. As
       the browser does with its colors here, these win over a `style` of the link too. */
    .ads-table :global(tbody > tr.ads-table-row-selected > .ads-table-cell a:not(.ads-btn, .ads-tag)),
    .ads-table :global(tbody > tr.ads-table-row-selected > .ads-table-cell a:not(.ads-btn, .ads-tag) :not([class*='ads-'])),
    .ads-table :global(tbody > tr.ads-table-row-selected > .ads-table-cell :is(.ads-btn-link, .ads-btn-text, .ads-typography)),
    .ads-table :global(tbody > tr.ads-table-row-selected > .ads-table-cell .ads-typography :is(code, kbd, mark, .ads-typography-action)) {
      background-color: Highlight !important;
      color: HighlightText !important;
    }

    .ads-table-column-sorter-active {
      color: Highlight;
      forced-color-adjust: none;
    }

    .ads-table :global(.ads-table-filter-trigger-active) {
      color: Highlight;
      forced-color-adjust: none;
    }

    /* At rest it paints nothing, not the canvas either: that would cut the border under it. */
    .ads-table-resize-handle::after {
      forced-color-adjust: none;
    }

    .ads-table-resize-handle:hover::after,
    .ads-table-resize-handle-active::after,
    .ads-table-resize-handle:focus-visible::after {
      background: Highlight;
    }

    .ads-table-row-expand-icon::before,
    .ads-table-row-expand-icon::after {
      background: ButtonText;
      forced-color-adjust: none;
    }
  }
</style>
