/**
 * The default of a prop that a ConfigProvider (or a Form) can give (specs/config-provider.md, C1, C7, C8): the component
 * destructures it as `undefined` and takes, in order, its own value, the provider's, and a fallback written in the
 * source. The fallback is the default the page documents. Four forms are read:
 *
 *   const disabled = $derived(pick(disabledProp, config.current.componentDisabled, false));
 *   const size = $derived(sizeProp ?? fromList(config.current.componentSize, SIZES) ?? 'medium');
 *   const locale = $derived(pickLocale('TimePicker', localeOwn, config.current.locale, en));
 *   size ?? compact?.size ?? fromList(config.current.componentSize, SIZES) ?? 'medium'
 */
export function providerFallbacks(source: string): Map<string, { value: string; inline: boolean }> {
  const found = new Map<string, { value: string; inline: boolean }>();
  for (const match of source.matchAll(/const (\w+) = \$derived\(pick\((\w+), [^;]*?, ([^,()]+)\)\);/g)) {
    // The prop is named by the first argument (`variantOwn` is the prop `variant`) or by the constant.
    const prop = /^(\w+?)(?:Own|Prop)$/.exec(match[2]!)?.[1] ?? match[1]!;
    found.set(prop, { value: match[3]!.trim(), inline: false });
  }
  for (const match of source.matchAll(/const locale = \$derived\(pickLocale\([^;]*, (\w+)\)\);/g)) {
    found.set('locale', { value: match[1]!, inline: false });
  }
  for (const match of source.matchAll(/const (\w+) = \$derived\(\s*\w+ \?\? (?:\(\w+\?\.\w+ as typeof \w+\) \?\? )?fromList\([^)]*\) \?\? ('[\w-]+')\s*\);/g)) {
    found.set(match[1]!, { value: match[2]!, inline: false });
  }
  for (const match of source.matchAll(/\b(\w+) \?\? (compact\?\.size \?\? )?(?:\(\w+\?\.\w+ as typeof \w+\) \?\? )?fromList\(config\.current\.\w+, [^)]*\) \?\? ('[\w-]+')/g)) {
    found.set(match[1]!, { value: match[3]!, inline: match[2] !== undefined });
  }
  return found;
}

/**
 * `defaults` with the provider fallbacks of `source` filled in where the destructuring says nothing. A fallback behind a
 * compact block (the third form with `compact?.size`) fills only a prop destructured as `undefined`: a page that writes "—" there documents the
 * fallback in words (the pickers: "medium unless a SpaceCompact says otherwise").
 */
export function withProviderFallback(defaults: Map<string, string>, source: string): Map<string, string> {
  for (const [name, { value, inline }] of providerFallbacks(source)) {
    if (value === 'undefined') continue;
    const declared = defaults.get(name);
    if (declared === undefined || declared === 'undefined' || declared === '' || (!inline && declared === '—')) defaults.set(name, value);
  }
  return defaults;
}
