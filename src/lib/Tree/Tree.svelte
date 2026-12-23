<script lang="ts">
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { pick } from '../internal/config/merge.js';
  import { onDestroy, tick, untrack } from 'svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { slide } from 'svelte/transition';
  import CaretDownFilled from '../Icon/icons/CaretDownFilled.svelte';
  import FileOutlined from '../Icon/icons/FileOutlined.svelte';
  import HolderOutlined from '../Icon/icons/HolderOutlined.svelte';
  import LoadingOutlined from '../Icon/icons/LoadingOutlined.svelte';
  import MinusSquareOutlined from '../Icon/icons/MinusSquareOutlined.svelte';
  import PlusSquareOutlined from '../Icon/icons/PlusSquareOutlined.svelte';
  import { motionAllowed } from '../internal/anim/motion.js';
  import CheckboxBox from '../internal/checkbox-box/CheckboxBox.svelte';
  import { isProduction } from '../internal/env.js';
  import { createMarkupRegistry } from '../internal/markup/registry.svelte.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { completeChecked, orderedKeys, toggleChecked, type CheckState } from '../internal/tree-core/check.js';
  import {
    buildModel,
    isWithin,
    pathTo,
    sameKeys,
    visibleNodes,
    withParents,
    type TreeEntity,
    type TreeKey,
    type TreeSource
  } from '../internal/tree-core/model.js';
  import {
    canReceive,
    dropRelative,
    keyboardDrop,
    rowsBetween,
    typeaheadIndex,
    type DropRelative
  } from '../internal/tree-core/move.js';
  import VirtualList from '../internal/vlist/VirtualList.svelte';
  import { setTreeRegistry, type TreeNodeEntry } from './context.js';
  import type {
    TreeExpandAction,
    TreeNodeData,
    TreeNodeInfo,
    TreeProps,
    TreeScrollOptions,
    TreeTitle
  } from './types.js';

  /** A row with the gap under it, and how many rows PageUp and PageDown go by without a `height`. */
  const ROW_HEIGHT = 28;
  const PAGE_ROWS = 10;
  /** How long the pointer stays over a closed node before it opens, and the typed characters are kept. */
  /**
   * Focus moved by a key shows its ring. Firefox would not show it when the node before was reached by the pointer; an
   * engine that does not know the option decides as it always does.
   */
  const BY_KEY = { focusVisible: true } as FocusOptions;
  const OPEN_DELAY = 800;
  const TYPING_PAUSE = 500;
  /** How long a branch takes to grow or shrink (E4). */
  const BRANCH_DURATION = 200;

  interface Source extends TreeSource {
    children?: Source[];
    title: TreeTitle;
    data: TreeNodeData;
    selectable?: boolean;
    isLeaf?: boolean;
    icon?: TreeNodeData['icon'];
    switcherIcon?: TreeNodeData['switcherIcon'];
    class?: string;
    style?: string;
  }
  type Entity = TreeEntity<Source>;

  let {
    treeData = [],
    fieldNames = undefined,
    expandedKeys = $bindable(),
    selectedKeys = $bindable([]),
    checkedKeys = $bindable([]),
    loadedKeys = $bindable([]),
    defaultExpandAll = false,
    defaultExpandParent = true,
    autoExpandParent = false,
    selectable = true,
    multiple = false,
    checkable = false,
    checkStrictly = false,
    disabled = false,
    blockNode = false,
    showLine = false,
    showIcon = false,
    icon = undefined,
    switcherIcon = undefined,
    switcherLoadingIcon = undefined,
    titleRender = undefined,
    loadData = undefined,
    filterTreeNode = undefined,
    height = undefined,
    virtual: virtualProp = undefined,
    scrollWidth = undefined,
    draggable = false,
    allowDrop = undefined,
    children = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    onexpand = undefined,
    onselect = undefined,
    oncheck = undefined,
    onload = undefined,
    ondoubleclick = undefined,
    onrightclick = undefined,
    ondragstart = undefined,
    ondragenter = undefined,
    ondragover = undefined,
    ondragleave = undefined,
    ondragend = undefined,
    ondrop = undefined,
    directory = undefined,
    'aria-label': ariaLabel = undefined,
    'aria-labelledby': ariaLabelledby = undefined,
    ...rest
  }: TreeProps & {
    /** Set by `DirectoryTree` only: a click on a title also opens folders, and several are selected as in a file manager. */
    directory?: { expandAction: TreeExpandAction };
  } = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The look of the `tree` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.tree as PresetLook | undefined);
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  // `virtual: false` of a provider turns the virtual list off (React semantics: only `false` acts).
  const virtual = $derived(pick(virtualProp, config.current.virtual === false ? false : undefined, true));

  let root: HTMLDivElement | undefined = $state();
  let registryElement: HTMLElement | undefined = $state();
  let list: VirtualList<Entity> | undefined = $state();

  // ---- The nodes -------------------------------------------------------------------------------------------

  const registry = createMarkupRegistry<TreeNodeEntry>();
  setTreeRegistry(registry);

  $effect(() => {
    if (registryElement) return registry.watch(registryElement);
  });

  function fromData(items: readonly object[], pos: string): Source[] {
    const keyName = fieldNames?.key ?? 'key';
    const titleName = fieldNames?.title ?? 'title';
    const childrenName = fieldNames?.children ?? 'children';
    return items.map((item, index) => {
      const data = item as TreeNodeData;
      const at = `${pos}-${index}`;
      const inner = data[childrenName] as readonly object[] | undefined;
      return {
        key: (data[keyName] as TreeKey | undefined) ?? at,
        title: (data[titleName] as TreeTitle | undefined) ?? '---',
        children: inner && fromData(inner, at),
        data,
        disabled: data.disabled,
        disableCheckbox: data.disableCheckbox,
        checkable: data.checkable,
        selectable: data.selectable,
        isLeaf: data.isLeaf,
        icon: data.icon,
        switcherIcon: data.switcherIcon,
        class: data.class,
        style: data.style
      };
    });
  }

  function fromMarkup(entries: readonly TreeNodeEntry[]): Source[] {
    const roots: Source[] = [];
    const made = new WeakMap<TreeNodeEntry, Source[]>();
    // In the order of the markup a node stands before the nodes written inside it.
    for (const entry of entries) {
      const props = entry.props();
      const inner: Source[] = [];
      made.set(entry, inner);
      const siblings = entry.parent ? made.get(entry.parent) : roots;
      siblings?.push({
        ...props,
        title: props.title ?? '---',
        data: props as unknown as TreeNodeData,
        children: inner
      });
    }
    return roots;
  }

  const hasData = $derived(treeData.length > 0);
  const model = $derived(buildModel(hasData ? fromData(treeData, '0') : fromMarkup(registry.entries())));

  if (!isProduction()) {
    let warnedKeys = false;
    let warnedMarkup = false;
    $effect(() => {
      if (model.repeated.length > 0 && !warnedKeys) {
        warnedKeys = true;
        console.warn(`Tree: more than one node has the key ${String(model.repeated[0])}; keys must be unique.`);
      }
      if (hasData && children && !warnedMarkup) {
        warnedMarkup = true;
        console.warn('Tree: `treeData` and `TreeNode` markup are both given; the markup is ignored.');
      }
    });
  }

  const loadedSet = $derived(new Set(loadedKeys));
  const loadingSet = new SvelteSet<TreeKey>();

  function isLeafNode(entity: Entity): boolean {
    const { isLeaf } = entity.source;
    if (isLeaf !== undefined) return isLeaf;
    if (entity.children.length > 0) return false;
    return !loadData || loadedSet.has(entity.key);
  }

  // ---- What is open ----------------------------------------------------------------------------------------

  // The keys given by the application or by the last action of the user, completed by the parents when asked. `seen` is a
  // copy of the prop as it was last looked at, which tells a change from outside.
  let started = false;
  let seen: TreeKey[] | undefined;
  let opened: TreeKey[] = [];

  const openKeys = $derived.by(() => {
    const given = expandedKeys;
    const copy = given && [...given];
    const index = model;
    if (!started) {
      started = true;
      seen = copy;
      const first =
        copy ??
        (defaultExpandAll ? index.all.filter((entity) => entity.children.length > 0).map((entity) => entity.key) : []);
      opened = defaultExpandParent ? withParents(index, first) : first;
    } else if (copy && !(seen && sameKeys(copy, seen))) {
      seen = copy;
      opened = untrack(() => autoExpandParent) ? withParents(index, copy) : copy;
    }
    return opened;
  });

  const expandedSet = $derived(
    new Set(openKeys.filter((key) => model.byKey.get(key)?.source.isLeaf !== true))
  );
  const rows = $derived(visibleNodes(model.roots, expandedSet));
  const rowKeys = $derived(new Set(rows.map((entity) => entity.key)));

  function commitOpen(next: TreeKey[]): void {
    opened = next;
    seen = [...next];
    expandedKeys = next;
  }

  // ---- What is selected and checked ------------------------------------------------------------------------

  const selectedSet = $derived(new Set(selectedKeys));
  const givenChecked = $derived(Array.isArray(checkedKeys) ? checkedKeys : checkedKeys.checked);
  const givenHalf = $derived(Array.isArray(checkedKeys) ? [] : (checkedKeys.halfChecked ?? []));

  const checkState = $derived.by((): CheckState => {
    if (!checkable) return { checked: new Set(), half: new Set() };
    if (checkStrictly) return { checked: new Set(givenChecked), half: new Set(givenHalf) };
    return completeChecked(model, givenChecked);
  });

  const nodeDisabled = (entity: Entity) => disabled || Boolean(entity.source.disabled);
  const nodeSelectable = (entity: Entity) => selectable && entity.source.selectable !== false;
  const nodeCheckable = (entity: Entity) => checkable && entity.source.checkable !== false;

  function infoOf(entity: Entity): TreeNodeInfo {
    const { key } = entity;
    const isLeaf = isLeafNode(entity);
    return {
      key,
      title: entity.source.title,
      data: entity.source.data,
      level: entity.level,
      pos: entity.pos,
      expanded: !isLeaf && expandedSet.has(key),
      selected: selectedSet.has(key),
      checked: checkState.checked.has(key),
      halfChecked: checkState.half.has(key),
      loading: loadingSet.has(key),
      loaded: loadedSet.has(key),
      disabled: nodeDisabled(entity),
      isLeaf
    };
  }

  const dataOf = (keys: ReadonlySet<TreeKey>) =>
    model.all.filter((entity) => keys.has(entity.key)).map((entity) => entity.source.data);

  // ---- Opening, selecting, checking ------------------------------------------------------------------------

  /**
   * The places of the rows of the branch the user is opening or closing. Only they move: a row that comes or goes because
   * the view scrolled or the data changed does not.
   */
  let moving: ReadonlySet<string> = new Set<string>();

  function branch(node: HTMLElement) {
    // Not in a virtual tree: the list counts the new rows at their full height at once and would leave a blank part of the
    // view while they grow. `data-pos` is read from the element: a row that is leaving is not told about the data any more.
    const moves = !(virtual && height) && moving.has(node.dataset.pos!) && motionAllowed();
    return moves ? slide(node, { duration: BRANCH_DURATION }) : { duration: 0 };
  }

  function move(entity: Entity): void {
    // The rows under the node as they stand when it is open.
    moving = new Set(visibleNodes(entity.children, expandedSet).map((node) => node.pos));
    void tick().then(() => (moving = new Set<string>()));
  }

  function toggleExpand(entity: Entity): void {
    if (isLeafNode(entity)) return;
    const opening = !expandedSet.has(entity.key);
    move(entity);
    const next = opening ? [...openKeys, entity.key] : openKeys.filter((key) => key !== entity.key);
    // The Tab stop does not stay on a node that goes out of sight.
    if (!opening && focusKey !== undefined && focusKey !== entity.key) {
      if (pathTo(model, focusKey).includes(entity)) focusKey = entity.key;
    }
    commitOpen(next);
    onexpand?.(next, { expanded: opening, node: infoOf(entity) });
  }

  /** The node the next range starts at: the last one selected without Shift. */
  let anchor: TreeKey | undefined;

  function commitSelected(next: TreeKey[], entity: Entity, event: Event): void {
    selectedKeys = next;
    const set = new Set(next);
    onselect?.(next, {
      selected: set.has(entity.key),
      node: { ...infoOf(entity), selected: set.has(entity.key) },
      selectedNodes: dataOf(set),
      event
    });
  }

  const toggled = (key: TreeKey) =>
    selectedSet.has(key) ? selectedKeys.filter((selected) => selected !== key) : [...selectedKeys, key];

  /** The keys of the rows from the anchor to `entity` that can be selected (D4, K11). */
  function rangeTo(entity: Entity): TreeKey[] {
    const from = (anchor !== undefined && model.byKey.get(anchor)) || entity;
    return rowsBetween(rows, from, entity)
      .filter((row) => nodeSelectable(row) && !nodeDisabled(row))
      .map((row) => row.key);
  }

  function selectNode(entity: Entity, event: MouseEvent | KeyboardEvent): void {
    if (nodeDisabled(entity)) return;
    if (!nodeSelectable(entity)) {
      toggleCheck(entity, event);
      return;
    }
    const { key } = entity;
    if (directory && multiple) {
      if (event.shiftKey) {
        commitSelected(rangeTo(entity), entity, event);
        return;
      }
      anchor = key;
      commitSelected(event.ctrlKey || event.metaKey ? toggled(key) : [key], entity, event);
      return;
    }
    anchor = key;
    if (multiple) commitSelected(toggled(key), entity, event);
    else commitSelected(selectedSet.has(key) ? [] : [key], entity, event);
  }

  function toggleCheck(entity: Entity, event: Event): void {
    if (!nodeCheckable(entity) || nodeDisabled(entity) || entity.source.disableCheckbox) return;
    const { key } = entity;
    const on = !checkState.checked.has(key);
    let checked: Set<TreeKey>;
    let half: TreeKey[];
    if (checkStrictly) {
      const keys = on ? [...givenChecked, key] : givenChecked.filter((other) => other !== key);
      half = givenHalf;
      checked = new Set(keys);
      checkedKeys = { checked: keys, halfChecked: half };
    } else {
      const done = completeChecked(model, toggleChecked(checkState.checked, entity, on));
      const keys = orderedKeys(model, done.checked, givenChecked);
      half = orderedKeys(model, done.half, []);
      checked = done.checked;
      checkedKeys = keys;
    }
    oncheck?.(checkedKeys, {
      checked: on,
      node: { ...infoOf(entity), checked: on },
      checkedNodes: dataOf(checked),
      halfCheckedKeys: half,
      event
    });
  }

  /** A click on a title, and Enter in a `DirectoryTree`. */
  function activateTitle(entity: Entity, event: MouseEvent | KeyboardEvent): void {
    selectNode(entity, event);
    const modified = event.shiftKey || event.ctrlKey || event.metaKey;
    if (directory?.expandAction === 'click' && !modified && !nodeDisabled(entity)) toggleExpand(entity);
  }

  // ---- Loading ---------------------------------------------------------------------------------------------

  let destroyed = false;
  let openTimer: ReturnType<typeof setTimeout> | undefined;
  let typingTimer: ReturnType<typeof setTimeout> | undefined;
  onDestroy(() => {
    destroyed = true;
    clearTimeout(openTimer);
    clearTimeout(typingTimer);
  });

  function load(entity: Entity): void {
    const { key } = entity;
    loadingSet.add(key);
    // In a microtask, so that a loader that throws at once is a rejected one.
    void Promise.resolve()
      .then(() => loadData!(infoOf(entity)))
      .then(
        () => {
          if (destroyed) return;
          loadingSet.delete(key);
          const next = [...loadedKeys, key];
          loadedKeys = next;
          onload?.(next, { node: infoOf(model.byKey.get(key) ?? entity) });
        },
        () => {
          if (destroyed) return;
          loadingSet.delete(key);
          // Closed again: opening it is the next try (L3).
          commitOpen(openKeys.filter((other) => other !== key));
        }
      );
  }

  // Every open node without children is loaded, however it was opened.
  $effect(() => {
    if (!loadData) return;
    const wanted = rows.filter(
      (entity) =>
        expandedSet.has(entity.key) &&
        entity.children.length === 0 &&
        !loadedSet.has(entity.key) &&
        !loadingSet.has(entity.key)
    );
    untrack(() => wanted.forEach(load));
  });

  // ---- Focus -----------------------------------------------------------------------------------------------

  /** The node focused last. */
  let focusKey: TreeKey | undefined = $state();

  const tabKey = $derived.by(() => {
    if (focusKey !== undefined && rowKeys.has(focusKey)) return focusKey;
    return (rows.find((entity) => selectedSet.has(entity.key)) ?? rows[0])?.key;
  });

  function rowElement(key: TreeKey): HTMLElement | undefined {
    const pos = model.byKey.get(key)?.pos;
    // A tree inside a title has rows of its own.
    return Array.from(root?.querySelectorAll<HTMLElement>(`[data-pos="${pos}"]`) ?? []).find(
      (element) => element.closest('.ads-tree') === root
    );
  }

  async function focusNode(key: TreeKey, options?: FocusOptions): Promise<void> {
    focusKey = key;
    list?.scrollTo({ key });
    await tick();
    rowElement(key)?.focus(options);
  }

  // A row that the new data or a move puts elsewhere in the page loses the focus; it gets it back.
  let focusedBefore: TreeKey | undefined;
  $effect.pre(() => {
    // This kind of effect first runs before the markup of the component: the rows are not asked for until there is a page,
    // or the `TreeNode`s would not be registered yet.
    if (!root) return;
    void rows;
    // The page still shows the old rows here: only the element itself is asked, not the place of a key.
    focusedBefore = untrack(() => {
      const active = document.activeElement;
      const own = active?.getAttribute('role') === 'treeitem' && active.closest('.ads-tree') === root;
      return own ? focusKey : undefined;
    });
  });
  $effect(() => {
    void rows;
    untrack(() => {
      const key = focusedBefore;
      focusedBefore = undefined;
      if (key !== undefined && (!document.activeElement || document.activeElement === document.body)) {
        rowElement(key)?.focus({ preventScroll: true });
      }
    });
  });

  // ---- Keyboard --------------------------------------------------------------------------------------------

  let typed = '';

  function textOf(entity: Entity): string {
    const { title } = entity.source;
    if (typeof title !== 'function') return String(title);
    // A title that is a snippet has a text only where it is drawn.
    return rowElement(entity.key)?.querySelector('.ads-tree-title')?.textContent?.trim() ?? '';
  }

  function typeahead(entity: Entity, character: string): void {
    clearTimeout(typingTimer);
    typed += character;
    typingTimer = setTimeout(() => (typed = ''), TYPING_PAUSE);
    const index = typeaheadIndex(rows.map(textOf), rows.indexOf(entity), typed);
    if (index >= 0) void focusNode(rows[index].key, BY_KEY);
  }

  function expandSiblings(entity: Entity): void {
    const siblings = entity.parent?.children ?? model.roots;
    const closed = siblings.filter((node) => !isLeafNode(node) && !expandedSet.has(node.key)).map((node) => node.key);
    if (closed.length === 0) return;
    const next = [...openKeys, ...closed];
    commitOpen(next);
    onexpand?.(next, { expanded: true, node: infoOf(entity) });
  }

  function selectAll(entity: Entity, event: KeyboardEvent): void {
    const all = rows.filter((row) => nodeSelectable(row) && !nodeDisabled(row)).map((row) => row.key);
    if (all.length === 0) return;
    commitSelected(all.every((key) => selectedSet.has(key)) ? [] : all, entity, event);
  }

  /** Enter (K6). */
  function activate(entity: Entity, event: KeyboardEvent): void {
    if (directory) activateTitle(entity, event);
    else if (nodeSelectable(entity) && !nodeDisabled(entity)) selectNode(entity, event);
    else toggleExpand(entity);
  }

  const ARROW_WAYS = { ArrowUp: 'up', ArrowDown: 'down' } as const;

  function handleKeydown(event: KeyboardEvent, entity: Entity): void {
    // Keys pressed in a control inside a title are the control's (A8).
    if (event.target !== event.currentTarget || event.defaultPrevented || event.isComposing) return;
    const rtl = getComputedStyle(event.currentTarget as Element).direction === 'rtl';
    const inward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const outward = rtl ? 'ArrowRight' : 'ArrowLeft';
    const modified = event.ctrlKey || event.metaKey;
    const index = rows.indexOf(entity);
    const go = (to: number) => void focusNode(rows[Math.min(rows.length - 1, Math.max(0, to))].key, BY_KEY);

    if (event.altKey) {
      const way =
        ARROW_WAYS[event.key as 'ArrowUp'] ?? (event.key === inward ? 'in' : event.key === outward ? 'out' : undefined);
      if (way && !modified && canDrag(entity)) {
        // Also when there is nowhere to go: Alt+Left would leave the page.
        event.preventDefault();
        void moveByKeys(entity, way, event);
      }
      return;
    }

    const page = height ? Math.max(1, Math.floor(height / ROW_HEIGHT)) : PAGE_ROWS;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault();
        const next = rows[index + (event.key === 'ArrowDown' ? 1 : -1)];
        if (!next) return;
        if (multiple && event.shiftKey && nodeSelectable(next) && !nodeDisabled(next)) {
          commitSelected(toggled(next.key), next, event);
        }
        void focusNode(next.key, BY_KEY);
        return;
      }
      case inward:
        event.preventDefault();
        if (isLeafNode(entity)) return;
        if (!expandedSet.has(entity.key)) toggleExpand(entity);
        else if (entity.children.length > 0) void focusNode(entity.children[0].key, BY_KEY);
        return;
      case outward:
        event.preventDefault();
        if (!isLeafNode(entity) && expandedSet.has(entity.key)) toggleExpand(entity);
        else if (entity.parent) void focusNode(entity.parent.key, BY_KEY);
        return;
      case 'Home':
        event.preventDefault();
        go(0);
        return;
      case 'End':
        event.preventDefault();
        go(rows.length - 1);
        return;
      case 'PageUp':
        event.preventDefault();
        go(index - page);
        return;
      case 'PageDown':
        event.preventDefault();
        go(index + page);
        return;
      case 'Enter':
        event.preventDefault();
        activate(entity, event);
        return;
      case ' ':
        event.preventDefault();
        if (multiple && event.shiftKey) {
          if (nodeSelectable(entity) && !nodeDisabled(entity)) commitSelected(rangeTo(entity), entity, event);
        } else if (nodeCheckable(entity)) toggleCheck(entity, event);
        else selectNode(entity, event);
        return;
      case '*':
        event.preventDefault();
        expandSiblings(entity);
        return;
    }
    if (multiple && modified && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      selectAll(entity, event);
    } else if (event.key.length === 1 && !modified) {
      typeahead(entity, event.key);
    }
  }

  // ---- Pointer ---------------------------------------------------------------------------------------------

  function handleClick(event: MouseEvent, entity: Entity): void {
    // The row of a tree inside the title has handled its own click.
    const target = event.target as Element;
    if (target.closest('[role="treeitem"]') !== event.currentTarget) return;
    if (target.closest('.ads-tree-switcher')) toggleExpand(entity);
    else if (target.closest('.ads-tree-checkbox')) toggleCheck(entity, event);
    else if (target.closest('.ads-tree-content')) activateTitle(entity, event);
  }

  const onTitle = (event: Event) => Boolean((event.target as Element).closest('.ads-tree-content'));

  function handleDoubleClick(event: MouseEvent, entity: Entity): void {
    if (!onTitle(event)) return;
    ondoubleclick?.({ node: infoOf(entity), event });
    if (directory?.expandAction === 'doubleClick' && !nodeDisabled(entity)) toggleExpand(entity);
  }

  function handleContextMenu(event: MouseEvent, entity: Entity): void {
    if (onTitle(event)) onrightclick?.({ node: infoOf(entity), event });
  }

  // ---- Dragging --------------------------------------------------------------------------------------------

  const handle = $derived(typeof draggable === 'object' ? draggable.icon : undefined);

  function canDrag(entity: Entity): boolean {
    if (!draggable || nodeDisabled(entity)) return false;
    const rule = typeof draggable === 'function' ? draggable : typeof draggable === 'object' ? draggable.nodeDraggable : undefined;
    return rule ? rule(entity.source.data) : true;
  }

  let dragKey: TreeKey | undefined = $state();
  let drop: { key: TreeKey; relative: DropRelative } | undefined = $state();

  const dropAllowed = (dragged: Entity, target: Entity, relative: DropRelative) =>
    canReceive(dragged, target) &&
    (allowDrop?.({ dragNode: infoOf(dragged), dropNode: infoOf(target), dropPosition: relative }) ?? true);

  function dropOn(dragged: Entity, target: Entity, relative: DropRelative, event: DragEvent | KeyboardEvent): void {
    const keys = model.all.filter((entity) => isWithin(entity, dragged)).map((entity) => entity.key);
    ondrop?.({
      node: infoOf(target),
      dragNode: infoOf(dragged),
      dragNodesKeys: keys,
      dropPosition: target.index + relative,
      dropToGap: relative !== 0,
      event
    });
  }

  /** A node put into a closed one, or into a leaf, stays in sight: the one that takes it opens (G5). */
  function openToReceive(target: Entity): void {
    if (target.source.isLeaf === true || expandedSet.has(target.key)) return;
    const next = [...openKeys, target.key];
    commitOpen(next);
    onexpand?.(next, { expanded: true, node: infoOf(target) });
  }

  async function moveByKeys(entity: Entity, way: 'up' | 'down' | 'in' | 'out', event: KeyboardEvent): Promise<void> {
    const found = keyboardDrop(model.roots, entity, way);
    if (!found || !dropAllowed(entity, found.target, found.relative)) return;
    const { target, relative } = found;
    if (relative === 0) openToReceive(target);
    dropOn(entity, target, relative, event);
    await tick();
    if (rowKeys.has(entity.key)) void focusNode(entity.key, BY_KEY);
  }

  function endDrag(): void {
    clearTimeout(openTimer);
    dragKey = undefined;
    drop = undefined;
  }

  function handleDragStart(event: DragEvent, entity: Entity): void {
    event.stopPropagation();
    dragKey = entity.key;
    // Firefox starts a drag only with some data.
    event.dataTransfer?.setData('text/plain', '');
    ondragstart?.({ node: infoOf(entity), event });
  }

  const dragged = () => (dragKey === undefined ? undefined : model.byKey.get(dragKey));

  function handleDragEnter(event: DragEvent, entity: Entity): void {
    const source = dragged();
    if (!source) return;
    // The standard picks the target of a drop by the `dragenter` that was cancelled; Firefox follows it.
    if (canReceive(source, entity)) event.preventDefault();
    if ((event.currentTarget as Element).contains(event.relatedTarget as Node | null)) return;
    event.stopPropagation();
    ondragenter?.({ node: infoOf(entity), event, expandedKeys: [...openKeys] });
    clearTimeout(openTimer);
    if (!canReceive(source, entity) || isLeafNode(entity) || expandedSet.has(entity.key)) return;
    openTimer = setTimeout(() => {
      if (!expandedSet.has(entity.key)) toggleExpand(entity);
    }, OPEN_DELAY);
  }

  function handleDragOver(event: DragEvent, entity: Entity): void {
    const source = dragged();
    if (!source) return;
    event.stopPropagation();
    const box = (event.currentTarget as Element).getBoundingClientRect();
    const relative = dropRelative(
      event.clientY - box.top,
      box.height,
      expandedSet.has(entity.key) && entity.children.length > 0
    );
    if (!dropAllowed(source, entity, relative)) {
      drop = undefined;
      return;
    }
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    if (drop?.key !== entity.key || drop.relative !== relative) drop = { key: entity.key, relative };
    ondragover?.({ node: infoOf(entity), event });
  }

  function handleDragLeave(event: DragEvent, entity: Entity): void {
    if (!dragged() || (event.currentTarget as Element).contains(event.relatedTarget as Node | null)) return;
    event.stopPropagation();
    if (drop?.key === entity.key) drop = undefined;
    ondragleave?.({ node: infoOf(entity), event });
  }

  function handleDrop(event: DragEvent): void {
    const source = dragged();
    const target = drop && model.byKey.get(drop.key);
    if (!source || !drop || !target) return;
    event.preventDefault();
    event.stopPropagation();
    const { relative } = drop;
    endDrag();
    if (relative === 0) openToReceive(target);
    dropOn(source, target, relative, event);
  }

  function handleDragEnd(event: DragEvent, entity: Entity): void {
    event.stopPropagation();
    endDrag();
    ondragend?.({ node: infoOf(entity), event });
  }

  // ---- Lines ------------------------------------------------------------------------------------------------

  const hasNext = (entity: TreeEntity) => entity.index < entity.siblings - 1;
  const leafIcon = $derived(typeof showLine === 'object' ? showLine.showLeafIcon : undefined);

  /** Whether each column of the indent of a row has the line of a node that has a sibling below. */
  function columns(entity: Entity): boolean[] {
    const result: boolean[] = [];
    for (let node = entity.parent; node; node = node.parent) result.unshift(hasNext(node));
    return result;
  }

  // ---- Methods ---------------------------------------------------------------------------------------------

  /** Scrolls the tree to a node; `autoExpand` opens its parents first. */
  export function scrollTo({ key, align, offset, autoExpand = false }: TreeScrollOptions): void {
    if (autoExpand) {
      const closed = pathTo(model, key)
        .slice(0, -1)
        .map((entity) => entity.key)
        .filter((parent) => !expandedSet.has(parent));
      if (closed.length > 0) commitOpen([...openKeys, ...closed]);
    }
    void tick().then(() => list?.scrollTo({ key, align, offset }));
  }

  /** The nodes from a root down to the node of `key`; empty when there is none. */
  export function getPath(key: TreeKey): TreeNodeInfo[] {
    return pathTo(model, key).map(infoOf);
  }

  /** Focuses the node that holds the Tab stop. */
  export function focus(options?: FocusOptions): void {
    if (tabKey !== undefined) void focusNode(tabKey, options);
  }

  /** Takes the focus away from the tree. */
  export function blur(): void {
    const active = document.activeElement;
    if (active && root?.contains(active)) (active as HTMLElement).blur();
  }

  const keep = $derived([focusKey, dragKey].filter((key): key is TreeKey => key !== undefined));
  const filled = $derived(rows.length > 0);
