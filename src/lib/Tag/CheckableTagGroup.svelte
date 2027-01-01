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

  /** A key per option: its value, and a key of its own for a repeated one (Svelte throws on equal keys). */
  const keys = $derived(
    items.map(({ value: key }, index) => {
      const repeats = items.slice(0, index).filter((other) => other.value === key).length;
      return repeats === 0 ? key : `${typeof key}\0${key}\0${repeats}`;
    })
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
      // The order of the options, whatever the order of the presses, then the values that match no option now (a search
      // may have hidden it), in the order they had; a repeated value counts once.
      const known = new Set(items.map((option) => option.value));
      next = [...[...known].filter((other) => chosen.includes(other)), ...new Set(chosen.filter((other) => !known.has(other)))];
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
  {#each items as item, index (keys[index])}
    <!-- Bound to the value of the group: a press that the app refuses leaves the tag as the app has it. -->
    <CheckableTag
      bind:checked={() => checkedValues.includes(item.value), (checked) => press(item.value, checked)}
      disabled={disabled || item.disabled === true}
      class={classList('ads-tag-checkable-group-item', classNames?.item, item.class)}
      style={styleText(styles?.item, item.style)}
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
