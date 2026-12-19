/**
 * The theme of a ConfigProvider made into values of tokens (specs/config-provider.md, Q3, C9). A seed token of Ant Design
 * (`colorPrimary`, `borderRadius`, …) sets every token of `tokens.css` that follows it: the shades of a color come from
 * its palette, as the default values come from the palette of the default seed (the table is `themeMap.ts`, written
 * from `tokens.css`); a size follows its seed in proportion. The values are set on the wrapper of the provider and on
 * what its components move out of it (C5), where `tokens.css` declares the tokens again (`[data-ads-theme]`).
 */
import { palette } from '../palette.js';
import type { ResolvedTheme } from './merge.js';
import { COLOR_MAP, SIZE_MAP, type ShadeSpec } from './themeMap.js';

export { THEME_TOKENS, type ThemeToken } from './themeTokens.js';

/** The durations that `motion: false` sets to zero (the spinner keeps turning: it says that something is going on). */
const MOTION_TOKENS = [
  '--ads-motion-duration',
  '--ads-motion-duration-fast',
  '--ads-motion-duration-slow',
  '--ads-drawer-motion-duration',
  '--ads-badge-motion-duration'
];

/** The palette of the wrapper: `light` and `dark` choose one, `inherit` keeps the one of the page. */
export type ThemeMode = 'light' | 'dark' | 'inherit';

export function themeMode(theme: ResolvedTheme): ThemeMode | undefined {
  if (!theme.set) return undefined;
  if (theme.dark === true) return 'dark';
  return theme.dark === false ? 'light' : 'inherit';
}

function shade(spec: ShadeSpec, light: string[], dark: string[]): string {
  const one = (name: string): string => {
    const index = Number(name.slice(1).replace('~', ''));
    return (name[0] === 'D' ? dark : light)[index]!;
  };
  const gradient = /^gradient\(([^,]+),([^,]+),([^)]+)\)$/.exec(spec);
  if (gradient) return `linear-gradient(${gradient[1]}, ${one(gradient[2]!)}, ${one(gradient[3]!)})`;
  const [a, b] = spec.split('+');
  if (b === undefined) return one(a!);
  const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const x = channels(one(a!));
  const y = channels(one(b));
  return `#${x.map((value, i) => Math.round((value + y[i]!) / 2).toString(16).padStart(2, '0')).join('')}`;
}

/**
 * The values of the tokens a theme sets, by the name of the custom property. Empty when the theme sets no token. The
 * merge has already validated the tokens, before applying overrides.
 * The colors take the dark shades when the palette is dark, the light ones otherwise (also for `inherit`: a provider
 * cannot know the palette of the page on the server; give `algorithm: 'dark'` with a color on a dark page).
 */
export function themeVariables(theme: ResolvedTheme): Record<string, string> {
  const out: Record<string, string> = {};
  const token = theme.token;
  const dark = theme.dark === true;

  const color = (name: keyof typeof COLOR_MAP, value: string | undefined) => {
    if (value === undefined) return;
    const light = palette(value);
    const darkShades = palette(value, true);
    for (const [variable, lightSpec, darkSpec] of COLOR_MAP[name]) out[variable] = shade(dark ? darkSpec : lightSpec, light, darkShades);
  };
  color('colorPrimary', token.colorPrimary);
  color('colorLink', token.colorLink ?? token.colorPrimary);
  color('colorError', token.colorError);

  for (const name of ['borderRadius', 'fontSize', 'controlHeight'] as const) {
    const value = token[name];
    if (value === undefined) continue;
    for (const [variable, share] of SIZE_MAP[name]) out[variable] = `${Math.round(value * share)}px`;
  }

  if (token.fontFamily !== undefined) out['--ads-font-family'] = token.fontFamily;
  if (token.motion === false) for (const variable of MOTION_TOKENS) out[variable] = '0s';
  return out;
}

/** The values as the text of a `style` attribute, or `undefined` when there are none. */
export function themeStyle(theme: ResolvedTheme): string | undefined {
  const entries = Object.entries(themeVariables(theme));
  return entries.length === 0 ? undefined : entries.map(([name, value]) => `${name}: ${value}`).join('; ');
}
