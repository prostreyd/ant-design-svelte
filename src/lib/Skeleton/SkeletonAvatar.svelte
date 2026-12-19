<script lang="ts">
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList } from '../internal/config/merge.js';
  /** A shape of an avatar that is still loading (specs/skeleton.md). */
  import type { SkeletonAvatarProps } from './types.js';
  import SkeletonShape from './SkeletonShape.svelte';
  import { resolveAvatarShape, resolveAvatarSize } from './shape.js';

  let {
    active = false,
    size: sizeProp = undefined,
    shape = 'circle',
    class: customClass,
    style: customStyle,
    ...rest
  }: SkeletonAvatarProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  const size = $derived(sizeProp ?? fromList(config.current.componentSize, ['large', 'medium', 'middle', 'small'] as const) ?? 'medium');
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
