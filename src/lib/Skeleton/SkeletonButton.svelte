<script lang="ts">
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList } from '../internal/config/merge.js';
  /** A shape of a Button that is still loading (specs/skeleton.md). */
  import type { SkeletonButtonProps } from './types.js';
  import SkeletonShape from './SkeletonShape.svelte';
  import { resolveButtonShape, resolveSize } from './shape.js';

  let {
    active = false,
    size: sizeProp = undefined,
    shape = 'default',
    block = false,
    class: customClass,
    style: customStyle,
    ...rest
  }: SkeletonButtonProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  const size = $derived(sizeProp ?? fromList(config.current.componentSize, ['large', 'medium', 'middle', 'small'] as const) ?? 'medium');
</script>

<SkeletonShape
  {...rest}
  kind="button"
  {active}
  size={resolveSize('SkeletonButton', size)}
  shape={resolveButtonShape(shape)}
  {block}
  class={customClass}
  looks={[customStyle]}
/>
