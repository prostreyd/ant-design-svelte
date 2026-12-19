<script lang="ts">
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList } from '../internal/config/merge.js';
  /** A shape of an Input that is still loading (specs/skeleton.md). */
  import type { SkeletonInputProps } from './types.js';
  import SkeletonShape from './SkeletonShape.svelte';
  import { resolveSize } from './shape.js';

  let {
    active = false,
    size: sizeProp = undefined,
    block = false,
    class: customClass,
    style: customStyle,
    ...rest
  }: SkeletonInputProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  const size = $derived(sizeProp ?? fromList(config.current.componentSize, ['large', 'medium', 'middle', 'small'] as const) ?? 'medium');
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
