<script lang="ts">
  import { configAttributes, configVariables } from '../config/portal.js';
  import { readConfig } from '../config/context.svelte.js';
  import { untrack, type Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { waitForLeave } from '../anim/leave.js';
  import { setCompact } from '../compact/context.js';
  import { setFieldStatus } from '../status/context.js';
  import { resolveOption } from '../options.js';
  import { createPortal, resolveContainer } from '../portal/portal.svelte.js';
  import { classList, styleText, type SemanticStyle } from '../semantic.js';
  import { registerLayer } from './layers.js';
  import { visibleArea, type VisibleArea } from './area.js';
  import { staysOnScreen } from './onScreen.js';
  import { computePlacement, type Box, type PlacementResult } from './placement.js';
  import {
    POPUP_LAYERS,
    POPUP_PLACEMENTS,
    isPopupElement,
    type PopupAnchor,
    type PopupArrow,
    type PopupContainer,
    type PopupDismiss,
    type PopupLayer,
    type PopupPlacement,
    type PopupPoint,
    type PopupSource
  } from './types.js';

  type PopupProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style' | 'id' | 'onmousedown'> & {
    /** Whether the panel is shown. Use `bind:open` for two-way use. */
    open?: boolean;
    /** What the panel is placed next to: an element, a point in viewport coordinates (it moves with the `owner`), or `null` (renders nothing). */
    anchor?: PopupAnchor;
    /** Preferred placement. Mirrored in right-to-left layouts, flipped at the edge of the screen or of a box that clips the panel. */
    placement?: PopupPlacement;
    /** Flip to the opposite side when there is no room, and shift along the edge for an unaligned placement. */
    autoAdjustOverflow?: boolean;
    /** `true`: at least as wide as the anchor. A number: that many px, but never narrower than the anchor. */
    matchWidth?: boolean | number;
    /** Shows an arrow that points at the anchor. */
    arrow?: PopupArrow;
    /** Gap between the anchor and the panel in px. Default 4, or the arrow size plus 2 with an arrow. */
    offset?: number;
    /** Moves the placed panel by `[x, y]` px, after the placement (React and Vue `popupOffset` of a submenu). `x` mirrors in right-to-left. */
    shift?: readonly [number, number];
    /** Where the panel is moved to. Default `document.body`. */
    container?: PopupContainer;
    /** Layer token: popover 1030, dropdown 1050 (also Select), tooltip 1070. */
    layer?: PopupLayer;
    /** Overrides the z-index of the layer. */
    zIndex?: number;
    /** Called when a dismissal (outside press, Escape) asks to close. Not called for a change made by the parent. */
    onopenchange?: (open: boolean, info: { source: PopupSource }) => void;
    /** What closes the popup by itself. Both default to `true`. */
    dismiss?: PopupDismiss;
    /** Remove the content from the DOM on every close. Default: it stays mounted after the first opening. */
    destroyOnHidden?: boolean;
    /** Writes the height there is for the panel on its side to `--ads-popup-available-height`, so its content can scroll. */
    fit?: boolean;
    /** With `autoAdjustOverflow`: an aligned panel that sticks out along the edge takes the other alignment, or moves in. */
    adjustAlign?: boolean;
    /** On a viewport, or in a box, narrower than 400 px the panel is kept inside its width, over its anchor if need be. */
    keepInNarrowWidth?: boolean;
    /** The same at any width (the popups of a Menu). */
    keepInWidth?: boolean;
    /**
     * For a panel whose anchor stays on the screen (in a modal, a drawer), which no scroll of the page brings into view: writes the
     * height there is to `--ads-popup-available-height`, and with less than this many px on either side gives the panel the
     * whole height of the window and moves it over the anchor.
     */
    keepInHeight?: number;
    /** With no room on either side of the anchor the panel goes above or below it, and is kept inside the width of the window or the box. */
    turnSide?: boolean;
    /**
     * An element the panel belongs to that is not its anchor (the trigger of a panel placed at a point or at another
     * element): a press on it is not outside, and a point moves with it. Without an anchor, a popup that holds it is the parent of this one.
     */
    owner?: HTMLElement | null;
    /** Mount the panel (hidden) before the first opening instead of at it (Menu `forceSubMenuRender`). Not on the server. */
    forceMount?: boolean;
    /** A press inside the panel does not take focus from the anchor (a field-anchored popup). Inputs inside still work. */
    preventBlur?: boolean;
    /** Called with the placement actually used, after mirroring and flipping, when it changes. */
    onplacement?: (placement: PopupPlacement) => void;
    /** The positioned element of the panel. Read it with `bind:panel`. */
    panel?: HTMLElement | null;
    /** Id of the visible panel (the `frame`). Generated when not given. */
    id?: string;
    /** Extra classes of the frame. */
    class?: string;
    /** Extra classes of the root, the positioned element that holds the frame (Tooltip `classNames.root`). */
    rootClass?: string;
    /** Inline styles of the root, set one property at a time so they never wipe the placement. */
    rootStyle?: SemanticStyle;
    /** Extra classes of the arrow. */
    arrowClass?: string;
    /** Inline style of the arrow. */
    arrowStyle?: SemanticStyle;
    /** Inline style of the frame. */
    style?: string;
    onmousedown?: HTMLAttributes<HTMLDivElement>['onmousedown'];
    children?: Snippet;
  };

  const uid = $props.id();

  // What a control opens is not part of a compact block around the control (specs/space.md, C9).
  setCompact(undefined);
  // Nor do they show the status of the form item it is opened from (specs/form.md, S4).
  setFieldStatus(undefined);

  let {
    open = $bindable(false),
    anchor = null,
    placement = 'top',
    autoAdjustOverflow = true,
    matchWidth = false,
    arrow = false,
    offset,
    shift,
    container,
    layer = 'dropdown',
    zIndex,
    onopenchange,
    dismiss,
    destroyOnHidden = false,
    fit = false,
    adjustAlign = false,
    keepInNarrowWidth = false,
    keepInWidth = false,
    keepInHeight = undefined,
    turnSide = false,
    owner = null,
    forceMount = false,
    preventBlur = false,
    onplacement,
    panel = $bindable(null),
    id,
    class: customClass,
    style: customStyle,
    rootClass,
    rootStyle,
    arrowClass,
    arrowStyle,
    onmousedown,
    children,
    ...rest
  }: PopupProps = $props();

  const resolvedPlacement = $derived(resolveOption('Popup', 'placement', placement, POPUP_PLACEMENTS, 'top'));
  const resolvedLayer = $derived(resolveOption('Popup', 'layer', layer, POPUP_LAYERS, 'dropdown'));
  const anchorElement = $derived(isPopupElement(anchor) ? anchor : null);
  const arrowOn = $derived(arrow !== false);
  const pointAtCenter = $derived(typeof arrow === 'object' && arrow?.pointAtCenter);
  const frameId = $derived(id ?? `ads-popup-${uid}`);
  const panelClass = $derived(classList('ads-popup', `ads-popup-${resolvedLayer}`, rootClass));

  /** The panel exists in the DOM: from the first opening (never on the server), until `destroyOnHidden` removes it. */
  let mounted = $state(false);
  /** The panel is visible: open, or still playing its leave animation. */
  let shown = $state(false);
  let frame = $state<HTMLElement | null>(null);
  /** Kept out of sight while still open: what the panel stands on is not drawn (specs/popup.md, R3). */
  let away = $state(false);
  /** What has to be drawn for the panel to be: the anchor, or for a point the element the popup belongs to. */
  const standsOn = $derived(anchorElement ?? owner);

  /**
   * Where the point is from the corner of the owner: the point belongs to it and moves with it (specs/popup.md, decision 15).
   * `null` for an element, and for a point with no owner, which stays on the screen. Taken when the point is given, before
   * anything can scroll, and not when the panel is placed: the parent may open it later.
   */
  let held = $state.raw<PopupPoint | null>(null);
  $effect.pre(() => {
    const point = isPopupElement(anchor) ? null : anchor;
    const element = untrack(() => owner);
    if (!point || !element) {
      held = null;
      return;
    }
    const { x, y } = point;
    const from = element.getBoundingClientRect();
    held = { x: x - from.left, y: y - from.top };
  });
  /** The point went out of view and the close was asked for: once, the parent may refuse it. */
  let left = false;

  let leaveCleanup: (() => void) | null = null;
  let lastPlacement: PopupPlacement | null = null;
  // The translation of the last placement: exactly as computed, and as written (rounded to a device pixel). The
  // panel's rectangle minus the written one is where its containing block starts.
  let exact: { x: number; y: number } | null = null;
  let appliedX = 0;
  let appliedY = 0;
  // The width limit of a panel in a box that clips it: the width of the box, and what the content was found to need on top of it.
  let limit = 0;
  let extra = 0;
  /** Follows the sizes that decide the place, while the panel is shown. */
  let observer: ResizeObserver | null = null;
  /** The boxes that clip the panel, and those of them the observer watches. */
  let boxes: Element[] = [];
  let watched: Element[] = [];

  function cancelLeave(): void {
    leaveCleanup?.();
    leaveCleanup = null;
  }

  function finishLeave(): void {
    cancelLeave();
    shown = false;
    away = false;
    if (destroyOnHidden) mounted = false;
    if (panel) {
      delete panel.dataset.positioned;
      panel.style.transform = '';
    }
    lastPlacement = null;
    exact = null;
    appliedX = 0;
    appliedY = 0;
    limit = 0;
    extra = 0;
    boxes = [];
  }

  /** Plays the leave animation and hides the panel when it ends; at once when there is no animation. */
  function beginLeave(): void {
    cancelLeave();
    if (!frame) {
      finishLeave();
      return;
    }
    leaveCleanup = waitForLeave(frame, finishLeave);
  }

  // The panel is mounted ahead of the first opening, hidden, when the consumer asks for it.
  $effect(() => {
    if (forceMount) untrack(() => (mounted = true));
  });

  // The lifecycle: open shows (and mounts on the first time); close plays the leave animation and hides.
  $effect(() => {
    const wantOpen = open && anchor !== null;
    untrack(() => {
      if (wantOpen) {
        cancelLeave();
        if (!shown) left = false;
        mounted = true;
        shown = true;
      } else if (shown) {
        // A panel out of sight has no leave animation to play: its end would never be reported.
        if (away) finishLeave();
        else beginLeave();
      }
    });
  });

  // Nesting, outside press and Escape (R9, R13) are handled by the registry while the popup is open. A panel out of sight
  // is not in it: it must not take an Escape or a press that was meant for what the user sees.
  $effect(() => {
    if (!open || !shown || away) return;
    return registerLayer({
      id: frameId,
      panel: () => panel,
      anchor: () => anchorElement ?? owner,
      owner: () => owner,
      outsidePress: () => dismiss?.outsidePress !== false,
      escape: () => dismiss?.escape !== false,
      dismiss: () => {
        open = false;
        onopenchange?.(false, { source: 'dismiss' });
      }
    });
  });

  // The panel is moved to its container each time it is shown, and again if the container changes while it is shown
  // (the attachment on the panel, `internal/portal`): popups of equal z-index stack in the order of opening (R10). It
  // also takes the panel out of the container when the component is gone.
  // The owner's container, else the one of the providers above (ConfigProvider `container`), else the body.
  const target = () =>
    shown ? resolveContainer(container ?? (config.current.container as PopupContainer | undefined), anchorElement) : null;
  const layerPortal = createPortal(target);

  // The theme of the providers above, the `zIndex` and the styles of the root are written one property at a time, a later one
  // over an earlier one. The root has no `style` attribute in the markup: one written by Svelte would wipe the transform and
  // the sizes that the placement writes on the same element. What is no longer asked for is removed again.
  // An attachment and not an effect of the component: it runs before the effects of the content, which may read a color of
  // the theme (a Tag chooses its text by its background).
  let written: { element: HTMLElement; names: string[] } | null = null;
  const writeStyles = (element: HTMLElement) => {
    const next: Record<string, string> = configVariables(config.current);
    if (zIndex !== undefined) next['z-index'] = String(zIndex);
    for (const [name, value] of Object.entries(rootStyle ?? {})) {
      if (value !== '' && value !== undefined && value !== null) next[name] = String(value);
    }
    if (written?.element === element) for (const name of written.names) if (!(name in next)) element.style.removeProperty(name);
    for (const [name, value] of Object.entries(next)) element.style.setProperty(name, value);
    written = { element, names: Object.keys(next) };
  };

  function measureAnchor(): Box {
    if (anchorElement) {
      const rect = anchorElement.getBoundingClientRect();
      return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    }
    // The panel exists only for a non-null anchor, so what is left is a point.
    const point = anchor as PopupPoint;
    if (!held || !owner) return { left: point.x, top: point.y, width: 0, height: 0 };
    const from = owner.getBoundingClientRect();
    return { left: from.left + held.x, top: from.top + held.y, width: 0, height: 0 };
  }

  /** Whether the point was scrolled out of the window, or out of a box that clips its owner. */
  function pointOutOfView(): boolean {
    const { clientWidth: width, clientHeight: height } = document.documentElement;
    // A page that is not laid out (a test without a browser) has no view to be out of.
    if (!held || !owner || width === 0 || height === 0) return false;
    const { area } = visibleArea(owner, { width, height });
    const at = measureAnchor();
    return at.left < area.left - 1 || at.left > area.right + 1 || at.top < area.top - 1 || at.top > area.bottom + 1;
  }

  /**
   * Whether `standsOn` has no box on a page that has one: `display: none` on it or above it (a closed Modal, a part of the
   * page that is not shown), or it was taken out of the page. `visibility: hidden` keeps the box and does not count: the
   * button of a table row is often hidden that way until the pointer is on the row, also while its question is open.
   */
  function undrawn(): boolean {
    return standsOn !== null && standsOn.getClientRects().length === 0 && document.documentElement.getClientRects().length > 0;
  }

  const round = (value: number) => Math.round(value * 100) / 100;
  /** A transform is not snapped to the pixel grid as a `left` or a `top` is, and text drawn between pixels blurs. */
  const snap = (value: number) => Math.round(value * window.devicePixelRatio) / window.devicePixelRatio;

  /** Writes a `data-` attribute only when it changes: a write of the same value still costs a style recalculation. */
  function setData(element: HTMLElement, name: string, value: string): void {
    if (element.dataset[name] !== value) element.dataset[name] = value;
  }

  /** The height of the arrow in px, for the placement (the shape in the css is a little lower: its tip is rounded). */
  const ARROW_SIZE = 8;
  /** The width below which a screen, or a box that clips the panel, is a small phone (specs/narrow-screens.md); the same as in `tokens.css`. */
  const NARROW_VIEWPORT = 400;

  /**
   * The largest corner radius of the frame or of what is inside it, in px (the box of a Tooltip is inside the frame). The
   * arrow of an aligned placement stands further from the edge when the corner is rounder. A radius in per cent counts as its
   * number, which for a pill pushes the arrow to the middle, where it belongs.
   */
  function cornerRadius(frame: HTMLElement): number {
    let largest = 0;
    for (const element of [frame, ...Array.from(frame.children)]) {
      const style = getComputedStyle(element);
      for (const corner of [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius]) {
        largest = Math.max(largest, parseFloat(corner) || 0);
      }
    }
    return largest;
  }

  /** Keeps the observer on the boxes that clip the panel now. To observe one again would report it again, so only the changes. */
  function watchBoxes(): void {
    if (!observer) return;
    for (const box of watched) if (!boxes.includes(box)) observer.unobserve(box);
    for (const box of boxes) if (!watched.includes(box)) observer.observe(box);
    watched = boxes;
  }

  /** What clips the panel. Nothing does in the body: the window is the area, and no element is read (specs/popup.md, K2). */
  function measureArea(element: HTMLElement): VisibleArea | null {
    if (element.parentElement === document.body) return null;
    const view = document.documentElement;
    return visibleArea(element, { width: view.clientWidth, height: view.clientHeight });
  }

  const sameArea = (a: VisibleArea['area'], b: VisibleArea['area']) => a.left === b.left && a.top === b.top && a.right === b.right && a.bottom === b.bottom;

  /** Measures and places the panel. Runs only while the panel exists and is shown. */
  function update(): void {
    const element = panel as HTMLElement;
    const frameElement = frame as HTMLElement;
    // With nothing to stand at, a panel would go to the corner of the page: it waits out of sight instead.
    const gone = undrawn();
    away = gone;
    element.hidden = gone;
    if (gone) return;
    // The panel is in the same space as its anchor: in the page, so that the page moves both in the same frame
    // (decision 13), unless the anchor stays on the screen, and then so does the panel.
    // A point of nothing (no owner) is a place on the screen.
    element.toggleAttribute('data-fixed', standsOn === null || staysOnScreen(standsOn, element));
    const clip = measureArea(element);
    boxes = clip?.boxes ?? [];
    watchBoxes();
    place(element, frameElement, clip);
    if (!clip) return;
    // A panel that sticks out can give its box a scrollbar, or take one away. That is seen now and not one frame later.
    const after = measureArea(element) as VisibleArea;
    if (!sameArea(clip.area, after.area)) place(element, frameElement, after);
  }

  /** Places the panel again after a movement. A point that went out of view closes it: there is nothing left to stand at. */
  function follow(): void {
    const out = open && !away && pointOutOfView();
    if (out && !left) {
      left = true;
      open = false;
      onopenchange?.(false, { source: 'dismiss' });
    } else if (!out && open) left = false;
    update();
  }

  const writeRoom = (element: HTMLElement, room: number) => element.style.setProperty('--ads-popup-available-height', `${Math.floor(room)}px`);

  /** Places the panel in what is seen of its box, or in the window. */
  function place(element: HTMLElement, frameElement: HTMLElement, clip: VisibleArea | null): void {
    const box = measureAnchor();
    const arrowSize = arrowOn ? ARROW_SIZE : 0;

    const view = document.documentElement;
    const width = clip?.width ?? view.clientWidth;
    // A width asked for in numbers is not taken past the viewport or the box; the width of the anchor is.
    if (matchWidth === false) element.style.minWidth = '';
    else element.style.minWidth = `${Math.max(typeof matchWidth === 'number' ? Math.min(matchWidth, width) : 0, box.width)}px`;
    // A panel sits at the corner of its containing block, which may be narrow: it is still as wide as it would be
    // on a fixed panel, that is, up to the viewport, or to the width of a box that clips it.
    if (limit !== width) {
      limit = width;
      extra = 0;
    }
    element.style.maxWidth = `${Math.min(limit + extra, view.clientWidth)}px`;
    if (clip) {
      // Content that cannot shrink that far (the two calendars of a range) gets the width it needs. It is kept for the next
      // placements: a panel made narrow to be measured again would throw back the scroll of the box. An arrow beside the frame
      // counts in `scrollWidth` too.
      const spill = frameElement.scrollWidth - frameElement.clientWidth;
      if (spill > arrowSize) {
        extra = element.offsetWidth + spill - limit;
        element.style.maxWidth = `${Math.min(limit + extra, view.clientWidth)}px`;
      }
    }
    const rtl = getComputedStyle(anchorElement ?? element).direction === 'rtl';
    const [shiftX, shiftY] = shift ?? [0, 0];
    const towards = rtl ? -shiftX : shiftX;
    // Where the containing block starts, in the viewport: where the panel is, less what was added to put it there.
    const origin = element.getBoundingClientRect();

    const kept = keepInHeight !== undefined && element.hasAttribute('data-fixed');
    const compute = (height: number, side?: PlacementResult['placement']) => computePlacement({
      anchor: box,
      panel: { width: element.offsetWidth, height },
      viewport: { width: view.clientWidth, height: view.clientHeight },
      area: clip?.area,
      start: clip?.start,
      placement: side ?? resolvedPlacement,
      offset: offset ?? (arrowOn ? arrowSize + 2 : 4),
      autoAdjustOverflow,
      adjustAlign,
      turnSide,
      keepInHeight: kept ? keepInHeight : undefined,
      keepInWidth: keepInWidth || (keepInNarrowWidth && width < NARROW_VIEWPORT),
      shiftX: towards,
      // A side that was found is mirrored already.
      rtl: rtl && !side,
      // The middle of the arrow of an aligned placement, from the aligned edge: the radius of the corner and 8 px above or below
      // the anchor (14 px at the radius 6, as in Ant Design Vue), and the radius and 7 px beside it, where the tip is one line
      // high and the arrow has to be seen near the top or the bottom without looking like a piece stuck on at the corner
      // (13 px at the radius 6; the 10 px of the Vue demo left a notch at the corner of a tip with a translucent edge).
      arrow: arrowOn ? { size: arrowSize, pointAtCenter, edge: cornerRadius(frameElement) + 8, sideEdge: cornerRadius(frameElement) + 7 } : null
    });
    // The side is chosen for the whole panel, with what is scrolled away in it: a panel made low for one side would stay there
    // when the other one has room for all of it.
    const row = kept ? element.querySelector('[data-ads-popup-scroll]') : null;
    const whole = element.offsetHeight + (row ? row.scrollHeight - row.clientHeight : 0);
    let result = compute(whole);
    if (kept) {
      // The panel takes the height it was given, and is placed with it in the same frame.
      writeRoom(element, result.room);
      if (element.offsetHeight !== whole) result = compute(element.offsetHeight, result.placement);
    }

    // Nothing is written when the placement did not change: while the page scrolls the two numbers differ only by
    // the noise of the arithmetic, and a rounding flipping between two pixels would shake the panel.
    const x = result.x + towards - (origin.left - appliedX);
    const y = result.y + shiftY - (origin.top - appliedY);
    if (exact === null || Math.abs(x - exact.x) > 0.01 || Math.abs(y - exact.y) > 0.01) {
      exact = { x, y };
      appliedX = snap(x);
      appliedY = snap(y);
      element.style.transform = `translate(${appliedX}px, ${appliedY}px)`;
    }
    if (result.arrow !== null) {
      // The arrow is positioned against the padding box of the frame. Take the border off, so that it still
      // points at the right place and sits on the outer edge of a frame that has one.
      const f = frameElement;
      const horizontal = result.side === 'top' || result.side === 'bottom';
      const startBorder = horizontal ? f.clientLeft : f.clientTop;
      const facingBorder =
        result.side === 'bottom'
          ? f.clientTop
          : result.side === 'right'
            ? f.clientLeft
            : result.side === 'top'
              ? f.offsetHeight - f.clientHeight - f.clientTop
              : f.offsetWidth - f.clientWidth - f.clientLeft;
      element.style.setProperty('--ads-popup-arrow-offset', `${round(result.arrow - startBorder)}px`);
      element.style.setProperty('--ads-popup-arrow-shift', `${facingBorder}px`);
    }
    if (fit || kept) writeRoom(element, result.room);
    setData(element, 'positioned', '');
    setData(frameElement, 'placement', result.placement);
    setData(frameElement, 'side', result.side);
    if (lastPlacement !== result.placement) {
      lastPlacement = result.placement;
      untrack(() => onplacement?.(result.placement));
    }
  }

  // Place the panel whenever something that decides its place changes.
  $effect(() => {
    if (!shown || !panel) return;
    // A panel that is shown again is still `hidden` here: it would measure nothing and stand at the wrong place until the next
    // frame. The attribute is taken off now, as the markup is about to do.
    panel.hidden = false;
    // Before the placement: it is measured where the panel will stand, and the owner scrolls the content in `onplacement`.
    layerPortal.move();
    update();
  });

  // Follow the layout (R3): scroll of the page or of any scroll parent, resize of the window, size changes of
  // the anchor and of the panel, and a movement of the anchor by a layout change elsewhere on the page. One
  // placement per frame.
  $effect(() => {
    const element = panel;
    if (!shown || !element) return;
    let scheduled = 0;
    const schedule = () => {
      if (scheduled) return;
      scheduled = requestAnimationFrame(() => {
        scheduled = 0;
        untrack(follow);
      });
    };
    window.addEventListener('resize', schedule);
    // `scroll` does not bubble, so the capture phase of the document is how every scroll parent is heard.
    document.addEventListener('scroll', schedule, { capture: true, passive: true });
    const viewport = window.visualViewport;
    viewport?.addEventListener('resize', schedule);
    viewport?.addEventListener('scroll', schedule);
    observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    observer?.observe(element);
    if (anchorElement) observer?.observe(anchorElement);
    watchBoxes();
    // A layout change elsewhere on the page can move the anchor with no scroll, no resize and no change of
    // its size (an element above it grows). The rectangle of the anchor is checked once per frame while the
    // popup is open; the placement runs only when it changed.
    let last = measureAnchor();
    let watching = 0;
    const watch = () => {
      watching = requestAnimationFrame(watch);
      const box = measureAnchor();
      const same = box.left === last.left && box.top === last.top && box.width === last.width && box.height === last.height;
      // A point stays where it is when its element stops being drawn, so that is asked about by itself.
      if (same && undrawn() === away) return;
      last = box;
      untrack(follow);
    };
    watching = requestAnimationFrame(watch);
    return () => {
      cancelAnimationFrame(watching);
      cancelAnimationFrame(scheduled);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('scroll', schedule, { capture: true });
      viewport?.removeEventListener('resize', schedule);
      viewport?.removeEventListener('scroll', schedule);
      observer?.disconnect();
      observer = null;
      watched = [];
      // The next opening may find another room: the panel is measured at its own height then.
      if (!fit) element.style.removeProperty('--ads-popup-available-height');
    };
  });

  function handleMouseDown(event: MouseEvent & { currentTarget: EventTarget & HTMLDivElement }): void {
    onmousedown?.(event);
    if (!preventBlur || event.defaultPrevented) return;
    // Keep focus where it is, unless the press is on something that takes text.
    const target = event.target as Element;
    if (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
    event.preventDefault();
  }

  // The panel lands in the body: it carries the direction and the palette of the providers above (ConfigProvider, C5).
  const config = readConfig();
  const configAttrs = $derived(configAttributes(config.current));
</script>

{#if mounted && anchor !== null}
  <!-- data-ads-overlay-keep: the layer of a popup is made once and kept in the body, so a Modal or a Drawer that opens later would put it out of reach (inert)
       before the popup opens from inside it. A popup is shown by something that is reachable, so it is never part of the page behind a layer. -->
  <div
    {...configAttrs}
    class={panelClass}
    hidden={!shown || away}
    data-ads-overlay-keep=""
    bind:this={panel}
    {@attach writeStyles}
    {@attach layerPortal.attach}
  >
    <div
      {...rest}
      class={classList('ads-popup-frame', customClass)}
      style={customStyle}
      id={frameId}
      data-state={open ? 'open' : 'closed'}
      bind:this={frame}
      onmousedown={handleMouseDown}
    >
      {@render children?.()}
      {#if arrowOn}
        <div class="ads-popup-arrow" aria-hidden="true"><span class={arrowClass} style={styleText(arrowStyle)}></span></div>
      {/if}
    </div>
  </div>
{/if}

<style>
  /* In the page, with the anchor: the page scrolls both in the same frame. Moved by `transform`, from the corner. */
  .ads-popup {
    position: absolute;
    top: 0;
    left: 0;
    width: max-content;
    box-sizing: border-box;
  }

  /* An anchor that stays on the screen (inside a fixed element or one that is stuck, or a point with no owner) gets a panel that stays too. */
  .ads-popup[data-fixed] {
    position: fixed;
  }

  /* Hidden until the first placement, so the panel never shows at the origin. */
  .ads-popup:not([data-positioned]) {
    visibility: hidden;
  }

  .ads-popup-popover {
    z-index: var(--ads-popover-z-index);
  }

  .ads-popup-dropdown {
    z-index: var(--ads-dropdown-z-index);
  }

  .ads-popup-tooltip {
    z-index: var(--ads-tooltip-z-index);
  }

  .ads-popup-frame {
    position: relative;
    box-sizing: border-box;
    /* The arrow sits behind the content but in front of the frame's own background. */
    isolation: isolate;
  }

  .ads-popup-frame[data-side='top'] {
    transform-origin: 50% 100%;
  }

  .ads-popup-frame[data-side='bottom'] {
    transform-origin: 50% 0;
  }

  .ads-popup-frame[data-side='left'] {
    transform-origin: 100% 50%;
  }

  .ads-popup-frame[data-side='right'] {
    transform-origin: 0 50%;
  }

  @keyframes ads-popup-in {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @keyframes ads-popup-out {
    from {
      opacity: 1;
      transform: none;
    }
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }

  .ads-popup-frame[data-state='open'] {
    animation: ads-popup-in var(--ads-motion-duration) var(--ads-motion-ease-out-back) both;
  }

  .ads-popup-frame[data-state='closed'] {
    animation: ads-popup-out var(--ads-motion-duration-fast) var(--ads-motion-ease) both;
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-popup-frame[data-state] {
      animation: none;
    }
  }

  /*
   * The arrow is a triangle that stands on the outer edge of the frame that faces the anchor: as wide as two sizes and one
   * size high, so its sides are at 45 degrees. It is only the half that sticks out. (It used to be a whole rotated
   * square behind the frame, and a frame with a translucent background showed the other half through it, as a darker
   * diamond inside the box.) The wrapper is a point at the edge; each side below places the triangle against it.
   */
  .ads-popup-arrow {
    position: absolute;
    width: 0;
    height: 0;
    pointer-events: none;
    /* A panel in the color of the page gives its arrow a shadow, or it would not be seen (the Dropdown). */
    filter: var(--ads-popup-arrow-filter, none);
  }

  /*
   * The arrow is a soft bump on the outer edge of the frame that faces the anchor, as in Ant Design: a rounded tip and
   * concave edges that flare out at the base, so that its base flows into the edge of the frame and into the curve of a
   * rounded corner beside it. A straight triangle with a flat base cannot do that: close to a rounded corner it leaves a
   * notch, and the base is a hairline away from the frame. It is 16 px wide at the base and about 7 px high; the shape is
   * drawn once, for this size, and cut out of a box with `clip-path`. (It used to be a whole rotated square behind the frame,
   * which a translucent frame showed through as a darker diamond.) The wrapper is a point at the edge; each side below
   * places the shape against it.
   *
   * The base of the shape goes one pixel into the frame, past its edge (only the base: beside it the frame has a rounded corner
   * and the shape must not stick out of it). Browsers put the edge of a box and the edge of a clipped shape
   * on pixels by different rules, and at a pixel ratio such as 125% or 150% they miss each other by a device pixel, which
   * leaves a hairline of the page between the arrow and the frame. The overlap closes it, and it is not seen where the
   * frame and the arrow have the same opaque color. A translucent color (a custom `color` of a Tooltip with an alpha) shows
   * the overlap as a slightly darker line.
   */
  .ads-popup-arrow > span {
    position: absolute;
    top: 0;
    left: 0;
    background: var(--ads-popup-arrow-bg, currentColor);
  }

  /* Colors are replaced by the system colors: the arrow is filled with the color of the border of the box. */
  @media (forced-colors: active) {
    .ads-popup-arrow > span {
      background: CanvasText;
    }
  }

  /* The panel is above the anchor: the arrow is on its bottom edge and points down. The base is at (9.5, 1) of the box. */
  .ads-popup-frame[data-side='top'] > .ads-popup-arrow > span {
    width: 19px;
    height: 8.5px;
    transform: translate(-9.5px, -1px);
    clip-path: path('M 0.2574 1 A 3 3 0 0 1 2.3787 1.8787 L 8.0858 7.5858 A 2 2 0 0 0 10.9142 7.5858 L 16.6213 1.8787 A 3 3 0 0 1 18.7426 1 L 17.5 1 L 17.5 0 L 1.5 0 L 1.5 1 Z');
  }

  /* Below the anchor: on the top edge, pointing up. The base is at (9.5, 7.5). */
  .ads-popup-frame[data-side='bottom'] > .ads-popup-arrow > span {
    width: 19px;
    height: 8.5px;
    transform: translate(-9.5px, -7.5px);
    clip-path: path('M 18.7426 7.5 A 3 3 0 0 1 16.6213 6.6213 L 10.9142 0.9142 A 2 2 0 0 0 8.0858 0.9142 L 2.3787 6.6213 A 3 3 0 0 1 0.2574 7.5 L 1.5 7.5 L 1.5 8.5 L 17.5 8.5 L 17.5 7.5 Z');
  }

  /* To the left of the anchor: on the right edge, pointing right. The base is at (1, 9.5). */
  .ads-popup-frame[data-side='left'] > .ads-popup-arrow > span {
    width: 8.5px;
    height: 19px;
    transform: translate(-1px, -9.5px);
    clip-path: path('M 1 18.7426 A 3 3 0 0 1 1.8787 16.6213 L 7.5858 10.9142 A 2 2 0 0 0 7.5858 8.0858 L 1.8787 2.3787 A 3 3 0 0 1 1 0.2574 L 1 1.5 L 0 1.5 L 0 17.5 L 1 17.5 Z');
  }

  /* To the right of the anchor: on the left edge, pointing left. The base is at (7.5, 9.5). */
  .ads-popup-frame[data-side='right'] > .ads-popup-arrow > span {
    width: 8.5px;
    height: 19px;
    transform: translate(-7.5px, -9.5px);
    clip-path: path('M 7.5 0.2574 A 3 3 0 0 1 6.6213 2.3787 L 0.9142 8.0858 A 2 2 0 0 0 0.9142 10.9142 L 6.6213 16.6213 A 3 3 0 0 1 7.5 18.7426 L 7.5 17.5 L 8.5 17.5 L 8.5 1.5 L 7.5 1.5 Z');
  }

  .ads-popup-frame[data-side='top'] > .ads-popup-arrow {
    bottom: calc(var(--ads-popup-arrow-shift, 0px) * -1);
    left: var(--ads-popup-arrow-offset, 50%);
  }

  .ads-popup-frame[data-side='bottom'] > .ads-popup-arrow {
    top: calc(var(--ads-popup-arrow-shift, 0px) * -1);
    left: var(--ads-popup-arrow-offset, 50%);
  }

  .ads-popup-frame[data-side='left'] > .ads-popup-arrow {
    top: var(--ads-popup-arrow-offset, 50%);
    right: calc(var(--ads-popup-arrow-shift, 0px) * -1);
  }

  .ads-popup-frame[data-side='right'] > .ads-popup-arrow {
    top: var(--ads-popup-arrow-offset, 50%);
    left: calc(var(--ads-popup-arrow-shift, 0px) * -1);
  }
</style>
