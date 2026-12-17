import { isProduction } from '../internal/env.js';
import { resolveOption } from '../internal/options.js';
import type { SkeletonAvatarShape, SkeletonButtonShape, SkeletonSize, SkeletonWidth } from './types.js';

type Step = 'large' | 'medium' | 'small';

const STEPS = ['large', 'medium', 'small'] as const satisfies readonly Step[];
const AVATAR_SHAPES = ['circle', 'square'] as const satisfies readonly SkeletonAvatarShape[];
const BUTTON_SHAPES = ['default', 'circle', 'round', 'square'] as const satisfies readonly SkeletonButtonShape[];

export function resolveSize(component: string, size: SkeletonSize): Step {
  const value = size === 'middle' || size === 'default' ? 'medium' : size;
  return resolveOption(component, 'size', value, STEPS, 'medium');
}

/** A keyword, or a number of pixels from 0 up. */
export function resolveAvatarSize(component: string, size: SkeletonSize | number, fallback: Step): Step | number {
  if (typeof size !== 'number') return isKeyword(size) ? resolveSize(component, size) : wrongSize(component, fallback);
  return Number.isFinite(size) && size >= 0 ? size : wrongSize(component, fallback);
}

const isKeyword = (size: string) => ['middle', 'default', ...STEPS].includes(size);

function wrongSize(component: string, fallback: Step): Step {
  if (!isProduction()) throw new RangeError(`${component} size must be a number of pixels or one of: ${STEPS.join(', ')}.`);
  return fallback;
}

export const resolveAvatarShape = (component: string, shape: SkeletonAvatarShape, fallback: SkeletonAvatarShape) =>
  resolveOption(component, 'shape', shape, AVATAR_SHAPES, fallback);

export const resolveButtonShape = (shape: SkeletonButtonShape) =>
  resolveOption('SkeletonButton', 'shape', shape, BUTTON_SHAPES, 'default');

/** The number of lines: a whole number from 0 up. */
export function resolveRows(rows: number | undefined, fallback: number): number {
  if (rows === undefined) return fallback;
  if (Number.isInteger(rows) && rows >= 0) return rows;
  if (!isProduction()) throw new RangeError('Skeleton paragraph.rows must be a whole number from 0 up.');
  return fallback;
}

/** A CSS width; an empty string is no width. */
export function widthOf(width: SkeletonWidth | undefined): string | undefined {
  if (width === undefined || width === '') return undefined;
  return typeof width === 'number' ? `${width}px` : width;
}

/** The width of every line of the paragraph; `undefined` is the whole width. `last` is the default of the last line. */
export function lineWidths(
  rows: number,
  width: SkeletonWidth | readonly SkeletonWidth[] | undefined,
  last: string | undefined
): (string | undefined)[] {
  return Array.from({ length: rows }, (_, line) => {
    const isLast = line === rows - 1;
    const own = Array.isArray(width) ? width[line] : isLast ? (width as SkeletonWidth | undefined) : undefined;
    return widthOf(own) ?? (isLast ? last : undefined);
  });
}
