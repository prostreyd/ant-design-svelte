// The overflow of a row (specs/overflow.md): how many leading items fit next to the item that stands for the others. It
// measures and counts. The owner hides what is past the count, keeping it in the page so that its width stays known, and
// draws the item for the rest ("…", "+ N").

/**
 * How many leading items of the given widths fit in `available` together with the item for the rest, which is `rest` wide,
 * with `gap` between two neighbors; `null`: all the items fit, and there is no rest (O1).
 */
export function fitCount(widths: readonly number[], available: number, rest: number, gap = 0): number | null {
  // The first item has no gap before it.
  if (widths.reduce((sum, width) => sum + gap + width, -gap) <= available) return null;
  let used = rest;
  let count = 0;
  for (const width of widths) {
    if (used + gap + width > available) break;
    used += gap + width;
    count++;
  }
  return count;
}

export interface OverflowOptions {
  /** The items in their order: a selector inside the container. */
  items: string;
  /** The item for the rest: a selector inside the container. It is in the page also while everything fits. */
  rest: string;
  /** Told the number of leading items that fit (`null`: all of them) after every measuring. */
  onchange: (count: number | null) => void;
}

/** A length of a computed style in pixels; what is not one ("auto", "normal", not set) is 0. */
const px = (length: string) => parseFloat(length) || 0;

/**
 * The width an element takes in a row: its box and its two horizontal margins (O3). It is read from the computed style, in
 * the pixels of the layout like the `clientWidth` of the container: the box on the screen would follow a `transform` of the
 * element or of an ancestor.
 */
function outerWidth(element: Element): number {
  const style = getComputedStyle(element);
  if (style.display === 'none') return 0;
  // With `border-box` the width is the whole box; otherwise the padding and the border come on top of it.
  const edges =
    style.boxSizing === 'border-box'
      ? []
      : [style.paddingLeft, style.paddingRight, style.borderLeftWidth, style.borderRightWidth];
  return [style.width, style.marginLeft, style.marginRight, ...edges].reduce((sum, length) => sum + px(length), 0);
}

/**
 * Measures the row in `container` at once and then at every change of the size of the container, of an item or of the item
 * for the rest (O2, O5). The items are those found now: the owner starts again when they change (O7).
 *
 * Returns the function that stops the watching.
 */
export function watchOverflow(container: HTMLElement, { items, rest, onchange }: OverflowOptions): () => void {
  const entries = () => Array.from(container.querySelectorAll(items));
  const more = () => container.querySelector(rest) as Element;
  const measure = () => {
    const style = getComputedStyle(container);
    // The room is the content box: `clientWidth` has the padding in it. Where there is no layout (a row that is not
    // shown, a test without one) the `clientWidth` is 0, and the padding must not make the room negative.
    const room = Math.max(0, container.clientWidth - px(style.paddingLeft) - px(style.paddingRight));
    // A gap in percent stays in percent in the computed style: it is a part of the room.
    const columnGap = style.getPropertyValue('column-gap');
    const gap = columnGap.endsWith('%') ? (px(columnGap) * room) / 100 : px(columnGap);
    onchange(fitCount(entries().map(outerWidth), room, outerWidth(more()), gap));
  };
  measure();
  if (typeof ResizeObserver === 'undefined') return () => {};
  // The measuring runs inside the observer callback, so the owner draws the row once, in its final shape.
  const observer = new ResizeObserver(measure);
  for (const element of [container, ...entries(), more()]) observer.observe(element);
  return () => observer.disconnect();
}
