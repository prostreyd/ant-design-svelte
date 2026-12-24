<script lang="ts">
  import { localeSection } from '../internal/config/locale.js';
  import { pick } from '../internal/config/merge.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  /*
   * The Menu (specs/menu.md). This component owns the state (what is selected, what is open), the hover timing of popup
   * submenus, the keyboard, the overflow of a horizontal bar and the collapsing of an inline menu; the lists (`MenuList`)
   * draw and report. The tree comes from `items`, or from the markup components written inside.
   */
  import { flushSync, tick, untrack } from 'svelte';
  import { isProduction } from '../internal/env.js';
  import { getMenuHost, setMenuHost, type HostedMenu } from '../internal/menuHost.js';
  import { resolveOption } from '../internal/options.js';
  import { watchOverflow } from '../internal/overflow/overflow.js';
  import { classList, type SemanticStyle } from '../internal/semantic.js';
  import {
    OVERFLOW_KEY,
    setMenuRegistry,
    setMenuRuntime,
    type MenuRuntime,
    type Registration
  } from './context.js';
  import MenuList from './MenuList.svelte';
  import { itemText, matchTypeahead, navigableItems } from './nav.js';
  import {
    buildIndex,
    focusableKeys,
    keyPathOf,
    nodesFromRegistrations,
    normalizeItems,
    selectedAncestors,
    type MenuItemNode,
    type MenuSubMenuNode
  } from './tree.js';
  import {
    MENU_MODES,
    MENU_THEMES,
    MENU_TRIGGER_ACTIONS,
    type MenuClickInfo,
    type MenuFocusOptions,
    type MenuProps,
    type MenuSelectInfo,
    type MenuStyles
  } from './types.js';

  const uid = $props.id();

  // A menu in the panel of a Dropdown (specs/menu.md, "In a Dropdown"). The menus written inside this one are not in it.
  const host = getMenuHost();
  if (host) setMenuHost(undefined);

  let {
    items = [],
    mode = 'vertical',
    theme = 'light',
    selectedKeys = $bindable([]),
    openKeys = $bindable([]),
    multiple = false,
    selectable = undefined,
    inlineCollapsed = undefined,
    inlineIndent = 24,
    forceSubMenuRender = false,
    overflowedIndicator = undefined,
    overflowLabel: overflowLabelOwn = undefined,
    subMenuOpenDelay = 0,
    subMenuCloseDelay = 0.1,
    triggerSubMenuAction = 'hover',
    expandIcon: expandIconOwn = undefined,
    tooltip = undefined,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    popupRender = undefined,
    onclick = undefined,
    onselect = undefined,
    ondeselect = undefined,
    onopenchange = undefined,
    children = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    ...rest
  }: MenuProps = $props();

  // The settings of the providers above (ConfigProvider).
  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'menu'));
  const indent = $derived.by(() => {
    if (Number.isFinite(inlineIndent) && inlineIndent >= 0) return inlineIndent;
    if (!isProduction()) throw new RangeError('Menu inlineIndent must be a number of 0 or more.');
    return 24;
  });
  const overflowLabel = $derived(pick(overflowLabelOwn, lang?.more, 'More'));
  // The look of the `menu` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.menu as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const expandIcon = $derived(pick(expandIconOwn, preset?.expandIcon as typeof expandIconOwn, undefined));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  const ownMode = $derived(resolveOption('Menu', 'mode', mode, MENU_MODES, 'vertical'));
  const resolvedMode = $derived(host ? 'vertical' : ownMode);
  /** A menu is selectable unless it says otherwise; in a Dropdown it is not unless it says so. */
  const isSelectable = $derived(selectable ?? !host);
  const resolvedTheme = $derived(resolveOption('Menu', 'theme', theme, MENU_THEMES, 'light'));
  const trigger = $derived(resolveOption('Menu', 'triggerSubMenuAction', triggerSubMenuAction, MENU_TRIGGER_ACTIONS, 'hover'));
  // A value outside the contract is reported when the menu is created, not at the first hover.
  untrack(() => trigger);

  // ---- The tree --------------------------------------------------------------------------------------------

  // Components written as markup register while they are created; the order of the markup is read from the invisible
  // marker each one leaves, and again when the markup changes. The list is a plain array and only a counter is state
  // (the reason is in specs/select.md: a read of state in the teardown of a removed item does not see a creation of
  // the same update).
  const registered: Registration[] = [];
  let registryChanges = 0;
  let registryVersion = $state(0);
  let registry: HTMLElement | undefined = $state();
  const registryChanged = () => untrack(() => (registryVersion = ++registryChanges));

  setMenuRegistry({
    register(registration) {
      registered.push(registration);
      registryChanged();
      return () => {
        registered.splice(registered.indexOf(registration), 1);
        registryChanged();
      };
    }
  });

  $effect(() => {
    const element = registry;
    if (!element) return;
    const observer = new MutationObserver(registryChanged);
    observer.observe(element, { childList: true, subtree: true });
    return () => observer.disconnect();
  });

  const hasItems = $derived(items.length > 0);
  const nodes = $derived.by(() => {
    if (hasItems) return normalizeItems(items);
    void registryVersion;
    return nodesFromRegistrations(registered);
  });
  const index = $derived(buildIndex(nodes));

  // ---- Selection and open state ----------------------------------------------------------------------------

  const collapsed = $derived(resolvedMode === 'inline' && inlineCollapsed === true);
  /** Submenus open in popups: always but in an expanded inline menu. */
  const popupMode = $derived(resolvedMode !== 'inline' || collapsed);

  const selectedSet = $derived(new Set(isSelectable ? selectedKeys : []));
  const selectedParents = $derived(selectedAncestors(index, selectedSet));
  const openSet = $derived(new Set(openKeys));
  let overflowOpen = $state(false);

  const sameKeys = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((key, at) => key === b[at]);

  /** The user changed what is open: the parent hears of it (a change made by the parent is not reported). */
  function commitOpen(next: string[]): void {
    if (sameKeys(next, openKeys)) return;
    openKeys = next;
    onopenchange?.(next);
  }

  // A collapsed menu opens its submenus in popups. The submenus that were expanded are remembered and expand again with the menu.
  let savedOpenKeys: string[] | null = null;
  $effect(() => {
    const isCollapsed = collapsed;
    untrack(() => {
      if (isCollapsed && savedOpenKeys === null) {
        savedOpenKeys = [...openKeys];
        openKeys = [];
      } else if (!isCollapsed && savedOpenKeys !== null) {
        openKeys = savedOpenKeys;
        savedOpenKeys = null;
      }
    });
  });

  // The "…" popup belongs to a bar: another mode has none, and a bar that comes back starts with it closed.
  $effect(() => {
    if (resolvedMode !== 'horizontal') overflowOpen = false;
  });

  /** The tips of a collapsed menu wait until the width has settled. */
  let tipsReady = $state(true);
  let tipsStarted = false;
  $effect(() => {
    void collapsed;
    if (!tipsStarted) {
      tipsStarted = true;
      return;
    }
    tipsReady = false;
    const timer = setTimeout(() => (tipsReady = true), 350);
    return () => clearTimeout(timer);
  });

  // ---- The root list, the lists of the popups, direction ---------------------------------------------------

  let rootElement = $state<HTMLElement | null>(null);
  let rtl = $state(false);
  // Plain maps on purpose: they are read when a key or a hover needs them, and only the counters that follow them are state.
  // eslint-disable-next-line svelte/prefer-svelte-reactivity
  const lists = new Map<string | null, HTMLElement>();
  let listVersion = $state(0);

  /** The direction is the one of the page where the menu is. It can change at any time, so it is read when it matters. */
  function readDirection(): void {
    rtl = getComputedStyle(rootElement as HTMLElement).direction === 'rtl';
  }

  $effect(() => {
    void resolvedMode;
    // The element is bound before the effects run.
    readDirection();
  });

  // ---- Horizontal overflow ---------------------------------------------------------------------------------

  /** How many top-level nodes of a horizontal bar fit; `null`: all of them. */
  let visibleCount = $state<number | null>(null);
  /** The room in px that the nodes behind "…" would take. */
  let hiddenWidth = $state(0);

  // Measured on every change of the bar's size or of the size of one of its entries (also the hidden ones, which keep their
  // width), so the bar is drawn once, in its final shape.
  $effect(() => {
    void nodes;
    const root = rootElement as HTMLElement;
    if (resolvedMode !== 'horizontal') {
      visibleCount = null;
      hiddenWidth = 0;
      return;
    }
    return watchOverflow(root, {
      items: ':scope > li[data-ads-top]',
      rest: ':scope > li[data-ads-more]',
      // A bar as wide as its entries has a fraction of a pixel that the measured room, a whole number, may lack.
      slack: 1,
      onchange: (count, hidden) => {
        visibleCount = count;
        hiddenWidth = hidden;
      }
    });
  });

  // ---- What can take focus ---------------------------------------------------------------------------------

  let rovingKey = $state<string | undefined>();
  const focusKeys = $derived.by(() => {
    const keys = focusableKeys(nodes, (key) => !popupMode && openSet.has(key), visibleCount);
    if (resolvedMode === 'horizontal' && visibleCount !== null) keys.push(OVERFLOW_KEY);
    return keys;
  });
  /** The one item with `tabindex="0"`: the last one that had focus, else a selected item, else the first. */
  const tabKey = $derived(
    rovingKey !== undefined && focusKeys.includes(rovingKey)
      ? rovingKey
      : (focusKeys.find((key) => selectedSet.has(key)) ?? focusKeys.find((key) => selectedParents.has(key)) ?? focusKeys[0])
  );

  /** The row of an item or a title, in the root list or in a popup. The key belongs to an item that is on the page. */
  function elementOf(key: string): HTMLElement {
    const candidates = [...lists.values()].flatMap((list) => [...list.querySelectorAll<HTMLElement>('[data-ads-key]')]);
    return candidates.find((candidate) => candidate.dataset.adsKey === key) as HTMLElement;
  }

  /** The key is in a top-level node that is hidden in the overflow popup of a bar. */
  const inOverflow = (key: string) => visibleCount !== null && (index.topIndexOf.get(key) as number) >= visibleCount;

  /** The outermost submenu a key is in (or the key itself); the "…" item for what waits in the overflow popup. */
  function topOf(key: string): string {
    if (key === OVERFLOW_KEY) return key;
    const path = keyPathOf(index, key);
    return inOverflow(key) ? OVERFLOW_KEY : path[path.length - 1];
  }

  function focusKey(key: string): void {
    elementOf(key).focus();
  }

  // ---- Opening and closing popups --------------------------------------------------------------------------

  const isWithin = (key: string, ancestor: string) => keyPathOf(index, key).includes(ancestor);

  function openChain(key: string): void {
    readDirection();
    if (key === OVERFLOW_KEY) {
      commitOpen([]);
      overflowOpen = true;
      return;
    }
    commitOpen(keyPathOf(index, key).reverse());
    overflowOpen = inOverflow(key);
  }

  /** Closes a submenu and what is open inside it. */
  function closeFrom(key: string): void {
    if (key === OVERFLOW_KEY) {
      overflowOpen = false;
      commitOpen(openKeys.filter((open) => !inOverflow(open)));
    } else {
      commitOpen(openKeys.filter((open) => !isWithin(open, key)));
    }
  }

  function closeAll(): void {
    commitOpen([]);
    overflowOpen = false;
  }

  function toggleInline(key: string): void {
    commitOpen(openSet.has(key) ? openKeys.filter((open) => open !== key) : [...openKeys, key]);
  }

  // ---- Hover (popup submenus) ------------------------------------------------------------------------------

  // `hovered` is the submenu whose title or popup holds the pointer (`null`: none, or the root list). One timer closes
  // what the pointer is not in once it has been away for the close delay, so the pointer may cross the gap between a title
  // and its popup, or go from a popup into a popup of its own.
  let hovered: string | null = null;
  let openTimer: ReturnType<typeof setTimeout> | undefined;
  let closeTimer: ReturnType<typeof setTimeout> | undefined;
  let touchedAt = -Infinity;
  const afterTouch = () => performance.now() - touchedAt < 800;
  const hoverActive = () => popupMode && trigger === 'hover' && !afterTouch();

  function settleHover(): void {
    // Nothing is kept when the pointer is in no submenu or on the "…" item itself (its own popup is the one that stays).
    const keep = hovered === null || hovered === OVERFLOW_KEY ? [] : keyPathOf(index, hovered);
    commitOpen(openKeys.filter((key) => keep.includes(key)));
    if (hovered === null || (hovered !== OVERFLOW_KEY && !inOverflow(hovered))) overflowOpen = false;
  }

  /** After the close delay, what the pointer is not in closes. Every entry and every leaving starts the delay again. */
  function scheduleSettle(): void {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(settleHover, subMenuCloseDelay * 1000);
  }

  // With no room beside it a popup lies over its title, under the pointer. Two things follow. The title reports that the
  // pointer left while it only got covered, and closing the popup then would open it again, and so on: `onPanel` says the
  // pointer is on the panel (the list in it reports the pointer only when its opening motion is over). And a press in the
  // first moment was meant for the title, not for the item that has just appeared there.
  let onPanel = false;
  /** When the popup that covered the pointer had opened. */
  let coveredAt = -Infinity;
  let openedAt = -Infinity;
  const FIRST_MOMENT = 300;

  /** The submenu in whose popup an element is. */
  const panelOf = (target: EventTarget | null | undefined) =>
    [...lists].find(([key, list]) => key !== null && list.closest('.ads-popup')?.contains(target as Node))?.[0];

  /** The pointer is still where the element is: something covered the element, the pointer did not go to it. */
  function isOver(element: HTMLElement, { clientX, clientY }: MouseEvent): boolean {
    const box = element.getBoundingClientRect();
    return clientX >= box.left && clientX <= box.right && clientY >= box.top && clientY <= box.bottom;
  }

  function openByHover(key: string): void {
    openChain(key);
    openedAt = performance.now();
  }

  /** The pointer went away from a panel whose list had not noticed it yet. */
  function pointerMoved(event: MouseEvent): void {
    if (onPanel && !panelOf(event.target)) hoverOut();
    if (!onPanel) window.removeEventListener('mousemove', pointerMoved, true);
  }

  function hoverTitle(key: string): void {
    if (!hoverActive()) return;
    hovered = key;
    onPanel = false;
    clearTimeout(closeTimer);
    clearTimeout(openTimer);
    const node = index.nodeOf.get(key);
    // A title that is disabled or already open opens nothing; what is open below it, or beside it, closes after the delay.
    if (node?.data.disabled || (key === OVERFLOW_KEY ? overflowOpen : openSet.has(key))) {
      scheduleSettle();
      return;
    }
    if (subMenuOpenDelay <= 0) openByHover(key);
    else openTimer = setTimeout(() => openByHover(key), subMenuOpenDelay * 1000);
  }

  function hoverList(owner: string | null): void {
    if (!hoverActive()) return;
    hovered = owner;
    onPanel = false;
    clearTimeout(openTimer);
    scheduleSettle();
  }

  function hoverOut(event?: MouseEvent): void {
    if (!hoverActive()) return;
    hovered = panelOf(event?.relatedTarget) ?? null;
    onPanel = hovered !== null;
    if (onPanel) {
      if (event && isOver(event.currentTarget as HTMLElement, event)) coveredAt = openedAt;
      window.addEventListener('mousemove', pointerMoved, true);
    }
    clearTimeout(openTimer);
    scheduleSettle();
  }

  $effect(() => () => {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    window.removeEventListener('mousemove', pointerMoved, true);
  });

  // ---- Choosing --------------------------------------------------------------------------------------------

  function select(node: MenuItemNode, event: MouseEvent | KeyboardEvent): void {
    const key = node.key;
    const base = { key, keyPath: keyPathOf(index, key), domEvent: event, itemData: node.data };
    if (multiple) {
      const was = selectedSet.has(key);
      const next = was ? selectedKeys.filter((selected) => selected !== key) : [...selectedKeys, key];
      selectedKeys = next;
      const info: MenuSelectInfo = { ...base, selectedKeys: next };
      (was ? ondeselect : onselect)?.(info);
    } else if (!selectedSet.has(key)) {
      selectedKeys = [key];
      onselect?.({ ...base, selectedKeys: [key] });
    }
  }

  function activateItem(node: MenuItemNode, event: MouseEvent | KeyboardEvent): void {
    if (node.data.disabled) return;
    // `detail` is 0 for a click that no pointer made: a key, a screen reader, `element.click()`.
    if (event.type === 'click' && event.detail > 0 && performance.now() - coveredAt < FIRST_MOMENT && panelOf(event.target)) {
      event.preventDefault();
      return;
    }
    const info: MenuClickInfo = { key: node.key, keyPath: keyPathOf(index, node.key), domEvent: event, itemData: node.data };
    // The panel of a Dropdown closes on a choice, but a menu where several items are chosen stays.
    const closes = !(isSelectable && multiple);
    host?.choosing(closes);
    onclick?.(info);
    if (isSelectable) select(node, event);
    if (popupMode && (openKeys.length > 0 || overflowOpen)) {
      const inPopup = [...lists].some(([key, list]) => key !== null && list.contains(document.activeElement));
      closeAll();
      // The element that had focus is going away with the popup: focus goes back to the item the popup came from. Not in
      // a panel that closes: the focus is already where the panel put it.
      if ((!host || !closes) && (inPopup || event.type === 'keydown')) focusKey(topOf(node.key));
    }
    host?.chosen(closes);
  }

  function activateTitle(node: MenuSubMenuNode, event: MouseEvent | KeyboardEvent): void {
    if (node.data.disabled) return;
    node.data.ontitleclick?.({ key: node.key, domEvent: event });
    if (!popupMode) {
      toggleInline(node.key);
      return;
    }
    const open = openSet.has(node.key);
    // The mouse opens a popup by hovering: a click on a title that is open leaves it open. A tap and the click trigger toggle.
    if (trigger === 'hover' && !afterTouch()) {
      if (!open) openChain(node.key);
    } else if (open) closeFrom(node.key);
    else openChain(node.key);
  }

  function activateOverflow(event: MouseEvent | KeyboardEvent): void {
    void event;
    if (trigger === 'hover' && !afterTouch()) {
      if (!overflowOpen) openChain(OVERFLOW_KEY);
    } else if (overflowOpen) closeFrom(OVERFLOW_KEY);
    else openChain(OVERFLOW_KEY);
  }

  // ---- Keyboard --------------------------------------------------------------------------------------------

  async function focusWhenReady(key: string, where: 'first' | 'last'): Promise<void> {
    for (let attempt = 0; attempt < 6; attempt++) {
      await tick();
      const list = lists.get(key);
      // The popup may not exist: a parent that holds `openKeys` can refuse to open it.
      const entries = list ? navigableItems(list) : [];
      const target = where === 'first' ? entries[0] : entries[entries.length - 1];
      target?.focus();
      if (target && document.activeElement === target) return;
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    }
  }

  function openAndFocus(key: string, where: 'first' | 'last'): void {
    openChain(key);
    void focusWhenReady(key, where);
  }

  let typed = '';
  let typedTimer: ReturnType<typeof setTimeout> | undefined;

  function typeahead(character: string, entries: HTMLElement[], at: number): boolean {
    clearTimeout(typedTimer);
    typed += character.toLowerCase();
    typedTimer = setTimeout(() => (typed = ''), 500);
    const match = matchTypeahead(entries.map(itemText), at, typed);
    if (match < 0) return false;
    entries[match].focus();
    return true;
  }

  /** Moves focus along the bar; a popup that is open is closed. */
  function moveInBar(from: string, delta: number, open: boolean): void {
    const root = lists.get(null) as HTMLElement;
    const entries = navigableItems(root);
    const current = entries.findIndex((entry) => entry.dataset.adsKey === from);
    const next = entries[(current + delta + entries.length) % entries.length];
    closeAll();
    next.focus();
    const key = next.dataset.adsKey as string;
    if (open && next.getAttribute('aria-haspopup')) openAndFocus(key, 'first');
  }

  /** A top-level popup of a horizontal bar: the arrows Left and Right go to the neighbor on the bar. */
  const barOwns = (listKey: string) =>
    resolvedMode === 'horizontal' && (listKey === OVERFLOW_KEY || index.parentOf.get(listKey) === null);

  function keydown(event: KeyboardEvent, key: string, kind: 'item' | 'submenu' | 'overflow', listKey: string | null): void {
    if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    // The list of an item is registered before the item can be reached by a key.
    const list = lists.get(listKey) as HTMLElement;
    readDirection();
    const target = event.currentTarget as HTMLElement;
    const entries = navigableItems(list);
    const at = entries.indexOf(target);
    const inBar = resolvedMode === 'horizontal' && listKey === null;
    // A disabled title takes the focus from a press of the mouse: the arrows open nothing from it.
    const holdsPopup = kind !== 'item' && target.getAttribute('aria-disabled') !== 'true';
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const backward = rtl ? 'ArrowRight' : 'ArrowLeft';
    const focusAt = (position: number) => entries[(position + entries.length) % entries.length].focus();

    switch (event.key) {
      case 'ArrowDown':
        if (inBar) {
          if (holdsPopup) {
            event.preventDefault();
            openAndFocus(key, 'first');
          }
        } else {
          event.preventDefault();
          focusAt(at + 1);
        }
        break;
      case 'ArrowUp':
        if (inBar) {
          if (holdsPopup) {
            event.preventDefault();
            openAndFocus(key, 'last');
          }
        } else {
          event.preventDefault();
          focusAt(at - 1);
        }
        break;
      case 'Home':
        event.preventDefault();
        focusAt(0);
        break;
      case 'End':
        event.preventDefault();
        focusAt(-1);
        break;
      case forward:
        if (inBar) {
          event.preventDefault();
          moveInBar(key, 1, false);
        } else if (holdsPopup) {
          event.preventDefault();
          if (popupMode) openAndFocus(key, 'first');
          else if (!openSet.has(key)) toggleInline(key);
          else focusAt(at + 1);
        } else if (listKey !== null && barOwns(listKey)) {
          event.preventDefault();
          moveInBar(topOf(listKey), 1, true);
        }
        break;
      case backward:
        if (inBar) {
          event.preventDefault();
          moveInBar(key, -1, false);
        } else if (listKey !== null) {
          event.preventDefault();
          if (barOwns(listKey)) moveInBar(topOf(listKey), -1, true);
          else {
            closeFrom(listKey);
            focusKey(listKey);
          }
        } else if (resolvedMode === 'inline') {
          const parent = index.parentOf.get(key);
          if (holdsPopup && openSet.has(key)) {
            event.preventDefault();
            toggleInline(key);
          } else if (parent != null) {
            event.preventDefault();
            focusKey(parent);
          }
        }
        break;
      case 'Enter':
      case ' ': {
        if (event.key === ' ' && typed !== '') {
          typeahead(' ', entries, at);
          event.preventDefault();
          break;
        }
        const item = kind === 'item' ? (index.nodeOf.get(key) as MenuItemNode) : null;
        // A link is followed by its click: Enter makes the browser click it, Space has to ask for it.
        if (item && item.data.href !== undefined && !item.data.disabled) {
          if (event.key === ' ') {
            event.preventDefault();
            target.click();
          }
          break;
        }
        event.preventDefault();
        if (item) activateItem(item, event);
        else if (kind === 'overflow') openAndFocus(key, 'first');
        else {
          const node = index.nodeOf.get(key) as MenuSubMenuNode;
          if (node.data.disabled) break;
          node.data.ontitleclick?.({ key, domEvent: event });
          if (popupMode) openAndFocus(key, 'first');
          else toggleInline(key);
        }
        break;
      }
      case 'Escape':
        if (listKey !== null) {
          // The key is used here: the registry of popups leaves a key that was handled alone.
          event.preventDefault();
          closeFrom(listKey);
          focusKey(listKey);
        }
        break;
      case 'Tab':
        if (listKey !== null) {
          // Focus goes back to the bar or the list the popup came from, and Tab goes on from there.
          const top = topOf(listKey);
          closeAll();
          rovingKey = top;
          flushSync();
          focusKey(top);
          // The popup is outside the panel that holds the menu: tell it about the key.
          host?.tab(event);
        }
        break;
      default:
        if (event.key.length === 1 && typeahead(event.key, entries, at)) event.preventDefault();
    }
  }

  // ---- The methods and the panel of a Dropdown -------------------------------------------------------------

  /** Moves the focus into the menu: to the first item, the last one, or the one that holds the tab stop. */
  export function focus(options: MenuFocusOptions = {}): void {
    void focusRoot(options);
  }

  async function focusRoot({ item, preventScroll }: MenuFocusOptions): Promise<void> {
    for (let attempt = 0; attempt < 6; attempt++) {
      await tick();
      // A panel that has closed meanwhile does not get the focus back.
      if (host && !host.open) return;
      const list = lists.get(null);
      const entries = list ? navigableItems(list) : [];
      const wanted =
        item === 'first'
          ? entries[0]
          : item === 'last'
            ? entries[entries.length - 1]
            : (entries.find((entry) => entry.dataset.adsKey === tabKey) ?? entries[0]);
      wanted?.focus({ preventScroll });
      if (wanted && document.activeElement === wanted) return;
      // A popup that is not on the screen yet cannot take the focus: try again in the next frame.
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    }
  }

  /** The classes of the menu and the ones its host adds. */
  const partClassNames = $derived.by(() => {
    const added = host?.classNames;
    if (!added) return classNames;
    const join = (own: string | undefined, more: string | undefined) => classList(own, more) || undefined;
    return {
      ...classNames,
      root: join(classNames?.root, added.menu),
      item: join(classNames?.item, added.item),
      itemContent: join(classNames?.itemContent, added.itemContent),
      itemIcon: join(classNames?.itemIcon, added.itemIcon),
      subMenu: { ...classNames?.subMenu, itemTitle: join(classNames?.subMenu?.itemTitle, added.itemTitle) }
    };
  });

  /** The styles of the host come first, so a style set on the menu itself wins. */
  const partStyles = $derived.by((): MenuStyles | undefined => {
    const added = host?.styles;
    if (!added) return styles;
    const merge = (more: SemanticStyle | undefined, own: SemanticStyle | undefined) => ({ ...more, ...own });
    return {
      ...styles,
      root: merge(added.menu, styles?.root),
      item: merge(added.item, styles?.item),
      itemContent: merge(added.itemContent, styles?.itemContent),
      itemIcon: merge(added.itemIcon, styles?.itemIcon),
      subMenu: { ...styles?.subMenu, itemTitle: merge(added.itemTitle, styles?.subMenu?.itemTitle) }
    };
  });

  if (host) {
    const self: HostedMenu = {
      focus,
      element: () => rootElement,
      contains: (node) => [...lists.values()].some((list) => list.contains(node)),
      theme: () => resolvedTheme
    };
    $effect(() => untrack(() => host.register(self)));
    // The submenus close with the panel, and the next opening starts from the top again.
    $effect(() => {
      if (host.open) return;
      untrack(() => {
        closeAll();
        rovingKey = undefined;
        typed = '';
      });
    });
    if (!isProduction()) {
      $effect(() => {
        if (ownMode !== 'vertical') console.warn(`Menu: the menu of a Dropdown is vertical; mode="${ownMode}" is ignored.`);
      });
    }
  }

  // ---- What the lists read ---------------------------------------------------------------------------------

  // eslint-disable-next-line svelte/prefer-svelte-reactivity
  const ids = new Map<string, number>();
  const runtime: MenuRuntime = {
    get mode() {
      return resolvedMode;
    },
    get collapsed() {
      return collapsed;
    },
    get popupMode() {
      return popupMode;
    },
    get indent() {
      return indent;
    },
    get selectable() {
      return isSelectable;
    },
    get multiple() {
      return multiple;
    },
    get forceSubMenuRender() {
      return forceSubMenuRender;
    },
    get rtl() {
      return rtl;
    },
    get classNames() {
      return partClassNames;
    },
    get styles() {
      return partStyles;
    },
    get hosted() {
      return host ? (host.framed ? 'framed' : 'surface') : false;
    },
    get rootId() {
      return host ? `ads-menu-${uid}-root` : undefined;
    },
    get rootLabelledBy() {
      return host?.labelledBy;
    },
    get groupTitle() {
      return host ? { class: host.classNames?.itemTitle, style: host.styles?.itemTitle } : undefined;
    },
    get expandIcon() {
      return expandIcon;
    },
    get popupRender() {
      return popupRender;
    },
    get overflowedIndicator() {
      return overflowedIndicator;
    },
    get overflowLabel() {
      // A text of spaces would leave the button without a name.
      return overflowLabel.trim() ? overflowLabel : (lang?.more ?? 'More');
    },
    get tooltip() {
      return tooltip;
    },
    get tipsReady() {
      return tipsReady;
    },
    get hiddenWidth() {
      return hiddenWidth;
    },
    get visibleCount() {
      return visibleCount;
    },
    get tabKey() {
      return tabKey;
    },
    get overflowOpen() {
      return overflowOpen;
    },
    idOf(key, part) {
      let number = ids.get(key);
      if (number === undefined) ids.set(key, (number = ids.size));
      return `ads-menu-${uid}-${part}-${number}`;
    },
    isSelected: (key) => selectedSet.has(key),
    hasSelectedDescendant: (key) => selectedParents.has(key),
    isOpen: (key) => openSet.has(key),
    hasList(key) {
      void listVersion;
      return lists.has(key);
    },
    keyPath: (key) => keyPathOf(index, key),
    setTabKey(key) {
      rovingKey = key;
    },
    activateItem,
    activateTitle,
    activateOverflow,
    keydown,
    hoverTitle,
    hoverList,
    hoverOut,
    noteTouch(event) {
      if (event.pointerType === 'touch') touchedAt = performance.now();
    },
    dismiss: closeFrom,
    registerList(listKey, element) {
      lists.set(listKey, element);
      untrack(() => listVersion++);
      return () => {
        lists.delete(listKey);
        untrack(() => listVersion++);
      };
    }
  };
  setMenuRuntime(runtime);

  if (!isProduction()) {
    $effect(() => {
      if (items.length > 0 && children) console.warn('Menu: `items` and markup children are both given; the children are ignored.');
    });
  }
</script>

<!--
  The markup components draw nothing where they are written: they register with the Menu, which draws them in its lists. They
  are rendered before the lists, so the items exist in a server render.
-->
{#if !hasItems && children}
  <div hidden class="ads-menu-registry" bind:this={registry}>{@render children()}</div>
{/if}

<MenuList
  {...rest}
  {nodes}
  kind="root"
  level={1}
  parentKey={null}
  theme={resolvedTheme}
  bind:element={rootElement}
  class={customClass}
  style={customStyle}
/>
