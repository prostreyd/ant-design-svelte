// The options that Space and SpaceCompact share (specs/space.md, SP2, SP3).
import { resolveOption } from '../internal/options.js';
import type { SpaceOrientation, SpaceSize } from './types.js';

export const SPACE_ORIENTATIONS = ['horizontal', 'vertical'] as const;
export const SPACE_ALIGNS = ['start', 'end', 'center', 'baseline', 'stretch'] as const;
const NAMED_SIZES = ['small', 'medium', 'middle', 'large'] as const;

/** Whether the row is vertical: `orientation` wins over `vertical`. */
export function resolveVertical(component: string, orientation: SpaceOrientation | undefined, vertical: boolean): boolean {
  if (orientation === undefined) return vertical;
  return resolveOption(component, 'orientation', orientation, SPACE_ORIENTATIONS, 'horizontal') === 'vertical';
}

/** A gap as CSS: a number is pixels, a name is its token. */
export function gapOf(size: SpaceSize): string {
  if (typeof size === 'number') return `${size}px`;
  const name = resolveOption('Space', 'size', size, NAMED_SIZES, 'small');
  return `var(--ads-space-gap-${name === 'middle' ? 'medium' : name})`;
}
