<script lang="ts">
  /* One item of a Space, with the separator before it (specs/space.md, SP4, SP6, SP7). */
  import { classList, styleText } from '../internal/semantic.js';
  import { getSpace } from './context.js';
  import type { SpaceItemProps } from './types.js';

  let { class: customClass = undefined, style: customStyle = undefined, children = undefined, ...rest }: SpaceItemProps = $props();

  const space = getSpace();
  space?.register();
</script>

{#if space?.separator !== undefined}
  <span
    class={classList('ads-space-separator', space.classNames?.separator)}
    style={styleText(space.styles?.separator)}
    >{#if typeof space.separator === 'string'}{space.separator}{:else}{@render space.separator()}{/if}</span
  >
{/if}
<div
  {...rest}
  class={classList('ads-space-item', space?.stretch && 'ads-space-item-stretch', customClass, space?.classNames?.item)}
  style={styleText(customStyle, space?.styles?.item)}
>
  {@render children?.()}
</div>

<style>
  /* The separator of the first element of the row separates nothing. */
  .ads-space-separator:first-child {
    display: none;
  }

  .ads-space-item-stretch {
    align-self: stretch;
  }
</style>
