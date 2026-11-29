// Which entry of the table of contents the reader is at (components/Toc.svelte).

/** A heading or an example that the table of contents links to; `top` is its distance from the top edge of the window. */
export interface Anchor {
  id: string;
  top: number;
}

/** An anchor this close to the top edge of the window, or above it, has been reached. */
export const REACH = 96;

/**
 * The id of the current anchor. `anchors` are in reading order, `hash` is the fragment of the address without `#`, `atEnd` says
 * that the page is scrolled to its end, and `height` is the height of the window.
 */
export function currentAnchor(anchors: Anchor[], hash: string, atEnd: boolean, height: number): string {
  if (!anchors.length) return '';
  const asked = anchors.find((anchor) => anchor.id === hash);
  // The anchor of the address wins while it is where its link put it: the second of two examples that stand side by side,
  // or a heading with the first example close under it.
  if (asked && asked.top >= -1 && asked.top <= REACH) return asked.id;
  // At the end of the page the last anchors cannot come up to the top.
  if (atEnd) return asked && asked.top >= -1 && asked.top < height ? asked.id : anchors[anchors.length - 1].id;
  const reached = anchors.filter((anchor) => anchor.top <= REACH);
  if (!reached.length) return anchors[0].id;
  // Examples side by side start at the same height: the first in reading order stands for the row.
  const row = Math.max(...reached.map((anchor) => anchor.top));
  return reached.find((anchor) => anchor.top >= row - 1)!.id;
}
