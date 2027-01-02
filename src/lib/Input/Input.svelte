<script lang="ts">
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  import { onMount, type Snippet } from 'svelte';
  import type { InputFocusOptions, InputProps } from './types.js';
  import { getCompact, setCompact } from '../internal/compact/context.js';
  import { earlyMark, earlyText } from '../internal/early.js';
  import { resolveOption } from '../internal/options.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { getFieldStatus, pickStatus } from '../internal/status/context.js';
  import {
    INPUT_SIZES,
    INPUT_VARIANTS,
    clipText,
    countText,
    focusField,
    focusFromBox,
    isOverLimit,
    normalizeSize,
    resolveCount,
    resolveStatus
  } from './field.js';
  import ClearButton from './ClearButton.svelte';

  let {
    value = $bindable(''),
    type = 'text',
    disabled: disabledProp = undefined,
    readonly = false,
    size = undefined,
    variant = undefined,
    status = undefined,
    prefix = undefined,
    suffix = undefined,
    addonBefore = undefined,
    addonAfter = undefined,
    allowClear = false,
    showCount = false,
    count = undefined,
    maxlength = undefined,
    onchange,
    onpressenter,
    onclear,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    oninput,
    onkeydown,
    oncompositionstart,
    oncompositionend,
    'aria-describedby': ariaDescribedby = undefined,
    'aria-invalid': ariaInvalid = undefined,
    ...rest
  }: InputProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The status of the form item around it, for a field with none of its own (specs/form.md, S1).
  const itemStatus = getFieldStatus();
  // The look of the `input` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.input as PresetLook | undefined);
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  const disabled = $derived(pick(disabledProp, config.current.componentDisabled, false));

  const countId = $props.id();
  // In a compact block (specs/space.md) the field is joined; what is written beside the text (prefix, suffix, addons) is not.
  const compact = getCompact();
  setCompact(undefined);

  let input: HTMLInputElement | undefined = $state();
  // Whether an IME composition is open: the edits are reported as they come, but the text is not cut,
  // written back or taken for an Enter until the composition ends.
  let composing = false;

  // Before the first render: what the user typed into the HTML of the server stays on the screen, and is taken as an edit once
  // the component listens (specs/input.md, "Typed before hydration").
  let early = $state(earlyText(countId));
  onMount(() => {
    if (early === undefined) return;
    input?.dispatchEvent(new Event('input', { bubbles: true }));
    early = undefined;
  });

  // The text; a value that is not a string (`null`, from a loose caller) is empty.
  const text = $derived(value ?? '');

  // Every option is validated on each render: a value outside the contract throws while developing and
  // falls back to the default in a production build.
  const resolved = $derived({
    size: normalizeSize(resolveOption('Input', 'size', size ?? compact?.size ?? fromList(config.current.componentSize, INPUT_SIZES) ?? 'medium', INPUT_SIZES, 'medium')),
    variant: resolveOption('Input', 'variant', variant ?? (preset?.variant as typeof variant) ?? fromList(config.current.variant, INPUT_VARIANTS) ?? 'outlined', INPUT_VARIANTS, 'outlined'),
    status: resolveStatus('Input', pickStatus(status, itemStatus))
  });

  const counting = $derived(resolveCount(showCount, count, maxlength));
  const overLimit = $derived(isOverLimit(counting, text));
  const clearConfig = $derived(typeof allowClear === 'object' ? allowClear : undefined);
  const clearVisible = $derived(text !== '' && !disabled && !readonly);

  const describedBy = $derived(
    [ariaDescribedby, counting.show ? countId : undefined].filter(Boolean).join(' ') || undefined
  );

  // The classes that set the look (size, variant, status, state). They go on the field and, when there are
  // addons, on the group too, so the addons read the same colors and sizes.
  const lookClass = $derived(
    classList(
      `ads-input-${resolved.size}`,
      `ads-input-${resolved.variant}`,
      resolved.status && `ads-input-status-${resolved.status}`,
      disabled && 'ads-input-disabled',
      readonly && 'ads-input-readonly',
      addonBefore && 'ads-input-has-addon-before',
      addonAfter && 'ads-input-has-addon-after',
      compact && 'ads-input-compact'
    )
  );
  const rootClass = $derived(classList(customClass, classNames?.root));
  const grouped = $derived(Boolean(addonBefore || addonAfter));

  /** Whether the field is marked invalid: the `error` status, or a text past the soft limit. */
  const invalid = $derived(resolved.status === 'error' || overLimit);

  // A native form reset puts the input back to its default text behind the state's back. The state is the
  // truth (the parent resets it in `onreset`), so the view is restored to it once the reset has run.
  $effect(() => {
    const form = input?.form;
    if (!form) return;
    const restore = () => {
      setTimeout(() => {
        if (input && input.value !== text) input.value = text;
      });
    };
    form.addEventListener('reset', restore);
    return () => form.removeEventListener('reset', restore);
  });

  /**
   * Takes the text of the input into `value`. With `settle` the text is cut by `count.exceedFormatter` and the
   * input is written back from the state, which reverts an edit the parent refused (a function binding).
   */
  function takeEdit(target: HTMLInputElement, event: Event, settle: boolean): void {
    const before = text;
    let next = target.value;
    if (settle) next = clipText(counting, next);
    if (next !== before) {
      value = next;
      onchange?.(next, event);
    }
    if (settle && target.value !== text) target.value = text;
  }

  function handleInput(event: Event & { currentTarget: EventTarget & HTMLInputElement }): void {
    oninput?.(event);
    takeEdit(event.currentTarget, event, !composing);
  }

  function handleCompositionStart(
    event: CompositionEvent & { currentTarget: EventTarget & HTMLInputElement }
  ): void {
    composing = true;
    oncompositionstart?.(event);
  }

  function handleCompositionEnd(
    event: CompositionEvent & { currentTarget: EventTarget & HTMLInputElement }
  ): void {
    composing = false;
    oncompositionend?.(event);
    takeEdit(event.currentTarget, event, true);
  }

  function handleKeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement }): void {
    onkeydown?.(event);
    // 229: the key belonged to an IME. Safari sends the key that ends a composition after it, no longer marked as composing.
    if (event.key === 'Enter' && !composing && !event.isComposing && event.keyCode !== 229) onpressenter?.(event);
  }

  function clear(event: MouseEvent): void {
    value = '';
    onchange?.('', event);
    if (input && input.value !== text) input.value = text;
    input?.focus();
    onclear?.(event);
  }

  /** Moves focus to the input; `cursor` places the caret or selects the text. */
  export function focus(options?: InputFocusOptions): void {
    focusField(input, options);
  }

  /** Removes focus from the input. */
  export function blur(): void {
    input?.blur();
  }
