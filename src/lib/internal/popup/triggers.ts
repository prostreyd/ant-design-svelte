/**
 * The trigger helper of the popup (specs/popup.md, R8): opens and closes a popup from hover, focus, click
 * or the context menu of its anchor, with delays and a hover bridge so the pointer can cross the gap to
 * the panel (a Popover holds links and buttons). It is an attachment for the anchor element.
 *
 * It does not own the open state: it asks for the new state through `setOpen`.
 */
import type { Attachment } from 'svelte/attachments';
import { isInsidePanel } from './layers.js';
import { insideReaction } from './reaction.svelte.js';
import type { PopupPoint, PopupSource, PopupTrigger } from './types.js';

export interface PopupTriggerOptions {
  /** Any combination; an empty list means the popup is only controlled. */
  trigger: ReadonlyArray<PopupTrigger>;
  /** The current open state. */
  open: () => boolean;
  /** Asks for a new open state. */
  setOpen: (open: boolean, info: { source: PopupSource }) => void;
  /** Delay before the popup shows on hover, in seconds. React default 0.1. */
  mouseEnterDelay?: number;
  /** Delay before the popup hides after the pointer left, in seconds. React default 0.1. */
  mouseLeaveDelay?: number;
  /**
   * The panel, for the hover bridge and for focus moving into it. While the pointer is on it, or on a popup opened from
   * inside it (a Select in a card, a submenu), the popup stays open.
   */
  panel?: () => HTMLElement | null;
  /** Hover only: whether a node belongs to the popup besides the anchor, the panel and what was opened from the panel. */
  within?: (node: Node) => boolean;
  /** Called with the pointer position when the context menu asks to open the popup. */
  onpoint?: (point: PopupPoint) => void;
  disabled?: boolean;
}

/** How long after a touch the mouse events are the compatibility events of that touch, in milliseconds. */
const TOUCH_COMPAT_MS = 800;

