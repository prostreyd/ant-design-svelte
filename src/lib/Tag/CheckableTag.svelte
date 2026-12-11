<script lang="ts">
  /**
   * The CheckableTag (specs/tag.md): a tag that toggles like a button. It is a `<button aria-pressed>` (Q6), so Tab
   * reaches it and Enter or Space toggle it.
   */
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { classList } from '../internal/semantic.js';

  type CheckableTagProps = Omit<HTMLButtonAttributes, 'children' | 'class' | 'style' | 'type' | 'onchange'> & {
    /** Whether the tag is checked. Use `bind:checked` for two-way binding. */
    checked?: boolean;
    /** Called once per press with the new state. */
    onChange?: (checked: boolean) => void;
    /** An icon before the text. */
    icon?: Snippet;
    /** The tag does not toggle. */
    disabled?: boolean;
    /** The text of the tag. */
    children?: Snippet;
    /** Additional CSS class appended to the root classes. */
    class?: string;
    /** Inline style of the root. */
    style?: string;
  };

  let {
    checked = $bindable(false),
    onChange = undefined,
    icon = undefined,
    disabled = false,
    children,
    class: customClass,
    style: customStyle,
    onclick,
    ...rest
  }: CheckableTagProps = $props();

  function toggle(event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }): void {
    // A click sent by a script reaches a disabled button in some engines; it toggles nothing.
    if (disabled) return;
    onclick?.(event);
    if (event.defaultPrevented) return;
    checked = !checked;
    onChange?.(checked);
  }
</script>

<button
  {...rest}
  type="button"
  class={classList(
    'ads-tag-checkable',
    checked && 'ads-tag-checkable-checked',
    disabled && 'ads-tag-checkable-disabled',
    customClass
  )}
  style={customStyle}
  aria-pressed={checked}
  {disabled}
  onclick={toggle}
>
  {#if icon}<span class="ads-tag-checkable-icon">{@render icon()}</span>{/if}
  {#if children}<span class="ads-tag-checkable-content">{@render children()}</span>{/if}
</button>

<style>
  .ads-tag-checkable {
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    max-width: 100%;
    height: var(--ads-tag-height);
    margin: 0;
    padding-block: 0;
    padding-inline: var(--ads-tag-padding-inline);
    border: var(--ads-border-width) solid transparent;
    border-radius: var(--ads-tag-radius);
    background: var(--ads-tag-checkable-bg);
    color: var(--ads-tag-checkable-color);
    font-family: var(--ads-font-family);
    font-size: var(--ads-tag-font-size);
    line-height: var(--ads-tag-line-height);
    white-space: nowrap;
    vertical-align: middle;
    cursor: pointer;
    transition: background-color var(--ads-motion-duration-mid), color var(--ads-motion-duration-mid);
  }

  /* Only for a real pointer: a phone keeps :hover after a tap, so a tag just unchecked looked like a third state. */
  @media (hover: hover) {
    .ads-tag-checkable:hover:not(:disabled):not(.ads-tag-checkable-checked) {
      background: var(--ads-tag-checkable-hover-bg);
      color: var(--ads-tag-checkable-hover-color);
    }

    .ads-tag-checkable-checked:hover:not(:disabled) {
      background: var(--ads-tag-checkable-checked-hover-bg);
    }
  }

  .ads-tag-checkable-checked {
    background: var(--ads-tag-checkable-checked-bg);
    color: var(--ads-tag-checkable-checked-color);
  }

  .ads-tag-checkable:active:not(:disabled) {
    background: var(--ads-tag-checkable-active-bg);
    color: var(--ads-tag-checkable-checked-color);
  }

  .ads-tag-checkable:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  .ads-tag-checkable:disabled {
    background: var(--ads-tag-disabled-bg);
    color: var(--ads-tag-disabled-color);
    cursor: not-allowed;
  }

  .ads-tag-checkable-checked:disabled {
    background: var(--ads-tag-checkable-checked-disabled-bg);
  }

  .ads-tag-checkable-icon {
    display: inline-flex;
    flex: none;
    align-items: center;
  }

  .ads-tag-checkable-icon:not(:last-child) {
    margin-inline-end: var(--ads-tag-icon-gap);
  }

  .ads-tag-checkable-content {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* The checked state shows as the system highlight, not only as a fill the system drops. */
  @media (forced-colors: active) {
    .ads-tag-checkable {
      border-color: ButtonText;
      color: ButtonText;
    }

    .ads-tag-checkable-checked {
      forced-color-adjust: none;
      border-color: Highlight;
      background: Highlight;
      color: HighlightText;
    }

    .ads-tag-checkable:disabled {
      border-color: GrayText;
      background: Canvas;
      color: GrayText;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-tag-checkable {
      transition: none;
    }
  }
</style>
