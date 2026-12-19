/**
 * The settings of `ConfigProvider` and how nested providers combine (specs/config-provider.md, C1, C2, C13). Free of
 * Svelte, so that the rules are tested without a component.
 *
 * A provider gives only what it sets; the settings in force at a place are the ones of the nearest provider for each
 * setting, then of the outer ones (C2). `locale` and `theme.token` combine key by key, the per-component keys combine
 * prop by prop, and their `classNames` and `styles` part by part.
 */

import { applyToken, type ThemeValues } from './themeTokens.js';

/** The size names every `size` of the library accepts (`middle` is the Vue name of `medium`). */
export type ConfigSize = 'small' | 'medium' | 'middle' | 'large';

export type ConfigDirection = 'ltr' | 'rtl';

export type ConfigVariant = 'outlined' | 'filled' | 'borderless' | 'underlined';

export type ConfigAlgorithm = 'default' | 'dark';

/** A record of strings or of nested records: the shape of a language package. */
export interface ConfigTexts {
  readonly [key: string]: unknown;
}

/** The theme of a provider (Q3). */
export interface ConfigTheme {
  /** Seed tokens by their Ant Design names; the derived values are computed. */
  token?: Readonly<Record<string, string | number | boolean | undefined>>;
  algorithm?: ConfigAlgorithm | readonly ConfigAlgorithm[];
  /** `false` starts from the library defaults instead of the theme of the provider above. Default `true`. */
  inherit?: boolean;
}

/** The settings of one component key (`tag`, `modal`, …): defaults of its props, `class`, `style`, parts. */
export type ConfigComponent = Readonly<Record<string, unknown>>;

/** What one provider sets. `undefined` means "not set here". */
export interface ConfigSettings {
  locale?: ConfigTexts;
  direction?: ConfigDirection;
  componentSize?: ConfigSize;
  componentDisabled?: boolean;
  theme?: ConfigTheme;
  container?: unknown;
  renderEmpty?: unknown;
  virtual?: boolean;
  popupMatchSelectWidth?: boolean | number;
  variant?: ConfigVariant;
  /** Per-component keys (`tag`, `modal`, `form`, `space`, …). */
  components?: Readonly<Record<string, ConfigComponent | undefined>>;
}

/** The theme in force at a place: the merged seed tokens and whether the dark palette applies. */
export interface ResolvedTheme {
  readonly token: Readonly<ThemeValues>;
  readonly dark: boolean | undefined;
  /** Some provider on the way set a theme: the wrapper and the portals carry it. */
  readonly set: boolean;
}

export interface ResolvedConfig extends Omit<ConfigSettings, 'theme' | 'components'> {
  readonly theme: ResolvedTheme;
  readonly components: Readonly<Record<string, ConfigComponent>>;
}

const NO_THEME: ResolvedTheme = Object.freeze({ token: Object.freeze({}), dark: undefined, set: false });

/** The settings in force where no provider is. */
export const ROOT_CONFIG: ResolvedConfig = Object.freeze({ theme: NO_THEME, components: Object.freeze({}) });

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Deep merge of two plain records: records combine key by key, anything else of `over` replaces. */
export function mergeRecords<T extends Readonly<Record<string, unknown>>>(base: T | undefined, over: T | undefined): T | undefined {
  if (over === undefined) return base;
  if (base === undefined) return over;
  const out: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(over)) {
    if (value === undefined) continue;
    const before = out[key];
    out[key] = isRecord(before) && isRecord(value) ? mergeRecords(before, value) : value;
  }
  return out as T;
}

const darkOf = (algorithm: ConfigTheme['algorithm']): boolean | undefined => {
  if (algorithm === undefined) return undefined;
  const list = typeof algorithm === 'string' ? [algorithm] : algorithm;
  return list.includes('dark');
};

/** The theme of `own` on top of the theme in force above it (C2, `inherit`). */
export function mergeTheme(parent: ResolvedTheme, own: ConfigTheme | undefined): ResolvedTheme {
  if (own === undefined) return parent;
  const base = own.inherit === false ? NO_THEME : parent;
  const token: ThemeValues = { ...base.token };
  for (const [key, value] of Object.entries(own.token ?? {})) {
    if (value !== undefined) applyToken(token, key, value);
  }
  const dark = darkOf(own.algorithm);
  return { token, dark: dark ?? (own.inherit === false ? false : base.dark), set: true };
}

/** One component key of `own` on top of the same key above: props replace, `classNames` and `styles` merge by part. */
export function mergeComponent(parent: ConfigComponent | undefined, own: ConfigComponent | undefined): ConfigComponent | undefined {
  if (own === undefined) return parent;
  if (parent === undefined) return own;
  const out: Record<string, unknown> = { ...parent };
  for (const [key, value] of Object.entries(own)) {
    if (value === undefined) continue;
    const before = parent[key];
    if (key === 'validateMessages' && isRecord(before) && isRecord(value)) {
      out[key] = mergeRecords(before, value);
    } else if ((key === 'classNames' || key === 'styles') && isRecord(before) && isRecord(value)) {
      out[key] = { ...before, ...value };
    } else {
      out[key] = value;
    }
  }
  return out;
}

/** The settings in force inside a provider that sets `own`, under the settings `parent` (C2). */
export function mergeConfig(parent: ResolvedConfig, own: ConfigSettings): ResolvedConfig {
  const out: Record<string, unknown> = { ...parent };
  for (const [key, value] of Object.entries(own)) {
    if (value === undefined || key === 'theme' || key === 'components' || key === 'locale') continue;
    out[key] = value;
  }
  out.locale = mergeRecords(parent.locale, own.locale);
  out.theme = mergeTheme(parent.theme, own.theme);
  const components: Record<string, ConfigComponent> = { ...parent.components };
  for (const [key, value] of Object.entries(own.components ?? {})) {
    const merged = mergeComponent(parent.components[key], value);
    if (merged !== undefined) components[key] = merged;
  }
  out.components = components;
  return out as unknown as ResolvedConfig;
}

/**
 * The value a component uses (C1): its own prop when given (`false` and `0` included), else the provider's, else the
 * library default.
 */
export function pick<T>(own: T | undefined, provided: T | undefined, fallback: T): T {
  if (own !== undefined) return own;
  if (provided !== undefined) return provided;
  return fallback;
}

/**
 * A setting of the provider that a component can take: the value when the component knows it, else `undefined`, so
 * the component keeps its own default (C7: Switch has no `large`, a `large` provider leaves it medium).
 */
export function fromList<T extends string>(value: string | undefined, allowed: readonly T[]): T | undefined {
  return value !== undefined && (allowed as readonly string[]).includes(value) ? (value as T) : undefined;
}
