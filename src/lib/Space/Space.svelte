<script lang="ts">
  import { pick } from '../internal/config/merge.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  /*
   * An equal gap between elements (specs/space.md, SP1 to SP9). The children are the flex items themselves, without an
   * element of ours around them.
   */
  import { onMount } from 'svelte';
  import { isProduction } from '../internal/env.js';
  import { resolveOption } from '../internal/options.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { setSpace } from './context.js';
  import { gapOf, resolveVertical, SPACE_ALIGNS } from './options.js';
  import type { SpaceProps } from './types.js';

  let {
    orientation = undefined,
    vertical = false,
    size: sizeOwn = undefined,
    align = undefined,
    wrap = false,
    separator = undefined,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    children = undefined,
    ...rest
  }: SpaceProps = $props();

  // The settings of the providers above (ConfigProvider).
  const config = readConfig();
  // The look of the `space` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.space as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const size = $derived(pick(sizeOwn, preset?.size as typeof sizeOwn, 'small'));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  const isVertical = $derived(resolveVertical('Space', orientation, vertical));
  const aligned = $derived(align === undefined ? undefined : resolveOption('Space', 'align', align, SPACE_ALIGNS, 'center'));
  const gap = $derived.by(() => {
    const [columns, rows] = Array.isArray(size) ? size : [size, size];
    return `column-gap: ${gapOf(columns)}; row-gap: ${gapOf(rows)}`;
  });

  let items = 0;
  setSpace({
    get separator() {
      return separator;
    },
    get stretch() {
      return isVertical && aligned === undefined;
    },
    get classNames() {
      return classNames;
    },
    get styles() {
      return styles;
    },
    register: () => items++
  });

  // The items have registered by now. A separator that no item draws is a mistake worth a word.
  onMount(() => {
    if (separator !== undefined && items === 0 && !isProduction()) {
      console.warn('Space: a separator is drawn by SpaceItem; put the elements into SpaceItem.');
    }
  });
</script>

<div
  {...rest}
  class={classList(
    'ads-space',
    isVertical ? 'ads-space-vertical' : 'ads-space-horizontal',
    aligned && `ads-space-align-${aligned}`,
    wrap && !isVertical && 'ads-space-wrap',
    customClass,
    classNames?.root
  )}
  style={styleText(gap, customStyle, styles?.root)}
>
  {@render children?.()}
</div>

<style>
  .ads-space {
    display: inline-flex;
  }

  .ads-space-horizontal {
    align-items: center;
  }

  /* An element of a column keeps its own width; a SpaceItem stretches itself. */
  .ads-space-vertical {
    max-width: 100%;
    flex-direction: column;
    align-items: flex-start;
  }

  .ads-space-wrap {
    max-width: 100%;
    flex-wrap: wrap;
  }

  .ads-space-align-start {
    align-items: flex-start;
  }

  .ads-space-align-end {
    align-items: flex-end;
  }

  .ads-space-align-center {
    align-items: center;
  }

  .ads-space-align-baseline {
    align-items: baseline;
  }

  .ads-space-align-stretch {
    align-items: stretch;
  }
</style>
