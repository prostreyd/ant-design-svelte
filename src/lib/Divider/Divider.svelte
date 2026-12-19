<script lang="ts">
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  /**
   * The Divider (specs/divider.md): a line between blocks, with an optional title in it, or a short vertical line between
   * inline items. A line without a title is a `separator`; a line with a title is plain content, so a link or a heading in
   * the title keeps its role, and the pieces of the line are hidden from assistive technology.
   */
  import { isProduction } from '../internal/env.js';
  import { classList, styleText } from '../internal/semantic.js';
  import type {
    DividerOrientation,
    DividerProps,
    DividerSize,
    DividerTitlePlacement,
    DividerVariant
  } from './types.js';

  let {
    orientation: orientationProp = undefined,
    vertical = false,
    titlePlacement: placementProp = 'center',
    plain = false,
    dashed = false,
    variant: variantProp = undefined,
    size: sizeProp = undefined,
    children,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    ...rest
  }: DividerProps = $props();

  // The settings of the providers above (ConfigProvider).
  const config = readConfig();
  // The look of the `divider` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.divider as PresetLook | undefined);
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  const ORIENTATIONS: readonly DividerOrientation[] = ['horizontal', 'vertical'];
  const PLACEMENTS: readonly DividerTitlePlacement[] = ['start', 'center', 'end'];
  const VARIANTS: readonly DividerVariant[] = ['solid', 'dashed', 'dotted'];
  const SIZES: readonly DividerSize[] = ['small', 'medium', 'middle', 'large'];

  /** Outside production a wrong value is a mistake to fix; in production the documented default is drawn. */
  function checked<T extends string>(name: string, value: unknown, allowed: readonly T[], fallback: T): T {
    if ((allowed as readonly unknown[]).includes(value)) return value as T;
    if (!isProduction()) {
      throw new Error(`Divider: ${name} must be one of ${allowed.join(', ')}; received ${String(value)}.`);
    }
    return fallback;
  }

  const orientation = $derived(
    orientationProp === undefined
      ? vertical
        ? 'vertical'
        : 'horizontal'
      : checked('orientation', orientationProp, ORIENTATIONS, 'horizontal')
  );
  const isVertical = $derived(orientation === 'vertical');
  const placement = $derived(checked('titlePlacement', placementProp, PLACEMENTS, 'center'));
  const variant = $derived(
    (variantProp ?? (preset?.variant as typeof variantProp)) === undefined
      ? dashed
        ? 'dashed'
        : 'solid'
      : checked('variant', (variantProp ?? preset?.variant) as typeof variantProp, VARIANTS, 'solid')
  );
  const size = $derived.by((): 'sm' | 'md' | 'lg' | undefined => {
    if (sizeProp === 'small') return 'sm';
    if (sizeProp === 'medium' || sizeProp === 'middle') return 'md';
    if (sizeProp === 'large') return 'lg';
    if (sizeProp !== undefined && !isProduction()) {
      throw new Error(`Divider: size must be one of ${SIZES.join(', ')}; received ${String(sizeProp)}.`);
    }
    return undefined;
  });

  // A vertical line stands inside a line of text and has no room for a title.
  const hasTitle = $derived.by(() => {
    if (!children) return false;
    if (!isVertical) return true;
    if (!isProduction()) {
      throw new Error('Divider: a vertical divider takes no title; remove the children or make it horizontal.');
    }
    return false;
  });

  const rootClass = $derived(
    classList(
      'ads-divider',
      `ads-divider-${orientation}`,
      `ads-divider-${variant}`,
      !isVertical && size && `ads-divider-${size}`,
      hasTitle && 'ads-divider-with-text',
      hasTitle && `ads-divider-with-text-${placement}`,
      hasTitle && plain && 'ads-divider-plain',
      customClass,
      // A line without a title is drawn by the root itself, so the rail part is there too.
      !hasTitle && classNames?.rail,
      classNames?.root
    )
  );
  const rootStyle = $derived(styleText(!hasTitle && styles?.rail, customStyle, styles?.root));
  const railClass = (side: 'start' | 'end') => classList('ads-divider-rail', `ads-divider-rail-${side}`, classNames?.rail);
