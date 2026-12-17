<script lang="ts">
  /*
   * The "…" button of Tabs and its list (specs/tabs.md, B11): the tabs that are not fully visible, as a menu in the popup
   * primitive. The button is in the page also while every tab fits, out of sight, so that its size is known.
   */
  import { tick, untrack } from 'svelte';
  import { clickable } from '../internal/clickable.js';
  import Icon from '../internal/icons/Icon.svelte';
  import { resolveOption } from '../internal/options.js';
  import { focusQuietly, tabbables } from '../internal/overlay/focus.js';
  import { isInsideLayer, openLayers } from '../internal/popup/layers.js';
  import Popup from '../internal/popup/Popup.svelte';
  import { popupTriggers } from '../internal/popup/triggers.js';
  import type { SemanticStyle } from '../internal/semantic.js';
  import TabsText from './TabsText.svelte';
  import { TABS_MORE_TRIGGERS, type TabItem, type TabsMore } from './types.js';

  type Props = {
    /** The tabs do not fit: the button is seen. */
    shown: boolean;
    vertical: boolean;
    more: TabsMore | undefined;
    label: string;
    /** Reads which tabs are hidden now. */
    read: () => TabItem[];
    /** Changes when the hidden tabs may have changed. */
    version: number;
    removable: (item: TabItem) => boolean;
    onselect: (item: TabItem, event: MouseEvent | KeyboardEvent) => void;
    onremove: (item: TabItem) => void;
    /** The button went away with the focus in its list. */
    onlost: () => void;
    popupClass: string | undefined;
    popupStyle: SemanticStyle | undefined;
  };

  let { shown, vertical, more, label, read, version, removable, onselect, onremove, onlost, popupClass, popupStyle }: Props = $props();

  const uid = $props.id();
  const trigger = $derived(resolveOption('Tabs', 'more.trigger', more?.trigger ?? 'hover', TABS_MORE_TRIGGERS, 'hover'));

  let open = $state(false);
  let button = $state<HTMLElement | null>(null);
  let panel = $state<HTMLElement | null>(null);
  let list = $state.raw<TabItem[]>([]);

  const entries = (): HTMLElement[] => [...(panel?.querySelectorAll<HTMLElement>('.ads-tabs-menu-item') ?? [])];
  const enabled = () => entries().filter((entry) => entry.getAttribute('aria-disabled') !== 'true');
  const within = (node: Node) => openLayers().some((layer) => layer.panel() === panel && isInsideLayer(layer, node));
  const focusInside = () => panel !== null && panel.contains(document.activeElement);

  // While the list is open it follows the bar: a scroll, a closed tab, another size.
  $effect(() => {
    void version;
    if (!open) return;
    untrack(() => {
      const at = entries().indexOf(document.activeElement as HTMLElement);
      list = read();
      if (!shown || list.length === 0) {
        const lost = focusInside() || document.activeElement === document.body;
        setOpen(false);
        if (lost) onlost();
      }
      // The item with the focus was closed: the focus goes to its neighbor.
      else if (at >= 0) void tick().then(() => !focusInside() && enabled()[Math.min(at, enabled().length - 1)]?.focus());
    });
  });

  function setOpen(next: boolean): void {
    if (next === open) return;
    if (next) {
      list = read();
      if (!shown || list.length === 0) return;
    } else if (focusInside() && button) {
      focusQuietly(button);
    }
    open = next;
  }

  async function enter(last = false): Promise<void> {
    setOpen(true);
    await tick();
    if (!open || !panel) return;
    // What `popupRender` put before the menu, such as a search field, is first.
    const first = more?.popupRender && !last ? tabbables(panel)[0] : undefined;
    const target = first ?? enabled()[last ? enabled().length - 1 : 0];
    if (target) focusQuietly(target);
  }

  /** The last press came from a finger: it has no hover, so it opens and closes the list. */
  let touched = false;

  function handleClick(event: MouseEvent): void {
    // A click with no pointer behind it is `Enter` or `Space`, or a screen reader. With `hover` the mouse already opened it.
    if (event.detail !== 0 && open) {
      if (trigger === 'click' || touched) setOpen(false);
      return;
    }
    void enter();
  }

  function handleButtonKey(event: KeyboardEvent): void {
    if (event.key === 'Tab' && open) setOpen(false);
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    void enter(event.key === 'ArrowUp');
  }

  function choose(item: TabItem, event: MouseEvent | KeyboardEvent): void {
    if (item.disabled) return;
    setOpen(false);
    onselect(item, event);
  }

  function handleItemKey(event: KeyboardEvent, item: TabItem): void {
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return;
    const all = enabled();
    const at = all.indexOf(event.currentTarget as HTMLElement);
    const moves: Record<string, number> = { ArrowDown: at + 1, ArrowUp: at - 1 + all.length, Home: 0, End: all.length - 1 };
    if (event.key in moves) all[moves[event.key] % all.length]?.focus();
    else if (event.key === 'Enter' || event.key === ' ') choose(item, event);
    else if ((event.key === 'Delete' || event.key === 'Backspace') && removable(item)) onremove(item);
    else return;
    event.preventDefault();
  }

  function handlePanelKey(event: KeyboardEvent): void {
    if (event.key !== 'Tab') return;
    const stops = tabbables(panel as HTMLElement);
    const active = document.activeElement as HTMLElement;
    const ahead = event.shiftKey ? Node.DOCUMENT_POSITION_PRECEDING : Node.DOCUMENT_POSITION_FOLLOWING;
    if (stops.some((stop) => stop !== active && Boolean(active.compareDocumentPosition(stop) & ahead))) return;
    // Out of the list: the focus goes on from the button, and the browser must not walk into a list that is fading.
    (panel as HTMLElement).style.visibility = 'hidden';
    setOpen(false);
  }

  $effect(() => {
    if (open && panel) panel.style.visibility = '';
  });
