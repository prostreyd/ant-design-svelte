<script lang="ts">
  /** A shape of an avatar that is still loading (specs/skeleton.md). */
  import type { SkeletonAvatarProps } from './types.js';
  import SkeletonShape from './SkeletonShape.svelte';
  import { resolveAvatarShape, resolveAvatarSize } from './shape.js';

  let {
    active = false,
    size = 'medium',
    shape = 'circle',
    class: customClass,
    style: customStyle,
    ...rest
  }: SkeletonAvatarProps = $props();
</script>

<SkeletonShape
  {...rest}
  kind="avatar"
  {active}
  size={resolveAvatarSize('SkeletonAvatar', size, 'medium')}
  shape={resolveAvatarShape('SkeletonAvatar', shape, 'circle')}
  class={customClass}
  looks={[customStyle]}
/>