</script>

{#if isVertical}
  <span role="separator" aria-orientation="vertical" {...rest} class={rootClass} style={rootStyle}></span>
{:else if hasTitle}
  <div {...rest} class={rootClass} style={rootStyle}>
    <span class={railClass('start')} style={styleText(styles?.rail)} aria-hidden="true"></span>
    <div class={classList('ads-divider-content', classNames?.content)} style={styleText(styles?.content)}>
      {@render children?.()}
    </div>
    <span class={railClass('end')} style={styleText(styles?.rail)} aria-hidden="true"></span>
  </div>
{:else}
  <div role="separator" {...rest} class={rootClass} style={rootStyle}></div>
{/if}

<style>
  .ads-divider {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    border: 0 solid var(--ads-divider-color);
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
  }

  /* The line takes the whole width of its container, also as an item of a flex row. */
  .ads-divider-horizontal {
    display: flex;
    align-items: center;
    inline-size: 100%;
    min-inline-size: 100%;
    margin-block: 24px;
    block-size: 0;
    border-block-start-width: 1px;
  }

  .ads-divider-with-text {
    block-size: auto;
    margin-block: 16px;
    border-block-start-width: 0;
    color: var(--ads-divider-text-color);
    font-size: var(--ads-font-size-lg);
    font-weight: 500;
  }

  /* The size comes after the title, so it sets the space of a titled line too. */
  .ads-divider-sm {
    margin-block: 8px;
  }

  .ads-divider-md {
    margin-block: 16px;
  }

  .ads-divider-lg {
    margin-block: 24px;
  }

  .ads-divider-plain {
    color: var(--ads-divider-plain-text-color);
    font-size: var(--ads-font-size);
    font-weight: normal;
  }

  .ads-divider-rail {
    flex: 1 1 0;
    min-inline-size: 8px;
    block-size: 0;
    border: 0 solid var(--ads-divider-color);
    border-block-start-width: 1px;
  }

  /* The near line takes a share of the free width, the far line the rest. */
  .ads-divider-with-text-start > .ads-divider-rail-start,
  .ads-divider-with-text-end > .ads-divider-rail-end {
    flex-grow: var(--ads-divider-orientation-margin);
  }

  .ads-divider-with-text-start > .ads-divider-rail-end,
  .ads-divider-with-text-end > .ads-divider-rail-start {
    flex-grow: calc(1 - var(--ads-divider-orientation-margin));
  }

  .ads-divider-content {
    flex: 0 1 auto;
    min-inline-size: 0;
    padding-inline: var(--ads-divider-text-padding-inline);
    overflow-wrap: anywhere;
    text-align: center;
  }

  /* A title that drew nothing leaves one unbroken line. */
  .ads-divider-content:empty {
    display: none;
  }

  .ads-divider-dashed,
  .ads-divider-dashed > .ads-divider-rail {
    border-style: dashed;
  }

  .ads-divider-dotted,
  .ads-divider-dotted > .ads-divider-rail {
    border-style: dotted;
  }

  /*
   * A short line inside a line of text, centred on it. As an item of a flex row or a grid (a row of actions) `vertical-align`
   * does nothing and a stretched row would hold the line at its top, so it centres itself there.
   */
  .ads-divider-vertical {
    align-self: center;
    position: relative;
    inset-block-start: -0.06em;
    display: inline-block;
    block-size: 0.9em;
    margin-inline: var(--ads-divider-vertical-margin-inline);
    vertical-align: middle;
    border-inline-start-width: 1px;
  }

  /* The faint line would vanish; WebKit does not repaint the border by itself. */
  @media (forced-colors: active) {
    .ads-divider,
    .ads-divider-rail {
      border-color: CanvasText;
    }
  }
</style>
