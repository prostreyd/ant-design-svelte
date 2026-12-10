<script lang="ts" generics="T">
  /**
   * A scroll area that keeps in the page only the rows near the view (specs/vlist.md). It draws no row of its own and
   * carries no role: the owner draws each row and says what it is.
   *
   * The rows stand in the normal flow. The room of the rows that are left out is the top margin of the next drawn row and a
   * block after the last one, so that a drawn row never moves in the page while the view goes by it.
   */
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { classList, styleText } from '../semantic.js';
  import type { RowAlign, RowKey } from './geometry.js';
  import { VirtualWindow } from './window.svelte.js';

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

  let scroller: HTMLDivElement | undefined = $state();
  let content: HTMLDivElement | undefined = $state();

  // Called only from effects and methods, so the content is in the page. A row that is on its way out (the owner's outro
  // makes it inert) is not a row of the data any more: neither its height nor its place counts.
  const rowElements = () =>
    Array.from(content!.querySelectorAll<HTMLElement>(':scope > [data-vlist-index]')).filter(
      (element) => !(element.firstElementChild as HTMLElement | null)?.inert
    );

  // The window: which rows are drawn, where the view stays, scrolling to a row (shared with the Table).
  const view = new VirtualWindow<T>({
    items: () => items,
    getKey: (item, index) => getKey(item, index),
    height: () => height,
    virtual: () => virtual,
    itemHeight: () => itemHeight,
    keep: () => keep,
    scroller: () => scroller,
    rowElements
  });

  const area = $derived(view.area);
  const windowed = $derived(view.windowed);
  const drawn = $derived(view.drawn);
  const ids = $derived(view.ids);

  const contentWidth = $derived.by(() => {
    const least = Math.max(minWidth ?? 0, windowed ? view.widest : 0);
    return least > 0 ? `${least}px` : undefined;
  });

  // ---- Methods ---------------------------------------------------------------------------------------------

  /**
   * Scrolls the area to a row given by `key` or `index` (VL8). Without a `height` there is no area to scroll.
   */
  export function scrollTo(options: { key?: RowKey; index?: number; align?: RowAlign; offset?: number }): void {
    view.scrollTo(options);
  }

  /** The scroll area. */
  export function element(): HTMLDivElement | undefined {
    return scroller;
  }

  function handleScroll(event: UIEvent & { currentTarget: EventTarget & HTMLDivElement }): void {
    view.scrolled(event.currentTarget.scrollTop);
    onscroll?.(event);
  }
</script>

<div
  {...rest}
  bind:this={scroller}
  class={classList('ads-vlist', area !== undefined && 'ads-vlist-scroll', windowed && 'ads-vlist-virtual', customClass)}
  style={styleText(area !== undefined && `max-height: ${area}px`, customStyle)}
  onscroll={handleScroll}
  {@attach view.userInput}
>
  <div bind:this={content} class="ads-vlist-content" style:min-width={contentWidth}>
    {#each drawn.rows as { index, before } (ids[index])}
      <div
        class="ads-vlist-row"
        style:margin-top={before > 0 ? `${before}px` : undefined}
        data-vlist-index={index}
        {@attach view.watched}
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
