<script lang="ts">
  /** A shape of any size, with or without something in its middle (specs/skeleton.md). */
  import type { SkeletonNodeProps } from './types.js';
  import SkeletonShape from './SkeletonShape.svelte';

  let {
    active = false,
    children,
    class: customClass,
    style: customStyle,
    ...rest
  }: SkeletonNodeProps = $props();
</script>

<SkeletonShape
  {...rest}
  kind="node"
  {active}
  class={customClass}
  looks={[customStyle]}
>
  {@render children?.()}
</SkeletonShape>
