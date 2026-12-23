<script lang="ts" generics="Item">
  /*
   * The row of tags of a field that holds several values (specs/selection-tags.md): a tag per item and one for the rest.
   * It draws them as the children of the owner's row, which lays them out and may keep a search field after them.
   */
  import type { Snippet } from 'svelte';
  import { watchOverflow } from '../overflow/overflow.js';
  import { classList } from '../semantic.js';

  interface Props {
    items: readonly Item[];
    /** That many tags, or as many as fit in the row (`responsive`); without it every item has its tag (S3, S4). */
    maxCount?: number | 'responsive';
    /** What the owner keeps in the row besides the tags, as a selector inside the row (S4). */
    keep?: string;
    /** The class names of the parts: `name`, `name-text`, `name-remove`, `name-rest`, `name-slot`, `name-disabled`. */
    name: string;
    closable: (item: Item) => boolean;
    /** The `title` of the text of a tag. */
    title: (item: Item) => string | undefined;
    /** The accessible name of the remove button of a tag. */
    removeLabel: (item: Item) => string;
    onremove: (item: Item) => void;
    /** The text of a tag. */
    text: Snippet<[item: Item]>;
    /** A tag drawn by the owner in place of the box (S2). */
    custom?: Snippet<[item: Item, closable: boolean, remove: () => void]>;
    /** The text of the tag for the rest, given the items it stands for. */
    restText: Snippet<[omitted: Item[]]>;
    removeIcon: Snippet;
    /** More classes and the style of a tag, also of the tag for the rest. */
    tagClass?: string;
    tagStyle?: string;
  }

  let {
    items,
    maxCount = undefined,
    keep = undefined,
    name,
    closable,
    title,
    removeLabel,
    onremove,
    text,
    custom = undefined,
    restText,
    removeIcon,
    tagClass = undefined,
    tagStyle = undefined
  }: Props = $props();

  const responsive = $derived(maxCount === 'responsive');
  const textClass = $derived(`ads-selection-tag-text ${name}-text`);
  const removeClass = $derived(`ads-selection-tag-remove ${name}-remove`);
  /** In a responsive row: how many tags fit; `null`: all of them (also before the first measuring). */
  let fits = $state<number | null>(null);
  const limit = $derived(typeof maxCount === 'number' ? Math.max(0, maxCount) : Infinity);
  // A responsive row keeps every tag in the page, so that its width stays known.
  const drawn = $derived(items.slice(0, limit));
  /** The tag for the rest of a responsive row is in the page also while everything fits; it then stands for the last. */
  const omitted = $derived(responsive ? items.slice(fits ?? -1) : items.slice(limit));

  /** Watches the row the tag for the rest stands in; again whenever the items change. */
  function watch(rest: Element) {
    void items;
    return watchOverflow(rest.parentElement as HTMLElement, {
      items: ':scope > [data-ads-tag]',
      rest: ':scope > [data-ads-rest]',
      keep,
      onchange: (count) => (fits = count)
    });
  }
</script>

{#each drawn as item, index (index)}
  {@const canClose = closable(item)}
  {@const hidden = responsive && fits !== null && index >= fits}
  {#if custom}
    <span
      class={classList('ads-selection-tag-slot', `${name}-slot`, hidden && 'ads-selection-tag-hidden')}
      data-ads-tag=""
      data-ads-hidden={hidden ? '' : undefined}>{@render custom(item, canClose, () => onremove(item))}</span
    >
  {:else}
    <span
      class={classList(
        'ads-selection-tag',
        name,
        !canClose && `ads-selection-tag-disabled ${name}-disabled`,
        hidden && 'ads-selection-tag-hidden',
        tagClass
      )}
      style={tagStyle}
      data-ads-tag=""
      data-ads-hidden={hidden ? '' : undefined}
    >
      <span class={textClass} title={title(item)}>{@render text(item)}</span>
      {#if canClose}
        <button
          type="button"
          class={removeClass}
          tabindex="-1"
          aria-label={removeLabel(item)}
          onclick={() => onremove(item)}
        >
          {@render removeIcon()}
        </button>
      {/if}
    </span>
  {/if}
{/each}
{#if responsive ? items.length > 0 : omitted.length > 0}
  {@const hidden = responsive && fits === null}
  <span
    class={classList(
      'ads-selection-tag ads-selection-tag-rest',
      name,
      `${name}-rest`,
      responsive && 'ads-selection-tag-fluid',
      hidden && 'ads-selection-tag-hidden',
      tagClass
    )}
    style={tagStyle}
    data-ads-rest=""
    data-ads-hidden={hidden ? '' : undefined}
    {@attach responsive ? watch : undefined}
  >
    <span class={textClass}>{@render restText(omitted)}</span>
  </span>
{/if}

<style>
  /*
   * The height comes from the owner (`--_tag-h`, set by its size); the rest of the look from the tag tokens, which carry the
   * name of the Select, the first component that had these tags.
   */
  .ads-selection-tag,
  .ads-selection-tag-slot {
    flex: none;
    max-width: 100%;
  }

  /* A tag of the owner wider than the row is cut at its end; the margin leaves room for a focus outline. */
  .ads-selection-tag-slot {
    overflow: clip;
    overflow-clip-margin: 4px;
    text-overflow: ellipsis;
  }

  .ads-selection-tag {
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    height: var(--_tag-h);
    padding-inline: var(--ads-select-tag-padding-start) var(--ads-select-tag-padding-end);
    border: var(--ads-input-border-width) solid var(--ads-select-tag-border);
    border-radius: var(--ads-select-tag-radius);
    background: var(--ads-select-tag-bg);
    line-height: calc(var(--_tag-h) - 2 * var(--ads-input-border-width));
    cursor: default;
    user-select: none;
  }

  .ads-selection-tag-rest {
    padding-inline-end: var(--ads-select-tag-padding-start);
  }

  /* In a responsive row the tag for the rest gives way when nothing else can (S4). */
  .ads-selection-tag-fluid {
    flex: 0 1 auto;
    min-width: 0;
  }

  /* Out of the row but in the page, as wide as in the row, so that it can be measured. */
  .ads-selection-tag-hidden {
    position: absolute;
    top: 0;
    inset-inline-start: 0;
    width: max-content;
    visibility: hidden;
    pointer-events: none;
  }

  .ads-selection-tag-text {
    /* The line of a small tag is as high as the letters without their tails: room for those, which takes no place. */
    margin-block: -0.25em;
    padding-block: 0.25em;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ads-selection-tag-disabled {
    color: var(--ads-select-tag-color-disabled);
  }

  .ads-selection-tag-remove {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    margin: 0;
    margin-inline-start: var(--ads-select-tag-gap);
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--ads-input-icon-color);
    font: inherit;
    font-size: var(--ads-select-tag-remove-size);
    line-height: 1;
    cursor: pointer;
    transition: color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-selection-tag-remove:hover {
    color: var(--ads-input-icon-color-hover);
  }

  .ads-selection-tag-remove:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 1px;
  }

  @media (forced-colors: active) {
    .ads-selection-tag-disabled {
      color: GrayText;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-selection-tag-remove {
      transition: none;
    }
  }
</style>
