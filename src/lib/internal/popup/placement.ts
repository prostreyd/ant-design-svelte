/**
 * The placement math of the popup: where the panel goes, next to which side of the anchor, and where its
 * arrow points. Pure functions with no DOM access, so they are tested with plain numbers (specs/popup.md,
 * R1, R2, R4, R6, R15). All coordinates are in the viewport.
 */
import type { PopupPlacement } from './types.js';

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Size {
  width: number;
  height: number;
}

/** The part of the viewport a panel is seen in: the edges, in the viewport. */
export interface Area {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

/** Where the content of a box that scrolls starts: what sticks out past it cannot be scrolled to. */
export interface ScrollStart {
  top?: number;
  left?: number;
  /** In place of `left` in a right-to-left box. */
  right?: number;
}

export type Side = 'top' | 'bottom' | 'left' | 'right';
export type Align = 'start' | 'center' | 'end';

const PARSED: Record<PopupPlacement, { side: Side; align: Align }> = {
  top: { side: 'top', align: 'center' },
  topLeft: { side: 'top', align: 'start' },
  topRight: { side: 'top', align: 'end' },
  bottom: { side: 'bottom', align: 'center' },
  bottomLeft: { side: 'bottom', align: 'start' },
  bottomRight: { side: 'bottom', align: 'end' },
  left: { side: 'left', align: 'center' },
  leftTop: { side: 'left', align: 'start' },
  leftBottom: { side: 'left', align: 'end' },
  right: { side: 'right', align: 'center' },
  rightTop: { side: 'right', align: 'start' },
  rightBottom: { side: 'right', align: 'end' }
};

const OPPOSITE: Record<Side, Side> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

export function parsePlacement(placement: PopupPlacement): { side: Side; align: Align } {
  return PARSED[placement];
}

export function formatPlacement(side: Side, align: Align): PopupPlacement {
  if (align === 'center') return side;
  if (side === 'top' || side === 'bottom') return `${side}${align === 'start' ? 'Left' : 'Right'}`;
  return `${side}${align === 'start' ? 'Top' : 'Bottom'}`;
}

/**
 * The placement as it reads in a right-to-left layout: the names are physical, so `bottomLeft` (left edges
 * aligned) becomes `bottomRight`, and `left` becomes `right`.
 */
export function mirrorPlacement(placement: PopupPlacement): PopupPlacement {
  const { side, align } = PARSED[placement];
  if (side === 'top' || side === 'bottom') {
    return formatPlacement(side, align === 'start' ? 'end' : align === 'end' ? 'start' : 'center');
  }
  return formatPlacement(OPPOSITE[side], align);
}

export interface ArrowInput {
  /** Visible height of the arrow in px (the half of the rotated square that sticks out). */
  size: number;
  /** Point at the middle of the anchor even for an aligned placement. */
  pointAtCenter: boolean;
  /** Distance from the aligned edge of the panel to the middle of the arrow, for an aligned placement above or below the anchor. */
  edge: number;
  /**
   * The same for a panel beside the anchor (`leftTop`, `rightBottom`, ...). Those panels are usually one line high, so the
   * distance of the other axis would put the arrow in the middle and `rightTop`, `right` and `rightBottom` would look the
   * same. Defaults to `edge`.
   */
  sideEdge?: number;
}

export interface PlacementInput {
  anchor: Box;
  panel: Size;
  viewport: Size;
  /** What is seen of the viewport where the panel is, when a box clips it. Default: the whole viewport. */
  area?: Area;
  /** With `area`: where the content of the box starts, if it scrolls (specs/popup.md, K3). */
  start?: ScrollStart;
  placement: PopupPlacement;
  /** Gap between the anchor and the panel along the main axis, in px. */
  offset: number;
  /** Flip to the opposite side when there is no room, and shift along the edge for an unaligned placement. */
  autoAdjustOverflow: boolean;
  /**
   * With `autoAdjustOverflow`: a panel that sticks out along the edge takes the other alignment (`bottomLeft` to
   * `bottomRight`) when that sticks out less, and moves into the viewport if both do (the menu of a Dropdown).
   */
  adjustAlign?: boolean;
  /**
   * With `autoAdjustOverflow`: the panel is kept inside the width of the area, over its anchor if it fits on neither
   * side of it (the popups of a Menu).
   */
  keepInWidth?: boolean;
  /**
   * With `autoAdjustOverflow`: a panel beside its anchor with room on neither side goes above or below it, where it does not
   * cover the anchor; an aligned one moves along the edge too. Only when nothing has room is it kept inside the width of the
   * area, over its anchor (a Tooltip and a Popover).
   */
  turnSide?: boolean;
  /**
   * With `autoAdjustOverflow`: a panel above or below its anchor that finds less height than this on its side is given the height
   * of the area, and is moved inside it, over its anchor (the panels of the pickers).
   */
  keepInHeight?: number;
  /** What the caller adds to `x` afterwards (`popupOffset`), so that `keepInWidth` counts with it. */
  shiftX?: number;
  /** Right-to-left layout: the placement is mirrored first. */
  rtl: boolean;
  arrow?: ArrowInput | null;
}

export interface PlacementResult {
  /** Left and top of the panel in the viewport. */
  x: number;
  y: number;
  /** The placement actually used, after mirroring and flipping (physical names). */
  placement: PopupPlacement;
  /** The side of the anchor the panel is on. The arrow sits on the opposite edge of the panel. */
  side: Side;
  /** Distance of the middle of the arrow from the left (top and bottom sides) or top (left and right sides) of the panel. `null` without an arrow. */
  arrow: number | null;
  /**
   * The height there is for the panel on its side, in px: from the anchor to the edge of the area above or below it,
   * the whole area beside it. Never negative. With `keepInHeight` and less room than that: the area less the gap to its edge.
   */
  room: number;
}

function position(side: Side, align: Align, input: PlacementInput): { x: number; y: number } {
  const { anchor, panel, offset } = input;
  const centerX = anchor.left + anchor.width / 2 - panel.width / 2;
  const centerY = anchor.top + anchor.height / 2 - panel.height / 2;
  if (side === 'top' || side === 'bottom') {
    const y = side === 'top' ? anchor.top - offset - panel.height : anchor.top + anchor.height + offset;
    const x = align === 'start' ? anchor.left : align === 'end' ? anchor.left + anchor.width - panel.width : centerX;
    return { x, y };
  }
  const x = side === 'left' ? anchor.left - offset - panel.width : anchor.left + anchor.width + offset;
  const y = align === 'start' ? anchor.top : align === 'end' ? anchor.top + anchor.height - panel.height : centerY;
  return { x, y };
}

/** How far the panel sticks out of the area on the side it was placed on (0 when it fits). */
function mainOverflow(side: Side, at: { x: number; y: number }, panel: Size, area: Area): number {
  switch (side) {
    case 'top':
      return Math.max(0, area.top - at.y);
    case 'bottom':
      return Math.max(0, at.y + panel.height - area.bottom);
    case 'left':
      return Math.max(0, area.left - at.x);
    default:
      return Math.max(0, at.x + panel.width - area.right);
  }
}

/** How far the panel sticks out of the area along the edge of the anchor it stands on (0 when it fits). */
function crossOverflow(horizontal: boolean, at: { x: number; y: number }, panel: Size, area: Area): number {
  const from = horizontal ? at.x : at.y;
  const size = horizontal ? panel.width : panel.height;
  const [low, high] = horizontal ? [area.left, area.right] : [area.top, area.bottom];
  return Math.max(0, low - from) + Math.max(0, from + size - high);
}

/** Whether the panel goes past the start of what scrolls, where no scroll reaches. */
function beyondStart(side: Side, at: { x: number; y: number }, panel: Size, start: ScrollStart): boolean {
  switch (side) {
    case 'top':
      return start.top !== undefined && at.y < start.top;
    case 'left':
      return start.left !== undefined && at.x < start.left;
    case 'right':
      return start.right !== undefined && at.x + panel.width > start.right;
    default:
      return false;
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, max));
}

