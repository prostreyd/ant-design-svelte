/**
 * What a provider gives to an element that a component moves out of the tree (specs/config-provider.md, C5): a popup,
 * a dialog, a drawer, the layers of messages and notifications land in `body`, outside the wrapper of the provider, so
 * they carry its direction and its palette themselves.
 *
 * ```svelte
 * <div {...configAttributes(config.current)} {@attach portal(target)}>...</div>
 * ```
 */
import type { ResolvedConfig } from './merge.js';
import { themeMode, themeStyle, themeVariables } from './theme.js';

export interface ConfigAttributes {
  dir?: 'ltr' | 'rtl';
  'data-ads-theme'?: 'dark' | 'light' | 'inherit';
}

/** The attributes for a moved element: none when no provider sets a direction or a theme. */
export function configAttributes(config: ResolvedConfig): ConfigAttributes {
  const out: ConfigAttributes = {};
  if (config.direction !== undefined) out.dir = config.direction;
  const mode = themeMode(config.theme);
  if (mode !== undefined) out['data-ads-theme'] = mode;
  return out;
}

/** The values of the theme for a moved element, as the start of its `style` (C5, C9); `undefined` with no theme. */
export function configStyle(config: ResolvedConfig): string | undefined {
  return themeStyle(config.theme);
}

/**
 * The same values one by one, for a moved element whose `style` is written from the code as well (a popup is placed with
 * `transform`): a `style` attribute written as a whole wipes what the code wrote.
 */
export function configVariables(config: ResolvedConfig): Record<string, string> {
  return themeVariables(config.theme);
}