export function popupTriggers(options: PopupTriggerOptions): Attachment<HTMLElement> {
  return (anchor) => {
    if (options.disabled || options.trigger.length === 0) return;
    const has = (trigger: PopupTrigger) => options.trigger.includes(trigger);
    const enterDelay = (options.mouseEnterDelay ?? 0.1) * 1000;
    const leaveDelay = (options.mouseLeaveDelay ?? 0.1) * 1000;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const bound = new Set<HTMLElement>();

    const clear = () => {
      clearTimeout(timer);
      timer = undefined;
    };
    const request = (open: boolean, delay: number) => {
      clear();
      const apply = () => {
        timer = undefined;
        if (options.open() !== open) options.setOpen(open, { source: 'trigger' });
        if (open && has('hover')) followTaps();
      };
      if (delay <= 0) apply();
      else timer = setTimeout(apply, delay);
    };

    /** The node is in the panel or in a popup opened from it. */
    const inPanel = (node: Node) => isInsidePanel(options.panel?.() ?? null, node);
    /** The node is in the anchor, in the panel, in a popup opened from the panel, or where the owner says. */
    const within = (node: Node) =>
      anchor.contains(node) || inPanel(node) || options.within?.(node) === true;

    // The pointer is followed over the whole page after it left the anchor or the panel: it may be on a popup opened
    // from the panel, which is somewhere else in the page.
    let watching = false;
    let leaving = false;
    const onOver = (event: Event) => {
      if (!options.open()) {
        unwatch();
        return;
      }
      if (within(event.target as Node)) {
        clear();
        leaving = false;
      } else if (!leaving) leave();
    };
    // The pointer left the window from such a popup: there is no `mouseover` to say so.
    const onOut = (event: MouseEvent) => {
      if (event.relatedTarget === null && options.open() && !leaving) leave();
    };
    const watch = () => {
      if (watching) return;
      watching = true;
      document.addEventListener('mouseover', onOver);
      document.addEventListener('mouseout', onOut);
    };
    const unwatch = () => {
      if (!watching) return;
      watching = false;
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };

    const enter = () => {
      leaving = false;
      request(true, enterDelay);
    };
    const leave = () => {
      if (afterTouch()) return;
      leaving = true;
      watch();
      request(false, leaveDelay);
    };
    // The pointer is on the panel: keep it open. It left the panel: close, unless it went back to the anchor.
    const enterPanel = () => {
      leaving = false;
      clear();
    };
    const leavePanel = () => leave();

    /** The panel exists only after the first opening, so its listeners are added when it is first needed. */
    const bindPanel = () => {
      const panel = options.panel?.();
      if (!panel || bound.has(panel)) return;
      bound.add(panel);
      panel.addEventListener('mouseenter', enterPanel);
      panel.addEventListener('mouseleave', leavePanel);
    };

    // A finger has no "leaving". After a tap the browser sends compatibility mouse events (`mouseenter`, then at once
    // `mouseleave`), and the second one would close what the first one opened, or the card whose Select was tapped. What a
    // tap opened stays until a tap somewhere else, or `Escape`, or the focus leaving (the popup closes it on an outside tap).
    let touchedAt = -Infinity;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') touchedAt = performance.now();
    };
    const afterTouch = () => performance.now() - touchedAt < TOUCH_COMPAT_MS;
    // While the popup is open a tap counts wherever it is: in the panel, or on an option of a Select opened from it.
    const onPagePointerDown = (event: PointerEvent) => {
      if (options.open()) onPointerDown(event);
      else document.removeEventListener('pointerdown', onPagePointerDown, true);
    };
    const followTaps = () => document.addEventListener('pointerdown', onPagePointerDown, true);

    const onMouseEnter = () => {
      bindPanel();
      enter();
    };
    const onMouseLeave = () => {
      bindPanel();
      leave();
    };
    // With `focus` and `click` together a press opens the popup when it focuses the trigger, and its `click` comes after: it
    // is the same press and must not close what it opened. Only a press after that one closes. A click with no pointer
    // behind it (`detail` 0: a key, a screen reader) is always one of its own.
    let openedByFocus = false;
    const onPress = () => (openedByFocus = false);
    const onFocusIn = () => {
      const was = options.open();
      request(true, 0);
      openedByFocus = !was && options.open();
    };
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget;
      // Focus moving into the panel (a link in a Popover) keeps it open.
      if (next instanceof Node && inPanel(next)) return;
      // The browser also reports a lost focus while an `{#if}` takes the focused anchor out of the page, in the middle of the
      // teardown, where the owner's state must not be written. The close then waits for the end of the task; an anchor that
      // is gone by then has nothing left to close.
      if (insideReaction()) {
        queueMicrotask(() => {
          if (anchor.isConnected) request(false, 0);
        });
        return;
      }
      request(false, 0);
    };
    const onClick = (event: MouseEvent) => {
      const same = openedByFocus && event.detail > 0;
      openedByFocus = false;
      if (!same) request(!options.open(), 0);
    };
    const onContextMenu = (event: MouseEvent) => {
      event.preventDefault();
      options.onpoint?.({ x: event.clientX, y: event.clientY });
      request(true, 0);
    };

    const listeners: Array<[string, EventListener]> = [];
    const add = (type: string, listener: EventListener) => {
      anchor.addEventListener(type, listener);
      listeners.push([type, listener]);
    };
    if (has('hover')) {
      add('pointerdown', onPointerDown as EventListener);
      add('mouseenter', onMouseEnter);
      add('mouseleave', onMouseLeave);
    }
    if (has('focus')) {
      add('focusin', onFocusIn as EventListener);
      add('focusout', onFocusOut as EventListener);
    }
    if (has('click')) {
      add('pointerdown', onPress);
      add('click', onClick as EventListener);
    }
    if (has('contextMenu')) add('contextmenu', onContextMenu as EventListener);

    return () => {
      clear();
      unwatch();
      document.removeEventListener('pointerdown', onPagePointerDown, true);
      for (const [type, listener] of listeners) anchor.removeEventListener(type, listener);
      for (const panel of bound) {
        panel.removeEventListener('mouseenter', enterPanel);
        panel.removeEventListener('mouseleave', leavePanel);
      }
      bound.clear();
    };
  };
}
