// The window of a virtual list (specs/vlist.md, VL1 to VL13): which rows are in the page, where the view stays when heights
// or data change, and scrolling to a row. No markup: `VirtualList.svelte` draws `div` rows with it, the `Table` draws `tr`
// rows (specs/table.md, V1 to V7). Created while a component is created: it runs an effect of that component.
import { untrack } from 'svelte';
import type { Attachment } from 'svelte/attachments';
import { alignedScroll, drawnRows, rowAt, rowOffsets, rowRange, type DrawnRow, type RowKey, type WindowAlign } from './geometry.js';

/** The rows drawn past each edge of the view, counted in estimated rows. */
const MARGIN_ROWS = 5;
const DEFAULT_ROW = 28;

export interface VirtualWindowOptions<T> {
  items: () => readonly T[];
  /** What tells one row from another; it keeps the measured height and the drawn element of a row. */
  getKey: (item: T, index: number) => RowKey;
  /** The greatest height of the rows' view, px. Without it (or with 0) there is no scroll area (VL2). */
  height: () => number | undefined;
  /** With a height, leave out the rows far from the view (VL10). */
  virtual: () => boolean;
  /** What a row not drawn yet counts for, px; else the first measured row (VL3). */
  itemHeight: () => number | undefined;
  /** Keys of rows that stay in the page wherever the view is (VL6). */
  keep: () => readonly RowKey[];
  /** The element that scrolls. */
  scroller: () => HTMLElement | undefined;
  /** The drawn rows that count, each with `data-vlist-index`. */
  rowElements: () => HTMLElement[];
  /** The height of what stays at the top of the area over the rows (a sticky header), px. */
  origin?: () => number;
  /** The top of a drawn row in the scroll content, px. Default `offsetTop`. */
  rowTop?: (element: HTMLElement) => number;
  /** The height of a drawn row, px, not scaled by a transform of an ancestor. Default `offsetHeight`, a whole number. */
  rowSize?: (element: HTMLElement) => number;
  /**
   * What stays when the rows change (other data, another order): `'row'` (default) keeps the first row in view in its
   * place (VL5); `'position'` keeps the scroll position, so a sort shows the same place of the list (the Table). A new
   * height of a row above the view keeps the row in its place either way (VL4).
   */
  anchor?: 'row' | 'position';
}

/** The same rows in the same order. */
function sameRows(a: readonly RowKey[], b: readonly RowKey[]): boolean {
  return a.length === b.length && a.every((id, index) => id === b[index]);
}

type Aim = { id: RowKey; align: Exclude<WindowAlign, 'auto'>; offset: number };
type Shown = { ids: readonly RowKey[]; offsets: readonly number[] };

/** Holds the options before the fields of the window are made, which read them. */
class WithOptions<T> {
  protected readonly options: VirtualWindowOptions<T>;

  constructor(options: VirtualWindowOptions<T>) {
    this.options = options;
  }
}

export class VirtualWindow<T> extends WithOptions<T> {
  scrollTop = $state(0);
  // The measured heights by key. A plain map and a counter: a row would otherwise have a signal of its own.
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- read by no template; `measurings` is what is reactive
  readonly #sizes = new Map<RowKey, number>();
  #measurings = $state(0);
  #firstMeasured: number | undefined = $state();
  /** The widest row seen, px (VL9). */
  widest = $state(0);

  /** Where `scrollTo` is going: the heights above may still be estimates when it is asked (VL8). */
  #aim: Aim | undefined;
  /** The layout of what is on the screen, to find the same row in the next one. */
  #shown: Shown | undefined;

  readonly area = $derived.by(() => {
    const height = this.options.height();
    return height !== undefined && height > 0 ? height : undefined;
  });

  readonly windowed = $derived(this.options.virtual() && this.area !== undefined);

  // Two rows with one key would stop the keyed list, so the second one gets an identity of its own.
  readonly ids = $derived.by(() => {
    // eslint-disable-next-line svelte/prefer-svelte-reactivity -- lives for this one computation
    const seen = new Set<RowKey>();
    return this.options.items().map((item, index) => {
      const key = this.options.getKey(item, index);
      if (seen.has(key)) return `${key}\u0000${index}`;
      seen.add(key);
      return key;
    });
  });

  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- a new map for each list of ids, never changed
  readonly indexById = $derived(new Map(this.ids.map((id, index) => [id, index])));

