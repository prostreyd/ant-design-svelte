import { isProduction } from '../env.js';

/** The seed tokens a theme takes now; others are reserved (Q3). */
export const THEME_TOKENS = [
  'colorPrimary',
  'colorError',
  'colorLink',
  'borderRadius',
  'fontSize',
  'fontFamily',
  'controlHeight',
  'motion'
] as const;

export type ThemeToken = (typeof THEME_TOKENS)[number];

export type ThemeValues = {
  [K in ThemeToken]?: K extends 'motion' ? boolean : K extends 'borderRadius' | 'fontSize' | 'controlHeight' ? number : string;
};

/** Validate before merging so an invalid override cannot erase an inherited token in production (C11). */
export function applyToken(tokens: ThemeValues, name: string, value: unknown): void {
  let expected: string;
  switch (name) {
    case 'colorPrimary':
    case 'colorError':
    case 'colorLink':
    case 'fontFamily':
      if (typeof value === 'string' && value.trim() !== '') {
        tokens[name] = value;
        return;
      }
      expected = name === 'fontFamily' ? 'a list of fonts' : 'a color';
      break;
    case 'borderRadius':
    case 'fontSize':
    case 'controlHeight':
      if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
        tokens[name] = value;
        return;
      }
      expected = 'a number of pixels';
      break;
    case 'motion':
      if (typeof value === 'boolean') {
        tokens.motion = value;
        return;
      }
      expected = 'true or false';
      break;
    default:
      if (!isProduction()) throw new Error(`ConfigProvider: theme.token.${name} is not supported; the supported tokens are ${THEME_TOKENS.join(', ')}.`);
      return;
  }
  if (!isProduction()) throw new Error(`ConfigProvider: theme.token.${name} must be ${expected}; received ${String(value)}.`);
}
