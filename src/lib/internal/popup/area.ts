/**
 * What of the window a panel can be seen in: the window cut by the boxes that clip the panel (specs/popup.md, K1). All
 * coordinates are in the viewport.
 */
import type { Area, ScrollStart } from './placement.js';

export interface VisibleArea {
  area: Area;
  /** The width of the narrowest clipping box, or of the window: whole, also while a part of the box is off the screen (K5). */
  width: number;
  /** Where the content of the box starts, if the nearest clipping box scrolls (K3). */
  start: ScrollStart;
  /** The boxes that clip the panel, from the inside. */
  boxes: Element[];
}

/** A computed value that is there and is not the initial one. An old browser and jsdom have no value for a newer property. */
const isSet = (value: string | undefined, initial: string) => value !== undefined && value !== '' && value !== initial;

const clips = (overflow: string) => isSet(overflow, 'visible');

/** Contained paint: nothing is drawn past the padding box, whatever the overflow is. */
function containsPaint(style: CSSStyleDeclaration): boolean {
  return /paint|strict|content/.test(style.contain ?? '') || isSet(style.contentVisibility, 'visible');
}

/** Whether a fixed element inside is placed against this one and not against the window. */
function holdsFixed(style: CSSStyleDeclaration): boolean {
  return (
    [style.transform, style.translate, style.rotate, style.scale, style.perspective, style.filter, style.backdropFilter].some((value) => isSet(value, 'none')) ||
    containsPaint(style) ||
    /layout/.test(style.contain ?? '') ||
    /transform|translate|rotate|scale|perspective|filter/.test(style.willChange ?? '')
  );
}

/** The padding box without the scrollbars: what a box shows of its content. */
function shownBy(box: Element): Area {
  const rect = box.getBoundingClientRect();
  const left = rect.left + box.clientLeft;
  const top = rect.top + box.clientTop;
  return { left, top, right: left + box.clientWidth, bottom: top + box.clientHeight };
}

/** The visible area of `panel`, which has its final `position` and is in its container. */
export function visibleArea(panel: Element, viewport: { width: number; height: number }): VisibleArea {
  const area: Area = { left: 0, top: 0, right: viewport.width, bottom: viewport.height };
  const start: ScrollStart = {};
  const boxes: Element[] = [];
  let width = viewport.width;
  let position = getComputedStyle(panel).position;
  let clippedX = false;
  let clippedY = false;

  for (let box = panel.parentElement; box && box !== document.documentElement; box = box.parentElement) {
    const style = getComputedStyle(box);
    // It has no box, so it neither clips nor holds anything.
    if (style.display === 'contents') continue;
    // Only what contains the element so far can clip it: a box between an absolute element and its containing block does not.
    const holds = position === 'fixed' ? holdsFixed(style) : position !== 'absolute' || isSet(style.position, 'static') || holdsFixed(style);
    if (!holds) continue;
    position = style.position;
    // Overflow does not apply to an inline box. That of the body is the window's, unless the root has one of its own.
    const paint = containsPaint(style);
    const applies = style.display !== 'inline' && (box !== document.body || clips(getComputedStyle(document.documentElement).overflowY));
    const x = paint || (applies && clips(style.overflowX));
    const y = paint || (applies && clips(style.overflowY));
    if (!x && !y) continue;

    const shown = shownBy(box);
    boxes.push(box);
    if (x) {
      area.left = Math.max(area.left, shown.left);
      area.right = Math.min(area.right, shown.right);
      width = Math.min(width, box.clientWidth);
      if (!clippedX && /auto|scroll/.test(style.overflowX)) {
        // The content starts at the right in a right-to-left box, whose `scrollLeft` goes from 0 down.
        if (style.direction === 'rtl') start.right = shown.right - box.scrollLeft;
        else start.left = shown.left - box.scrollLeft;
      }
      clippedX = true;
    }
    if (y) {
      area.top = Math.max(area.top, shown.top);
      area.bottom = Math.min(area.bottom, shown.bottom);
      if (!clippedY && /auto|scroll/.test(style.overflowY)) start.top = shown.top - box.scrollTop;
      clippedY = true;
    }
  }
  return { area, width, start, boxes };
}
