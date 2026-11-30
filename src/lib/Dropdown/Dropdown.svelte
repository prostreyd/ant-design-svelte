<script lang="ts">
  /*
   * The Dropdown (specs/dropdown.md): a trigger and a Menu in a panel next to it. The panel is the popup primitive; the
   * menu is the public Menu, given as an object or written in a snippet. The menu learns where it is from a context
   * (`internal/menuHost`) and reports back through it. This component owns the open state, what opens it, where the focus
   * goes and the attributes of the trigger.
   */
  import { tick, untrack } from 'svelte';
  import { isProduction } from '../internal/env.js';
  import type { HostedMenu, MenuHost } from '../internal/menuHost.js';
  import { resolveOption } from '../internal/options.js';
  import { focusableIn, focusQuietly, tabbables } from '../internal/overlay/focus.js';
  import Popup from '../internal/popup/Popup.svelte';
  import { isInsideLayer, openLayers } from '../internal/popup/layers.js';
  import { popupTriggers } from '../internal/popup/triggers.js';
  import { POPUP_PLACEMENTS, type PopupPoint } from '../internal/popup/types.js';
  import { classList } from '../internal/semantic.js';
  import Menu from '../Menu/Menu.svelte';
  import DropdownPanel from './DropdownPanel.svelte';
  import { DROPDOWN_TRIGGERS, type DropdownOpenSource, type DropdownPlacement, type DropdownProps } from './types.js';

  const uid = $props.id();

  let {
    menu,
    children,
    open = $bindable(false),
    onopenchange,
    trigger = ['hover'],
    placement = 'bottomLeft',
    arrow = false,
    disabled = false,
    autoAdjustOverflow = true,
    mouseEnterDelay = 0.15,
    mouseLeaveDelay = 0.1,
    container,
    destroyOnHidden = false,
    popupRender,
    classNames,
    styles
  }: DropdownProps = $props();

  const resolvedPlacement = $derived(
    resolveOption('Dropdown', 'placement', placement, POPUP_PLACEMENTS, 'bottomLeft') as DropdownPlacement
  );
  const triggers = $derived(
    (Array.isArray(trigger) ? [...trigger] : [trigger]).map((value) =>
      resolveOption('Dropdown', 'trigger', value, DROPDOWN_TRIGGERS, 'hover')
    )
  );
  /**
   * A click or a hover Dropdown is a menu button: the keyboard opens it. A context menu and a controlled one are not. A
   * controlled one (`trigger={[]}`) is not closed by a press outside either, so that a button of the page can toggle it.
   */
  const isButton = $derived(triggers.includes('click') || triggers.includes('hover'));

  // ---- The menu --------------------------------------------------------------------------------------------

  const menuSnippet = $derived(typeof menu === 'function' ? menu : undefined);
  const menuProps = $derived(typeof menu === 'object' && menu !== null ? menu : undefined);
  /** A snippet is not looked into: it has a menu. */
  const hasMenu = $derived(
    menuSnippet !== undefined ||
      (menuProps !== undefined && ((menuProps.items?.length ?? 0) > 0 || menuProps.children !== undefined))
  );
  /** There is something to show, and it may be shown. */
  const usable = $derived(!disabled && (hasMenu || popupRender !== undefined));

  const menuRest = $derived.by(() => {
    if (!menuProps) return undefined;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { selectedKeys, ...rest } = menuProps;
    return rest;
  });

  // The selection of a menu given as an object lives here, so that it stays when the panel is removed. What the parent
  // gives is shown; a choice changes it; other keys from the parent replace it.
  let selected = $state<string[]>([]);
  let given: string | undefined;
  $effect.pre(() => {
    const keys = menuProps?.selectedKeys;
    if (keys === undefined) return;
    const text = JSON.stringify(keys);
    untrack(() => {
      if (text === given) return;
      given = text;
      selected = [...keys];
    });
  });

  /** The menus in the panel, in the order they were created. */
  let menus = $state.raw<HostedMenu[]>([]);
  const theme = $derived(menus[0]?.theme() ?? 'light');
  const menuId = $derived(menus[0]?.element()?.id);

  // ---- The trigger -----------------------------------------------------------------------------------------

  /** The first element inside the wrapper: what the panel is placed next to. */
  let triggerElement = $state<HTMLElement | null>(null);
  /** What takes the focus in the trigger. */
  let focusTarget = $state<HTMLElement | null>(null);
  /** The id that names the menu. */
  let labelId = $state<string | undefined>();

  /** The point a context menu was opened at, or `null`: the panel is at the trigger. */
  let point = $state<PopupPoint | null>(null);
  /** The panel was opened as a context menu: the pointer leaving the trigger does not close it. */
  let asContext = false;
  const anchor = $derived(triggerElement === null ? null : (point ?? triggerElement));

  const shown = $derived(open && usable && anchor !== null);
  let panel = $state<HTMLElement | null>(null);

  // Follows the first element of the wrapper while it changes (an `{#if}` swaps the child, a list re-renders).
  function track(node: HTMLElement): () => void {
    const read = () => {
      triggerElement = node.firstElementChild instanceof HTMLElement ? node.firstElementChild : null;
      focusTarget = triggerElement ? focusableIn(triggerElement) : null;
      if (!triggerElement && !isProduction() && node.textContent?.trim()) {
        console.warn('Dropdown: the child must be one element; a text-only child cannot be a trigger.');
      }
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(node, { childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'tabindex'] });
    return () => observer.disconnect();
  }

  $effect(() => {
    if (!isProduction() && usable && isButton && triggerElement && !focusTarget) {
      console.warn('Dropdown: the trigger cannot take focus, so the keyboard cannot open the menu. Use a button or a link.');
    }
  });

  // The attributes of a menu button, on the element that has the focus. What the consumer set is left alone, and what was
  // added is taken away again. A rewrite of the attributes by the consumer's own markup is repaired.
  $effect(() => {
    const target = focusTarget;
    if (!target || !usable || !isButton) {
      labelId = undefined;
      return;
    }
    const wanted: Array<[string, string]> = [
      ['aria-haspopup', 'menu'],
      ['aria-expanded', shown ? 'true' : 'false']
    ];
    if (shown && menuId) wanted.push(['aria-controls', menuId]);
    wanted.push(['id', `ads-dropdown-${uid}-trigger`]);
    // An empty `id` is no `id`.
    const missing = (name: string) => (name === 'id' ? !target.id : !target.hasAttribute(name));
    const ours = wanted.filter(([name]) => missing(name));
    const add = () => {
      for (const [name, value] of ours) if (missing(name)) target.setAttribute(name, value);
    };
    add();
    labelId = target.id;
    const observer = new MutationObserver(add);
    observer.observe(target, { attributes: true, attributeFilter: ours.map(([name]) => name) });
    return () => {
      observer.disconnect();
      for (const [name, value] of ours) if (target.getAttribute(name) === value) target.removeAttribute(name);
    };
  });

  const isDisabledElement = (element: HTMLElement | null) =>
    element !== null && (element.matches(':disabled') || element.getAttribute('aria-disabled') === 'true');
  /** A disabled button as a trigger opens nothing, whatever way it is asked. */
  const triggerDisabled = () => isDisabledElement(focusTarget) || isDisabledElement(triggerElement);

  // ---- Open and closed -------------------------------------------------------------------------------------

  /** Changes the open state on behalf of the user. The parent may refuse (a function binding). */
  function setOpen(next: boolean, source: DropdownOpenSource): void {
    if (open === next) return;
    open = next;
    onopenchange?.(next, { source });
  }

  // A panel that is open when the Dropdown is disabled (or loses its menu) closes, and stays closed.
  let wasUsable: boolean | undefined;
  $effect(() => {
    const now = usable;
    untrack(() => {
      if (wasUsable && !now && open) open = false;
      wasUsable = now;
    });
  });

  // ---- Focus -----------------------------------------------------------------------------------------------

  /** The item that had the focus when it was chosen. */
  let chosenAt: HTMLElement | null = null;
  /** The user went into the panel with the keyboard: the pointer leaving does not take it away. */
  let entered = false;
  /** The item to focus once the menu is on the page. */
  let pending: 'first' | 'last' | null = null;

  async function focusMenu(): Promise<void> {
    await tick();
    // The parent refused to open the panel: a later opening, by hover, must not take the focus.
    if (!shown) pending = null;
    if (!pending || menus.length === 0) return;
    menus[0].focus({ item: pending, preventScroll: true });
    pending = null;
  }

  function wantFocus(item: 'first' | 'last'): void {
    pending = item;
    void focusMenu();
  }

  function focusInPanel(): boolean {
    // The body when nothing has the focus: it is in no panel.
    const active = document.activeElement as Element;
    return Boolean(panel?.contains(active)) || menus.some((each) => each.contains(active));
  }

  function focusTrigger(): void {
    if (focusTarget) focusQuietly(focusTarget);
  }

  // On closing, whoever caused it: the focus goes back to the trigger if it was in the panel. A panel that closes is
  // still on the screen while it fades, so the check comes first.
  let wasShown = false;
  $effect(() => {
    const now = shown;
    const element = panel;
    untrack(() => {
      if (now) {
        // A panel that was hidden at once (Tab) is visible again.
        if (element) element.style.visibility = '';
      } else if (wasShown) {
        if (focusInPanel()) focusTrigger();
        entered = false;
        pending = null;
      }
      wasShown = now;
    });
  });

  // ---- The pointer -----------------------------------------------------------------------------------------

  function atTrigger(): void {
    point = null;
    asContext = false;
  }

  function hoverOpen(next: boolean): void {
    if (next) {
      if (shown || triggerDisabled()) return;
      atTrigger();
    } else if (asContext || (entered && focusInPanel())) {
      return;
    }
    setOpen(next, 'trigger');
  }

  /** `Shift+F10` or the menu key was just pressed: the context menu that follows belongs to the element, not to a point. */
  let byMenuKey = false;

  function contextPoint(at: PopupPoint): void {
    if (triggerDisabled()) return;
    point = byMenuKey ? null : at;
    byMenuKey = false;
    asContext = true;
    wantFocus('first');
  }

  function contextOpen(next: boolean): void {
    if (next && triggerDisabled()) return;
    setOpen(next, 'trigger');
  }

  /** The node is in the trigger, in the panel or in a popup opened from the panel (a submenu, a Select). */
  const within = (node: Node): boolean => openLayers().some((layer) => layer.panel() === panel && isInsideLayer(layer, node));

  function handleClick(event: MouseEvent): void {
    byMenuKey = false;
    if (!usable || triggerDisabled()) return;
    // A click with no pointer behind it is `Enter` or `Space` on a button, or a screen reader.
    if (event.detail === 0) {
      // On a link `Enter` follows the link; the arrows open the menu.
      if (isButton && !(event.target as Element).closest('a[href]')) openByKeyboard('first');
      return;
    }
    if (!triggers.includes('click')) {
      if (asContext && shown) setOpen(false, 'trigger');
      return;
    }
    if (shown) {
      setOpen(false, 'trigger');
      return;
    }
    atTrigger();
    setOpen(true, 'trigger');
    wantFocus('first');
  }

  // ---- The keyboard ----------------------------------------------------------------------------------------

  function openByKeyboard(item: 'first' | 'last'): void {
    if (!shown) atTrigger();
    entered = true;
    setOpen(true, 'trigger');
    wantFocus(item);
  }

  const TEXT = 'input:not([type="button"], [type="submit"], [type="reset"], [type="checkbox"], [type="radio"]), textarea, [contenteditable]:not([contenteditable="false"])';
  /** What the browser clicks by itself on `Enter` or `Space`. */
  const CLICKABLE = 'button, a[href], input, summary, select, textarea, [contenteditable]:not([contenteditable="false"])';

  function handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey)) {
      byMenuKey = true;
      return;
    }
    if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Tab') {
      if (shown) leaveByTab();
      return;
    }
    if (!usable || !isButton || triggerDisabled()) return;
    const target = event.target as Element;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      // The arrows move the caret of a text field.
      if (target.matches(TEXT)) return;
      event.preventDefault();
      openByKeyboard(event.key === 'ArrowDown' ? 'first' : 'last');
    } else if ((event.key === 'Enter' || event.key === ' ') && !target.matches(CLICKABLE)) {
      event.preventDefault();
      openByKeyboard('first');
    }
  }

  /**
   * `Tab` leaves the panel: it is hidden at once, so that the browser cannot walk into it, and the focus goes on from the
   * trigger.
   */
  function leaveByTab(): void {
    focusTrigger();
    (panel as HTMLElement).style.visibility = 'hidden';
    setOpen(false, 'trigger');
  }

  /** `Tab` in the panel walks through what `popupRender` put around the menu, and leaves it at either end. */
  function handleTab(event: KeyboardEvent): void {
    const active = document.activeElement as HTMLElement;
    const ahead = event.shiftKey ? Node.DOCUMENT_POSITION_PRECEDING : Node.DOCUMENT_POSITION_FOLLOWING;
    const more = tabbables(panel as HTMLElement).some(
      (element) => element !== active && Boolean(active.compareDocumentPosition(element) & ahead)
    );
    if (!more) leaveByTab();
  }

  function panelKeydown(event: KeyboardEvent): void {
    entered = true;
    if (event.key === 'Tab') handleTab(event);
  }

  // ---- What the menu in the panel reads and says -----------------------------------------------------------

  const host: MenuHost = {
    get open() {
      return shown;
    },
    get labelledBy() {
      return labelId;
    },
    get framed() {
      return popupRender !== undefined;
    },
    get classNames() {
      return classNames;
    },
    get styles() {
      return styles;
    },
    register(added) {
      menus = [...untrack(() => menus), added];
      if (pending) queueMicrotask(() => void focusMenu());
      return () => {
        menus = untrack(() => menus).filter((each) => each !== added);
      };
    },
    choosing(closes) {
      // Before the callback of the item: a dialog it opens returns the focus to the trigger.
      chosenAt = closes && focusInPanel() ? (document.activeElement as HTMLElement) : null;
      if (chosenAt) focusTrigger();
    },
    chosen(closes) {
      if (!closes) return;
      setOpen(false, 'menu');
      // The parent kept the panel open: the focus goes back to the item, unless the callback took it elsewhere.
      if (shown && chosenAt && document.activeElement === focusTarget) focusQuietly(chosenAt);
    },
    tab: (event) => handleTab(event)
  };

  if (!isProduction()) {
    // A context menu has no button to take its name from.
    $effect(() => {
      const element = menus[0]?.element();
      if (element && !isButton && !element.hasAttribute('aria-label') && !element.hasAttribute('aria-labelledby')) {
        console.warn('Dropdown: a context menu has no name; give the menu an `aria-label`.');
      }
    });
  }

  // The arrow has the color of the surface, and a shadow: a white arrow on a white page would not be seen.
  const frameStyle = $derived(
    `--ads-popup-arrow-bg: var(${theme === 'dark' ? '--ads-menu-dark-popup-bg' : '--ads-menu-popup-bg'}); ` +
      '--ads-popup-arrow-filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.2))'
  );
