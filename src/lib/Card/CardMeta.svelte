<script lang="ts">
  /** An avatar, a title and a description in the body of a Card (specs/card.md). */
  import { classList, styleText } from '../internal/semantic.js';
  import CardText from './CardText.svelte';
  import { filled } from './context.js';
  import type { CardMetaProps } from './types.js';

  let {
    avatar,
    title,
    description,
    classNames,
    styles,
    class: customClass,
    style: customStyle,
    ...rest
  }: CardMetaProps = $props();
</script>

<div
  {...rest}
  class={classList('ads-card-meta', customClass, classNames?.root)}
  style={styleText(customStyle, styles?.root)}
>
  {#if avatar}
    <div class={classList('ads-card-meta-avatar', classNames?.avatar)} style={styleText(styles?.avatar)}>
      {@render avatar()}
    </div>
  {/if}
  {#if filled(title) || filled(description)}
    <div class={classList('ads-card-meta-section', classNames?.section)} style={styleText(styles?.section)}>
      {#if filled(title)}
        <div
          class={classList('ads-card-meta-title', typeof title !== 'function' && 'ads-card-meta-title-text', classNames?.title)}
          style={styleText(styles?.title)}
        >
          <CardText value={title} />
        </div>
      {/if}
      {#if filled(description)}
        <div class={classList('ads-card-meta-description', classNames?.description)} style={styleText(styles?.description)}>
          <CardText value={description} />
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  /* The margin sets the first line of the title, which is higher than the text, level with the padding of the card. */
  .ads-card-meta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ads-card-meta-gap);
    min-width: 0;
    margin-block: -4px;
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: 1.5714285714285714;
  }

  .ads-card-meta-avatar {
    flex: none;
    max-width: 100%;
  }

  .ads-card-meta-section {
    /* Beside an avatar that leaves no room for a word the text goes under it. */
    flex: 1 1 4em;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .ads-card-meta-title {
    font-size: var(--ads-card-meta-title-font-size);
    font-weight: 600;
  }

  .ads-card-meta-title:not(:last-child) {
    margin-block-end: 8px;
  }

  .ads-card-meta-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ads-card-meta-title > :global(:is(h1, h2, h3, h4, h5, h6)) {
    margin: 0;
    color: inherit;
    font: inherit;
  }

  .ads-card-meta-description {
    color: var(--ads-card-meta-description-color);
  }
</style>
