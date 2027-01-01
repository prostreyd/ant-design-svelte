<script lang="ts">
  import { readConfig } from '../internal/config/context.svelte.js';
  import { localeSection } from '../internal/config/locale.js';
  import { pick } from '../internal/config/merge.js';
  import type { CheckboxOption, CheckboxValue, CheckboxGroupProps } from './types.js';
  import Checkbox from './Checkbox.svelte';
  import { setCheckboxGroup } from './context.js';
  import { classList, styleText } from '../internal/semantic.js';

  const uid = $props.id();

  let {
    value = $bindable([]),
    options = [],
    children,
    disabled: disabledProp = undefined,
    name = undefined,
    onchange,
    classNames,
    styles,
    class: customClass,
    style: customStyle,
    'aria-required': required = undefined,
    'aria-describedby': describedBy = undefined,
    ...rest
  }: CheckboxGroupProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  const disabled = $derived(pick(disabledProp, config.current.componentDisabled, false));

  const normalized = $derived<CheckboxOption[]>(
    options.map((option) =>
      typeof option === 'object' ? option : { label: String(option), value: option }
    )
  );
  const hasOptions = $derived(normalized.length > 0);

  // The checkboxes inside, in the order of mounting; with `options` their order is the options' order.
  let registered: Array<() => CheckboxValue | undefined> = [];

  /** The place of a value among the options or the mounted checkboxes; -1 for an unknown value. */
  function orderOf(item: CheckboxValue): number {
    if (hasOptions) return normalized.findIndex((option) => option.value === item);
    return registered.findIndex((read) => read() === item);
  }

  /** Known values in their order, then the unknown ones in the order they had. */
  function sorted(values: CheckboxValue[]): CheckboxValue[] {
    const known = values.filter((item) => orderOf(item) >= 0).sort((a, b) => orderOf(a) - orderOf(b));
    const unknown = values.filter((item) => orderOf(item) < 0);
    return [...known, ...unknown];
  }

  function toggle(item: CheckboxValue, checked: boolean, event: Event): void {
    const current = value;
    const next = checked
      ? current.includes(item)
        ? current
        : [...current, item]
      : current.filter((other) => other !== item);
    const ordered = sorted(next);
    value = ordered;
    onchange?.(ordered, event);
  }

  setCheckboxGroup({
    isChecked: (item) => value.includes(item),
    get disabled() {
      return disabled;
    },
    get name() {
      return name;
    },
    get classNames() {
      return classNames;
    },
    get styles() {
      return styles;
    },
    toggle,
    register(read) {
      registered = [...registered, read];
      return () => {
        registered = registered.filter((other) => other !== read);
      };
    }
  });

  // A group cannot be required (ARIA), and required checkboxes would each have to be checked: the group says it in words.
  const isRequired = $derived(required === true || required === 'true');
  const requiredId = `${uid}-required`;
  const description = $derived([isRequired ? requiredId : '', describedBy].filter(Boolean).join(' ') || undefined);

  const rootClass = $derived(classList('ads-checkbox-group', customClass, classNames?.root));
  const rootStyle = $derived(styleText(customStyle, styles?.root));
</script>

<div {...rest} role="group" aria-describedby={description} class={rootClass} style={rootStyle}>
  {#if hasOptions}
    {#each normalized as option (option.value)}
      <Checkbox
        value={option.value}
        disabled={option.disabled}
        title={option.title}
        class={option.class}
        style={option.style}
        onchange={option.onchange}
      >
        {#if typeof option.label === 'string'}{option.label}{:else}{@render option.label()}{/if}
      </Checkbox>
    {/each}
  {:else}
    {@render children?.()}
  {/if}
  {#if isRequired}<span id={requiredId} hidden>{localeSection(config.current.locale, 'checkbox')?.required ?? 'required'}</span>{/if}
</div>

<style>
  .ads-checkbox-group {
    display: inline-flex;
    flex-wrap: wrap;
    column-gap: var(--ads-checkbox-group-gap);
    box-sizing: border-box;
    max-width: 100%;
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-checkbox-font-size);
    line-height: var(--ads-checkbox-line-height);
  }
</style>