/** The space a panel moved along the edge keeps from the edge of the area, so its corner and shadow do not touch it. */
export const EDGE_GAP = 8;

/**
 * Moves the start of a panel of `size` between `low` and `high`, `EDGE_GAP` from both. A panel wider than the room less the
 * two gaps gets what is left on each side (centered); one wider than the room starts at `low`.
 */
function inside(from: number, size: number, low: number, high: number): number {
  const gap = Math.min(EDGE_GAP, Math.max(0, (high - low - size) / 2));
  return clamp(from, low + gap, high - size - gap);
}

/**
 * The shift of `inside`, but never past the anchor: a panel whose anchor was scrolled out of the area leaves with it and
 * does not stay behind at the edge (specs/popup.md, R3). While any part of the anchor is in the area this changes nothing.
 */
function beside(from: number, size: number, low: number, high: number, anchorStart: number, anchorSize: number): number {
  return clamp(inside(from, size, low, high), anchorStart - size - EDGE_GAP, anchorStart + anchorSize + EDGE_GAP);
}

/**
 * The start of a panel along the width of the area: as it is while the panel fits, or while its anchor is scrolled out
 * (it leaves with it); moved inside when it sticks out.
 */
function keepIn(from: number, size: number, area: Area, anchor: Box): number {
  const fits = from >= area.left && from + size <= area.right;
  const anchorGone = anchor.left + anchor.width <= area.left || anchor.left >= area.right;
  return fits || anchorGone ? from : inside(from, size, area.left, area.right);
}

