<script lang="ts">
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { pick } from '../internal/config/merge.js';
  import { onDestroy, onMount } from 'svelte';
  import type { CheckboxProps } from './types.js';
  import CheckboxBox from '../internal/checkbox-box/CheckboxBox.svelte';
  import { getCheckboxGroup } from './context.js';
  import { earlyChecked, earlyMark } from '../internal/early.js';
  import { isProduction } from '../internal/env.js';
  import { classList, styleText } from '../internal/semantic.js';

  let {
    checked = $bindable(false),
    indeterminate = false,
    disabled: disabledProp = undefined,
    value = undefined,
    name = undefined,
    children,
    onchange,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    title = undefined,
    ...rest
  }: CheckboxProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The look of the `checkbox` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.checkbox as PresetLook | undefined);
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  const group = getCheckboxGroup();
  // In a group the group has read the provider; the item adds its own `disabled` to the group's.
  const disabled = $derived(pick(disabledProp, group ? undefined : config.current.componentDisabled, false));

  // A checkbox takes part in its group only with a value: the group tells the items apart by it.
  // Without one it keeps its own state (and throws while developing, so the mistake is found early).
  const member = $derived.by(() => {
    if (!group) return false;
    if (value !== undefined) return true;
    if (!isProduction()) throw new TypeError('Checkbox inside a CheckboxGroup needs a value.');
    return false;
  });

  // Registered in the order of mounting, which is the order of the values of the group.
  if (group) onDestroy(group.register(() => value));

  let input: HTMLInputElement | undefined = $state();

  // Before the first render: a box the user checked in the HTML of the server stays as it is, and is taken as a toggle once the
  // component listens (specs/checkbox.md, "Checked before hydration").
  const uid = $props.id();
  let early = $state(earlyChecked(uid));
  onMount(() => {
    if (early === undefined) return;
    input?.dispatchEvent(new Event('change', { bubbles: true }));
    early = undefined;
  });

  const isChecked = $derived(member ? group!.isChecked(value!) : checked);
  const isDisabled = $derived(disabled || Boolean(group?.disabled));
  const inputName = $derived(group?.name ?? name);

  const rootClass = $derived(
    classList(
      'ads-checkbox',
      isChecked && 'ads-checkbox-checked',
      indeterminate && 'ads-checkbox-indeterminate',
      isDisabled && 'ads-checkbox-disabled',
      customClass,
      classNames?.root,
      group?.classNames?.item
    )
  );
  // The box adds its own `ads-checkbox-icon` class.
  const iconClass = $derived(classList(classNames?.icon, group?.classNames?.itemIcon));
  const labelClass = $derived(
    classList('ads-checkbox-label', classNames?.label, group?.classNames?.itemLabel)
  );

  const rootStyle = $derived(styleText(group?.styles?.item, customStyle, styles?.root));
  const iconStyle = $derived(styleText(group?.styles?.itemIcon, styles?.icon));
  const labelStyle = $derived(styleText(group?.styles?.itemLabel, styles?.label));

  // A native form reset puts the input back to its default checkedness behind the state's back (it leaves
  // `indeterminate` alone). The state is the truth (the parent resets it in `onreset`), so the view is
  // restored to it once the reset has run.
  $effect(() => {
    const form = input?.form;
    if (!form) return;
    const restore = () => {
      setTimeout(() => {
        if (!input) return;
        input.checked = isChecked;
      });
    };
    form.addEventListener('reset', restore);
    return () => form.removeEventListener('reset', restore);
  });

  function handleChange(event: Event): void {
    const target = event.currentTarget as HTMLInputElement;
    const next = target.checked;
    if (member) {
      onchange?.(next, event);
      group!.toggle(value!, next, event);
    } else {
      checked = next;
      onchange?.(next, event);
    }
    // The input owns its state. Writing the props back reverts a change the parent refused
    // (function binding) and restores the indeterminate flag, which the browser clears on a click.
    target.checked = isChecked;
    target.indeterminate = indeterminate;
  }

  /** Moves focus to the checkbox. */
  export function focus(options?: FocusOptions): void {
    input?.focus(options);
  }

  /** Removes focus from the checkbox. */
  export function blur(): void {
    input?.blur();
  }
</script>

<!--
  A native input inside a label: the role, the checked and mixed states, Space, the Tab order, the
  click on the text and form participation come from the platform. The input is laid over the
  box, invisible, so the focus ring and the hit area are those of a real control.
-->
<label class={rootClass} style={rootStyle} {title}>
  <span id={earlyMark(uid)} class="ads-checkbox-control">
    <input
      {...rest}
      bind:this={input}
      type="checkbox"
      class="ads-checkbox-input"
      checked={early ?? isChecked}
      {indeterminate}
      disabled={isDisabled}
      name={inputName}
      value={value ?? 'on'}
      onchange={handleChange}
    />
    <CheckboxBox
      checked={isChecked}
      {indeterminate}
      disabled={isDisabled}
      class={iconClass}
      style={iconStyle}
    />
  </span>
  {#if children}
    <span class={labelClass} style={labelStyle}>{@render children()}</span>
  {/if}
</label>

<style>
  /*
   * The box is drawn by `internal/checkbox-box`, which `Tree` uses too: here are the label, the input laid over the box and
   * what the pointer over the label does to it. Positions use logical properties, so the checkbox mirrors in
   * right-to-left layouts.
   */
  .ads-checkbox {
    --_size: var(--ads-checkbox-size);

    position: relative;
    display: inline-flex;
    align-items: flex-start;
    box-sizing: border-box;
    max-width: 100%;
    margin: 0;
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-checkbox-font-size);
    line-height: var(--ads-checkbox-line-height);
    cursor: pointer;
  }

  .ads-checkbox-control {
    position: relative;
    flex: none;
    width: var(--_size);
    height: var(--_size);
    /* Centered in the first line of the text, so a multi-line label keeps the box at the top. */
    margin-block: calc(
      (var(--ads-checkbox-line-height) * var(--ads-checkbox-font-size) - var(--_size)) / 2
    );
  }

  .ads-checkbox-input {
    position: absolute;
    inset: 0;
    z-index: 1;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    opacity: 0;
    cursor: inherit;
  }

  /* Hover anywhere over the label, box or text. */
  .ads-checkbox:not(.ads-checkbox-disabled):hover {
    --_checkbox-hover-border: var(--ads-checkbox-border-hover);
  }

  .ads-checkbox-checked:not(.ads-checkbox-disabled, .ads-checkbox-indeterminate):hover {
    --_checkbox-hover-bg: var(--ads-checkbox-checked-bg-hover);
  }

  /* A word longer than the place breaks instead of widening the page. */
  .ads-checkbox-label {
    min-width: 0;
    overflow-wrap: break-word;
    padding-inline: var(--ads-checkbox-label-padding);
  }

  .ads-checkbox-disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    .ads-checkbox-disabled {
      color: GrayText;
    }
  }
</style>
