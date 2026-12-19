<script lang="ts">
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  /**
   * The Skeleton (specs/skeleton.md): a gray outline of a text that is still loading, with a title, lines and an avatar. It
   * says nothing to a screen reader: the page marks the region that loads (`aria-busy`).
   */
  import type { SkeletonProps } from './types.js';
  import { classList, styleText } from '../internal/semantic.js';
  import SkeletonShape from './SkeletonShape.svelte';
  import { lineWidths, resolveAvatarShape, resolveAvatarSize, resolveRows, widthOf } from './shape.js';

  let {
    loading = true,
    active = false,
    avatar = false,
    title = true,
    paragraph = true,
    round = false,
    children,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    ...rest
  }: SkeletonProps = $props();

  // The settings of the providers above (ConfigProvider).
  const config = readConfig();
  // The look of the `skeleton` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.skeleton as PresetLook | undefined);
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  const avatarOptions = $derived(typeof avatar === 'object' && avatar ? avatar : {});
  const titleOptions = $derived(typeof title === 'object' && title ? title : {});
  const paragraphOptions = $derived(typeof paragraph === 'object' && paragraph ? paragraph : {});

  const avatarSize = $derived(resolveAvatarSize('Skeleton avatar', avatarOptions.size ?? 'large', 'large'));
  // Beside a title alone the avatar stands for a picture of an item, not of a person.
  const defaultShape = $derived(title && !paragraph ? 'square' : 'circle');
  const avatarShape = $derived(resolveAvatarShape('Skeleton avatar', avatarOptions.shape ?? defaultShape, defaultShape));

  const titleWidth = $derived(widthOf(titleOptions.width) ?? (!paragraph ? '100%' : avatar ? '50%' : '38%'));

  const rows = $derived(resolveRows(paragraphOptions.rows, title && !avatar ? 3 : 2));
  const lines = $derived(lineWidths(rows, paragraphOptions.width, avatar && title && rows <= 2 ? undefined : '61%'));
  const ends = $derived(round ? 'round' : undefined);
</script>

{#if loading}
  <div
    {...rest}
    class={classList('ads-skeleton', customClass, classNames?.root)}
    style={styleText(customStyle, styles?.root)}
  >
    {#if avatar}
      <div class={classList('ads-skeleton-header', classNames?.header)} style={styleText(styles?.header)}>
        <SkeletonShape
          kind="avatar"
          {active}
          size={avatarSize}
          shape={avatarShape}
          class={classNames?.avatar}
          looks={[styles?.avatar]}
        />
      </div>
    {/if}
    {#if title || paragraph}
      <div
        class={classList('ads-skeleton-section', avatar && title && 'ads-skeleton-section-beside', classNames?.section)}
        style={styleText(styles?.section)}
      >
        {#if title}
          <SkeletonShape
            kind="title"
            {active}
            shape={ends}
            class={classNames?.title}
            looks={[{ width: titleWidth }, styles?.title]}
          />
        {/if}
        {#if paragraph}
          <div
            class={classList('ads-skeleton-paragraph', title && 'ads-skeleton-paragraph-after', classNames?.paragraph)}
            style={styleText(styles?.paragraph)}
          >
            {#each lines as width, line (line)}
              <SkeletonShape kind="line" {active} shape={ends} looks={[{ width: width ?? '' }]} />
            {/each}
          </div>
        {/if}
      </div>
    {/if}
  </div>
{:else}
  {@render children?.()}
{/if}

<style>
  .ads-skeleton {
    box-sizing: border-box;
    display: flex;
    width: 100%;
  }

  .ads-skeleton-header {
    flex: none;
    max-width: 100%;
  }

  /* A very large avatar leaves the room of the gap, so the text does not go past the side. */
  .ads-skeleton-header:not(:last-child) {
    max-width: calc(100% - var(--ads-skeleton-avatar-gap));
  }

  .ads-skeleton-section {
    flex: 1;
    min-width: 0;
  }

  .ads-skeleton-header + .ads-skeleton-section {
    margin-inline-start: var(--ads-skeleton-avatar-gap);
  }

  /* The title stands across from the middle of the avatar. */
  .ads-skeleton-section-beside {
    margin-block-start: var(--ads-skeleton-avatar-title-offset);
  }

  .ads-skeleton-paragraph-after {
    margin-block-start: var(--ads-skeleton-title-gap);
  }

  .ads-skeleton-section-beside > .ads-skeleton-paragraph-after {
    margin-block-start: var(--ads-skeleton-avatar-title-gap);
  }
</style>
