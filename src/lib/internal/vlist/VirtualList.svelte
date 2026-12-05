<script lang="ts" generics="T">
  /**
   * A scroll area that keeps in the page only the rows near the view (specs/vlist.md). It draws no row of its own and
   * carries no role: the owner draws each row and says what it is.
   *
   * The rows stand in the normal flow. The room of the rows that are left out is the top margin of the next drawn row and a
   * block after the last one, so that a drawn row never moves in the page while the view goes by it.
   */
  import { untrack, type Snippet } from 'svelte';
  import type { Attachment } from 'svelte/attachments';
  import type { HTMLAttributes } from 'svelte/elements';
  import { classList, styleText } from '../semantic.js';
  import { alignedScroll, drawnRows, rowAt, rowOffsets, rowRange, type RowAlign, type RowKey } from './geometry.js';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style'> & {
    items: readonly T[];
    /** What tells one row from another; it keeps the measured height and the drawn element of a row. */
    getKey: (item: T, index: number) => RowKey;
    row: Snippet<[T, number]>;
    /** The greatest height of the scroll area in pixels. Without it (or with 0) there is no scroll area (VL2). */
    height?: number;
    /** With `height`, leave out the rows far from the view (VL10). */
    virtual?: boolean;
    /** What a row not drawn yet counts for, in pixels; else the first measured row (VL3). */
    itemHeight?: number;
    /** Keys of rows that stay in the page wherever the view is (VL6). */
    keep?: readonly RowKey[];
    /** The least width of the content (VL9). */
    minWidth?: number;
    class?: string;
    style?: string;
  };

  let {
    items,
    getKey,
    row,
    height = undefined,
    virtual = true,
    itemHeight = undefined,
    keep = [],
    minWidth = undefined,
    class: customClass = undefined,
    style: customStyle = undefined,
    onscroll = undefined,
    ...rest
  }: Props = $props();

  /** The rows drawn past each edge of the view, counted in estimated rows. */
  const MARGIN_ROWS = 5;
  const DEFAULT_ROW = 28;

  let scroller: HTMLDivElement | undefined = $state();
  let content: HTMLDivElement | undefined = $state();

  const area = $derived(height !== undefined && height > 0 ? height : undefined);
  const windowed = $derived(virtual && area !== undefined);

  // Two rows with one key would stop the keyed list, so the second one gets an identity of its own.
  const ids = $derived.by(() => {
    // eslint-disable-next-line svelte/prefer-svelte-reactivity -- lives for this one computation
    const seen = new Set<RowKey>();
    return items.map((item, index) => {
      const key = getKey(item, index);
      if (seen.has(key)) return `${key}\u0000${index}`;
      seen.add(key);
      return key;
    });
  });
  const indexById = $derived(new Map(ids.map((id, index) => [id, index])));

  let scrollTop = $state(0);
  // The measured heights by key. A plain map and a counter: a row would otherwise have a signal of its own.
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- read by no template; `measurings` is what is reactive
  const sizes = new Map<RowKey, number>();
  let measurings = $state(0);
  let firstMeasured: number | undefined = $state();
  let widest = $state(0);

  const estimate = $derived(itemHeight ?? firstMeasured ?? DEFAULT_ROW);

  const offsets = $derived.by(() => {
    if (!windowed) return undefined;
    void measurings;
    return rowOffsets(ids.length, (index) => sizes.get(ids[index]) ?? estimate);
  });

  const drawn = $derived.by(() => {
    if (!offsets) return { rows: ids.map((_, index) => ({ index, before: 0 })), after: 0 };
    const range = rowRange(offsets, scrollTop, area as number, MARGIN_ROWS * estimate);
    const kept = keep.map((key) => indexById.get(key)).filter((index): index is number => index !== undefined);
    return drawnRows(offsets, range, kept);
  });

  const contentWidth = $derived.by(() => {
    const least = Math.max(minWidth ?? 0, windowed ? widest : 0);
    return least > 0 ? `${least}px` : undefined;
  });

  // ---- Keeping the place -----------------------------------------------------------------------------------

  /** Where `scrollTo` is going: the heights above may still be estimates when it is asked (VL8). */
  let aim: { id: RowKey; align: 'top' | 'bottom'; offset: number } | undefined;
  /** The layout of what is on the screen, to find the same row in the next one. */
  let shown: { ids: readonly RowKey[]; offsets: readonly number[] } | undefined;

  function moveTo(position: number): void {
    scroller!.scrollTop = position;
    // The browser clamps to what there is to scroll.
    scrollTop = scroller!.scrollTop;
  }

  /** The view and the top and height of a row, from the drawn element when there are no offsets. */
  function placeOf(index: number): { top: number; size: number } {
    if (offsets) return { top: offsets[index], size: offsets[index + 1] - offsets[index] };
    // Without offsets every row is drawn.
    const element = rowElements()[index];
    return { top: element.offsetTop, size: element.offsetHeight };
  }

  const viewHeight = () => scroller!.clientHeight || area!;

  function followAim({ id, align, offset }: NonNullable<typeof aim>): void {
    const index = indexById.get(id);
    // The row that was asked for is gone.
    if (index === undefined) {
      aim = undefined;
      return;
    }
    const place = placeOf(index);
    // With an edge named there is always a position.
    moveTo(alignedScroll(place.top, place.size, scroller!.scrollTop, viewHeight(), align, offset)!);
  }

  /**
   * The first row in view stays where it is when heights above it or the data change (VL4, VL5). `position` is the one of
   * the last scroll event: the browser may have clamped the area since, when the content became shorter.
   */
  function keepPlace(last: NonNullable<typeof shown>, next: readonly number[], position: number): void {
    const first = rowAt(last.offsets, position);
    for (let index = first; index < last.ids.length; index++) {
      const now = indexById.get(last.ids[index]);
      if (now === undefined) continue;
      // The row that was first may be gone; the next one that is left takes the top of the view.
      const inside = index === first ? position - last.offsets[first] : 0;
      moveTo(next[now] + inside);
      return;
    }
  }

  /** Puts the view where it belongs in a new layout. Says whether the area moved. */
  function settle(): boolean {
    const next = offsets;
    if (shown?.offsets === next) return false;
    const last = shown;
    shown = next && { ids, offsets: next };
    if (!next) return false;
    const from = scrollTop;
    if (aim) followAim(aim);
    // At the very top the view stays at the top: rows added there are meant to be seen.
    else if (last && from > 0) keepPlace(last, next, from);
    return scrollTop !== from;
  }

  /** Whatever the user does with the area ends a scroll that was still settling. */
  const userInput: Attachment = (element) => {
    const drop = () => (aim = undefined);
    const types = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    // On the way down, before the handlers of the rows: one of them may ask for a new scroll.
    for (const type of types) element.addEventListener(type, drop, { capture: true, passive: true });
    return () => {
      for (const type of types) element.removeEventListener(type, drop, { capture: true });
    };
  };

  // ---- Measuring -------------------------------------------------------------------------------------------

  // Called only from effects and methods, so the content is in the page. A row that is on its way out (the owner's outro
  // makes it inert) is not a row of the data any more: neither its height nor its place counts.
  const rowElements = () =>
    Array.from(content!.querySelectorAll<HTMLElement>(':scope > [data-vlist-index]')).filter(
      (element) => !(element.firstElementChild as HTMLElement | null)?.inert
    );

  /** Reads the drawn rows; a new height changes where the others stand (VL3, VL4). */
  function measure(): void {
    if (!windowed) return;
    let changed = false;
    let width = widest;
    for (const element of rowElements()) {
      const id = ids[Number(element.dataset.vlistIndex)];
      // The layout height, which a transform of an ancestor (a dialog that zooms in) does not scale.
      const measured = element.offsetHeight;
      // A list that is not shown has no layout: its zeros are not heights.
      if (measured === 0) continue;
      firstMeasured ??= measured;
      if (sizes.get(id) !== measured) {
        sizes.set(id, measured);
        changed = true;
      }
      if (element.scrollWidth > element.clientWidth) width = Math.max(width, element.scrollWidth);
    }
    widest = width;
    if (changed) measurings++;
    else aim = undefined;
  }

  // After every change of the layout or of what is drawn, on a page that shows it: first the view is put where it belongs,
  // then the rows are read. One effect, so that the order of the two is not left to chance. A view that moved draws other
  // rows, and they are read in the run that follows.
  $effect(() => {
    void offsets;
    void drawn;
    untrack(() => {
      if (!settle()) measure();
    });
  });

  // A row may change its height on its own (its content, a narrower area). The rows are read in the next frame, so that
  // nothing the reading changes happens inside the delivery of the observer.
  let frame = 0;
  let observer: ResizeObserver | undefined;

  function watch(): ResizeObserver {
    return (observer ??= new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }));
  }

  const watched: Attachment = (element) => {
    // Without the observer (jsdom of an application's tests) the rows are read only when what is drawn changes.
    if (typeof ResizeObserver === 'undefined') return;
    watch().observe(element);
    return () => observer!.unobserve(element);
  };

  $effect(() => () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
  });

  // ---- Methods ---------------------------------------------------------------------------------------------

  /**
   * Scrolls the area to a row given by `key` or `index` (VL8). Without a `height` there is no area to scroll.
   */
  export function scrollTo({
    key,
    index,
    align = 'auto',
    offset = 0
  }: {
    key?: RowKey;
    index?: number;
    align?: RowAlign;
    offset?: number;
  }): void {
    const at = index ?? (key === undefined ? undefined : indexById.get(key));
    if (area === undefined || at === undefined || ids[at] === undefined) return;
    const place = placeOf(at);
    const from = scroller!.scrollTop;
    const wanted = alignedScroll(place.top, place.size, from, viewHeight(), align, offset);
    if (wanted === null) return;
    // "As little as needed" is settled now: later, with real heights, the same edge is kept.
    const edge = align !== 'auto' ? align : place.top - offset < from ? 'top' : 'bottom';
    aim = offsets ? { id: ids[at], align: edge, offset } : undefined;
    moveTo(wanted);
    // A scroll that did not move draws nothing new: there is nothing to settle.
    if (scroller!.scrollTop === from) aim = undefined;
  }

  /** The scroll area. */
  export function element(): HTMLDivElement | undefined {
    return scroller;
  }

  function handleScroll(event: UIEvent & { currentTarget: EventTarget & HTMLDivElement }): void {
    scrollTop = event.currentTarget.scrollTop;
    onscroll?.(event);
  }
