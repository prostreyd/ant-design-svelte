import { isProduction } from '../internal/env.js';

/** The CSS width of a dialog, or `fallback`: a number is px; 0, a negative number and NaN throw while developing. */
export function resolveWidth(width: string | number | undefined, fallback: string): string {
  if (width === undefined) return fallback;
  if (typeof width === 'string') return width;
  if (width > 0) return `${width}px`;
  if (!isProduction()) throw new RangeError('Modal width must be a number above 0 or a CSS length.');
  return fallback;
}
