/**
 * What every picker field does with its panel (specs/date-picker.md, F1 to F4, the keyboard table): where the panel looks,
 * the keys that leave it, the focus that goes to its grid and the moment the focus leaves the field and the panel together.
 */
/* eslint-disable svelte/prefer-svelte-reactivity -- a date is replaced here, never changed in place */
import { untrack } from 'svelte';
import { focusQuietly, tabbables } from '../overlay/focus.js';
import type { PanelMode } from './grid.js';

/** With less height than this beside the field, in px, a panel of a modal or a drawer goes over it: the head, four weeks and the foot. */
export const LEAST_HEIGHT = 240;

export interface PanelViewOptions {
  open: () => boolean;
  /** The panel the picker starts on. */
  base: () => PanelMode;
  /** The panel the owner holds, if it does. */
  mode: () => PanelMode | undefined;
  /** The period the owner holds, if it does. */
  pickerValue: () => Date | undefined;
  setPickerValue: (view: Date) => void;
  /** The date an opening starts from, besides the period of the owner and today. */
  start: () => Date | null;
  /** The period an opening shows, when it is not the one of `start`: the end of a range stands in the second calendar. */
  startView?: () => Date | null;
  /** The date an opening with nothing to show starts from: today, or the limit nearest to it (P6). */
  nearest: (today: Date) => Date;
  onpanelchange: (view: Date, mode: PanelMode) => void;
}

/** The period, the panel and the cursor of a picker panel; every opening starts them again. */
export function createPanelView(options: PanelViewOptions) {
  let internalView = $state(new Date());
  // A $derived that can be written needs Svelte 5.25, and the package works with every 5.x.
  // eslint-disable-next-line svelte/prefer-writable-derived
  let internalMode = $state<PanelMode>('date');
  let cursor = $state(new Date());
  let today = $state(new Date());
  /**
   * The period this panel wrote itself while the owner held none: it is told to the owner, and holds nothing. It is known by
   * the `Date` itself: the same period in another one, such as that of `onpanelchange` written back, is given by the owner.
   */
  let own = $state<Date>();
  const held = $derived.by(() => {
    const given = options.pickerValue();
    return given === own ? undefined : given;
  });
  const view = $derived(held ?? internalView);
  const mode = $derived(options.mode() ?? internalMode);

  function give(next: Date): void {
    own = held ? undefined : next;
    options.setPickerValue(next);
  }

  $effect.pre(() => {
    if (!options.open()) return;
    untrack(() => {
      today = new Date();
      const from = options.start() ?? held ?? options.nearest(today);
      cursor = from;
      internalView = options.startView?.() ?? from;
      internalMode = options.base();
      if (own && !held) give(internalView);
    });
  });

  // Another kind of picker while the panel is open: its own panel is shown at once.
  $effect.pre(() => {
    internalMode = options.base();
  });

  return {
    get view() {
      return view;
    },
    get mode() {
      return mode;
    },
    get cursor() {
      return cursor;
    },
    set cursor(date: Date) {
      cursor = date;
    },
    get today() {
      return today;
    },
    setView(next: Date): void {
      internalView = next;
      give(next);
      options.onpanelchange(new Date(next), mode);
    },
    /** Another panel, with the period it shows: the owner is told once. */
    setMode(next: PanelMode, shown = view): void {
      internalMode = next;
      if (shown !== view) {
        internalView = shown;
        give(shown);
      }
      options.onpanelchange(new Date(shown), next);
    }
  };
}

export interface FieldFocusOptions {
  root: () => HTMLElement | undefined;
  panel: () => HTMLElement | null;
  /** The focus came to the field or its panel from outside. */
  onenter: (event: FocusEvent) => void;
  /** The focus left both. */
  onleave: (event: FocusEvent) => void;
}

/** Whether the focus is in the field or in its panel, which count as one. */
export function createFieldFocus(options: FieldFocusOptions) {
  let focused = false;
  const inside = (node: Node | null) => Boolean(node && (options.root()?.contains(node) || options.panel()?.contains(node)));

  function leave(event: FocusEvent): void {
    focused = false;
    options.onleave(event);
  }

  return {
    handleFocusIn(event: FocusEvent): void {
      if (focused) return;
      focused = true;
      options.onenter(event);
    },
    handleFocusOut(event: FocusEvent): void {
      const next = event.relatedTarget as Node | null;
      if (inside(next)) return;
      if (next) {
        leave(event);
        return;
      }
      // Nothing takes the focus: the cell that held it may only have changed. Look again once the page is drawn.
      setTimeout(() => {
        if (focused && !inside(document.activeElement)) leave(event);
      });
    }
  };
}

/**
 * The keys of a panel: Escape closes it and returns to the field; Tab past either end of it leaves it (what is taken on
 * leaving is taken) and goes on from the field (the panel stands at the end of the page, not after the field).
 */
export function panelKeydown(
  event: KeyboardEvent,
  panel: HTMLElement | null,
  { close, leave }: { close: () => void; leave: () => void },
  field: HTMLElement
): void {
  if (event.key === 'Escape') {
    event.preventDefault();
    close();
    focusQuietly(field);
    return;
  }
  if (event.key !== 'Tab' || !panel) return;
  const reached = tabbables(panel);
  const edge = event.shiftKey ? reached[0] : reached[reached.length - 1];
  if (event.target !== edge) return;
  if (event.shiftKey) event.preventDefault();
  leave();
  // Forward, the browser moves on from the field to the element after it.
  focusQuietly(field);
}

/** Moves the focus into the grid once the panel is on the screen; `focus` asks the grid to take it. */
export async function focusGrid(
  open: () => boolean,
  focus: () => Promise<void> | undefined,
  panel: () => HTMLElement | null,
  tick: () => Promise<void>
): Promise<void> {
  for (let attempt = 0; attempt < 6; attempt++) {
    await tick();
    if (!open()) return;
    await focus();
    if (panel()?.contains(document.activeElement)) return;
    // A panel that is not placed yet cannot take the focus: try again in the next frame.
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  }
}
