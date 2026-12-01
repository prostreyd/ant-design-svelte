<script lang="ts">
  /* A cell of text in a compact block (specs/space.md, A1 to A3). */
  import { getCompact, setCompact } from '../internal/compact/context.js';
  import { classList } from '../internal/semantic.js';
  import type { SpaceAddonProps } from './types.js';

  let { class: customClass = undefined, children = undefined, ...rest }: SpaceAddonProps = $props();

  const compact = getCompact();
  // What is written inside the cell is not joined to the block.
  setCompact(undefined);
</script>

<div
  {...rest}
  class={classList(
    'ads-space-addon',
    `ads-space-addon-${compact?.size ?? 'medium'}`,
    compact && 'ads-space-addon-compact',
    customClass
  )}
>
  {@render children?.()}
</div>

<style>
  /* The look of the addon of an Input, from the same tokens. */
  .ads-space-addon {
    --_radius: var(--ads-input-radius);

    display: inline-flex;
    flex: none;
    align-items: center;
    box-sizing: border-box;
    height: var(--ads-control-height);
    padding-inline: var(--ads-input-addon-padding-inline);
    border: var(--ads-input-border-width) solid var(--ads-input-border);
    border-radius: var(--_radius);
    background-color: var(--ads-input-addon-bg);
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-input-font-size);
    line-height: var(--ads-input-line-height);
    white-space: nowrap;
  }

  .ads-space-addon-large {
    --_radius: var(--ads-input-radius-lg);

    height: var(--ads-control-height-lg);
    font-size: var(--ads-input-font-size-lg);
    line-height: var(--ads-input-line-height-lg);
  }

  .ads-space-addon-small {
    --_radius: var(--ads-input-radius-sm);

    height: var(--ads-control-height-sm);
    font-size: var(--ads-input-font-size-sm);
  }

  .ads-space-addon-compact {
    margin-inline-end: var(--ads-compact-mi, 0px);
    margin-block-end: var(--ads-compact-mb, 0px);
    border-start-start-radius: var(--ads-compact-ss, var(--_radius));
    border-start-end-radius: var(--ads-compact-se, var(--_radius));
    border-end-start-radius: var(--ads-compact-es, var(--_radius));
    border-end-end-radius: var(--ads-compact-ee, var(--_radius));
  }
</style>
