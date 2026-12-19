<script lang="ts">
  import { untrack } from 'svelte';
  import { CONFIG_COMPONENT_KEYS, type ConfigProviderProps } from './types.js';
  import { isProduction } from '../internal/env.js';
  import { themeMode, themeStyle } from '../internal/config/theme.js';
  import { mergeConfig, type ConfigComponent, type ConfigSettings, type ResolvedConfig } from '../internal/config/merge.js';
  import { hasProvider, readConfig, registerOutermost, setConfig, type ConfigReader } from '../internal/config/context.svelte.js';

  let {
    locale,
    direction,
    componentSize,
    componentDisabled,
    theme,
    container,
    renderEmpty,
    virtual,
    popupMatchSelectWidth,
    variant,
    children,
    ...keys
  }: ConfigProviderProps = $props();

  const DIRECTIONS = ['ltr', 'rtl'];
  const SIZES = ['small', 'medium', 'middle', 'large'];
  const VARIANTS = ['outlined', 'filled', 'borderless', 'underlined'];
  const ALGORITHMS = ['default', 'dark'];

  /** A wrong value throws outside production and counts as unset in production, so the value above applies (C11). */
  function checked<T>(name: string, value: T | undefined, allowed: readonly unknown[]): T | undefined {
    if (value === undefined || allowed.includes(value)) return value;
    if (!isProduction()) {
      throw new Error(`ConfigProvider: ${name} must be one of ${allowed.join(', ')}; received ${String(value)}.`);
    }
    return undefined;
  }

  function checkedTheme(value: ConfigProviderProps['theme']): ConfigProviderProps['theme'] {
    if (value?.algorithm === undefined) return value;
    const list = Array.isArray(value.algorithm) ? value.algorithm : [value.algorithm];
    const index = list.findIndex((entry) => !ALGORITHMS.includes(entry));
    if (index < 0) return value;
    if (!isProduction()) {
      throw new Error(`ConfigProvider: theme.algorithm must be ${ALGORITHMS.join(' or ')}; received ${String(list[index])}.`);
    }
    return { ...value, algorithm: undefined };
  }

  function checkedWidth(value: ConfigProviderProps['popupMatchSelectWidth']) {
    if (value === undefined || typeof value === 'boolean' || Number.isFinite(value)) return value;
    if (!isProduction()) throw new Error('ConfigProvider: popupMatchSelectWidth must be a boolean or a finite number.');
    return undefined;
  }

  const parent = readConfig();
  const outermost = !hasProvider();

  const own = $derived.by((): ConfigSettings => {
    const components: Record<string, ConfigComponent | undefined> = {};
    for (const key of CONFIG_COMPONENT_KEYS) components[key] = keys[key] as ConfigComponent | undefined;
    return {
      locale: locale as ConfigSettings['locale'],
      direction: checked('direction', direction, DIRECTIONS),
      componentSize: checked('componentSize', componentSize, SIZES),
      componentDisabled: checked('componentDisabled', componentDisabled, [true, false]),
      theme: checkedTheme(theme),
      container,
      renderEmpty,
      virtual: checked('virtual', virtual, [true, false]),
      popupMatchSelectWidth: checkedWidth(popupMatchSelectWidth),
      variant: checked('variant', variant, VARIANTS),
      components
    };
  });

  const resolved: ResolvedConfig = $derived(mergeConfig(parent.current, own));

  const reader: ConfigReader = {
    get current() {
      return resolved;
    }
  };
  setConfig(reader);

  // The automatic layers of message, modal and notification read the outermost provider (Q9). Effects do not run on
  // a server, so a server render registers nothing.
  $effect(() => (outermost ? untrack(() => registerOutermost(reader)) : undefined));

  // The wrapper says what reaches the user's own markup: the direction, and the palette when a theme is set (C4).
  const mode = $derived(themeMode(resolved.theme));
  // The values of the seed tokens, the ones of the providers above included: the wrapper declares every token again.
  const variables = $derived(themeStyle(resolved.theme));
  // Spread, so that an unset direction leaves no attribute: `dir={undefined}` is written as an empty `dir=""`.
  const attributes = $derived(own.direction === undefined ? {} : { dir: own.direction });
</script>

<div class="ads-config-provider" {...attributes} data-ads-theme={mode} style={variables}>
  {@render children?.()}
</div>

<style>
  .ads-config-provider {
    display: contents;
  }
</style>