  readonly estimate = $derived(this.options.itemHeight() ?? this.#firstMeasured ?? DEFAULT_ROW);

  readonly offsets = $derived.by(() => {
    if (!this.windowed) return undefined;
    void this.#measurings;
    const ids = this.ids;
    return rowOffsets(ids.length, (index) => this.#sizes.get(ids[index]) ?? this.estimate);
  });

  /** The rows to draw, each with the room of the rows left out before it, and the room after the last one. */
  readonly drawn: { rows: DrawnRow[]; after: number } = $derived.by(() => {
    const offsets = this.offsets;
    if (!offsets) return { rows: this.ids.map((_, index) => ({ index, before: 0 })), after: 0 };
    // The rows are seen from `scrollTop` (in the coordinates of the rows) down to what the header leaves of the area.
    const view = Math.max(0, (this.area as number) - this.#origin());
    const range = rowRange(offsets, this.scrollTop, view, MARGIN_ROWS * this.estimate);
    const kept = this.options
      .keep()
      .map((key) => this.indexById.get(key))
      .filter((index): index is number => index !== undefined);
    return drawnRows(offsets, range, kept);
  });

  constructor(options: VirtualWindowOptions<T>) {
    super(options);

    // An area in the HTML of a server may have been scrolled before the scripts ran: no event will tell of that.
    $effect(() => {
      this.scrollTop = this.options.scroller()!.scrollTop;
    });

    // After every change of the layout or of what is drawn, on a page that shows it: first the view is put where it
    // belongs, then the rows are read. One effect, so that the order of the two is not left to chance. A view that moved
    // draws other rows, and they are read in the run that follows.
    $effect(() => {
      void this.offsets;
      void this.drawn;
      untrack(() => {
        if (!this.#settle()) this.measure();
      });
    });

    $effect(() => () => {
      cancelAnimationFrame(this.#frame);
      this.#observer?.disconnect();
    });
  }

  #origin(): number {
    return this.options.origin?.() ?? 0;
  }

  // ---- Keeping the place ---------------------------------------------------------------------------------------

  #moveTo(position: number): void {
    const scroller = this.options.scroller()!;
    scroller.scrollTop = position;
    // The browser clamps to what there is to scroll.
    this.scrollTop = scroller.scrollTop;
  }

  /** The top and height of a row in the coordinates of the rows (the first row at 0). */
  #placeOf(index: number): { top: number; size: number } {
    const offsets = this.offsets;
    if (offsets) return { top: offsets[index], size: offsets[index + 1] - offsets[index] };
    // Without offsets every row is drawn.
    const elements = this.options.rowElements();
    const element = elements[index];
    const top = this.options.rowTop ?? ((each: HTMLElement) => each.offsetTop);
    return { top: top(element) - top(elements[0]), size: element.offsetHeight };
  }

  /** The height of the area the rows are seen in. */
  #viewHeight(): number {
    return (this.options.scroller()!.clientHeight || this.area!) - this.#origin();
  }

  #followAim({ id, align, offset }: Aim): void {
    const index = this.indexById.get(id);
    // The row that was asked for is gone.
    if (index === undefined) {
      this.#aim = undefined;
      return;
    }
    const place = this.#placeOf(index);
    const scroller = this.options.scroller()!;
    // With an edge named there is always a position.
    this.#moveTo(alignedScroll(place.top, place.size, scroller.scrollTop, this.#viewHeight(), align, offset)!);
  }

