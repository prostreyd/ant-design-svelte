<script lang="ts">
  import type { CheckableTagGroupProps, CheckableTagGroupValue, CheckableTagOption, CheckableTagValue } from './types.js';
  import CheckableTag from './CheckableTag.svelte';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { localeSection } from '../internal/config/locale.js';
  import { classList, styleText } from '../internal/semantic.js';

  const uid = $props.id();
  const config = readConfig();

  let {
    options = [],
    value = $bindable(),
    multiple = false,
    disabled = false,
    onchange = undefined,
    classNames,
    styles,
    class: customClass,
    style: customStyle,
    'aria-required': required = undefined,
    'aria-describedby': describedBy = undefined,
    ...rest
  }: CheckableTagGroupProps = $props();

  const items = $derived<CheckableTagOption[]>(
    options.map((option) => (typeof option === 'object' ? option : { value: option, label: String(option) }))
  );

  /** The checked values, whatever the form of `value`. */
  const checkedValues = $derived.by((): CheckableTagValue[] => {
    if (Array.isArray(value)) return value;
    return value === undefined || value === null ? [] : [value];
  });

  // A group cannot be required (ARIA): it says it in words, as CheckboxGroup does.
  const isRequired = $derived(required === true || required === 'true');
  const requiredId = `${uid}-required`;
  const description = $derived([isRequired ? requiredId : '', describedBy].filter(Boolean).join(' ') || undefined);

  function press(item: CheckableTagValue, checked: boolean): void {
    let next: CheckableTagGroupValue;
    if (multiple) {
      const chosen = checked ? [...checkedValues.filter((other) => other !== item), item] : checkedValues.filter((other) => other !== item);
      // The order of the options, whatever the order of the presses.
      next = items.map((option) => option.value).filter((other) => chosen.includes(other));
    } else {
      next = checked ? item : null;
    }
    value = next;
    onchange?.(next);
  }
</script>

<div
  {...rest}
  role="group"
  aria-describedby={description}
  class={classList('ads-tag-checkable-group', customClass, classNames?.root)}
  style={styleText(customStyle, styles?.root)}
>
  {#each items as item (item.value)}
    <CheckableTag
      checked={checkedValues.includes(item.value)}
      disabled={disabled || item.disabled === true}
      class={classList('ads-tag-checkable-group-item', classNames?.item, item.class)}
      style={styleText(styles?.item, item.style)}
      onchange={(checked) => press(item.value, checked)}
    >
      {#if typeof item.label === 'function'}{@render item.label()}{:else}{item.label ?? String(item.value)}{/if}
    </CheckableTag>
  {/each}
  {#if isRequired}<span id={requiredId} hidden>{localeSection(config.current.locale, 'checkbox')?.required ?? 'required'}</span>{/if}
</div>

<style>
  .ads-tag-checkable-group {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ads-tag-group-gap);
    max-width: 100%;
  }
</style>
