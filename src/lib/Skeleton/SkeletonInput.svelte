<script lang="ts">
  /** A shape of an Input that is still loading (specs/skeleton.md). */
  import type { SkeletonInputProps } from './types.js';
  import SkeletonShape from './SkeletonShape.svelte';
  import { resolveSize } from './shape.js';

  let {
    active = false,
    size = 'medium',
    block = false,
    class: customClass,
    style: customStyle,
    ...rest
  }: SkeletonInputProps = $props();
</script>

<SkeletonShape
  {...rest}
  kind="input"
  {active}
  size={resolveSize('SkeletonInput', size)}
  {block}
  class={customClass}
  looks={[customStyle]}
/>
