<script lang="ts">
  /*
   * Joins form controls into one block (specs/space.md, C1 to C14). The block overlaps their borders and tells them their
   * corners through custom properties; their size and the fact that they are joined go through a context.
   */
  import { setCompact } from '../internal/compact/context.js';
  import { resolveOption } from '../internal/options.js';
  import { classList } from '../internal/semantic.js';
  import { resolveVertical } from './options.js';
  import type { SpaceCompactProps } from './types.js';

  const SIZES = ['large', 'medium', 'middle', 'small', 'default'] as const;

  let {
    block = false,
    orientation = undefined,
    vertical = false,
    size = undefined,
    class: customClass = undefined,
    children = undefined,
    ...rest
  }: SpaceCompactProps = $props();

  const isVertical = $derived(resolveVertical('SpaceCompact', orientation, vertical));
  const blockSize = $derived.by(() => {
    if (size === undefined) return undefined;
    const named = resolveOption('SpaceCompact', 'size', size, SIZES, 'medium');
    return named === 'large' || named === 'small' ? named : 'medium';
  });

  setCompact({
    get size() {
      return blockSize;
    },
    get vertical() {
      return isVertical;
    }
  });
</script>

<div
  {...rest}
  class={classList(
    'ads-space-compact',
    isVertical && 'ads-space-compact-vertical',
    block && 'ads-space-compact-block',
    // Reading the size here also reports a value outside the contract when there is no control to read it.
    blockSize && `ads-space-compact-${blockSize}`,
    customClass
  )}
>
  {@render children?.()}
</div>

<style>
  /* A block inside a block lies on its neighbor like a control does. */
  .ads-space-compact {
    display: inline-flex;
    margin-inline-end: var(--ads-compact-mi, 0px);
    margin-block-end: var(--ads-compact-mb, 0px);
  }

  .ads-space-compact-block {
    display: flex;
    width: 100%;
  }

  .ads-space-compact-vertical {
    flex-direction: column;
  }

  /*
   * The one reach into other markup (rule 6b, allowed by the maintainer for this component, specs/space.md D3): custom
   * properties on the direct children of the block, which every control applies to itself. So a wrapper without a box of
   * its own (the one of a Tooltip) changes nothing. Every corner is square, then the outer ones take what the block itself
   * was given (`inherit`): nothing at the top level, so the control keeps its radius, or the corner of an outer block (C6).
   * Every control but the last lies on the border of the next one (C3). A hidden element before the first control (the
   * options of a Select written as markup) does not count as the first.
   */
  .ads-space-compact > :global(*) {
    --ads-compact-ss: 0px;
    --ads-compact-se: 0px;
    --ads-compact-es: 0px;
    --ads-compact-ee: 0px;
    --ads-compact-mi: calc(-1 * var(--ads-border-width));
    --ads-compact-mb: 0px;
  }

  .ads-space-compact-vertical > :global(*) {
    --ads-compact-mi: 0px;
    --ads-compact-mb: calc(-1 * var(--ads-border-width));
  }

  .ads-space-compact:not(.ads-space-compact-vertical) > :global(:first-child),
  .ads-space-compact:not(.ads-space-compact-vertical) > :global([hidden]:first-child + *) {
    --ads-compact-ss: inherit;
    --ads-compact-es: inherit;
  }

  .ads-space-compact:not(.ads-space-compact-vertical) > :global(:last-child) {
    --ads-compact-se: inherit;
    --ads-compact-ee: inherit;
    --ads-compact-mi: 0px;
  }

  .ads-space-compact-vertical > :global(:first-child),
  .ads-space-compact-vertical > :global([hidden]:first-child + *) {
    --ads-compact-ss: inherit;
    --ads-compact-se: inherit;
  }

  .ads-space-compact-vertical > :global(:last-child) {
    --ads-compact-es: inherit;
    --ads-compact-ee: inherit;
    --ads-compact-mb: 0px;
  }
</style>
