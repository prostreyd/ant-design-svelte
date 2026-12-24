// The arithmetic of the virtual list (specs/vlist.md): where each row stands, which rows are near the view, what room the
// rows that are not drawn take. No DOM and no Svelte.

export type RowKey = string | number;

/** Where `scrollTo` puts the row: at the top of the view, at its bottom, or as little a move as shows it. */
export type RowAlign = 'top' | 'bottom' | 'auto';

/** And in the middle of the view, which only the Table offers. */
export type WindowAlign = RowAlign | 'center';

/** The top of every row and, last, the height of them all. */
export function rowOffsets(count: number, heightAt: (index: number) => number): number[] {
  const offsets = [0];
  for (let index = 0; index < count; index++) offsets.push(offsets[index] + heightAt(index));
  return offsets;
}

/** The row that stands at `position`: the last one whose top is not below it. */
export function rowAt(offsets: readonly number[], position: number): number {
  let low = 0;
  let high = offsets.length - 2;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (offsets[middle] <= position) low = middle;
    else high = middle - 1;
  }
  return Math.max(0, low);
}

/** The rows to draw, `start` to `end` (not included): those in the view and `margin` pixels around it (VL1). */
export function rowRange(
  offsets: readonly number[],
  scrollTop: number,
  view: number,
  margin: number
): [start: number, end: number] {
  const count = offsets.length - 1;
  if (count === 0) return [0, 0];
  // A scroll position past the end (the data got shorter and the area has not moved yet) shows the last view.
  const top = Math.min(scrollTop, Math.max(0, offsets[count] - view));
  return [rowAt(offsets, Math.max(0, top - margin)), rowAt(offsets, top + view + margin) + 1];
}

export interface DrawnRow {
  index: number;
  /** The room of the rows left out before this one, in pixels. */
  before: number;
}

/**
 * The rows to draw in the order of the data (VL7): those of the range and those of `kept`, wherever they are (VL6), each
 * with the room of the rows left out before it; `after` is the room under the last one.
 */
export function drawnRows(
  offsets: readonly number[],
  [start, end]: [number, number],
  kept: readonly number[]
): { rows: DrawnRow[]; after: number } {
  const count = offsets.length - 1;
  const outside = kept.filter((index) => index >= 0 && index < count && (index < start || index >= end));
  const indexes = [...new Set(outside)];
  for (let index = start; index < end; index++) indexes.push(index);
  indexes.sort((a, b) => a - b);
  let next = 0;
  const rows = indexes.map((index) => {
    const before = offsets[index] - offsets[next];
    next = index + 1;
    return { index, before };
  });
  return { rows, after: offsets[count] - offsets[next] };
}

/**
 * The scroll position that shows a row `size` high at `top`, or `null` when nothing has to move. `offset` leaves that many
 * pixels between the row and the edge it is aligned with (VL8).
 */
export function alignedScroll(
  top: number,
  size: number,
  scrollTop: number,
  view: number,
  align: WindowAlign,
  offset = 0
): number | null {
  const atTop = Math.max(0, top - offset);
  const atBottom = Math.max(0, top + size - view + offset);
  if (align === 'center') return Math.max(0, top - (view - size) / 2);
  if (align === 'top') return atTop;
  if (align === 'bottom') return atBottom;
  if (top - offset < scrollTop) return atTop;
  if (top + size + offset <= scrollTop + view) return null;
  // A row higher than the view shows its beginning.
  return Math.min(atTop, atBottom);
}
