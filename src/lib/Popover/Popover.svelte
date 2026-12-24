<script lang="ts">
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClassNames, joinStyles, type PresetLook } from '../internal/config/look.js';
  /**
   * Popover: a card with a title and content next to an element (specs/popover.md). The card is a non-modal dialog: a click
   * opening moves focus into it, Tab from the trigger reaches it, Escape closes it and gives focus back to the trigger.
   */
  import { tick, untrack } from 'svelte';
  import { contrastText } from '../internal/contrast.js';
  import { resolveOption } from '../internal/options.js';
  import { focusableIn, focusQuietly, tabbables } from '../internal/overlay/focus.js';
  import Popup from '../internal/popup/Popup.svelte';
  import { takePopupDialog } from '../internal/popup/dialog.js';
  import { linkAttributes, trackTrigger } from '../internal/popup/trigger.js';
  import { popupTriggers } from '../internal/popup/triggers.js';
  import { POPUP_PLACEMENTS } from '../internal/popup/types.js';
  import { customFill, presetColor } from '../internal/presetColors.js';
  import { classList, styleText } from '../internal/semantic.js';
  import type { PopoverPlacement, PopoverText, PopoverProps } from './types.js';

  const uid = $props.id();
  /** Set by a component built on this one (Popconfirm): the role, the name, the description, whether the user may open it. */
  const dialog = takePopupDialog();

  let {
    title,
    content,
    children,
    open = $bindable(false),
    onopenchange,
    placement = 'top',
    trigger = ['hover', 'focus'],
    mouseEnterDelay = 0.1,
    mouseLeaveDelay = 0.1,
    arrow = true,
    autoAdjustOverflow = true,
    color,
    zIndex,
    container,
    destroyOnHidden = false,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    anchor
  }: PopoverProps = $props();

  // The settings of the providers above (ConfigProvider).
  const config = readConfig();
  // The look of the `popover` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const look = $derived(config.current.components.popover as PresetLook | undefined);
  const classNames = $derived(joinClassNames(look?.classNames, ownClassNames));
  const styles = $derived(joinStyles(look?.styles, ownStyles));

  const TRIGGERS = ['hover', 'focus', 'click', 'contextMenu'] as const;
  const cardId = $derived(`ads-popover-${uid}`);
  const titleId = $derived(`ads-popover-${uid}-title`);

  const resolvedPlacement = $derived(
    resolveOption('Popover', 'placement', placement, POPUP_PLACEMENTS, 'top') as PopoverPlacement
  );
  const triggers = $derived(
    (Array.isArray(trigger) ? [...trigger] : [trigger]).map((value) =>
      resolveOption('Popover', 'trigger', value, TRIGGERS, 'hover')
    )
  );

  const filled = (value: PopoverText | undefined) => value !== undefined && value !== null && value !== '';
  const hasTitle = $derived(filled(title));
  const hasContent = $derived(filled(content));
  /** There is something to show. An empty popover never opens and puts nothing on its trigger. */
  const usable = $derived(hasTitle || hasContent);
  const popupOpen = $derived(open && usable);
  /** The user may open it: the trigger works and announces its state. */
  const userCanOpen = $derived(usable && !(dialog?.disabled() ?? false));
  const labelledBy = $derived(hasTitle ? titleId : dialog?.labelledby());

  /** The positioned root of the popup, once the first opening created it. */
  let panel = $state<HTMLElement | null>(null);
  /** The wrapper of the trigger. With `anchor` it is not the anchor, and a press on it is still not a press outside. */
  let wrapper = $state<HTMLElement | null>(null);
  /** The card: the dialog. */
  let card = $state<HTMLElement | null>(null);
  /** The first element of the wrapper, and what takes focus in it. */
  let firstElement = $state<HTMLElement | null>(null);
  let firstFocusable = $state<HTMLElement | null>(null);

  const track = trackTrigger('Popover', (found) => {
    firstElement = found.element;
    firstFocusable = found.focusTarget;
  });

  const anchorElement = $derived(anchor ?? firstElement);
  /**
   * What takes focus in the trigger: where the state is announced and where focus comes back. A trigger with nothing that
   * takes focus (a plain `<span>`) gets no state: `aria-expanded` is not allowed on an element with no role. With `anchor`
   * it is the anchor, unless nothing in it takes focus: then the trigger inside the wrapper (the button that the card stands
   * next to a label for).
   */
  const triggerTarget = $derived(anchor ? (focusableIn(anchor) ?? firstFocusable) : firstFocusable);

  // ---- Open and closed -------------------------------------------------------------------------------------

  /** Changes the open state on behalf of the user. The parent may refuse (a function binding). */
  function setOpen(next: boolean): void {
    open = next;
    onopenchange?.(next);
  }

  /** A click or a context menu on the trigger is being handled: an opening by it moves focus into the card. */
  let pressing = false;
  /** Focus goes into the card once it is on the page. */
  let focusOnOpen = false;

  // Listened to in the capture phase, so the mark is there before the trigger helper opens the card in the same event.
  function notePress(node: HTMLElement): () => void {
    const mark = () => {
      pressing = true;
      setTimeout(() => (pressing = false));
    };
    node.addEventListener('click', mark, true);
    node.addEventListener('contextmenu', mark, true);
    return () => {
      node.removeEventListener('click', mark, true);
      node.removeEventListener('contextmenu', mark, true);
    };
  }

  function requestOpen(next: boolean): void {
    // Focus given back to the trigger by a closing card must not open it again (a `focus` popover).
    if (next && returning) return;
    if (next && !open && pressing) focusOnOpen = true;
    setOpen(next);
  }

  /** The element that gets focus when the card opens by a press: `autofocus`, else the first one Tab reaches, else the card. */
  function entryOf(element: HTMLElement): HTMLElement {
    return element.querySelector<HTMLElement>('[autofocus]') ?? tabbables(element)[0] ?? element;
  }

  $effect(() => {
    if (!popupOpen || card === null || !focusOnOpen) return;
    focusOnOpen = false;
    const element = card;
    void tick().then(() => {
      if (popupOpen && element.isConnected) focusQuietly(entryOf(element));
    });
  });

  /**
   * An element with `autofocus` asks for focus when it comes to the page (Svelte does, and so does the browser; WebKit even takes it
   * from a field the user is typing in), but only a press moves focus into the card (Q5). In a new card that no press opened such an
   * element is `inert`, which cannot take focus, until the card has been drawn. Without `inert` in the browser it still takes it.
   */
  function holdAutofocus(node: HTMLElement): (() => void) | undefined {
    if (focusOnOpen) return undefined;
    const held = [...node.querySelectorAll('[autofocus]:not([inert])')];
    if (held.length === 0) return undefined;
    const release = () => held.forEach((element) => element.removeAttribute('inert'));
    for (const element of held) element.setAttribute('inert', '');
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(release);
    });
    return () => {
      cancelAnimationFrame(frame);
      release();
    };
  }

  /** Focus is being given back to the trigger by the card. */
  let returning = false;

  function focusTrigger(): void {
    returning = true;
    triggerTarget?.focus({ preventScroll: true });
    returning = false;
  }

  // On closing, whoever caused it (Escape, the parent, a press on a control that closes it): focus in the card goes back to
  // the trigger. Before the update, while the card is still on the page and focus is still in it.
  let wasOpen = false;
  $effect.pre(() => {
    const now = popupOpen;
    untrack(() => {
      if (wasOpen && !now && card?.contains(document.activeElement)) focusTrigger();
      if (!now) focusOnOpen = false;
      wasOpen = now;
    });
  });

  // ---- Tab -------------------------------------------------------------------------------------------------

  const cardShown = () => popupOpen && card !== null && card.isConnected;

  /** Tab from the trigger goes into the card, which is elsewhere in the page (in the container), as for a native popover. */
  function handleTriggerKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || event.shiftKey || event.defaultPrevented || !cardShown()) return;
    const first = tabbables(card as HTMLElement)[0];
    if (!first) return;
    event.preventDefault();
    focusQuietly(first);
  }

  /** Tab past the last element of the card goes on from the trigger; Shift+Tab before the first goes back to the trigger. */
  function handleCardKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || event.defaultPrevented || card === null) return;
    const items = tabbables(card);
    const active = document.activeElement;
    if (event.shiftKey) {
      if (items.length === 0 || active === card || active === items[0]) {
        event.preventDefault();
        focusTrigger();
      }
      return;
    }
    if (items.length === 0 || active === items[items.length - 1]) {
      // No `preventDefault`: focus is put on the trigger, and the browser moves on from there to what follows it.
      focusTrigger();
      // A `focus` popover closes by itself when focus leaves the trigger; one opened by a press is closed here.
      if (!triggers.includes('focus') && (triggers.includes('click') || triggers.includes('contextMenu'))) setOpen(false);
    }
  }

  // ---- Attributes on the trigger ---------------------------------------------------------------------------

  // The trigger says that it opens a dialog, whether it is open, and which one. Only while there is something to show;
  // what the consumer set is kept.
  $effect(() => {
    const target = triggerTarget;
    if (!target || !userCanOpen) return;
    const expanded = popupOpen && panel !== null;
    const set: Array<[string, string]> = [
      ['aria-haspopup', 'dialog'],
      ['aria-expanded', expanded ? 'true' : 'false']
    ];
    if (expanded) set.push(['aria-controls', cardId]);
    return linkAttributes(target, { set });
  });

  // ---- Color -----------------------------------------------------------------------------------------------

  const preset = $derived(presetColor(color));
  const custom = $derived(customFill(color));

  // The text of a custom color: black or white, whichever contrasts more, read from the color the browser resolved on the
  // card. A preset has its text in a token (the Tooltip rule, specs/tooltip.md, 3b).
  // eslint-disable-next-line svelte/prefer-writable-derived
  let customText = $state<string | null>(null);
  $effect(() => {
    customText = card === null || custom === null ? null : contrastText(getComputedStyle(card).backgroundColor);
  });

  const colorStyle = $derived(
    preset !== null
      ? `--ads-popover-bg: var(--ads-tooltip-preset-${preset}); --ads-popover-color: var(--ads-tooltip-preset-${preset}-text); ` +
          `--ads-popover-title-color: var(--ads-tooltip-preset-${preset}-text)`
      : custom !== null
        ? `--ads-popover-bg: ${custom}` +
          (customText ? `; --ads-popover-color: ${customText}; --ads-popover-title-color: ${customText}` : '')
        : undefined
  );
  // The arrow takes the background of the card, so a color or a token set on the popover colors both.
  const frameStyle = $derived(styleText('--ads-popup-arrow-bg: var(--ads-popover-bg)', colorStyle));
  // The shadow is a filter on the root, so that it falls from the arrow too.
  const rootStyle = $derived({ filter: 'var(--ads-popover-shadow)', ...styles?.root });