export function computePlacement(input: PlacementInput): PlacementResult {
  const requested = input.rtl ? mirrorPlacement(input.placement) : input.placement;
  const parsed = PARSED[requested];
  let side = parsed.side;
  let align = parsed.align;
  let at = position(side, align, input);
  const { panel, viewport, start = {} } = input;
  const area = input.area ?? { left: 0, top: 0, right: viewport.width, bottom: viewport.height };

  if (input.autoAdjustOverflow) {
    const opposite = OPPOSITE[side];
    const flipped = position(opposite, align, input);
    const out = mainOverflow(side, at, panel, area);
    const outThere = mainOverflow(opposite, flipped, panel, area);
    // Flip only when the first side does not fit and the other one sticks out less, that is, has more room.
    let flip = out > outThere;
    // When neither fits, not to a side whose rest cannot be scrolled to (K3).
    if (out > 0 && outThere > 0) {
      if (beyondStart(side, at, panel, start)) flip = true;
      else if (beyondStart(opposite, flipped, panel, start)) flip = false;
    }
    if (flip) {
      side = opposite;
      at = flipped;
    }
    if (input.turnSide && (side === 'left' || side === 'right') && mainOverflow(side, at, panel, area) > 0) {
      const free = (['top', 'bottom'] as const).find((other) => mainOverflow(other, position(other, 'center', input), panel, area) === 0);
      if (free) {
        side = free;
        align = 'center';
        at = position(side, align, input);
      }
    }
    if (input.adjustAlign && align !== 'center') {
      const horizontal = side === 'top' || side === 'bottom';
      const other: Align = align === 'start' ? 'end' : 'start';
      const turned = position(side, other, input);
      if (crossOverflow(horizontal, at, panel, area) > crossOverflow(horizontal, turned, panel, area)) {
        align = other;
        at = turned;
      }
    }
    // A placement without alignment also shifts along the edge; an aligned one only flips, unless it may adjust.
    if (align === 'center' || input.adjustAlign || input.turnSide) {
      const { anchor } = input;
      if (side === 'top' || side === 'bottom') at = { x: beside(at.x, panel.width, area.left, area.right, anchor.left, anchor.width), y: at.y };
      else at = { x: at.x, y: beside(at.y, panel.height, area.top, area.bottom, anchor.top, anchor.height) };
    }
    if (input.turnSide) at = { x: keepIn(at.x, panel.width, area, input.anchor), y: at.y };
    if (input.keepInWidth) {
      const shift = input.shiftX ?? 0;
      at = { x: keepIn(at.x + shift, panel.width, area, input.anchor) - shift, y: at.y };
    }
  }

  let arrow: number | null = null;
  if (input.arrow) {
    const horizontal = side === 'top' || side === 'bottom';
    const panelStart = horizontal ? at.x : at.y;
    const panelSize = horizontal ? input.panel.width : input.panel.height;
    const anchorStart = (horizontal ? input.anchor.left : input.anchor.top) - panelStart;
    const anchorSize = horizontal ? input.anchor.width : input.anchor.height;
    const anchorCenter = anchorStart + anchorSize / 2;
    let wanted = anchorCenter;
    if (align !== 'center' && !input.arrow.pointAtCenter) {
      const edge = horizontal ? input.arrow.edge : (input.arrow.sideEdge ?? input.arrow.edge);
      wanted = align === 'start' ? edge : panelSize - edge;
      // An arrow that would point past the anchor points at its middle instead.
      if (wanted < anchorStart || wanted > anchorStart + anchorSize) wanted = anchorCenter;
    }
    const margin = input.arrow.size;
    arrow = panelSize < margin * 2 ? panelSize / 2 : clamp(wanted, margin, panelSize - margin);
  }

  let room =
    side === 'top'
      ? input.anchor.top - input.offset - area.top
      : side === 'bottom'
        ? area.bottom - input.anchor.top - input.anchor.height - input.offset
        : area.bottom - area.top;
  if (input.keepInHeight && input.autoAdjustOverflow && (side === 'top' || side === 'bottom') && room < input.keepInHeight) {
    // The height does not depend on the panel: one that grows again finds the same room. One whose anchor left goes with it.
    room = area.bottom - area.top - EDGE_GAP;
    const gone = input.anchor.top + input.anchor.height <= area.top || input.anchor.top >= area.bottom;
    if (!gone && mainOverflow(side, at, panel, area) > 0) at = { x: at.x, y: inside(at.y, panel.height, area.top, area.bottom) };
  }

  return { x: at.x, y: at.y, placement: formatPlacement(side, align), side, arrow, room: Math.max(0, room) };
}
