<script lang="ts">
  /** A shape of a Button that is still loading (specs/skeleton.md). */
  import type { SkeletonButtonProps } from './types.js';
  import SkeletonShape from './SkeletonShape.svelte';
  import { resolveButtonShape, resolveSize } from './shape.js';

  let {
    active = false,
    size = 'medium',
    shape = 'default',
    block = false,
    class: customClass,
    style: customStyle,
    ...rest
  }: SkeletonButtonProps = $props();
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