  /**
   * The first row in view stays where it is when heights above it or the data change (VL4, VL5). `position` is the one of
   * the last scroll event: the browser may have clamped the area since, when the content became shorter.
   */
  #keepPlace(last: Shown, next: readonly number[], position: number): void {
    const first = rowAt(last.offsets, position);
    for (let index = first; index < last.ids.length; index++) {
      const now = this.indexById.get(last.ids[index]);
      if (now === undefined) continue;
      // The row that was first may be gone; the next one that is left takes the top of the view.
      const inside = index === first ? position - last.offsets[first] : 0;
      this.#moveTo(next[now] + inside);
      return;
    }
  }

  /** Puts the view where it belongs in a new layout. Says whether the area moved. */
  #settle(): boolean {
    const next = this.offsets;
    if (this.#shown?.offsets === next) return false;
    const last = this.#shown;
    this.#shown = next && { ids: this.ids, offsets: next };
    if (!next) return false;
    const from = this.scrollTop;
    if (this.#aim) this.#followAim(this.#aim);
    // At the very top the view stays at the top: rows added there are meant to be seen.
    else if (last && from > 0 && (this.options.anchor !== 'position' || sameRows(last.ids, this.ids))) {
      this.#keepPlace(last, next, from);
    }
    return this.scrollTop !== from;
  }

  /** Whatever the user does with the area ends a scroll that was still settling. */
  readonly userInput: Attachment = (element) => {
    const drop = () => (this.#aim = undefined);
    const types = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    // On the way down, before the handlers of the rows: one of them may ask for a new scroll.
    for (const type of types) element.addEventListener(type, drop, { capture: true, passive: true });
    return () => {
      for (const type of types) element.removeEventListener(type, drop, { capture: true });
    };
  };

  // ---- Measuring -----------------------------------------------------------------------------------------------

  /** Reads the drawn rows; a new height changes where the others stand (VL3, VL4). */
  measure = (): void => {
    if (!this.windowed) return;
    let changed = false;
    let width = this.widest;
    for (const element of this.options.rowElements()) {
      const id = this.ids[Number(element.dataset.vlistIndex)];
      // The layout height, which a transform of an ancestor (a dialog that zooms in) does not scale.
      const measured = this.options.rowSize?.(element) ?? element.offsetHeight;
      // A list that is not shown has no layout: its zeros are not heights.
      if (measured === 0) continue;
      this.#firstMeasured ??= measured;
      if (this.#sizes.get(id) !== measured) {
        this.#sizes.set(id, measured);
        changed = true;
      }
      if (element.scrollWidth > element.clientWidth) width = Math.max(width, element.scrollWidth);
    }
    this.widest = width;
    if (changed) this.#measurings++;
    else this.#aim = undefined;
  };

  // A row may change its height on its own (its content, a narrower area). The rows are read in the next frame, so that
  // nothing the reading changes happens inside the delivery of the observer.
  #frame = 0;
  #observer: ResizeObserver | undefined;

  #watch(): ResizeObserver {
    return (this.#observer ??= new ResizeObserver(() => {
      cancelAnimationFrame(this.#frame);
      this.#frame = requestAnimationFrame(this.measure);
    }));
  }

  /** On each drawn row: its changes of height are read. */
  readonly watched: Attachment = (element) => {
    // Without the observer (jsdom of an application's tests) the rows are read only when what is drawn changes.
    if (typeof ResizeObserver === 'undefined') return;
    const observer = this.#watch();
    observer.observe(element);
    return () => observer.unobserve(element);
  };

  // ---- Scrolling -----------------------------------------------------------------------------------------------

  /** Records a scroll of the area. */
  scrolled(top: number): void {
    this.scrollTop = top;
  }

  /** Scrolls the area to a row given by `key` or `index` (VL8). Without a height there is no area to scroll. */
  scrollTo({ key, index, align = 'auto', offset = 0 }: { key?: RowKey; index?: number; align?: WindowAlign; offset?: number }): void {
    const at = index ?? (key === undefined ? undefined : this.indexById.get(key));
    const scroller = this.options.scroller();
    if (this.area === undefined || !scroller || at === undefined || this.ids[at] === undefined) return;
    const place = this.#placeOf(at);
    const from = scroller.scrollTop;
    // A header that stays covers the top of the area: the view is what it leaves, so a row is aligned under it.
    const wanted = alignedScroll(place.top, place.size, from, this.#viewHeight(), align, offset);
    if (wanted === null) return;
    // "As little as needed" is settled now: later, with real heights, the same edge is kept.
    const edge = align !== 'auto' ? align : place.top - offset < from ? 'top' : 'bottom';
    this.#aim = this.offsets ? { id: this.ids[at], align: edge, offset } : undefined;
    this.#moveTo(wanted);
    // A scroll that did not move draws nothing new: there is nothing to settle.
    if (scroller.scrollTop === from) this.#aim = undefined;
  }
}
