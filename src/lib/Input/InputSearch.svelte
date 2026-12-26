<script lang="ts">
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { pick } from '../internal/config/merge.js';
  import type { Snippet } from 'svelte';
  import type { InputFocusOptions, InputSearchProps } from './types.js';
  import Button from '../Button/Button.svelte';
  import { getCompact } from '../internal/compact/context.js';
  import { isProduction } from '../internal/env.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { normalizeSize } from './field.js';
  import Input from './Input.svelte';
  import InputIcon from './InputIcon.svelte';

  let {
    value = $bindable(''),
    enterButton = false,
    loading = false,
    onsearch,
    searchIcon: searchIconOwn = undefined,
    size = undefined,
    disabled: disabledProp = undefined,
    suffix = undefined,
    addonAfter = undefined,
    onpressenter,
    onclear,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    ...rest
  }: InputSearchProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The look of the `inputSearch` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.inputSearch as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1); a `null` is no value.
  const searchIcon = $derived(pick(searchIconOwn ?? undefined, preset?.searchIcon as typeof searchIconOwn, undefined));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  const disabled = $derived(pick(disabledProp, config.current.componentDisabled, false));

  let inner: ReturnType<typeof Input> | undefined = $state();

  // In a compact block the whole search field lies on its neighbor, not its field or its button: they are told not to.
  const compact = getCompact();
  const ownMargins = compact ? '--ads-compact-mi: 0px; --ads-compact-mb: 0px' : undefined;

  const hasButton = $derived(Boolean(enterButton));
  // The end of the field holds a text that can be cut: the suffix, or a text as the icon (specs/input.md, "Long texts").
  const shrinks = $derived(typeof suffix === 'string' || (!hasButton && typeof searchIcon === 'string'));

  // The search button and an addon after the field are the same place: both together is a mistake.
  $effect.pre(() => {
    if (hasButton && addonAfter && !isProduction()) {
      throw new TypeError('InputSearch: enterButton conflicts with addonAfter; use one of them.');
    }
  });

  // Without a size the field and the button take the one of a compact block around them, or their default.
  const buttonSize = $derived(size ? normalizeSize(size) : undefined);

  function search(event: Event, source: 'input' | 'clear'): void {
    if (loading || disabled) return;
    onsearch?.(source === 'clear' ? '' : (value ?? ''), event, { source });
  }

  function handlePressEnter(event: KeyboardEvent): void {
    onpressenter?.(event);
    search(event, 'input');
  }

  function handleClear(event: MouseEvent): void {
    onclear?.(event);
    search(event, 'clear');
  }

  /** Moves focus to the input; `cursor` places the caret or selects the text. */
  export function focus(options?: InputFocusOptions): void {
    inner?.focus(options);
  }

  /** Removes focus from the input. */
  export function blur(): void {
    inner?.blur();
  }
</script>

