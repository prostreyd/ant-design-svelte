// The arithmetic of resizing a Drawer (specs/drawer.md, R16), free of Svelte and of the DOM so that it is easy to test.
import type { DrawerPlacement } from './types.js';

/** The default smallest size, in px. React has none and its panel shrank to 7 px. */
export const DEFAULT_MIN_SIZE = 100;

/** One arrow key, and one arrow key with Shift, in px. */
export const KEY_STEP = 10;
export const KEY_STEP_LARGE = 50;

export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface Limits {
  min: number;
  max: number;
}

/** `left` and `right` panels are sized by their width, `top` and `bottom` ones by their height. */
export const isHorizontal = (placement: DrawerPlacement): boolean => placement === 'left' || placement === 'right';

/** The size of the container along the axis of the panel. */
export const containerSize = (placement: DrawerPlacement, box: Box): number =>
  isHorizontal(placement) ? box.right - box.left : box.bottom - box.top;

/** The smallest and the largest size: `maxSize` (the container by default, and for anything that is not a number above 0) never exceeds the container, `minSize` never exceeds the largest. */
export function limitsFor(container: number, minSize: number = DEFAULT_MIN_SIZE, maxSize?: number): Limits {
  const max = maxSize !== undefined && Number.isFinite(maxSize) && maxSize > 0 ? Math.min(maxSize, container) : container;
  const min = Math.max(0, Math.min(Number.isFinite(minSize) ? minSize : DEFAULT_MIN_SIZE, max));
  return { min, max };
}

export const clampSize = (size: number, { min, max }: Limits): number => Math.min(max, Math.max(min, size));

/** The size the panel gets when its inner edge is at the pointer: measured from the opposite edge of the container. */
export function sizeAtPointer(placement: DrawerPlacement, box: Box, x: number, y: number): number {
  switch (placement) {
    case 'right':
      return box.right - x;
    case 'left':
      return x - box.left;
    case 'bottom':
      return box.bottom - y;
    default:
      return y - box.top;
  }
}

/**
 * What a key does to the size, or `null` when it does nothing to this panel: a number is a change in px (positive grows the panel),
 * `'min'` and `'max'` jump to a limit. The arrows are physical: for a `right` panel Left grows it, for a `left` one Right does.
 */
export function keyChange(placement: DrawerPlacement, key: string, shift: boolean): number | 'min' | 'max' | null {
  if (key === 'Home') return 'min';
  if (key === 'End') return 'max';
  const step = shift ? KEY_STEP_LARGE : KEY_STEP;
  const grows: Record<DrawerPlacement, string> = { right: 'ArrowLeft', left: 'ArrowRight', bottom: 'ArrowUp', top: 'ArrowDown' };
  const shrinks: Record<DrawerPlacement, string> = { right: 'ArrowRight', left: 'ArrowLeft', bottom: 'ArrowDown', top: 'ArrowUp' };
  if (key === grows[placement]) return step;
  if (key === shrinks[placement]) return -step;
  return null;
}