</script>

<!-- The wrapper only hears what comes from the trigger inside it. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<span
  class="ads-popover-trigger"
  bind:this={wrapper}
  data-ads-trigger
  onkeydown={handleTriggerKeydown}
  {@attach track}
  {@attach notePress}
  {@attach popupTriggers({
    trigger: triggers,
    open: () => open,
    setOpen: (next) => requestOpen(next),
    mouseEnterDelay,
    mouseLeaveDelay,
    panel: () => panel,
    disabled: !userCanOpen
  })}>{@render children?.()}</span>

<Popup
  bind:open={() => popupOpen, setOpen}
  bind:panel
  owner={anchor ? wrapper : null}
  anchor={usable ? anchorElement : null}
  placement={resolvedPlacement}
  {autoAdjustOverflow}
  {arrow}
  {container}
  {zIndex}
  {destroyOnHidden}
  layer="popover"
  dismiss={{ outsidePress: triggers.length > 0 }}
  turnSide
  style={frameStyle}
  rootClass={classNames?.root}
  {rootStyle}
  arrowClass={classNames?.arrow}
  arrowStyle={styles?.arrow}
>
  <div
    class={classList('ads-popover', classNames?.container)}
    style={styleText(styles?.container)}
    role={dialog?.role() ?? 'dialog'}
    id={cardId}
    tabindex="-1"
    aria-labelledby={labelledBy}
    aria-describedby={dialog?.describedby()}
    onkeydown={handleCardKeydown}
    bind:this={card}
    {@attach holdAutofocus}
  >
    {#if hasTitle}
      <div class={classList('ads-popover-title', classNames?.title)} style={styleText(styles?.title)} id={titleId}>
        {#if typeof title === 'function'}{@render title()}{:else}{title}{/if}
      </div>
    {/if}
    {#if hasContent}
      <div class={classList('ads-popover-content', classNames?.content)} style={styleText(styles?.content)}>
        {#if typeof content === 'function'}{@render content()}{:else}{content}{/if}
      </div>
    {/if}
  </div>
</Popup>

<style>
  /* No box of its own: the child lays out as if the wrapper were not there. */
  .ads-popover-trigger {
    display: contents;
  }

  .ads-popover {
    box-sizing: border-box;
    padding: var(--ads-popover-padding);
    border-radius: var(--ads-popover-radius);
    color: var(--ads-popover-color);
    background: var(--ads-popover-bg);
    background-clip: padding-box;
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: 1.5714285714285714;
    text-align: start;
    overflow-wrap: break-word;
    /* As wide as the content (Ant Design has no maximum), but never wider than the screen (the 320 px rule). */
    max-width: calc(100vw - 16px);
  }

  /* Content wider than the screen scrolls inside the card, not the page sideways. */
  .ads-popover-content {
    overflow-x: auto;
  }

  /* The card takes focus only to hold it for the keyboard (a card with nothing to operate): its controls show focus. */
  .ads-popover:focus {
    outline: none;
  }

  .ads-popover-title {
    /* Never wider than the screen allows: the minimum gives way on a narrow phone. */
    min-width: min(var(--ads-popover-title-min-width), calc(100vw - 48px));
    margin-bottom: var(--ads-popover-title-gap);
    color: var(--ads-popover-title-color);
    font-weight: 600;
  }

  .ads-popover-title:last-child {
    margin-bottom: 0;
  }

  /* Colors are replaced by the system colors: without a border the card would melt into the page. */
  @media (forced-colors: active) {
    .ads-popover {
      border: 1px solid CanvasText;
    }
  }
</style>
