/**
 * The colors of a Badge and of a BadgeRibbon (specs/badge.md, Q1). A preset reads its fill and its text from tokens; a CSS
 * color is the fill, and its text is chosen here, by the same rule as the tokens: white, unless white is hard to read.
 */
import { TEXT_ON_DARK, TEXT_ON_LIGHT, luminance, parseComputedColor } from '../internal/contrast.js';
import { customColor, presetColor } from '../internal/presetColors.js';

/** Below this contrast white is hard to read, and the text is black. */
const READABLE = 3;
/** From this contrast on white is fine everywhere (WCAG AA). */
const AA = 4.5;

/**
 * The text on a fill read with `getComputedStyle`, or `null` when the fill cannot be read. Between the two limits white is
 * readable but below AA: the light theme writes white there, `tokens-accessible.css` and the dark theme write black.
 */
export function textOn(background: string): string | null {
  const rgb = parseComputedColor(background);
  if (rgb === null) return null;
  const white = 1.05 / (luminance(...rgb) + 0.05);
  if (white < READABLE) return TEXT_ON_LIGHT;
  return white < AA ? 'var(--ads-badge-mid-text)' : TEXT_ON_DARK;
}

/** How a `color` is drawn: a preset of the palette, a CSS color, or (`null`) the default fill. */
export type BadgeColor = { kind: 'preset' | 'custom'; value: string } | null;

export function resolveBadgeColor(color: string | undefined): BadgeColor {
  const preset = presetColor(color);
  if (preset !== null) return { kind: 'preset', value: preset };
  // `currentColor` would be the color of the text on the fill, and on `transparent` there is no fill to choose a text for:
  // the text would not be seen.
  const custom = /currentcolor|^\s*transparent\s*$/i.test(color ?? '') ? null : customColor(color);
  return custom === null ? null : { kind: 'custom', value: custom };
}

/** The inline style of a fill; `text` is what `textOn` found for a CSS color, once it has been read. */
export function fillStyle(color: BadgeColor, text: string | null): string | undefined {
  if (color === null) return undefined;
  if (color.kind === 'preset') {
    return `--_bg: var(--ads-tooltip-preset-${color.value}); --_text: var(--ads-badge-${color.value}-text)`;
  }
  return `--_bg: ${color.value}; background-color: ${color.value}${text === null ? '' : `; --_text: ${text}`}`;
}
