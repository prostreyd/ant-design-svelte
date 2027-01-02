<script lang="ts">
  import { localeSection } from '../internal/config/locale.js';
  import { pick } from '../internal/config/merge.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { configAttributes, configStyle } from '../internal/config/portal.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { untrack } from 'svelte';
  import { waitForLeave } from '../internal/anim/leave.js';
  import { setCompact } from '../internal/compact/context.js';
  import { setFieldStatus } from '../internal/status/context.js';
  import { isProduction } from '../internal/env.js';
  import Icon from '../internal/icons/Icon.svelte';
  import { focusQuietly } from '../internal/overlay/focus.js';
  import { claimMask, maskCovered } from '../internal/overlay/masks.svelte.js';
  import { openOverlay } from '../internal/overlay/overlay.js';
  import { lockScroll } from '../internal/overlay/scrollLock.js';
  import { portal, type PortalContainer } from '../internal/portal/portal.svelte.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { getDrawerParent, setDrawerParent } from './context.js';
  import { clampSize, containerSize, isHorizontal, keyChange, limitsFor, sizeAtPointer } from './resize.js';
  import type { DrawerPlacement, DrawerProps, DrawerText } from './types.js';

  const uid = $props.id();

  // A Drawer opened from a compact block is not part of it (specs/space.md, C9).
  setCompact(undefined);
  // Nor do they show the status of the form item it is opened from (specs/form.md, S4).
  setFieldStatus(undefined);

  let {
    open = $bindable(false),
    title = undefined,
    extra = undefined,
    children,
    footer = undefined,
    placement = 'right',
    size = 'default',
    closable: closableOwn = undefined,
    closeIcon,
    mask: maskOwn = undefined,
    keyboard = true,
    push = undefined,
    zIndex,
    container,
    destroyOnHidden = false,
    forceRender = false,
    focusable: focusableOwn = undefined,
    resizable = false,
    maxSize,
    minSize,
    drawerRender,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    rootClassName,
    rootStyle,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    onclose,
    onafteropenchange,
    ...rest
  }: DrawerProps = $props();

  // The layer lands in the body: it carries the direction and the palette of the providers above (ConfigProvider, C5).
  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'drawer'));
  // The look of the `drawer` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.drawer as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const closable = $derived(pick(closableOwn, preset?.closable as typeof closableOwn, true));
  const focusable = $derived(pick(focusableOwn, preset?.focusable as typeof focusableOwn, undefined));
  const mask = $derived(pick(maskOwn, preset?.mask as typeof maskOwn, true));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  const configAttrs = $derived(configAttributes(config.current));

  /** The layer exists in the page: from the first opening (or from the start with `forceRender`), until `destroyOnHidden` removes it. */
  let mounted = $state(false);
  /** The layer is visible: open, or still playing its leave animation. */
  let shown = $state(false);
  /** The enter animation is playing. A change of `placement` while open is not an opening and does not animate. */
  let entering = $state(false);
  let rootElement = $state<HTMLElement | null>(null);
  let wrapperElement = $state<HTMLElement | null>(null);
  let sectionElement = $state<HTMLElement | null>(null);

  let cancelLeave: (() => void) | null = null;
  let cancelEnter: (() => void) | null = null;

  const hasText = (value: DrawerText | null | undefined) => value !== undefined && value !== null && value !== '';
  const hasTitle = $derived(hasText(title));
  const hasExtra = $derived(hasText(extra));
  const hasFooter = $derived(hasText(footer));
  const titleId = `ads-drawer-title-${uid}`;
  const showClose = $derived(closable !== false);
  const closableConfig = $derived(typeof closable === 'object' && closable !== null ? closable : {});
  const closeIconSnippet = $derived(closableConfig.closeIcon ?? closeIcon);
  const closeAtEnd = $derived(closableConfig.placement === 'end');
  const hasHeader = $derived(hasTitle || hasExtra || showClose);
  const maskEnabled = $derived(mask === false ? false : typeof mask === 'object' && mask !== null ? mask.enabled !== false : true);
  const maskClosable = $derived(typeof mask === 'object' && mask !== null ? mask.closable !== false : true);
  /** Rendered in place (`container={false}`): a local panel of its parent. */
  const local = $derived(container === false);
  /** Modal: the page is locked, out of reach and the focus is trapped. A Drawer with no mask, or a local one, is a side panel (specs/drawer.md, D1, R15). */
  const modal = $derived(maskEnabled && !local);
  const dataState = $derived(open ? 'open' : 'closed');
  // A modal Drawer claims its place among the masks while it is shown. Opened over another layer that dims the page (a Drawer, a Modal) it draws no second
  // dimming: its mask stays, clear, to take the press outside the panel (specs/drawer.md, D3). A local or a mask-less Drawer takes no part.
  let maskId = $state(0);
  const covered = $derived(maskId !== 0 && maskCovered(maskId));
  $effect(() => {
    if (!shown || !modal) return;
    const claim = claimMask();
    maskId = claim.id;
    return () => {
      claim.release();
      maskId = 0;
    };
  });
  const motion = $derived(open ? (entering ? 'enter' : undefined) : shown ? 'leave' : undefined);
  const horizontal = $derived(isHorizontal(placement));

  // ---- size ----
  /** The size the user dragged the panel to, in px; it goes when `size` or `placement` changes. */
  let resizedSize = $state<number | null>(null);
  // A derived value, so that the effect runs again only when the size or the side really changes, not each time a parent sets the same props again.
  const sizeIdentity = $derived(`${placement}:${size}`);
  /** A panel of no size could be neither read nor closed: a mistake of the application, the default in production. */
  const checkedSize = $derived.by(() => {
    if (typeof size !== 'number' || size > 0) return size;
    if (!isProduction()) throw new RangeError('Drawer size must be a number above 0, a CSS length, `default` or `large`.');
    return 'default';
  });
  $effect(() => {
    void sizeIdentity;
    untrack(() => (resizedSize = null));
  });
  const sizeCss = $derived(
    resizedSize !== null
      ? `${resizedSize}px`
      : checkedSize === 'default'
        ? 'var(--ads-drawer-size)'
        : checkedSize === 'large'
          ? 'var(--ads-drawer-size-lg)'
          : typeof checkedSize === 'number'
            ? `${checkedSize}px`
            : checkedSize
  );

  // ---- push (nested Drawers) ----
  const parent = getDrawerParent();
  /** The nested Drawers that are open now (an entry for each, so that it is taken out by identity). */
  const nested = $state<{ side: DrawerPlacement }[]>([]);
  setDrawerParent({
    register(side) {
      const entry = { side };
      untrack(() => nested.push(entry));
      // An effect cleans up once, so the entry is still there.
      return () => untrack(() => nested.splice(nested.indexOf(entry), 1));
    }
  });
  $effect(() => {
    if (!parent || !open || !shown) return;
    return parent.register(placement);
  });
  const pushDistance = $derived(push === false ? null : typeof push === 'object' && push !== null ? (push.distance ?? 180) : 180);
  const pushTransform = $derived.by(() => {
    if (pushDistance === null || !nested.some((entry) => entry.side === placement)) return undefined;
    const length = typeof pushDistance === 'number' ? `${pushDistance}px` : pushDistance;
    const away = `calc(-1 * ${length})`;
    return placement === 'right'
      ? `translateX(${away})`
      : placement === 'left'
        ? `translateX(${length})`
        : placement === 'top'
          ? `translateY(${length})`
          : `translateY(${away})`;
  });

  // The name of the panel is its title; with none, the app has to give `aria-label` or `aria-labelledby`.
  const labelled = $derived(rest['aria-label'] != null || rest['aria-labelledby'] != null);
  let warned = false;
  $effect(() => {
    if (open && !hasTitle && !labelled && !warned && !isProduction()) {
      warned = true;
      console.warn('Drawer: a Drawer with no title needs an `aria-label` or an `aria-labelledby`, or a screen reader cannot name it.');
    }
  });

  /** A text that is no selector is a mistake of the application: told while developing, the body in production. */
  function find(selector: string): HTMLElement | null {
    try {
      return document.querySelector<HTMLElement>(selector);
    } catch (error) {
      if (!isProduction()) throw error;
      return null;
    }
  }

  function resolveContainer(): HTMLElement | null {
    // The own container, else the one of the providers above (ConfigProvider `container`), else the body.
    const chosen = container ?? (config.current.container as typeof container);
    if (chosen === false) return null;
    if (typeof chosen === 'string') return find(chosen) ?? document.body;
    return ((typeof chosen === 'function' ? chosen() : (chosen as PortalContainer)) as HTMLElement | null | undefined) ?? document.body;
  }

  // The layer is moved to its container each time it is shown, and the portal takes it out again when the Drawer is gone.
  const target = () => (shown ? resolveContainer() : null);

  function stopTimers(): void {
    cancelLeave?.();
    cancelLeave = null;
    cancelEnter?.();
    cancelEnter = null;
  }

  function finishLeave(): void {
    stopTimers();
    shown = false;
    entering = false;
    if (destroyOnHidden) mounted = false;
    onafteropenchange?.(false);
  }

  // The Drawer is in the page ahead of the first opening when it is asked to be.
  $effect(() => {
    if (forceRender) untrack(() => (mounted = true));
  });

  // The lifecycle: opening shows the layer (and puts it in the page the first time); closing plays the leave animation and hides it.
  $effect(() => {
    const wantOpen = open;
    untrack(() => {
      if (wantOpen) {
        stopTimers();
        mounted = true;
        shown = true;
        entering = true;
      } else if (shown) {
        stopTimers();
        entering = false;
        cancelLeave = waitForLeave(sectionElement, finishLeave);
      }
    });
  });

  // The enter animation has ended.
  $effect(() => {
    if (!open || !shown || !sectionElement) return;
    const panel = sectionElement;
    untrack(() => {
      cancelEnter?.();
      cancelEnter = waitForLeave(panel, () => {
        entering = false;
        onafteropenchange?.(true);
      });
    });
    return () => {
      cancelEnter?.();
      cancelEnter = null;
    };
  });

  // While a modal Drawer is open it holds the page: what is behind it, focus, and Escape (`specs/overlay.md`). The scroll is held by the next effect.
  // Focus goes to the panel itself (specs/drawer.md, D4), which carries the role and the name.
  $effect(() => {
    if (!open || !shown || !modal || !rootElement || !sectionElement) return;
    const root = rootElement;
    const panel = sectionElement;
    return openOverlay({
      root: panel,
      scope: root,
      lockScroll: false,
      trapFocus: focusable?.trap !== false,
      restoreFocus: focusable?.focusTriggerAfterClose !== false,
      escape: () => keyboard,
      dismiss: (_reason, event) => cancel(event)
    });
  });

  // A non-modal Drawer (no mask, or rendered in place) is not in the stack of the overlay: the stack gives Escape to its topmost layer only,
  // and a layer that did not close on it would keep a Modal below it from closing. It moves focus in and gives it back itself.
  $effect(() => {
    if (!open || !shown || modal || !sectionElement) return;
    const panel = sectionElement;
    const active = document.activeElement;
    const previous = active instanceof HTMLElement && active !== document.body ? active : null;
    focusQuietly(panel);
    return () => {
      if (focusable?.focusTriggerAfterClose === false || !previous || !previous.isConnected) return;
      const now = document.activeElement;
      if (!now || now === document.body || panel.contains(now)) focusQuietly(previous);
    };
  });

  // Escape closes a non-modal Drawer while focus is inside it (not from the page, where a widget may use Escape itself). The listener is on the
  // window, so it runs after the popups' (an open Select closes first) and after the stack's (a Modal that is open keeps its Escape).
  $effect(() => {
    if (!open || !shown || modal || !keyboard) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) return;
      if (!sectionElement?.contains(document.activeElement)) return;
      try {
        cancel(event);
      } finally {
        event.preventDefault();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // The page does not scroll while a modal Drawer is shown, **up to the end of its leave animation** (the lesson of the Modal, specs/modal.md, P23).
  $effect(() => {
    if (!shown || !modal) return;
    return lockScroll();
  });

  $effect(
    () => () => {
      stopTimers();
    }
  );

  /** A way to close: the handler may refuse with `event.preventDefault()`. */
  function cancel(event: MouseEvent | KeyboardEvent): void {
    onclose?.(event);
    if (event.defaultPrevented) return;
    open = false;
  }

  function handleClose(event: MouseEvent): void {
    if (closableConfig.disabled) return;
    cancel(event);
  }

  // A press on the mask closes only when it started there as well (selecting text and letting go on the mask does not).
  let pressStartedOnMask = false;
  function handleMaskDown(): void {
    pressStartedOnMask = true;
  }
  function handleMaskClick(event: MouseEvent): void {
    const started = pressStartedOnMask;
    pressStartedOnMask = false;
    if (!started || !maskClosable) return;
    cancel(event);
  }

  // ---- resizing (specs/drawer.md, R16) ----
  const canResize = $derived(resizable === true || (typeof resizable === 'object' && resizable !== null));
  const resizeConfig = $derived(typeof resizable === 'object' && resizable !== null ? resizable : {});
  let dragging = $state(false);
  let measuredSize = $state(0);
  let limits = $state({ min: 0, max: 0 });
  let dragPointer: number | null = null;

  /** Reads the size of the panel and the limits from the page. */
  function measure(): void {
    // Called with the layer in the page: by the effect below, or by the strip, which is inside it.
    const area = (rootElement as HTMLElement).getBoundingClientRect();
    const panel = (wrapperElement as HTMLElement).getBoundingClientRect();
    measuredSize = Math.round(horizontal ? panel.width : panel.height);
    limits = limitsFor(containerSize(placement, area), minSize, maxSize);
  }

  $effect(() => {
    if (!canResize || !shown || !rootElement || !wrapperElement) return;
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(rootElement);
    observer.observe(wrapperElement);
    return () => observer.disconnect();
  });

  /** Sets a new size (clamped, whole px) and tells the app, when it changed. */
  function resizeTo(raw: number): boolean {
    measure();
    const next = Math.round(clampSize(raw, limits));
    if (next === measuredSize) return false;
    resizedSize = next;
    measuredSize = next;
    resizeConfig.onresize?.(next);
    return true;
  }

  function startResize(event: PointerEvent): void {
    if (event.button !== 0 || !event.isPrimary || dragPointer !== null) return;
    // No compatibility mouse events: the page's text is not selected by the drag.
    event.preventDefault();
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    dragPointer = event.pointerId;
    dragging = true;
    measure();
    resizeConfig.onresizestart?.();
  }

  function moveResize(event: PointerEvent): void {
    if (dragPointer !== event.pointerId || !rootElement) return;
    resizeTo(sizeAtPointer(placement, rootElement.getBoundingClientRect(), event.clientX, event.clientY));
  }

  function endResize(event: PointerEvent): void {
    if (dragPointer !== event.pointerId) return;
    dragPointer = null;
    dragging = false;
    resizeConfig.onresizeend?.();
  }

  function resizeKey(event: KeyboardEvent): void {
    const change = keyChange(placement, event.key, event.shiftKey);
    if (change === null) return;
    event.preventDefault();
    measure();
    const raw = change === 'min' ? limits.min : change === 'max' ? limits.max : measuredSize + change;
    // A key press is one gesture; at a limit nothing changes and nothing is reported.
    if (Math.round(clampSize(raw, limits)) === measuredSize) return;
    resizeConfig.onresizestart?.();
    resizeTo(raw);
    resizeConfig.onresizeend?.();
  }

</script>

{#snippet text(value: DrawerText)}
  {#if typeof value === 'function'}{@render value()}{:else}{value}{/if}
{/snippet}

{#snippet closeButton()}
  <button
    type="button"
    class={classList('ads-drawer-close', closeAtEnd && 'ads-drawer-close-end', classNames?.close)}
    style={styleText(styles?.close)}
    aria-label={closableConfig['aria-label'] ?? lang?.close ?? 'Close'}
    disabled={closableConfig.disabled}
    onclick={handleClose}
  >
    {#if closeIconSnippet}{@render closeIconSnippet()}{:else}<Icon name="close" />{/if}
  </button>
{/snippet}

{#snippet content()}
  {#if hasHeader}
    <div class={classList('ads-drawer-header', classNames?.header)} style={styleText(styles?.header)}>
      <div class="ads-drawer-header-title">
        {#if showClose && !closeAtEnd}{@render closeButton()}{/if}
        {#if hasTitle}
          <div class={classList('ads-drawer-title', classNames?.title)} style={styleText(styles?.title)} id={titleId}>
            {@render text(title as DrawerText)}
          </div>
        {/if}
      </div>
      {#if hasExtra}
        <div class={classList('ads-drawer-extra', classNames?.extra)} style={styleText(styles?.extra)}>{@render text(extra as DrawerText)}</div>
      {/if}
      {#if showClose && closeAtEnd}{@render closeButton()}{/if}
    </div>
  {/if}
  <div class={classList('ads-drawer-body', classNames?.body)} style={styleText(styles?.body)}>{@render children?.()}</div>
  {#if hasFooter}
    <div class={classList('ads-drawer-footer', classNames?.footer)} style={styleText(styles?.footer)}>{@render text(footer as DrawerText)}</div>
  {/if}
{/snippet}

{#if mounted}
  <div
    {...configAttrs}
    class={classList('ads-drawer-root', rootClassName, classNames?.root)}
    style={styleText(configStyle(config.current), zIndex !== undefined && `z-index: ${zIndex}`, rootStyle, styles?.root)}
    hidden={!shown}
    data-state={dataState}
    data-placement={placement}
    data-local={local || undefined}
    data-dragging={dragging || undefined}
    bind:this={rootElement}
    {@attach portal(target)}
  >
    {#if maskEnabled}
      <!-- A press on the mask: a mouse or a finger (the panel has its own keys; the mask is not in the tab order). -->
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <div
        class={classList('ads-drawer-mask', classNames?.mask)}
        style={styleText(styles?.mask)}
        data-state={dataState}
        data-covered={covered || undefined}
        onpointerdown={handleMaskDown}
        onclick={handleMaskClick}
      ></div>
    {/if}
    <div
      class={classList('ads-drawer-wrapper', classNames?.wrapper)}
      style={styleText(horizontal ? `width: ${sizeCss}` : `height: ${sizeCss}`, pushTransform && `transform: ${pushTransform}`, styles?.wrapper)}
      bind:this={wrapperElement}
    >
      <div
        role="dialog"
        aria-modal={modal ? 'true' : 'false'}
        aria-labelledby={hasTitle ? titleId : undefined}
        tabindex="-1"
        {...rest}
        class={classList('ads-drawer-section', customClass, classNames?.section)}
        style={styleText(customStyle, styles?.section)}
        data-state={dataState}
        data-motion={motion}
        bind:this={sectionElement}
      >
        {#if drawerRender}{@render drawerRender(content)}{:else}{@render content()}{/if}
        {#if canResize}
          <!-- The strip is a focusable separator (the "Window Splitter" pattern of the APG, a widget): a drag, or the arrow keys, Home and End. -->
          <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
          <div
            class={classList('ads-drawer-dragger', `ads-drawer-dragger-${placement}`, classNames?.dragger)}
            style={styleText(styles?.dragger)}
            role="separator"
            tabindex="0"
            aria-orientation={horizontal ? 'vertical' : 'horizontal'}
            aria-valuenow={measuredSize}
            aria-valuemin={limits.min}
            aria-valuemax={limits.max}
            aria-label={resizeConfig['aria-label'] ?? lang?.resize ?? 'Resize'}
            data-dragging={dragging || undefined}
            onpointerdown={startResize}
            onpointermove={moveResize}
            onpointerup={endResize}
            onpointercancel={endResize}
            onlostpointercapture={endResize}
            onkeydown={resizeKey}
          ></div>
        {/if}
      </div>
    </div>
  </div>
{/if}

<style>
  /* The layer: fixed over the whole window (absolute over the nearest positioned parent when rendered in place), under the popup layers
     (a Select in a Drawer opens above it). It takes no press itself: only the mask and the panel do, so a Drawer with no mask lets the page through. */
  .ads-drawer-root {
    position: fixed;
    inset: 0;
    z-index: var(--ads-drawer-z-index);
    overflow: hidden;
    pointer-events: none;
  }

  .ads-drawer-root[data-local] {
    position: absolute;
  }

  .ads-drawer-root[hidden] {
    display: none;
  }

  .ads-drawer-mask {
    position: absolute;
    inset: 0;
    background-color: var(--ads-drawer-mask-bg);
    pointer-events: auto;
    transition: background-color var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease);
  }

  /* Over another layer that already dims the page: no second dimming, but the mask still takes the press outside the panel. */
  .ads-drawer-mask[data-covered] {
    background-color: transparent;
  }

  /* The box that sits on its edge: it has the size and moves when a nested Drawer pushes it. The panel slides inside it. */
  .ads-drawer-wrapper {
    position: absolute;
    display: flex;
    box-sizing: border-box;
    pointer-events: none;
    transition: transform var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease);
  }

  .ads-drawer-root[data-placement='right'] .ads-drawer-wrapper {
    inset-block: 0;
    right: 0;
    max-width: 100%;
  }

  .ads-drawer-root[data-placement='left'] .ads-drawer-wrapper {
    inset-block: 0;
    left: 0;
    max-width: 100%;
  }

  .ads-drawer-root[data-placement='top'] .ads-drawer-wrapper {
    inset-inline: 0;
    top: 0;
    max-height: 100%;
  }

  .ads-drawer-root[data-placement='bottom'] .ads-drawer-wrapper {
    inset-inline: 0;
    bottom: 0;
    max-height: 100%;
  }

  .ads-drawer-section {
    position: relative;
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    box-sizing: border-box;
    min-width: 0;
    min-height: 0;
    outline: none;
    background-color: var(--ads-drawer-bg);
    color: var(--ads-drawer-body-color);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: 1.5714285714285714;
    pointer-events: auto;
  }

  .ads-drawer-root[data-placement='right'] .ads-drawer-section {
    box-shadow: var(--ads-drawer-shadow-right);
  }

  .ads-drawer-root[data-placement='left'] .ads-drawer-section {
    box-shadow: var(--ads-drawer-shadow-left);
  }

  .ads-drawer-root[data-placement='top'] .ads-drawer-section {
    box-shadow: var(--ads-drawer-shadow-top);
  }

  .ads-drawer-root[data-placement='bottom'] .ads-drawer-section {
    box-shadow: var(--ads-drawer-shadow-bottom);
  }

  .ads-drawer-header {
    display: flex;
    flex: none;
    align-items: center;
    box-sizing: border-box;
    padding: var(--ads-drawer-header-padding);
    border-block-end: 1px solid var(--ads-drawer-header-border);
  }

  .ads-drawer-header-title {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: var(--ads-drawer-close-gap);
    min-width: min(5em, 30%);
  }

  .ads-drawer-title {
    flex: 1 1 auto;
    min-width: 0;
    color: var(--ads-drawer-title-color);
    font-size: var(--ads-drawer-title-font-size);
    font-weight: var(--ads-drawer-title-font-weight);
    line-height: var(--ads-drawer-title-line-height);
    overflow-wrap: anywhere;
  }

  /* As wide as its buttons; a long text wraps beside the title. */
  .ads-drawer-extra {
    flex: 0 1 auto;
    overflow-wrap: anywhere;
  }

  .ads-drawer-close {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--ads-drawer-close-size);
    height: var(--ads-drawer-close-size);
    padding: 0;
    border: 0;
    border-radius: var(--ads-radius-sm);
    background: transparent;
    color: var(--ads-drawer-close-color);
    font-size: 16px;
    cursor: pointer;
    transition:
      color var(--ads-motion-duration) var(--ads-motion-ease),
      background-color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-drawer-close-end {
    margin-inline-start: var(--ads-drawer-close-gap);
  }

  .ads-drawer-close:hover:not(:disabled) {
    background-color: var(--ads-drawer-close-bg-hover);
    color: var(--ads-drawer-close-color-hover);
  }

  .ads-drawer-close:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 1px;
  }

  .ads-drawer-close:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* The body scrolls on its own; the header and the footer stay where they are. A block formatting context: the margins of the first and
     the last element of the content stay in the body. */
  .ads-drawer-body {
    display: flow-root;
    flex: 1 1 auto;
    box-sizing: border-box;
    min-height: 0;
    padding: var(--ads-drawer-body-padding);
    overflow: auto;
    overflow-wrap: break-word;
  }

  .ads-drawer-footer {
    flex: none;
    box-sizing: border-box;
    padding: var(--ads-drawer-footer-padding);
    overflow-wrap: break-word;
    border-block-start: 1px solid var(--ads-drawer-footer-border);
  }

  /* The resize strip: a hit area wider than the visible line, half of it outside the panel. The line is on the inner edge. */
  .ads-drawer-dragger {
    position: absolute;
    z-index: 1;
    box-sizing: border-box;
    outline: none;
    touch-action: none;
    user-select: none;
  }

  .ads-drawer-dragger::after {
    content: '';
    position: absolute;
    background-color: transparent;
    transition: background-color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-drawer-dragger-right,
  .ads-drawer-dragger-left {
    inset-block: 0;
    width: var(--ads-drawer-dragger-hit);
    cursor: col-resize;
  }

  .ads-drawer-dragger-right {
    left: calc(var(--ads-drawer-dragger-hit) / -2);
  }

  .ads-drawer-dragger-left {
    right: calc(var(--ads-drawer-dragger-hit) / -2);
  }

  .ads-drawer-dragger-right::after,
  .ads-drawer-dragger-left::after {
    inset-block: 0;
    width: var(--ads-drawer-dragger-size);
  }

  .ads-drawer-dragger-right::after {
    left: calc(var(--ads-drawer-dragger-hit) / 2);
  }

  .ads-drawer-dragger-left::after {
    right: calc(var(--ads-drawer-dragger-hit) / 2);
  }

  .ads-drawer-dragger-top,
  .ads-drawer-dragger-bottom {
    inset-inline: 0;
    height: var(--ads-drawer-dragger-hit);
    cursor: row-resize;
  }

  .ads-drawer-dragger-top {
    bottom: calc(var(--ads-drawer-dragger-hit) / -2);
  }

  .ads-drawer-dragger-bottom {
    top: calc(var(--ads-drawer-dragger-hit) / -2);
  }

  .ads-drawer-dragger-top::after,
  .ads-drawer-dragger-bottom::after {
    inset-inline: 0;
    height: var(--ads-drawer-dragger-size);
  }

  .ads-drawer-dragger-top::after {
    bottom: calc(var(--ads-drawer-dragger-hit) / 2);
  }

  .ads-drawer-dragger-bottom::after {
    top: calc(var(--ads-drawer-dragger-hit) / 2);
  }

  .ads-drawer-dragger:hover::after,
  .ads-drawer-dragger:focus-visible::after,
  .ads-drawer-dragger[data-dragging]::after {
    background-color: var(--ads-drawer-dragger-hover-bg);
  }

  .ads-drawer-dragger:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: -1px;
  }

  @keyframes ads-drawer-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes ads-drawer-fade-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  @keyframes ads-drawer-in-right {
    from {
      transform: translateX(100%);
    }
    to {
      transform: none;
    }
  }

  @keyframes ads-drawer-out-right {
    from {
      transform: none;
    }
    to {
      transform: translateX(100%);
    }
  }

  @keyframes ads-drawer-in-left {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: none;
    }
  }

  @keyframes ads-drawer-out-left {
    from {
      transform: none;
    }
    to {
      transform: translateX(-100%);
    }
  }

  @keyframes ads-drawer-in-top {
    from {
      transform: translateY(-100%);
    }
    to {
      transform: none;
    }
  }

  @keyframes ads-drawer-out-top {
    from {
      transform: none;
    }
    to {
      transform: translateY(-100%);
    }
  }

  @keyframes ads-drawer-in-bottom {
    from {
      transform: translateY(100%);
    }
    to {
      transform: none;
    }
  }

  @keyframes ads-drawer-out-bottom {
    from {
      transform: none;
    }
    to {
      transform: translateY(100%);
    }
  }

  .ads-drawer-mask[data-state='open'] {
    animation: ads-drawer-fade-in var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  .ads-drawer-mask[data-state='closed'] {
    animation: ads-drawer-fade-out var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  /* The panel slides in from its own edge by its own size, and out again; the enter plays only while the Drawer opens (`data-motion`), so a change of side does not animate. */
  .ads-drawer-root[data-placement='right'] .ads-drawer-section[data-motion='enter'] {
    animation: ads-drawer-in-right var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  .ads-drawer-root[data-placement='right'] .ads-drawer-section[data-motion='leave'] {
    animation: ads-drawer-out-right var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  .ads-drawer-root[data-placement='left'] .ads-drawer-section[data-motion='enter'] {
    animation: ads-drawer-in-left var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  .ads-drawer-root[data-placement='left'] .ads-drawer-section[data-motion='leave'] {
    animation: ads-drawer-out-left var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  .ads-drawer-root[data-placement='top'] .ads-drawer-section[data-motion='enter'] {
    animation: ads-drawer-in-top var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  .ads-drawer-root[data-placement='top'] .ads-drawer-section[data-motion='leave'] {
    animation: ads-drawer-out-top var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  .ads-drawer-root[data-placement='bottom'] .ads-drawer-section[data-motion='enter'] {
    animation: ads-drawer-in-bottom var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  .ads-drawer-root[data-placement='bottom'] .ads-drawer-section[data-motion='leave'] {
    animation: ads-drawer-out-bottom var(--ads-drawer-motion-duration) var(--ads-drawer-motion-ease) both;
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-drawer-mask[data-state],
    .ads-drawer-section[data-motion],
    .ads-drawer-mask,
    .ads-drawer-wrapper,
    .ads-drawer-close,
    .ads-drawer-dragger::after {
      animation: none !important;
      transition: none;
    }
  }

  /* The shadow is gone in a forced-colors mode: the panel gets a border on its inner edge. The mask is kept translucent (the system would make it opaque). */
  @media (forced-colors: active) {
    .ads-drawer-root[data-placement='right'] .ads-drawer-section {
      border-inline-start: 1px solid CanvasText;
    }

    .ads-drawer-root[data-placement='left'] .ads-drawer-section {
      border-inline-end: 1px solid CanvasText;
    }

    .ads-drawer-root[data-placement='top'] .ads-drawer-section {
      border-block-end: 1px solid CanvasText;
    }

    .ads-drawer-root[data-placement='bottom'] .ads-drawer-section {
      border-block-start: 1px solid CanvasText;
    }

    .ads-drawer-mask {
      forced-color-adjust: none;
    }

    .ads-drawer-close {
      border: 1px solid ButtonText;
      color: ButtonText;
    }

    .ads-drawer-close:focus-visible,
    .ads-drawer-dragger:focus-visible {
      outline-color: Highlight;
    }

    .ads-drawer-dragger::after {
      forced-color-adjust: none;
    }

    .ads-drawer-dragger:hover::after,
    .ads-drawer-dragger:focus-visible::after,
    .ads-drawer-dragger[data-dragging]::after {
      background-color: Highlight;
    }
  }
</style>
