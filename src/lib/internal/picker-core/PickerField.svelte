<script lang="ts">
  /*
   * The frame of a picker field: the prefix, the inputs the owner draws, the clear button and the suffix icon. It looks like the
   * fields of Input and Select (specs/date-picker.md, F8) from the same tokens; the frame is repeated, not shared.
   */
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import Icon, { type IconName } from '../icons/Icon.svelte';
  import { classList, styleText } from '../semantic.js';

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'prefix' | 'class' | 'style'> {
    /** The classes of the root, with the size, the variant and the state. */
    class: string;
    style?: string;
    prefix?: string | Snippet;
    /** `null`: no suffix; without it the icon of `suffixName`. */
    suffix?: string | Snippet | null;
    suffixName: IconName;
    clear?: { visible: boolean; label: string; icon?: string | Snippet; tabIndex?: number; onclear: () => void };
    parts?: Partial<Record<'prefix' | 'suffix', { class?: string; style?: string }>>;
    element?: HTMLDivElement;
    children: Snippet;
  }

  let {
    class: className,
    style: customStyle,
    prefix,
    suffix,
    suffixName,
    clear,
    parts,
    element = $bindable(),
    children,
    ...rest
  }: Props = $props();
</script>

{#snippet content(node: string | Snippet)}
  {#if typeof node === 'string'}<span class="ads-picker-text">{node}</span>{:else}{@render node()}{/if}
{/snippet}

<div {...rest} class={className} style={customStyle} bind:this={element}>
  {#if prefix !== undefined && prefix !== null}
    <span class={classList('ads-picker-prefix', typeof prefix === 'string' && 'ads-picker-part-text', parts?.prefix?.class)} style={styleText(parts?.prefix?.style)}
      >{@render content(prefix)}</span
    >
  {/if}
  {@render children()}
  {#if clear}
    <button
      type="button"
      class={classList('ads-picker-clear', !clear.visible && 'ads-picker-clear-hidden', typeof clear.icon === 'string' && 'ads-picker-part-text')}
      aria-label={clear.label}
      tabindex={clear.tabIndex}
      onclick={clear.onclear}
    >
      {#if clear.icon === undefined || clear.icon === null}<Icon name="clear" />{:else}{@render content(clear.icon)}{/if}
    </button>
  {/if}
  {#if suffix !== null}
    <span class={classList('ads-picker-suffix', typeof suffix === 'string' && 'ads-picker-part-text', parts?.suffix?.class)} style={styleText(parts?.suffix?.style)}
      >{#if suffix === undefined}<Icon name={suffixName} />{:else}{@render content(suffix)}{/if}</span
    >
  {/if}
</div>

<style>
  /*
   * The states set private `--_*` variables; the rules that paint the field read them, so the variant, the status, hover, focus
   * and disabled combine without fighting over specificity, as in Input and Select, from the same `--ads-input-*` tokens.
   */
  .ads-picker {
    --_fs: var(--ads-input-font-size);
    --_lh: var(--ads-input-line-height);
    --_h: var(--ads-control-height);
    /* The height is the one of a button: the padding is what the line of text and the borders leave of it. */
    --_pb: max(0px, (var(--_h) - var(--_fs) * var(--_lh)) / 2 - var(--ads-input-border-width));
    --_pi: var(--ads-input-padding-inline);
    /* Read by the tags of a field with several values too. */
    --_tag-h: var(--ads-select-tag-height);
    --_radius: var(--ads-input-radius);
    --_border: var(--ads-input-border);
    --_border-hover: var(--ads-input-border-hover);
    --_border-active: var(--ads-input-border-active);
    --_bg: var(--ads-input-bg);
    --_bg-hover: var(--ads-input-bg-hover);
    --_bg-active: var(--ads-input-bg-active);
    --_shadow: var(--ads-input-shadow-active);
    /* What stands around the inputs, and with it the width of a field that shows a date as "2026-12-24". */
    --_around: calc(2 * (var(--_pi) + var(--ads-input-border-width) + var(--ads-input-gap) + var(--ads-input-icon-size)));
    --_least: calc(5.5em + var(--_around));
    --_others: 200px;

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
    cursor: text;
    transition:
      border-color var(--ads-motion-duration) var(--ads-motion-ease),
      background-color var(--ads-motion-duration) var(--ads-motion-ease),
      box-shadow var(--ads-motion-duration) var(--ads-motion-ease);
  }

  /*
   * In a compact block the corners and the overlap come from the block; the rule of `underlined` still wins. There the field does not
   * claim the whole width: it starts from its content and takes what the others leave (specs/space.md, C15).
   */
  .ads-picker-compact {
    flex: var(--ads-compact-grow, 0) 1 auto;
    width: auto;
    /* As wide as a date, unless that leaves the others too little (200px, beside a range 150px): then they keep their room and it gives way. */
    min-width: max(60px, min(var(--_least), 100% - var(--_others)));
    margin-inline-end: var(--ads-compact-mi, 0px);
    margin-block-end: var(--ads-compact-mb, 0px);
    border-start-start-radius: var(--ads-compact-ss, var(--_radius));
    border-start-end-radius: var(--ads-compact-se, var(--_radius));
    border-end-start-radius: var(--ads-compact-es, var(--_radius));
    border-end-end-radius: var(--ads-compact-ee, var(--_radius));
  }

  .ads-picker-compact.ads-picker-status-error,
  .ads-picker-compact.ads-picker-status-warning {
    z-index: 1;
  }

  .ads-picker-compact:hover {
    z-index: 2;
  }

  .ads-picker-compact:focus-within,
  .ads-picker-compact.ads-picker-open {
    z-index: 3;
  }

  /* Two dates, the arrow and its margins. */
  .ads-picker-range {
    --_least: calc(11em + 32px + var(--_around));
    --_others: 150px;
  }

  .ads-picker-large {
    --_fs: var(--ads-input-font-size-lg);
    --_lh: var(--ads-input-line-height-lg);
    --_h: var(--ads-control-height-lg);
    --_pi: var(--ads-input-padding-inline-lg);
    --_radius: var(--ads-input-radius-lg);
    --_tag-h: var(--ads-select-tag-height-lg);
  }

  .ads-picker-small {
    --_fs: var(--ads-input-font-size-sm);
    --_h: var(--ads-control-height-sm);
    --_pi: var(--ads-input-padding-inline-sm);
    --_radius: var(--ads-input-radius-sm);
    --_tag-h: var(--ads-select-tag-height-sm);
  }

  /* With tags the field is as high as its rows, and with one row as high as the size. */
  .ads-picker-multiple {
    /* One row of tags takes the place of the line of text. */
    --_pb: max(0px, (var(--_h) - var(--_tag-h)) / 2 - var(--ads-input-border-width));
    --_pi: var(--ads-select-multiple-padding-inline);
  }

  .ads-picker-filled {
    --_border: transparent;
    --_border-hover: transparent;
    --_bg: var(--ads-input-filled-bg);
    --_bg-hover: var(--ads-input-filled-bg-hover);
  }

  .ads-picker-borderless {
    --_border: transparent;
    --_border-hover: transparent;
    --_border-active: transparent;
    --_bg: transparent;
    --_bg-hover: transparent;
    --_bg-active: transparent;
    --_shadow: none;
  }

  .ads-picker-underlined {
    --_bg: transparent;
    --_bg-hover: transparent;
    --_bg-active: transparent;
    --_pi: 0px;
    --_shadow: none;
  }

  .ads-picker-status-error {
    --_border: var(--ads-input-error);
    --_border-hover: var(--ads-input-error-hover);
    --_border-active: var(--ads-input-error);
    --_shadow: var(--ads-input-error-shadow);
  }

  .ads-picker-status-warning {
    --_border: var(--ads-input-warning);
    --_border-hover: var(--ads-input-warning-hover);
    --_border-active: var(--ads-input-warning);
    --_shadow: var(--ads-input-warning-shadow);
  }

  .ads-picker-filled.ads-picker-status-error {
    --_border: transparent;
    --_border-hover: transparent;
    --_bg: var(--ads-input-error-bg);
    --_bg-hover: var(--ads-input-error-bg);
  }

  .ads-picker-filled.ads-picker-status-warning {
    --_border: transparent;
    --_border-hover: transparent;
    --_bg: var(--ads-input-warning-bg);
    --_bg-hover: var(--ads-input-warning-bg);
  }

  /* Last, so the disabled colors win over the variant and the status. */
  .ads-picker-disabled {
    --_border: var(--ads-input-disabled-border);
    --_border-hover: var(--ads-input-disabled-border);
    --_bg: var(--ads-input-disabled-bg);
    --_bg-hover: var(--ads-input-disabled-bg);
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-picker-disabled.ads-picker-borderless,
  .ads-picker-disabled.ads-picker-underlined {
    --_bg: transparent;
    --_bg-hover: transparent;
  }

  .ads-picker-disabled.ads-picker-borderless {
    --_border: transparent;
    --_border-hover: transparent;
  }

  .ads-picker.ads-picker-underlined {
    border-width: 0 0 var(--ads-input-border-width);
    border-radius: 0;
  }

  .ads-picker:not(.ads-picker-disabled):hover {
    border-color: var(--_border-hover);
    background-color: var(--_bg-hover);
  }

  /* After the hover rule, so a focused or open field under the pointer keeps the active look. */
  .ads-picker:not(.ads-picker-disabled):focus-within,
  .ads-picker.ads-picker-open:not(.ads-picker-disabled) {
    border-color: var(--_border-active);
    background-color: var(--_bg-active);
    box-shadow: var(--_shadow);
  }

  /*
   * The borderless field has no border to change and a field with a status keeps the color of its border, so the focus gets
   * the outline of the other controls.
   */
  .ads-picker.ads-picker-status-error:focus-within,
  .ads-picker.ads-picker-status-warning:focus-within,
  .ads-picker.ads-picker-borderless:focus-within,
  .ads-picker.ads-picker-borderless.ads-picker-open {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 0;
  }

  .ads-picker-prefix,
  .ads-picker-suffix {
    display: flex;
    flex: none;
    align-items: center;
  }

  /*
   * A part that is a text can shrink, and the text ends with an ellipsis; the date gives up its room first, down to its least
   * width. A snippet keeps its width: it may hold controls.
   */
  .ads-picker .ads-picker-part-text {
    flex: 0 1 auto;
    min-width: 0;
  }

  .ads-picker-text {
    /* The line is as high as the letters without their tails: room for those, which takes no place. */
    margin-block: -0.25em;
    padding-block: 0.25em;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ads-picker > :global(.ads-picker-input) {
    flex: 1 1000000 auto;
    min-width: min(5.5em, 50%);
  }

  .ads-picker-prefix {
    margin-inline-end: var(--ads-input-gap);
  }

  .ads-picker-suffix {
    margin-inline-start: var(--ads-input-gap);
    color: var(--ads-input-icon-color);
    font-size: var(--ads-input-icon-size);
    line-height: 1;
  }

  .ads-picker-clear {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    margin: 0;
    /* The press area is 24px (WCAG 2.5.8): the gap is at least the half of it that the icon does not take. */
    margin-inline-start: max(var(--ads-input-gap), 12px - var(--ads-input-icon-size) / 2);
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--ads-input-icon-color);
    font: inherit;
    font-size: var(--ads-input-icon-size);
    line-height: 1;
    cursor: pointer;
    transition: color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-picker-clear:hover {
    color: var(--ads-input-icon-color-hover);
  }

  .ads-picker-clear:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 1px;
  }

  /* Its place is kept, so the field does not change size when it appears (F5). */
  .ads-picker-clear-hidden {
    visibility: hidden;
  }

  .ads-picker-disabled .ads-picker-suffix {
    color: var(--ads-color-text-disabled);
  }

  /*
   * A range field on a screen narrower than 400 px: the clear button and the icon share one place, so that the two inputs get
   * the room (specs/narrow-screens.md, N6). The icon is shown while there is nothing to clear.
   */
  @media (max-width: 399.98px) {
    .ads-picker-range .ads-picker-clear + .ads-picker-suffix {
      margin-inline-start: calc(-1 * var(--ads-input-icon-size));
    }

    .ads-picker-range .ads-picker-clear:not(.ads-picker-clear-hidden) + .ads-picker-suffix {
      visibility: hidden;
    }
  }

  @media (forced-colors: active) {
    .ads-picker:not(.ads-picker-disabled):focus-within,
    .ads-picker.ads-picker-open:not(.ads-picker-disabled) {
      outline: var(--ads-focus-outline-width) solid Highlight;
      outline-offset: 1px;
    }

    .ads-picker-disabled {
      color: GrayText;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-picker,
    .ads-picker-clear {
      transition: none;
    }
  }
</style>
