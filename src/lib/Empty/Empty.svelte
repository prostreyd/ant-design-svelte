<script lang="ts">
  import { localeSection } from '../internal/config/locale.js';
  import { pick } from '../internal/config/merge.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  /**
   * The Empty (specs/empty.md): a picture, a line of text and, when given, actions, for "there is nothing here". It holds no
   * data and is not interactive. The root has no role and is not a live region: whoever changes the result announces it.
   */
  import type { Snippet } from 'svelte';
  import type { EmptyProps } from './types.js';
  import { classList, styleText } from '../internal/semantic.js';
  import EmptyDefaultImage from './EmptyDefaultImage.svelte';
  import EmptySimpleImage from './EmptySimpleImage.svelte';

  let {
    description: descriptionOwn = undefined,
    image: imageOwn = undefined,
    imageAlt = undefined,
    children,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    ...rest
  }: EmptyProps = $props();

  // The settings of the providers above (ConfigProvider).
  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'empty'));
  const description = $derived(pick(descriptionOwn, lang?.description, 'No data'));
  // The look of the `empty` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.empty as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const image = $derived(pick(imageOwn, preset?.image as typeof imageOwn, 'default'));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  /** The name of a picture that is the only thing that says there is nothing here. */
  const FALLBACK_NAME = $derived(lang?.description ?? 'No data');

  const hasDescription = $derived(description !== false && description !== null && description !== '');

  const picture = $derived.by((): 'none' | 'default' | 'simple' | 'url' | 'custom' => {
    if (typeof image === 'function') return 'custom';
    if (typeof image !== 'string' || image === '') return 'none';
    // The two keywords; every other text is the address of an image.
    if (image === 'default') return 'default';
    return image === 'simple' ? 'simple' : 'url';
  });

  // The picture repeats the text while there is one, so it is decorative then and the text is read once.
  const imageName = $derived(imageAlt ?? (hasDescription ? '' : FALLBACK_NAME));

  const rootClass = $derived(
    classList('ads-empty', picture === 'simple' && 'ads-empty-simple', customClass, classNames?.root)
  );
  const rootStyle = $derived(styleText(customStyle, styles?.root));
</script>

<div {...rest} class={rootClass} style={rootStyle}>
  {#if picture !== 'none'}
    <div class={classList('ads-empty-image', classNames?.image)} style={styleText(styles?.image)}>
      {#if picture === 'default'}
        <EmptyDefaultImage name={imageName} />
      {:else if picture === 'simple'}
        <EmptySimpleImage name={imageName} />
      {:else if picture === 'url'}
        <img src={image as string} alt={imageName} />
      {:else}
        {@render (image as Snippet)()}
      {/if}
    </div>
  {/if}
  {#if hasDescription}
    <div class={classList('ads-empty-description', classNames?.description)} style={styleText(styles?.description)}>
      {#if typeof description === 'function'}{@render description()}{:else}{description}{/if}
    </div>
  {/if}
  {#if children}
    <div class={classList('ads-empty-footer', classNames?.footer)} style={styleText(styles?.footer)}>
      {@render children()}
    </div>
  {/if}
</div>

<style>
  .ads-empty {
    box-sizing: border-box;
    margin-inline: var(--ads-empty-margin-inline);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
    text-align: center;
  }

  /* The simple picture is the one of a place that is part of a page (a table, a list): it keeps its distance. */
  .ads-empty-simple {
    margin-block: var(--ads-empty-margin-block-simple);
  }

  /* A box of a fixed height, so every picture takes the same room; what is in it stands in the middle. */
  .ads-empty-image {
    display: flex;
    align-items: center;
    justify-content: center;
    height: var(--ads-empty-image-height);
    margin-block-end: var(--ads-empty-image-gap);
  }

  .ads-empty-simple > .ads-empty-image {
    height: var(--ads-empty-image-height-simple);
  }

  .ads-empty-image > img {
    min-width: 0;
    max-width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .ads-empty-description {
    color: var(--ads-empty-description-color);
    overflow-wrap: anywhere;
  }

  .ads-empty-footer {
    margin-block-start: var(--ads-empty-footer-gap);
  }

  /* A footer that drew nothing (an `{#if}` that is false) takes no room. */
  .ads-empty-footer:empty {
    display: none;
  }
</style>
