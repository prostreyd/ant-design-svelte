<script lang="ts">
  /** A cell of a Card that is cut into cells (specs/card.md, B10). The card takes the padding of its body away. */
  import { classList, styleText } from '../internal/semantic.js';
  import { getCardCells } from './context.js';
  import type { CardGridProps } from './types.js';

  let {
    hoverable = true,
    children,
    class: customClass,
    style: customStyle,
    ...rest
  }: CardGridProps = $props();

  const enter = getCardCells();

  /**
   * The corners of the card this cell lies in. A raised cell takes their rounding, so that its border follows the corner of
   * the card and is not cut by it. Measured when the pointer comes: which cell is at a corner depends on the layout.
   */
  let corners = $state<string>();

  function measure(event: PointerEvent): void {
    const cell = event.currentTarget as HTMLElement;
    const body = cell.parentElement;
    if (!hoverable || !body?.classList.contains('ads-card-body')) return;
    const own = cell.getBoundingClientRect();
    const box = body.getBoundingClientRect();
    const radius = getComputedStyle(body);
    const near = (a: number, b: number) => Math.abs(a - b) < 1;
    const [top, right, bottom, left] = [near(own.top, box.top), near(own.right, box.right), near(own.bottom, box.bottom), near(own.left, box.left)];
    corners = [
      top && left ? radius.borderTopLeftRadius : '0px',
      top && right ? radius.borderTopRightRadius : '0px',
      bottom && right ? radius.borderBottomRightRadius : '0px',
      bottom && left ? radius.borderBottomLeftRadius : '0px'
    ].join(' ');
  }
</script>

<div
  {...rest}
  class={classList('ads-card-grid', hoverable && 'ads-card-grid-hoverable', customClass)}
  style={styleText(corners && { '--_corners': corners }, customStyle)}
  onpointerenter={measure}
  {@attach (node) => enter?.(node)}
>
  {@render children?.()}
</div>

<style>
  .ads-card-grid {
    box-sizing: border-box;
    position: relative;
    width: calc(100% / 3);
    padding: var(--ads-card-body-padding);
    overflow-wrap: break-word;
    transition: box-shadow var(--ads-motion-duration);
  }

  /*
   * The lines at the end and under the cell lie on the first pixel of its neighbors. At the edge of the card they are past the
   * body, which cuts them off.
   */
  .ads-card-grid::after {
    content: '';
    position: absolute;
    z-index: 1;
    inset-block: 0 -1px;
    inset-inline: 0 -1px;
    border: 0 solid var(--ads-card-border-color);
    border-inline-end-width: 1px;
    border-block-end-width: 1px;
    pointer-events: none;
  }

  @media (hover: hover) {
    .ads-card-grid-hoverable:hover {
      z-index: 2;
      border-radius: var(--_corners, 0);
      box-shadow:
        var(--ads-card-hover-shadow),
        inset 0 0 0 1px var(--ads-card-hover-border-color);
    }
  }

  @media (forced-colors: active) {
    .ads-card-grid-hoverable:hover {
      outline: 2px solid Highlight;
      outline-offset: -2px;
    }
  }
</style>
