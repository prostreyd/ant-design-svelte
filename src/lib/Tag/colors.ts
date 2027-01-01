/**
 * The colors of a Tag (specs/tag.md, Q3): a preset of the palette, a status, or any CSS color. A preset and a status
 * read their five colors from tokens (`--ads-tag-<name>-bg`, `-border`, `-color`, `-solid-bg`, `-solid-color`); a CSS
 * color is drawn by the component itself.
 */
import { PRESET_COLORS, customFill } from '../internal/presetColors.js';
import type { TagStatus, TagVariant } from './types.js';

export const TAG_STATUSES = ['success', 'processing', 'warning', 'error', 'default'] as const satisfies readonly TagStatus[];

export const TAG_VARIANTS = ['filled', 'solid', 'outlined'] as const satisfies readonly TagVariant[];

/** Every name that has tokens: the 13 presets and the 5 statuses. */
export const TAG_COLOR_NAMES: readonly string[] = [...PRESET_COLORS, ...TAG_STATUSES];

/** How a `color` is drawn: from the tokens of a name, as a CSS color, or with the default colors. */
export type TagColor = { kind: 'named'; name: string } | { kind: 'custom'; value: string } | { kind: 'none' };

export function resolveTagColor(color: string | undefined): TagColor {
  if (color === undefined || color === '') return { kind: 'none' };
  if (TAG_COLOR_NAMES.includes(color)) return { kind: 'named', name: color };
  // `inherit` and the other words that every CSS property takes name no color to choose a text for.
  const custom = /^\s*(inherit|initial|unset|revert|revert-layer)\s*$/i.test(color) ? null : customFill(color);
  return custom === null ? { kind: 'none' } : { kind: 'custom', value: custom };
}

/** The private custom properties that the styles of a Tag read, for a named color. */
export function namedColorStyle(name: string): string {
  const token = (part: string) => `--_${part}: var(--ads-tag-${name}-${part})`;
  return ['bg', 'border', 'color', 'solid-bg', 'solid-color'].map(token).join('; ');
}

/** The share of a custom color in the fill of the `filled` and `outlined` variants. */
export const CUSTOM_FILL_ALPHA = 0.1;