</script>

{#snippet content()}
  {#if menuSnippet}
    {@render menuSnippet()}
  {:else if menuRest}
    <Menu {...menuRest} bind:selectedKeys={() => selected, (next) => (selected = next)} />
  {/if}
{/snippet}

<!-- The wrapper only listens to what comes from the trigger inside it, which has the focus and the semantics. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<span
  class="ads-dropdown-trigger"
  onclick={handleClick}
  onkeydown={handleKeydown}
  {@attach track}
  {@attach popupTriggers({
    trigger: triggers.includes('hover') ? ['hover'] : [],
    open: () => shown,
    setOpen: (next) => hoverOpen(next),
    mouseEnterDelay,
    mouseLeaveDelay,
    panel: () => panel,
    within,
    disabled: !usable
  })}
  {@attach popupTriggers({
    trigger: triggers.includes('contextMenu') ? ['contextMenu'] : [],
    open: () => shown,
    setOpen: (next) => contextOpen(next),
    onpoint: contextPoint,
    disabled: !usable
  })}>{@render children?.()}</span>

<Popup
  bind:open={() => shown, (next) => setOpen(next, 'trigger')}
  bind:panel
  {anchor}
  owner={triggerElement}
  placement={resolvedPlacement}
  {autoAdjustOverflow}
  {arrow}
  offset={arrow ? 12 : 4}
  matchWidth
  fit
  adjustAlign
  {container}
  {destroyOnHidden}
  layer="dropdown"
  dismiss={{ outsidePress: triggers.length > 0 }}
  rootClass={classList('ads-dropdown', classNames?.root)}
  rootStyle={styles?.root}
  style={frameStyle}
  onkeydown={panelKeydown}
>
  <DropdownPanel {host} {theme}>
    {#if popupRender}
      {@render popupRender({ menu: content })}
    {:else}
      {@render content()}
    {/if}
  </DropdownPanel>
</Popup>

<style>
  /* No box of its own: the child lays out as if the wrapper were not there. */
  .ads-dropdown-trigger {
    display: contents;
  }
</style>