{#snippet plainGlyph()}
  {#if searchIcon === undefined}
    <InputIcon name="search" />
  {:else if typeof searchIcon === 'string'}
    <span class="ads-input-search-icon-text">{searchIcon}</span>
  {:else}
    {@render searchIcon()}
  {/if}
{/snippet}

<!-- The spinner replaces the icon, inside the field and on the icon-only button. -->
{#snippet glyph()}
  {#if loading}
    <InputIcon name="loading" />
  {:else}
    {@render plainGlyph()}
  {/if}
{/snippet}

{#snippet affix()}
  {#if typeof suffix === 'string'}<span class="ads-input-search-suffix">{suffix}</span>{:else if suffix}{@render suffix()}{/if}
  <!-- Without `enterButton` the icon inside the field is the button. -->
  <button
    type="button"
    class={classList('ads-input-search-icon', !suffix && 'ads-input-search-icon-first', typeof searchIcon === 'string' && 'ads-input-search-icon-shrink')}
    aria-label="Search"
    aria-busy={loading || undefined}
    {disabled}
    onmousedown={(event) => event.preventDefault()}
    onclick={(event) => search(event, 'input')}
  >
    {@render glyph()}
  </button>
{/snippet}

<span
  class={classList(
    'ads-input-search',
    hasButton && 'ads-input-search-with-button',
    compact && 'ads-input-search-compact',
    customClass,
    classNames?.root
  )}
  style={styleText(customStyle, styles?.root)}
>
  <Input
    bind:this={inner}
    bind:value
    type="search"
    {...rest}
    {size}
    {disabled}
    class={hasButton ? 'ads-input-has-addon-after' : undefined}
    style={ownMargins}
    addonAfter={hasButton ? undefined : addonAfter}
    suffix={hasButton ? suffix : affix}
    onpressenter={handlePressEnter}
    onclear={handleClear}
    classNames={{
      prefix: classNames?.prefix,
      input: classNames?.input,
      suffix: classList(classNames?.suffix, shrinks && 'ads-input-part-text'),
      clear: classNames?.clear,
      count: classNames?.count
    }}
    styles={{
      prefix: styles?.prefix,
      input: styles?.input,
      suffix: styles?.suffix,
      clear: styles?.clear,
      count: styles?.count
    }}
  />
  {#if hasButton}
    <!--
      The button never gets the `loading` of Button: its spinner would make the button wider. The spinner replaces the
      icon, or sits over the text (which stays, invisible, so the name and the width do not change).
    -->
    {@const common = {
      type: 'primary' as const,
      size: buttonSize,
      disabled,
      class: classList('ads-input-search-button', classNames?.button),
      style: styleText('border-start-start-radius: 0; border-end-start-radius: 0', ownMargins, styles?.button),
      'aria-busy': loading || undefined,
      onclick: (event: MouseEvent) => search(event, 'input')
    }}
    {#if enterButton === true}
      <Button
        {...common}
        style={styleText(typeof searchIcon === 'string' && 'min-width: 0', common.style)}
        aria-label="Search"
        icon={glyph}
      />
    {:else}
      <Button {...common} style={styleText('min-width: 0', common.style)}>
        <span class="ads-input-search-label">
          <span class={classList('ads-input-search-content', loading && 'ads-input-search-content-busy')}
            >{#if typeof enterButton === 'string'}{enterButton}{:else}{@render (enterButton as Snippet)()}{/if}</span
          >
          {#if loading}
            <span class="ads-input-search-spinner"><InputIcon name="loading" /></span>
          {/if}
        </span>
      </Button>
    {/if}
  {/if}
</span>

<style>
  .ads-input-search {
    display: flex;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    vertical-align: top;
  }

  .ads-input-search-compact {
    margin-inline-end: var(--ads-compact-mi, 0px);
    margin-block-end: var(--ads-compact-mb, 0px);
  }

  /* An addon, the field and the button share one row, so that the field gives up its room before the texts beside it. */
  .ads-input-search-with-button > :global(.ads-input-group) {
    display: contents;
  }

  /* The group has no box to lie over the neighbors of a compact block: its parts do it (the same levels as in Input). */
  .ads-input-search-with-button > :global(.ads-input-group.ads-input-compact:is(.ads-input-status-error, .ads-input-status-warning) > *) {
    position: relative;
    z-index: 1;
  }

  .ads-input-search-with-button > :global(.ads-input-group.ads-input-compact:hover > *) {
    position: relative;
    z-index: 2;
  }

  .ads-input-search-with-button > :global(.ads-input-group.ads-input-compact:focus-within > *) {
    position: relative;
    z-index: 3;
  }

  /* The button joins the field at its end, with an addon at its start too. */
  .ads-input-search-with-button > :global(.ads-input-group > .ads-input) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  /* The disabled button has a gray line of its own at the join: the line of the field leaves only its place. */
  .ads-input-search-with-button > :global(.ads-input-disabled),
  .ads-input-search-with-button > :global(.ads-input-group > .ads-input-disabled) {
    border-inline-end-color: transparent;
  }

  .ads-input-search-label {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    max-width: 100%;
    vertical-align: top;
  }

  /* A long text of the button ends with an ellipsis, so that the field keeps room for its own. */
  .ads-input-search > :global(.ads-btn > .ads-btn-content),
  .ads-input-search > :global(.ads-btn > .ads-btn-icon) {
    flex-shrink: 1;
    min-width: 0;
  }

  .ads-input-search-content,
  .ads-input-search-suffix {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* The text stays (it names the button and sets its width) but is not seen while the spinner is over it. */
  .ads-input-search-content-busy {
    opacity: 0;
  }

  .ads-input-search-spinner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--ads-input-icon-size);
  }

  .ads-input-search-icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 2px;
    background: transparent;
    color: var(--ads-input-icon-color);
    font: inherit;
    font-size: var(--ads-input-icon-size);
    line-height: 1;
    cursor: pointer;
    transition: color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-input-search-icon-shrink {
    flex: 0 1 auto;
    min-width: 0;
  }

  .ads-input-search-icon-text {
    display: block;
    max-width: 100%;
    /* The line is as high as the letters without their tails: room for those, which takes no place. */
    margin-block: -0.25em;
    padding-block: 0.25em;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ads-input-search-icon:not(:first-child) {
    margin-inline-start: var(--ads-input-gap);
  }

  /* The first at the end of the field: 12 px from its center to the text, as the clear button. */
  .ads-input-search-icon-first {
    margin-inline-start: max(0px, 12px - var(--ads-input-icon-size) / 2 - var(--ads-input-gap));
  }

  /* Right after the clear button: 24 px between their centers, so that a finger does not empty the field (WCAG 2.5.8). */
  :global(.ads-input-clear + .ads-input-suffix > .ads-input-search-icon-first) {
    margin-inline-start: max(0px, 24px - var(--ads-input-icon-size) - var(--ads-input-gap));
  }

  .ads-input-search-icon:hover:not(:disabled) {
    color: var(--ads-input-icon-color-hover);
  }

  .ads-input-search-icon:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 1px;
  }

  .ads-input-search-icon:disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-input-search-icon {
      transition: none;
    }
  }
</style>