</script>

<!-- Written before the tree, so that in a server render the nodes are registered before the rows are drawn. -->
{#if children && !hasData}
  <div hidden bind:this={registryElement}>{@render children()}</div>
{/if}

<div
  {...rest}
  bind:this={root}
  class={classList(
    'ads-tree',
    blockNode && 'ads-tree-block',
    showLine && 'ads-tree-show-line',
    directory && 'ads-tree-directory',
    disabled && 'ads-tree-disabled',
    draggable && 'ads-tree-draggable',
    classNames?.root,
    customClass
  )}
  style={styleText(customStyle, styles?.root)}
  ondrop={handleDrop}
>
  <!--
    The list of the nodes is the tree for assistive technology. It is also the scroll area, which is not a Tab stop of its
    own (Firefox would make it one): the focused node is the stop.
  -->
  <VirtualList
    bind:this={list}
    items={rows}
    getKey={(entity) => entity.key}
    {height}
    {virtual}
    itemHeight={ROW_HEIGHT}
    {keep}
    minWidth={scrollWidth}
    tabindex={height ? -1 : undefined}
    role={filled ? 'tree' : undefined}
    aria-label={filled ? ariaLabel : undefined}
    aria-labelledby={filled ? ariaLabelledby : undefined}
    aria-multiselectable={filled && multiple ? 'true' : undefined}
    aria-disabled={filled && disabled ? 'true' : undefined}
  >
    {#snippet row(entity)}
      {@const info = infoOf(entity)}
      {@const source = entity.source}
      {@const movable = canDrag(entity)}
      {@const selects = nodeSelectable(entity)}
      {@const checks = nodeCheckable(entity)}
      {@const last = !hasNext(entity)}
      {@const nodeIcon = source.icon ?? icon}
      {@const switcher = source.switcherIcon ?? switcherIcon}
      <div
        class={classList(
          'ads-tree-node',
          info.expanded && 'ads-tree-node-open',
          info.selected && 'ads-tree-node-selected',
          info.checked && 'ads-tree-node-checked',
          info.disabled && 'ads-tree-node-disabled',
          !selects && !checks && 'ads-tree-node-unselectable',
          filterTreeNode?.(info) && 'ads-tree-node-filtered',
          dragKey === entity.key && 'ads-tree-node-dragging',
          drop?.key === entity.key && drop.relative === -1 && 'ads-tree-node-drop-before',
          drop?.key === entity.key && drop.relative === 0 && 'ads-tree-node-drop-into',
          drop?.key === entity.key && drop.relative === 1 && 'ads-tree-node-drop-after',
          classNames?.item,
          source.class
        )}
        style={styleText(source.style, styles?.item)}
        role="treeitem"
        data-pos={entity.pos}
        tabindex={tabKey === entity.key ? 0 : -1}
        aria-level={entity.level + 1}
        aria-setsize={entity.siblings}
        aria-posinset={entity.index + 1}
        aria-expanded={info.isLeaf ? undefined : info.expanded}
        aria-selected={selects ? info.selected : undefined}
        aria-checked={checks ? (info.checked ? 'true' : info.halfChecked ? 'mixed' : 'false') : undefined}
        aria-disabled={info.disabled ? 'true' : undefined}
        aria-busy={info.loading ? 'true' : undefined}
        draggable={movable ? 'true' : undefined}
        onclick={(event) => handleClick(event, entity)}
        ondblclick={(event) => handleDoubleClick(event, entity)}
        oncontextmenu={(event) => handleContextMenu(event, entity)}
        onkeydown={(event) => handleKeydown(event, entity)}
        onfocusin={() => (focusKey = entity.key)}
        ondragstart={(event) => handleDragStart(event, entity)}
        ondragenter={(event) => handleDragEnter(event, entity)}
        ondragover={(event) => handleDragOver(event, entity)}
        ondragleave={(event) => handleDragLeave(event, entity)}
        ondragend={(event) => handleDragEnd(event, entity)}
        transition:branch|global
      >
        <span class="ads-tree-indent" aria-hidden="true">
          {#each columns(entity) as line, column (column)}
            <span class={classList('ads-tree-indent-unit', showLine && line && 'ads-tree-line')}></span>
          {/each}
        </span>
        {#if draggable && handle !== false}
          <span class="ads-tree-draggable-icon" aria-hidden="true">
            {#if movable}
              {#if handle}{@render handle()}{:else}<HolderOutlined label="" />{/if}
            {/if}
          </span>
        {/if}
        <span
          class={classList(
            'ads-tree-switcher',
            info.isLeaf ? 'ads-tree-switcher-leaf' : info.expanded ? 'ads-tree-switcher-open' : 'ads-tree-switcher-closed',
            classNames?.itemSwitcher
          )}
          style={styleText(styles?.itemSwitcher)}
          aria-hidden="true"
        >
          {#if info.loading}
            {#if switcherLoadingIcon}{@render switcherLoadingIcon()}{:else}<LoadingOutlined label="" />{/if}
          {:else if info.isLeaf}
            {#if showLine}
              {#if typeof leafIcon === 'function'}
                {@render leafIcon(info)}
              {:else if leafIcon}
                <FileOutlined label="" />
              {:else}
                <span class={classList('ads-tree-leaf-line', last && 'ads-tree-leaf-line-end')}></span>
              {/if}
            {/if}
          {:else if switcher}
            <span class={classList('ads-tree-switcher-icon', !showLine && 'ads-tree-switcher-turns')}>{@render switcher(info)}</span>
          {:else if showLine}
            <span class="ads-tree-switcher-icon">
              {#if info.expanded}<MinusSquareOutlined label="" />{:else}<PlusSquareOutlined label="" />{/if}
            </span>
          {:else}
            <span class="ads-tree-switcher-icon ads-tree-switcher-turns ads-tree-caret"><CaretDownFilled label="" /></span>
          {/if}
        </span>
        {#if checks}
          <span class="ads-tree-checkbox" aria-hidden="true">
            <CheckboxBox
              checked={info.checked}
              indeterminate={info.halfChecked}
              disabled={info.disabled || Boolean(source.disableCheckbox)}
            />
          </span>
        {/if}
        <span class="ads-tree-content">
          {#if showIcon && nodeIcon}
            <span class={classList('ads-tree-icon', classNames?.itemIcon)} style={styleText(styles?.itemIcon)} aria-hidden="true">
              {@render nodeIcon(info)}
            </span>
          {/if}
          <span class={classList('ads-tree-title', classNames?.itemTitle)} style={styleText(styles?.itemTitle)}>
            {#if titleRender}
              {@render titleRender(info)}
            {:else if typeof source.title === 'function'}
              {@render source.title(info)}
            {:else}
              {source.title}
            {/if}
          </span>
        </span>
      </div>
    {/snippet}
  </VirtualList>
</div>

<style>
  .ads-tree {
    box-sizing: border-box;
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-tree-title-height);
  }

  /* The gap under a row is padding: it belongs to the row, so the pointer is always over one while it moves down. */
  .ads-tree-node {
    --_indent: var(--ads-tree-indent);

    position: relative;
    display: flex;
    align-items: flex-start;
    box-sizing: border-box;
    padding-block-end: var(--ads-tree-node-gap);
    outline: none;
    /* Quick taps do not zoom the page; a double tap reaches the node. */
    touch-action: manipulation;
  }

  .ads-tree-indent {
    display: flex;
    flex: none;
    align-self: stretch;
  }

  .ads-tree-indent-unit {
    position: relative;
    width: var(--_indent);
  }

  /* The line of a column reaches over the gap under the row. */
  .ads-tree-line::before {
    content: '';
    position: absolute;
    inset-block: 0 calc(-1 * var(--ads-tree-node-gap));
    inset-inline-start: calc(var(--ads-tree-switcher-size) / 2);
    border-inline-start: 1px solid var(--ads-tree-line-color);
  }

  .ads-tree-switcher,
  .ads-tree-draggable-icon {
    position: relative;
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    align-self: stretch;
    width: var(--ads-tree-switcher-size);
    /* One line of the title: the marks stay at its first line. */
    max-height: var(--ads-tree-title-height);
  }

  .ads-tree-switcher {
    margin-inline-end: 4px;
    cursor: pointer;
    user-select: none;
  }

  .ads-tree-switcher-leaf {
    cursor: auto;
  }

  .ads-tree-switcher-icon {
    display: flex;
    transition: transform var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-tree-caret {
    font-size: 10px;
  }

  .ads-tree-switcher-closed .ads-tree-switcher-turns {
    transform: rotate(-90deg);
  }

  :global([dir='rtl']) .ads-tree-switcher-closed .ads-tree-switcher-turns {
    transform: rotate(90deg);
  }

  /* The short line of a leaf: down from the top of the row to its middle (on to the next sibling), and to the side. */
  .ads-tree-leaf-line {
    position: absolute;
    inset: 0;
  }

  .ads-tree-leaf-line::before {
    content: '';
    position: absolute;
    inset-block: 0 calc(-1 * var(--ads-tree-node-gap));
    inset-inline-start: calc(var(--ads-tree-switcher-size) / 2);
    border-inline-start: 1px solid var(--ads-tree-line-color);
  }

  .ads-tree-leaf-line-end::before {
    inset-block-end: 50%;
  }

  .ads-tree-leaf-line::after {
    content: '';
    position: absolute;
    inset-block-start: 50%;
    inset-inline-start: calc(var(--ads-tree-switcher-size) / 2);
    width: calc(var(--ads-tree-switcher-size) / 2 - 2px);
    border-block-start: 1px solid var(--ads-tree-line-color);
  }

  .ads-tree-draggable-icon {
    color: var(--ads-color-text-quaternary);
    cursor: grab;
  }

  .ads-tree-checkbox {
    position: relative;
    flex: none;
    width: var(--ads-checkbox-size);
    height: var(--ads-checkbox-size);
    margin-block-start: calc((var(--ads-tree-title-height) - var(--ads-checkbox-size)) / 2);
    margin-inline-end: 4px;
    cursor: pointer;
    line-height: 1;
  }

  /* The box is small: it takes the press from 4 px around too (24 px together), where nothing else stands. */
  .ads-tree-checkbox::before {
    content: '';
    position: absolute;
    inset: -4px;
  }

  .ads-tree-node:not(.ads-tree-node-disabled) .ads-tree-checkbox:hover {
    --_checkbox-hover-border: var(--ads-checkbox-border-hover);
  }

  .ads-tree-node-checked:not(.ads-tree-node-disabled) .ads-tree-checkbox:hover {
    --_checkbox-hover-bg: var(--ads-checkbox-checked-bg-hover);
  }

  .ads-tree-content {
    display: flex;
    flex: 0 1 auto;
    align-items: flex-start;
    box-sizing: border-box;
    min-width: 0;
    min-height: var(--ads-tree-title-height);
    padding-inline: 8px;
    border-radius: var(--ads-tree-node-radius);
    cursor: pointer;
    user-select: none;
    overflow-wrap: anywhere;
    transition: background-color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-tree-block .ads-tree-content {
    flex: 1 1 auto;
  }

  .ads-tree-icon {
    display: flex;
    flex: none;
    align-items: center;
    /* What is wider than the place starts at its start. */
    justify-content: safe center;
    min-width: var(--ads-tree-title-height);
    /* A long text in the place of an icon is cut, so the title keeps room. */
    max-width: 40%;
    overflow-x: clip;
    height: var(--ads-tree-title-height);
    white-space: nowrap;
  }

  .ads-tree-title {
    flex: 0 1 auto;
    min-width: 0;
  }

  .ads-tree-content:hover {
    background-color: var(--ads-tree-node-hover-bg);
  }

  .ads-tree-node-selected .ads-tree-content {
    background-color: var(--ads-tree-node-selected-bg);
    color: var(--ads-tree-node-selected-color);
  }

  .ads-tree-node-unselectable .ads-tree-content {
    background-color: transparent;
    cursor: auto;
  }

  .ads-tree-node-filtered .ads-tree-title {
    color: var(--ads-tree-filter-color);
    font-weight: 600;
  }

  .ads-tree-node:focus-visible .ads-tree-content {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 0;
  }

  /* ---- A directory: the whole row of a node is its place (D2). ------------------------------------------- */

  .ads-tree-directory .ads-tree-node::before {
    content: '';
    position: absolute;
    inset-block: 0 var(--ads-tree-node-gap);
    inset-inline: 0;
    border-radius: var(--ads-tree-node-radius);
    transition: background-color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  /* Above the filled row. */
  .ads-tree-directory .ads-tree-node > * {
    position: relative;
  }

  .ads-tree-directory .ads-tree-content,
  .ads-tree-directory .ads-tree-content:hover,
  .ads-tree-directory .ads-tree-node-selected .ads-tree-content {
    background-color: transparent;
  }

  .ads-tree-directory .ads-tree-node:not(.ads-tree-node-unselectable):hover::before {
    background-color: var(--ads-tree-node-hover-bg);
  }

  /* As specific as the hover above, so that a selected row keeps its fill under the pointer. */
  .ads-tree-directory .ads-tree-node.ads-tree-node-selected::before,
  .ads-tree-directory .ads-tree-node.ads-tree-node-selected:hover::before {
    background-color: var(--ads-tree-directory-selected-bg);
  }

  .ads-tree-directory .ads-tree-node-selected,
  .ads-tree-directory .ads-tree-node-selected .ads-tree-content,
  .ads-tree-directory .ads-tree-node-selected .ads-tree-draggable-icon {
    color: var(--ads-tree-directory-selected-color);
  }

  .ads-tree-directory .ads-tree-node:focus-visible::before {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: calc(-1 * var(--ads-focus-outline-width));
  }

  .ads-tree-directory .ads-tree-node:focus-visible .ads-tree-content {
    outline: none;
  }

  /* ---- Disabled: after the others, so that it wins. ------------------------------------------------------ */

  .ads-tree-node-disabled .ads-tree-content {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-tree-node-disabled .ads-tree-content:hover {
    background-color: transparent;
  }

  .ads-tree-node-disabled.ads-tree-node-selected .ads-tree-content {
    background-color: var(--ads-color-bg-container-disabled);
  }

  .ads-tree-node-disabled .ads-tree-checkbox {
    cursor: not-allowed;
  }

  /* ---- Dragging ------------------------------------------------------------------------------------------ */

  .ads-tree-node-dragging {
    opacity: 0.5;
  }

  .ads-tree-node-drop-before::after,
  .ads-tree-node-drop-after::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    border-block-start: 2px solid var(--ads-tree-drop-color);
    pointer-events: none;
  }

  .ads-tree-node-drop-before::after {
    inset-block-start: -2px;
  }

  .ads-tree-node-drop-after::after {
    inset-block-end: 1px;
  }

  .ads-tree-node-drop-into .ads-tree-content {
    outline: 2px solid var(--ads-tree-drop-color);
    outline-offset: 0;
  }

  /*
   * Forced colors: the system drops the author's backgrounds, so the selected node and the highlighted one take the colors
   * of a selection; the lines and the drop marks are borders and outlines and keep showing.
   */
  @media (forced-colors: active) {
    .ads-tree-node-selected .ads-tree-content,
    .ads-tree-directory .ads-tree-node-selected .ads-tree-content {
      forced-color-adjust: none;
      background-color: Highlight;
      color: HighlightText;
    }

    .ads-tree-directory .ads-tree-node::before {
      display: none;
    }

    /* The filled row that has the outline of a directory is gone: the title has it, as in a tree. */
    .ads-tree-directory .ads-tree-node:focus-visible .ads-tree-content {
      outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    }

    .ads-tree-node-filtered .ads-tree-title {
      text-decoration: underline;
    }

    .ads-tree-node-disabled .ads-tree-content {
      color: GrayText;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-tree-switcher-icon,
    .ads-tree-content,
    .ads-tree-directory .ads-tree-node::before {
      transition: none;
    }
  }
</style>