</script>

{#snippet menu()}
  <ul class="ads-tabs-menu" role="menu" id="{uid}-menu" aria-label={label}>
    {#each list as item (item.key)}
      <li role="none">
        <div
          class="ads-tabs-menu-item"
          class:ads-tabs-menu-item-disabled={item.disabled}
          role="menuitem"
          tabindex="-1"
          aria-disabled={item.disabled ? 'true' : undefined}
          onclick={(event) => choose(item, event)}
          onkeydown={(event) => handleItemKey(event, item)}
        >
          {#if item.icon}<span class="ads-tabs-menu-icon" aria-hidden="true"><TabsText value={item.icon} /></span>{/if}
          <span class="ads-tabs-menu-label"><TabsText value={item.label} /></span>
          {#if removable(item)}
            <!-- For a pointer only: the keyboard has `Delete`, a screen reader the button of the tab in the bar. -->
            <span
              class="ads-tabs-menu-remove"
              aria-hidden="true"
              use:clickable
              onclick={(event) => {
                event.stopPropagation();
                onremove(item);
              }}><Icon name="close" /></span
            >
          {/if}
        </div>
      </li>
    {/each}
  </ul>
{/snippet}

<button
  bind:this={button}
  type="button"
  class="ads-tabs-more"
  class:ads-tabs-more-unused={!shown}
  tabindex={shown ? undefined : -1}
  aria-label={label}
  aria-haspopup={more?.popupRender ? 'dialog' : 'menu'}
  aria-expanded={open}
  aria-controls={open ? (more?.popupRender ? `${uid}-popup` : `${uid}-menu`) : undefined}
  onpointerdown={(event) => (touched = event.pointerType === 'touch')}
  onclick={handleClick}
  onkeydown={handleButtonKey}
  {@attach popupTriggers({
    trigger: trigger === 'hover' ? ['hover'] : [],
    open: () => open,
    // The pointer leaving does not take the list away from the keyboard.
    setOpen: (next) => (next || !focusInside()) && setOpen(next),
    mouseEnterDelay: 0.15,
    mouseLeaveDelay: 0.1,
    panel: () => panel,
    within,
    disabled: !shown
  })}
>
  {#if more?.icon}<TabsText value={more.icon} />{:else}<Icon name="ellipsis" />{/if}
</button>

<Popup
  bind:open={() => open, setOpen}
  bind:panel
  anchor={button}
  id="{uid}-popup"
  role={more?.popupRender ? 'dialog' : undefined}
  aria-label={more?.popupRender ? label : undefined}
  placement={vertical ? 'rightTop' : 'bottomRight'}
  adjustAlign
  keepInNarrowWidth
  container={more?.container}
  layer="dropdown"
  rootClass={popupClass}
  rootStyle={popupStyle}
  onkeydown={handlePanelKey}
>
  <div class="ads-tabs-popup">
    {#if more?.popupRender}
      {@render more.popupRender({ menu, restTabs: list, close: () => setOpen(false) })}
    {:else}
      {@render menu()}
    {/if}
  </div>
</Popup>

<style>
  .ads-tabs-more {
    box-sizing: border-box;
    flex: none;
    align-self: stretch;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 32px;
    margin: 0;
    padding: 8px 16px;
    border: 0;
    border-radius: var(--ads-radius-md);
    background: transparent;
    color: var(--ads-tabs-color);
    font: inherit;
    line-height: 1;
    cursor: pointer;
  }

  .ads-tabs-more:hover {
    color: var(--ads-tabs-color-hover);
  }

  .ads-tabs-more:active {
    color: var(--ads-tabs-color-active);
  }

  .ads-tabs-more:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: calc(-1 * var(--ads-focus-outline-width));
  }

  /* Every tab fits: the button takes no room and no focus, but its size stays known. */
  .ads-tabs-more-unused {
    position: absolute;
    visibility: hidden;
  }

  .ads-tabs-popup {
    border-radius: var(--ads-dropdown-radius);
    background: var(--ads-menu-popup-bg);
    box-shadow: var(--ads-menu-popup-shadow);
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: 1.5714285714285714;
    text-align: start;
  }

  .ads-tabs-menu {
    box-sizing: border-box;
    min-width: 120px;
    max-width: min(320px, calc(100vw - 16px));
    max-height: var(--ads-tabs-popup-max-height);
    margin: 0;
    padding: var(--ads-dropdown-padding);
    overflow-y: auto;
    overscroll-behavior: contain;
    list-style: none;
  }

  .ads-tabs-menu-item {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    min-height: var(--ads-dropdown-item-height);
    padding: 5px var(--ads-dropdown-item-padding-inline);
    border-radius: var(--ads-dropdown-item-radius);
    cursor: pointer;
  }

  .ads-tabs-menu-item:hover {
    background: var(--ads-dropdown-item-hover-bg);
  }

  .ads-tabs-menu-item:focus {
    outline: none;
  }

  .ads-tabs-menu-item:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: calc(-1 * var(--ads-focus-outline-width));
  }

  .ads-tabs-menu-item-disabled {
    background: none;
    color: var(--ads-tabs-color-disabled);
    cursor: not-allowed;
  }

  .ads-tabs-menu-icon {
    flex: none;
    display: inline-flex;
    margin-inline-end: var(--ads-dropdown-item-icon-gap);
  }

  .ads-tabs-menu-label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ads-tabs-menu-remove {
    flex: none;
    display: inline-flex;
    margin-inline: 12px -4px;
    padding: 4px;
    color: var(--ads-tabs-remove-color);
    font-size: 12px;
  }

  .ads-tabs-menu-remove:hover {
    color: var(--ads-tabs-color);
  }

  @media (forced-colors: active) {
    .ads-tabs-popup {
      border: 1px solid CanvasText;
    }

    .ads-tabs-menu-item-disabled {
      color: GrayText;
    }
  }
</style>