</script>

{#snippet content(node: string | Snippet)}
  {#if typeof node === 'string'}<span class="ads-input-text">{node}</span>{:else}{@render node()}{/if}
{/snippet}

<!--
  The field is one element: the bordered box that holds the prefix, the input, the clear button, the count and
  the suffix. Those are siblings of the input, so showing or hiding one never re-creates the input (it keeps
  focus and caret). Only the addons need a second element, the group that joins them to the field; it exists
  while at least one addon is set.
-->
{#snippet field(extraClass?: string, extraStyle?: string)}
  <!-- The press handler only moves the focus to the input, which the keyboard reaches by itself. -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <span
    id={earlyMark(countId)}
    class={classList('ads-input', lookClass, extraClass)}
    style={extraStyle}
    onmousedown={(event) => focusFromBox(event, input, disabled)}
  >
    {#if prefix}
      <span class={classList('ads-input-prefix', typeof prefix === 'string' && 'ads-input-part-text', classNames?.prefix)} style={styleText(styles?.prefix)}
        >{@render content(prefix)}</span
      >
    {/if}
    <input
      {...rest}
      bind:this={input}
      {type}
      class={classList('ads-input-input', classNames?.input)}
      style={styleText(styles?.input)}
      value={early ?? text}
      {disabled}
      {readonly}
      {maxlength}
      aria-invalid={invalid ? 'true' : ariaInvalid}
      aria-describedby={describedBy}
      oninput={handleInput}
      onkeydown={handleKeydown}
      oncompositionstart={handleCompositionStart}
      oncompositionend={handleCompositionEnd}
    />
    {#if allowClear}
      <ClearButton
        config={clearConfig}
        visible={clearVisible}
        class={classNames?.clear}
        style={styleText(styles?.clear)}
        onclear={clear}
      />
    {/if}
    {#if counting.show}
      <span
        id={countId}
        class={classList('ads-input-count', overLimit && 'ads-input-count-exceeded', counting.formatter && 'ads-input-part-text', classNames?.count)}
        style={styleText(styles?.count)}>{countText(counting, text)}</span
      >
    {/if}
    {#if suffix}
      <span class={classList('ads-input-suffix', typeof suffix === 'string' && 'ads-input-part-text', classNames?.suffix)} style={styleText(styles?.suffix)}
        >{@render content(suffix)}</span
      >
    {/if}
  </span>
{/snippet}

{#if grouped}
  <span class={classList('ads-input-group', lookClass, rootClass)} style={styleText(customStyle, styles?.root)}>
    {#if addonBefore}
      <span class={classList('ads-input-addon ads-input-addon-before', typeof addonBefore === 'string' && 'ads-input-part-text')}
        >{@render content(addonBefore)}</span>
    {/if}
    {@render field()}
    {#if addonAfter}
      <span class={classList('ads-input-addon ads-input-addon-after', typeof addonAfter === 'string' && 'ads-input-part-text')}
        >{@render content(addonAfter)}</span>
    {/if}
  </span>
{:else}
  {@render field(rootClass, styleText(customStyle, styles?.root))}
{/if}

<style>
  /*
   * The states set private `--_*` variables; the rules that paint the field read them, so the variant, the
   * status, hover, focus and disabled combine without fighting over specificity. The values come from the
   * `--ads-input-*` tokens. Positions use logical properties, so the field mirrors in right-to-left layouts.
   */
  /*
   * The group joins the addons to the field and exists only while an addon is set. It carries the look classes
   * too, so the addons read the same variables as the field. It comes before the shared block: the classes of
   * the look (size, status, ...) set the variables again after these defaults.
   */
  .ads-input-group {
    --_fs: var(--ads-input-font-size);
    --_lh: var(--ads-input-line-height);
    --_radius: var(--ads-input-radius);
    --_border: var(--ads-input-border);

    display: inline-flex;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    margin: 0;
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    vertical-align: top;
  }

  /* shared-field-styles:begin (the same block is in InputTextArea.svelte; tests/internal.test.ts keeps the copies equal) */
  .ads-input {
    --_fs: var(--ads-input-font-size);
    --_lh: var(--ads-input-line-height);
    --_h: var(--ads-control-height);
    /* The height is the one of a button: the padding is what the line of text and the borders leave of it. */
    --_pb: max(0px, (var(--_h) - var(--_fs) * var(--_lh)) / 2 - var(--ads-input-border-width));
    --_pi: var(--ads-input-padding-inline);
    --_radius: var(--ads-input-radius);
    --_border: var(--ads-input-border);
    --_border-hover: var(--ads-input-border-hover);
    --_border-active: var(--ads-input-border-active);
    --_bg: var(--ads-input-bg);
    --_bg-hover: var(--ads-input-bg-hover);
    --_bg-active: var(--ads-input-bg-active);
    --_shadow: var(--ads-input-shadow-active);

    position: relative;
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    /* The padding loses a part of a pixel when a minifier rounds the line height; the height stays whole. */
    min-height: var(--_h);
    margin: 0;
    padding-block: var(--_pb);
    padding-inline: var(--_pi);
    border: var(--ads-input-border-width) solid var(--_border);
    border-radius: var(--_radius);
    background-color: var(--_bg);
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--_fs);
    line-height: var(--_lh);
    vertical-align: top;
    transition:
      border-color var(--ads-motion-duration) var(--ads-motion-ease),
      background-color var(--ads-motion-duration) var(--ads-motion-ease),
      box-shadow var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-input-large {
    --_fs: var(--ads-input-font-size-lg);
    --_lh: var(--ads-input-line-height-lg);
    --_h: var(--ads-control-height-lg);
    --_pi: var(--ads-input-padding-inline-lg);
    --_radius: var(--ads-input-radius-lg);
  }

  .ads-input-small {
    --_fs: var(--ads-input-font-size-sm);
    --_h: var(--ads-control-height-sm);
    --_pi: var(--ads-input-padding-inline-sm);
    --_radius: var(--ads-input-radius-sm);
  }

  .ads-input-filled {
    --_border: transparent;
    --_border-hover: transparent;
    --_bg: var(--ads-input-filled-bg);
    --_bg-hover: var(--ads-input-filled-bg-hover);
  }

  .ads-input-borderless {
    --_border: transparent;
    --_border-hover: transparent;
    --_border-active: transparent;
    --_bg: transparent;
    --_bg-hover: transparent;
    --_bg-active: transparent;
    --_shadow: none;
  }

  .ads-input-underlined {
    --_bg: transparent;
    --_bg-hover: transparent;
    --_bg-active: transparent;
    --_pi: 0px;
    --_shadow: none;
  }

  .ads-input-status-error {
    --_border: var(--ads-input-error);
    --_border-hover: var(--ads-input-error-hover);
    --_border-active: var(--ads-input-error);
    --_shadow: var(--ads-input-error-shadow);
  }

  .ads-input-status-warning {
    --_border: var(--ads-input-warning);
    --_border-hover: var(--ads-input-warning-hover);
    --_border-active: var(--ads-input-warning);
    --_shadow: var(--ads-input-warning-shadow);
  }

  .ads-input-filled.ads-input-status-error {
    --_border: transparent;
    --_border-hover: transparent;
    --_bg: var(--ads-input-error-bg);
    --_bg-hover: var(--ads-input-error-bg);
  }

  .ads-input-filled.ads-input-status-warning {
    --_border: transparent;
    --_border-hover: transparent;
    --_bg: var(--ads-input-warning-bg);
    --_bg-hover: var(--ads-input-warning-bg);
  }

  /* Last, so the disabled colors win over the variant and the status. */
  .ads-input-disabled {
    --_border: var(--ads-input-disabled-border);
    --_border-hover: var(--ads-input-disabled-border);
    --_bg: var(--ads-input-disabled-bg);
    --_bg-hover: var(--ads-input-disabled-bg);
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-input-disabled.ads-input-borderless,
  .ads-input-disabled.ads-input-underlined {
    --_bg: transparent;
    --_bg-hover: transparent;
  }

  .ads-input-disabled.ads-input-borderless {
    --_border: transparent;
    --_border-hover: transparent;
  }

  .ads-input.ads-input-underlined {
    border-width: 0 0 var(--ads-input-border-width);
    border-radius: 0;
  }

  .ads-input:not(.ads-input-disabled):hover {
    border-color: var(--_border-hover);
    background-color: var(--_bg-hover);
  }

  /* As specific as the hover rule above and after it, so a focused field under the pointer keeps the active look. */
  .ads-input:not(.ads-input-disabled):focus-within {
    border-color: var(--_border-active);
    background-color: var(--_bg-active);
    box-shadow: var(--_shadow);
  }

  /* The borderless field has no border to change, so keyboard focus gets the outline of the other controls. */
  .ads-input.ads-input-borderless:focus-within {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 0;
  }

  /* A field with a status keeps the color of its border, so the focus gets the same outline, over the neighbors. */
  .ads-input.ads-input-status-error:focus-within,
  .ads-input.ads-input-status-warning:focus-within {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 0;
  }

  .ads-input-status-error:focus-within,
  .ads-input-status-warning:focus-within {
    z-index: 1;
  }

  /* Forced colors replace the border color and drop the shadow ring that mark the focus, so it gets an outline. */
  @media (forced-colors: active) {
    .ads-input:not(.ads-input-disabled):focus-within {
      outline: var(--ads-focus-outline-width) solid Highlight;
      outline-offset: 1px;
    }
  }
  /* shared-field-styles:end */

  .ads-input-group > .ads-input {
    flex: 1 1 auto;
    width: auto;
  }

  /* In a compact block the corners and the overlap come from the block; the rules of the addons and of `underlined` still win. */
  .ads-input-compact {
    margin-inline-end: var(--ads-compact-mi, 0px);
    margin-block-end: var(--ads-compact-mb, 0px);
    border-start-start-radius: var(--ads-compact-ss, var(--_radius));
    border-start-end-radius: var(--ads-compact-se, var(--_radius));
    border-end-start-radius: var(--ads-compact-es, var(--_radius));
    border-end-end-radius: var(--ads-compact-ee, var(--_radius));
  }

  /* A field with a status lies over a plain neighbor, so that its border is whole. */
  .ads-input-compact.ads-input-status-error,
  .ads-input-compact.ads-input-status-warning {
    position: relative;
    z-index: 1;
  }

  /* The border of the field in use lies over its neighbors' (C4). */
  .ads-input-compact:hover {
    position: relative;
    z-index: 2;
  }

  .ads-input-compact:focus-within {
    position: relative;
    z-index: 3;
  }

  /*
   * Beside an addon or a search button the field gives up its room first, down to its least width; only then a long
   * text beside it is cut (`.ads-input-part-text`). The same holds inside of the field, see `.ads-input-input`.
   */
  .ads-input.ads-input-has-addon-before,
  .ads-input.ads-input-has-addon-after {
    flex-shrink: 1000000;
    min-width: min(4em, 33%);
  }

  .ads-input.ads-input-has-addon-before {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  .ads-input.ads-input-has-addon-after {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  .ads-input-addon {
    display: flex;
    flex: none;
    align-items: center;
    box-sizing: border-box;
    padding-inline: var(--ads-input-addon-padding-inline);
    border: var(--ads-input-border-width) solid var(--_border);
    background-color: var(--ads-input-addon-bg);
    font-size: var(--_fs);
    line-height: var(--_lh);
    white-space: nowrap;
  }

  .ads-input-addon-before {
    border-inline-end: 0;
    border-start-start-radius: var(--_radius);
    border-end-start-radius: var(--_radius);
  }

  .ads-input-addon-after {
    border-inline-start: 0;
    border-start-end-radius: var(--_radius);
    border-end-end-radius: var(--_radius);
  }

  /* An underlined field is a line: so are its addons, and the first text starts where the text of a plain field does. */
  .ads-input-group.ads-input-underlined > .ads-input-addon {
    border-width: 0 0 var(--ads-input-border-width);
    border-radius: 0;
    background-color: transparent;
  }

  .ads-input-group.ads-input-underlined > .ads-input-addon-before {
    padding-inline-start: 0;
  }

  .ads-input-group.ads-input-underlined > .ads-input-addon-after {
    padding-inline-end: 0;
  }

  /* The field between its addons is not the part that lies on a neighbor: the group around it is. */
  .ads-input-group > .ads-input.ads-input-compact {
    margin: 0;
    z-index: auto;
  }

  .ads-input-compact > .ads-input-addon-before {
    border-start-start-radius: var(--ads-compact-ss, var(--_radius));
    border-end-start-radius: var(--ads-compact-es, var(--_radius));
  }

  .ads-input-compact > .ads-input-addon-after {
    border-start-end-radius: var(--ads-compact-se, var(--_radius));
    border-end-end-radius: var(--ads-compact-ee, var(--_radius));
  }

  .ads-input-input {
    flex: 1 1000000 auto;
    box-sizing: border-box;
    min-width: min(3em, 50%);
    height: calc(var(--_fs) * var(--_lh));
    margin: 0;
    padding: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: var(--_fs);
    line-height: var(--_lh);
    text-overflow: ellipsis;
  }

  .ads-input-input::placeholder {
    color: var(--ads-input-placeholder);
    opacity: 1;
  }

  /* A placeholder is bright enough to read (the dark theme, tokens-accessible.css); a disabled field greys it like its
     text, so that it does not look usable. */
  .ads-input-disabled .ads-input-input::placeholder {
    color: var(--ads-color-text-disabled);
  }

  .ads-input-disabled .ads-input-input {
    cursor: not-allowed;
    opacity: 1;
    -webkit-text-fill-color: currentColor;
  }

  /* The clear button of the library replaces the browser's own cross in a search field. */
  .ads-input-input::-webkit-search-cancel-button,
  .ads-input-input::-webkit-search-decoration {
    appearance: none;
    display: none;
  }

  .ads-input-prefix,
  .ads-input-suffix {
    display: flex;
    flex: none;
    align-items: center;
  }

  .ads-input-text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ads-input-prefix {
    margin-inline-end: var(--ads-input-gap);
  }

  .ads-input-suffix {
    margin-inline-start: var(--ads-input-gap);
  }

  .ads-input-count {
    flex: none;
    margin-inline-start: var(--ads-input-gap);
    overflow: hidden;
    color: var(--ads-input-count-color);
    text-overflow: ellipsis;
    /* The text sets its own direction, so "3 / 20" is not turned around in a right-to-left page. */
    unicode-bidi: plaintext;
    white-space: nowrap;
  }

  /* A part that is a text can shrink, and the text ends with an ellipsis. A snippet keeps its width: it may hold controls. */
  .ads-input-part-text {
    flex: 0 1 auto;
    min-width: 0;
  }

  .ads-input-count-exceeded {
    color: var(--ads-color-danger-text);
  }

  .ads-input-disabled .ads-input-count {
    color: var(--ads-color-text-disabled);
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-input {
      transition: none;
    }
  }
</style>
