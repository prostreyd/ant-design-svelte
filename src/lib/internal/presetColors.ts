/**
 * The 13 preset colors of the Ant Design palette, shared by the components that take `color` (Tooltip, Popover). Their
 * backgrounds and text colors are tokens: `--ads-tooltip-preset-<name>` and `--ads-tooltip-preset-<name>-text` (the
 * names come from the Tooltip, which published them first).
 */
export const PRESET_COLORS = [
  'pink',
  'red',
  'yellow',
  'orange',
  'cyan',
  'green',
  'blue',
  'purple',
  'geekblue',
  'magenta',
  'volcano',
  'gold',
  'lime'
] as const;

export type PresetColor = (typeof PRESET_COLORS)[number];

/** The preset a `color` names, or `null`. */
export function presetColor(color: string | undefined): PresetColor | null {
  return color !== undefined && (PRESET_COLORS as readonly string[]).includes(color) ? (color as PresetColor) : null;
}

/** A `color` that is not a preset and that the browser understands, or `null` (then the default colors stay). */
export function customColor(color: string | undefined): string | null {
  return color && presetColor(color) === null && typeof CSS !== 'undefined' && CSS.supports('color', color) ? color : null;
}

/**
 * The same for a color that fills a box with text on it. `currentColor` would be the color of that text, and on `transparent`
 * there is nothing to choose a text for: it could not be read.
 */
export function customFill(color: string | undefined): string | null {
  return /currentcolor|^\s*transparent\s*$/i.test(color ?? '') ? null : customColor(color);
}
