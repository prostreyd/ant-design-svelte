<script lang="ts">
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { pick } from '../internal/config/merge.js';
  import { onDestroy, onMount } from 'svelte';
  import type { RadioValue, RadioProps } from './types.js';
  import RadioBox from '../internal/radio-box/RadioBox.svelte';
  import { getRadioGroup } from './context.js';
  import { isNone } from './options.js';
  import { earlyChecked, earlyMark } from '../internal/early.js';
  import { isProduction } from '../internal/env.js';
  import { classList, styleText } from '../internal/semantic.js';

  let {
    checked = $bindable(false),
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
  }: RadioProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The look of the `radio` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.radio as PresetLook | undefined);
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  const group = getRadioGroup();
  // In a group the group has read the provider; the item adds its own `disabled` to the group's.
  const disabled = $derived(pick(disabledProp, group ? undefined : config.current.componentDisabled, false));

  // A radio takes part in its group only with a value: the group tells the items apart by it.
  // Without one it keeps its own state (and throws while developing, so the mistake is found early).
  const member = $derived.by(() => {
    if (!group) return false;
    if (!isNone(value)) return true;
    if (!isProduction()) throw new TypeError('Radio inside a RadioGroup needs a value.');
    return false;
  });

  let input: HTMLInputElement | undefined = $state();

  // Before the first render: a radio the user chose in the HTML of the server stays chosen, and is taken as a choice once the component
  // listens (specs/radio.md, "Chosen before hydration"). The one that lost the mark to it sends nothing, as always; its group knows the
  // choice, and outside of one its own state follows.
  const uid = $props.id();
  let early = $state(earlyChecked(uid));
  onMount(() => {
    if (early === undefined) return;
    if (early) input?.dispatchEvent(new Event('change', { bubbles: true }));
    else if (!member) checked = false;
    early = undefined;
  });

  const isChecked = $derived(member ? group!.isChecked(value as RadioValue) : checked);
  const isDisabled = $derived(disabled || Boolean(group?.disabled));
  const inputName = $derived(member ? group!.name : name);
  const inputForm = $derived(member ? group!.form : undefined);

  /** Writes the state to the input: the view is always the state. */
  function sync(): void {
    if (input) input.checked = isChecked;
  }

  // The group calls this after every selection (see the context).
  if (group) onDestroy(group.register(sync));

  const rootClass = $derived(
    classList(
      'ads-radio',
      isChecked && 'ads-radio-checked',
      isDisabled && 'ads-radio-disabled',
      member && 'ads-radio-grouped',
      member && group!.orientation === 'vertical' && 'ads-radio-vertical',
      member && group!.block && 'ads-radio-block',
      customClass,
      classNames?.root,
      group?.classNames?.item
    )
  );
  // The circle adds its own `ads-radio-icon` class.
  const iconClass = $derived(classList(classNames?.icon, group?.classNames?.itemIcon));
  const labelClass = $derived(classList('ads-radio-label', classNames?.label, group?.classNames?.itemLabel));

  const rootStyle = $derived(styleText(group?.styles?.item, customStyle, styles?.root));
  const iconStyle = $derived(styleText(group?.styles?.itemIcon, styles?.icon));
  const labelStyle = $derived(styleText(group?.styles?.itemLabel, styles?.label));

  // A native form reset puts the input back to its default checkedness behind the state's back. The
  // state is the truth (the parent resets it in `onreset`), so the view is restored to it once the
  // reset has run.
  $effect(() => {
    const form = input?.form;
    if (!form) return;
    const restore = () => {
      setTimeout(sync);
    };
    form.addEventListener('reset', restore);
    return () => form.removeEventListener('reset', restore);
  });

  // A radio sends `change` only when it became checked.
  function handleChange(event: Event): void {
    if (member) {
      onchange?.(true, event);
      group!.select(value as RadioValue, event);
    } else {
      checked = true;
      onchange?.(true, event);
      // The input owns its state. Writing the prop back reverts a selection the parent refused
      // (function binding).
      sync();
    }
  }

  /** Moves focus to the radio. */
  export function focus(options?: FocusOptions): void {
    input?.focus(options);
  }

  /** Removes focus from the radio. */
  export function blur(): void {
    input?.blur();
  }
</script>

<!--
  A native input inside a label: the role, the checked state, Space, the arrow keys, the Tab order, the
  click on the text and form participation come from the platform. The input is laid over the mark,
  invisible, so the focus ring and the hit area are those of a real control.
-->
<label class={rootClass} style={rootStyle} {title}>
  <span id={earlyMark(uid)} class="ads-radio-control">
    <input
      {...rest}
      bind:this={input}
      type="radio"
      class="ads-radio-input"
      checked={early ?? isChecked}
      disabled={isDisabled}
      name={inputName}
      form={inputForm ?? rest.form}
      value={isNone(value) ? 'on' : String(value)}
      onchange={handleChange}
    />
    <RadioBox checked={isChecked} disabled={isDisabled} class={iconClass} style={iconStyle} />
  </span>
  {#if children}
    <span class={labelClass} style={labelStyle}>{@render children()}</span>
  {/if}
</label>

<style>
  /*
   * The states only set the private `--_*` variables; the rules that paint the mark read them, so
   * checked, hover and disabled combine without fighting over specificity. The colors come from the
   * `--ads-radio-*` tokens. Positions use logical properties, so the radio mirrors in right-to-left layouts.
   */
  .ads-radio {
    --_size: var(--ads-radio-size);

    position: relative;
    display: inline-flex;
    align-items: flex-start;
    box-sizing: border-box;
    max-width: 100%;
    margin: 0;
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-radio-font-size);
    line-height: var(--ads-radio-line-height);
    cursor: pointer;
  }

  .ads-radio-control {
    position: relative;
    flex: none;
    width: var(--_size);
    height: var(--_size);
    /* Centered in the first line of the text, so a multi-line label keeps the mark at the top. */
    margin-block: calc((var(--ads-radio-line-height) * var(--ads-radio-font-size) - var(--_size)) / 2);
  }

  .ads-radio-input {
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

  /* Hover anywhere over the label, mark or text. */
  .ads-radio:not(.ads-radio-disabled):hover {
    --_radio-hover-border: var(--ads-radio-border-hover);
  }

  .ads-radio-checked:not(.ads-radio-disabled):hover {
    --_radio-hover-bg: var(--ads-radio-checked-bg-hover);
  }

  /* A word longer than the place breaks instead of widening the page. */
  .ads-radio-label {
    min-width: 0;
    overflow-wrap: break-word;
    padding-inline: var(--ads-radio-label-padding);
  }

  /* In a group: the gap after every item but the last, in the direction of the group. */
  .ads-radio-grouped:not(:last-child) {
    margin-inline-end: var(--ads-radio-group-gap);
  }

  .ads-radio-vertical:not(:last-child) {
    margin-inline-end: 0;
    margin-block-end: var(--ads-radio-group-gap);
  }

  /* `block`: the items share the width of the group equally, the content centered in each. */
  .ads-radio-block:not(.ads-radio-vertical) {
    flex: 1 1 0%;
    justify-content: center;
  }

  /* Last, so the disabled colors win over the checked ones. */
  .ads-radio-disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  /* The circle draws its own forced colors (`internal/radio-box`); the text of a disabled radio is GrayText. */
  @media (forced-colors: active) {
    .ads-radio-disabled {
      color: GrayText;
    }
  }
</style>