</script>

<div
  {...rest}
  bind:this={scroller}
  class={classList('ads-vlist', area !== undefined && 'ads-vlist-scroll', windowed && 'ads-vlist-virtual', customClass)}
  style={styleText(area !== undefined && `max-height: ${area}px`, customStyle)}
  onscroll={handleScroll}
  {@attach userInput}
>
  <div bind:this={content} class="ads-vlist-content" style:min-width={contentWidth}>
    {#each drawn.rows as { index, before } (ids[index])}
      <div
        class="ads-vlist-row"
        style:margin-top={before > 0 ? `${before}px` : undefined}
        data-vlist-index={index}
        {@attach watched}
      >
        {@render row(items[index], index)}
      </div>
    {/each}
    {#if drawn.after > 0}
      <div class="ads-vlist-space" style:height={`${drawn.after}px`}></div>
    {/if}
  </div>
</div>

<style>
  .ads-vlist-scroll {
    overflow: auto;
  }

  /* The list keeps the place itself; the browser's own anchoring would move it a second time. */
  .ads-vlist-virtual {
    overflow-anchor: none;
  }

  /* `offsetTop` of a row counts from here. */
  .ads-vlist-content {
    position: relative;
  }

  /* A margin of a row stays inside its box, so that the measured height is the whole room the row takes. */
  .ads-vlist-content,
  .ads-vlist-row {
    display: flow-root;
  }
</style>
