<script lang="ts">
  /*
   * The two inputs of a range with the separator between them; a line under one marks the end that is asked
   * (specs/date-picker.md, R1). `DateRangePicker` and `TimeRangePicker` draw them.
   */
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { onceBound } from '../earlyEdit.svelte.js';
  import Icon from '../icons/Icon.svelte';
  import { classList } from '../semantic.js';
  import PickerInput from './PickerInput.svelte';
  import type { End } from './range.svelte.js';

  interface Props {
    /** The end that has the line: the one asked, while the panel is open. */
    marked: End | null;
    /** Between the two inputs; an arrow without it. */
    separator?: string | Snippet;
    /** The attributes of the input of an end. */
    input: (end: End) => HTMLInputAttributes & { description?: string };
    element: (end: End) => HTMLInputElement | undefined;
    onelement: (end: End, element: HTMLInputElement | undefined) => void;
    onformreset: () => void;
  }

  let { marked, separator: between, input, element, onelement, onformreset }: Props = $props();

  // `null` is as not given.
  const separator = $derived(between ?? undefined);

  const fields = $state<PickerInput[]>([]);

  // What was typed before hydration goes to the ends in the order of the user: the one that has the focus was the last.
  onceBound(() => {
    const edited = ([0, 1] as const).filter((end) => fields[end].edited());
    if (edited.length === 2 && element(0) === document.activeElement) edited.reverse();
    edited.forEach((end, index) => fields[end].takeEarly(index === edited.length - 1));
  });
</script>

{#snippet endInput(end: End)}
  <span class={classList('ads-picker-end', marked === end && 'ads-picker-end-active')}>
    <PickerInput bind:this={fields[end]} paired {onformreset} {...input(end)} bind:element={() => element(end), (node) => onelement(end, node)} />
  </span>
{/snippet}

{@render endInput(0)}
<span class={classList('ads-picker-separator', separator === undefined && 'ads-picker-separator-arrow', typeof separator === 'string' && 'ads-picker-separator-text')} aria-hidden="true"
  >{#if separator === undefined}<Icon name="to" />{:else if typeof separator === 'string'}<span class="ads-picker-separator-content">{separator}</span>{:else}{@render separator()}{/if}</span
>
{@render endInput(1)}

<style>
  /* The two inputs share the room. */
  .ads-picker-end {
    position: relative;
    display: flex;
    flex: 1 1 0;
    /* A long text beside the ends leaves them room. */
    min-width: max(0px, min(5.5em, 50% - 40px));
  }

  .ads-picker-end-active::after {
    position: absolute;
    inset-inline: 0;
    /* On the lower border of the field, whatever its size. */
    bottom: calc(-1 * var(--_pb) - var(--ads-input-border-width));
    height: 2px;
    background: var(--ads-color-primary);
    content: '';
  }

  .ads-picker-separator {
    display: flex;
    flex: none;
    align-items: center;
    margin-inline: 8px;
    color: var(--ads-picker-icon-color);
    font-size: var(--ads-font-size-lg);
    /* A text between the ends is not a line of its own: it does not make the field higher. */
    line-height: 1;
  }

  /* A long text ends with an ellipsis. */
  .ads-picker-separator-text {
    flex: 0 1 auto;
    min-width: 0;
  }

  .ads-picker-separator-content {
    /* The line is as high as the letters without their tails: room for those, which takes no place. */
    margin-block: -0.25em;
    padding-block: 0.25em;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Only the own arrow points the other way: a text would be mirrored letter by letter. */
  :global([dir='rtl']) .ads-picker-separator-arrow {
    transform: scaleX(-1);
  }

  /* A screen narrower than 400 px: the two ends get the room (specs/narrow-screens.md). */
  @media (max-width: 399.98px) {
    .ads-picker-separator {
      margin-inline: 4px;
    }
  }

  @media (forced-colors: active) {
    .ads-picker-end-active::after {
      background: Highlight;
    }
  }
</style>
