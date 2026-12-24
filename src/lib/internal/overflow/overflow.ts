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
  /** What stands in the row besides the items and is always shown, such as a search field: a selector (O9). */
  keep?: string;
  /** Along which side the items follow each other: `x`, a row (the default), or `y`, a column (O11). */
  axis?: 'x' | 'y';
  /** How many pixels the items may be over the room and still count as fitting (O12). Default 0. */
  slack?: number;
  /**
   * Told after every measuring the number of leading items that fit (`null`: all of them), and the room in pixels that the
   * others would take, with their gaps (O13).
   */
  onchange: (count: number | null, hidden: number) => void;
}

/** A length of a computed style in pixels; what is not one ("auto", "normal", not set) is 0. */
const px = (length: string) => parseFloat(length) || 0;

/** The names of the two axes in a computed style. */
const SIDES = {
  x: { size: 'width', start: 'Left', end: 'Right', gap: 'column-gap', room: 'clientWidth' },
  y: { size: 'height', start: 'Top', end: 'Bottom', gap: 'row-gap', room: 'clientHeight' }
} as const;

/**
 * The room an element takes along the axis: its box and its two margins (O3). It is read from the computed style, in
 * the pixels of the layout like the `clientWidth` of the container: the box on the screen would follow a `transform` of the
 * element or of an ancestor.
 */
function outerSize(element: Element, axis: 'x' | 'y'): number {
  const style = getComputedStyle(element);
  if (style.display === 'none') return 0;
  const { size, start, end } = SIDES[axis];
  // With `border-box` the width is the whole box; otherwise the padding and the border come on top of it.
  const edges =
    style.boxSizing === 'border-box'
      ? []
      : [style[`padding${start}`], style[`padding${end}`], style[`border${start}Width`], style[`border${end}Width`]];
  return [style[size], style[`margin${start}`], style[`margin${end}`], ...edges].reduce((sum, length) => sum + px(length), 0);
}

/**
 * Measures the row in `container` at once and then at every change of the size of the container, of an item or of the item
 * for the rest (O2, O5). The items are those found now: the owner starts again when they change (O7).
 *
 * Returns the function that stops the watching.
 */
export function watchOverflow(container: HTMLElement, { items, rest, keep, axis = 'x', slack = 0, onchange }: OverflowOptions): () => void {
  const sides = SIDES[axis];
  const outer = (element: Element) => outerSize(element, axis);
  const entries = () => Array.from(container.querySelectorAll(items));
  const more = () => container.querySelector(rest) as Element;
  const kept = () => (keep === undefined ? [] : Array.from(container.querySelectorAll(keep)));
  let observer: ResizeObserver | undefined;
  let told: number | null | undefined;
  let frame = 0;
  const measure = () => {
    const style = getComputedStyle(container);
    // The room is the content box: `clientWidth` has the padding in it. Where there is no layout (a row that is not
    // shown, a test without one) the `clientWidth` is 0, and the padding must not make the room negative.
    const room = Math.max(0, container[sides.room] - px(style[`padding${sides.start}`]) - px(style[`padding${sides.end}`]));
    // A gap in percent stays in percent in the computed style: it is a part of the room.
    const ownGap = style.getPropertyValue(sides.gap);
    const gap = ownGap.endsWith('%') ? (px(ownGap) * room) / 100 : px(ownGap);
    // What is kept in the row takes its width and one gap from the room of the items.
    const taken = kept().reduce((sum, element) => sum + outer(element) + gap, 0);
    const widths = entries().map(outer);
    const count = fitCount(widths, Math.max(0, room - taken) + slack, outer(more()), gap);
    // The text of the item for the rest may follow the count. It is unwatched while the owner draws and watched again in
    // the next frame, so that its new size is never a change inside the delivery of the observer (O10).
    if (observer && count !== told) {
      const element = more();
      observer.unobserve(element);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => observer?.observe(element));
    }
    told = count;
    onchange(
      count,
      widths.slice(count ?? widths.length).reduce((sum, width) => sum + gap + width, 0)
    );
  };
  measure();
  if (typeof ResizeObserver === 'undefined') return () => {};
  // The measuring runs inside the observer callback, so the owner draws the row once, in its final shape.
  observer = new ResizeObserver(measure);
  for (const element of [container, ...entries(), ...kept(), more()]) observer.observe(element);
  return () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    observer = undefined;
  };
}
