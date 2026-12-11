<script lang="ts">
  /**
   * The CheckableTagGroup (specs/tag.md, Q1): one CheckableTag per option, one value (`null` when none) or, with
   * `multiple`, an array of them. The root is `role="group"`; each item is a toggle button (Q6).
   */
  import type { HTMLAttributes } from 'svelte/elements';
  import type {
    CheckableTagGroupClassNames,
    CheckableTagGroupStyles,
    CheckableTagOption,
    CheckableTagValue
  } from './types.js';
  import CheckableTag from './CheckableTag.svelte';
  import { classList, styleText } from '../internal/semantic.js';

  type GroupValue = CheckableTagValue | CheckableTagValue[] | null;

  type CheckableTagGroupProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    'children' | 'class' | 'style' | 'role' | 'onchange'
  > & {
    /** The items. A string or a number is both the value and the label. */
    options?: ReadonlyArray<CheckableTagValue | CheckableTagOption>;
    /** The checked value (`null` for none) or, with `multiple`, the checked values. Use `bind:value`. */
    value?: GroupValue;
    /** Several items can be checked; the value is then an array. */
    multiple?: boolean;
    /** No item toggles. */
    disabled?: boolean;
    /** Called once per press with the new value. */
    onChange?: (value: GroupValue) => void;
    /** Extra classes for the `root` and `item` parts. */
    classNames?: CheckableTagGroupClassNames;
    /** Inline styles for the `root` and `item` parts. */
    styles?: CheckableTagGroupStyles;
    /** Additional CSS class appended to the root classes. */
    class?: string;
    /** Inline style of the root; `styles.root` is applied after it. */
    style?: string;
  };

  let {
    options = [],
    value = $bindable(),
    multiple = false,
    disabled = false,
    onChange = undefined,
    classNames,
    styles,
    class: customClass,
    style: customStyle,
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

  function press(item: CheckableTagValue, checked: boolean): void {
    let next: GroupValue;
    if (multiple) {
      const chosen = checked ? [...checkedValues.filter((other) => other !== item), item] : checkedValues.filter((other) => other !== item);
      // The order of the options, whatever the order of the presses.
      next = items.map((option) => option.value).filter((other) => chosen.includes(other));
    } else {
      next = checked ? item : null;
    }
    value = next;
    onChange?.(next);
  }
</script>

<div
  {...rest}
  role="group"
  class={classList('ads-tag-checkable-group', customClass, classNames?.root)}
  style={styleText(customStyle, styles?.root)}
>
  {#each items as item (item.value)}
    <CheckableTag
      checked={checkedValues.includes(item.value)}
      disabled={disabled || item.disabled === true}
      class={classList('ads-tag-checkable-group-item', classNames?.item, item.class)}
      style={styleText(styles?.item, item.style)}
      onChange={(checked) => press(item.value, checked)}
    >
      {#if typeof item.label === 'function'}{@render item.label()}{:else}{item.label ?? String(item.value)}{/if}
    </CheckableTag>
  {/each}
</div>

<style>
  .ads-tag-checkable-group {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ads-tag-group-gap);
    max-width: 100%;
  }
</style>
