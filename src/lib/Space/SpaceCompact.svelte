<script lang="ts">
  import { untrack } from 'svelte';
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

  // The date and time fields joined to the block. They say so from an effect, so the server renders a row.
  let pickers = $state(0);

  setCompact({
    get size() {
      return blockSize;
    },
    get vertical() {
      return isVertical;
    },
    addPicker() {
      // Untracked: the caller is an effect, which must not depend on the number it changes.
      untrack(() => pickers++);
      return () => untrack(() => pickers--);
    }
  });

  // The controls of the block: its children that are not hidden. Counted only while a date or time field is among them.
  let parts = $state(0);

  function countParts(node: HTMLElement) {
    const count = () => (parts = [...node.children].filter((child) => !child.hasAttribute('hidden')).length);
    const observer = new MutationObserver(count);
    observer.observe(node, { childList: true });
    count();
    return () => observer.disconnect();
  }

  // A row as wide as its controls has no width for a Select to fill beside a date or time field (C15).
  const fits = $derived(!block && !isVertical && pickers > 0);
  const stacks = $derived(block && !isVertical && pickers > 0 && parts > 2);
</script>

<div
  {...rest}
  class={classList(
    'ads-space-compact',
    isVertical && 'ads-space-compact-vertical',
    block && 'ads-space-compact-block',
    stacks && 'ads-space-compact-stacks',
    fits && 'ads-space-compact-fits',
    // Reading the size here also reports a value outside the contract when there is no control to read it.
    blockSize && `ads-space-compact-${blockSize}`,
    customClass
  )}
  {@attach pickers > 0 && countParts}
>
  {@render children?.()}
</div>

<style>
  /* A block inside a block lies on its neighbor like a control does. */
  /* No wider than the container: where there is less room, the controls shrink (C16). */
  .ads-space-compact {
    display: inline-flex;
    box-sizing: border-box;
    max-width: 100%;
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
   * The one reach into other markup (rule 5.5, allowed by the maintainer for this component, specs/space.md D3): custom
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
    /* A control that fills what the others leave (a picker) grows along a row, not down a column (C15). */
    --ads-compact-grow: 1;
    --ads-compact-width: 100%;
  }

  /* Every control starts from its content: a Select that asks for the whole width would press the picker together (C15). */
  .ads-space-compact-fits > :global(*) {
    --ads-compact-width: auto;
  }

  .ads-space-compact-vertical > :global(*) {
    --ads-compact-grow: 0;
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

  /*
   * A screen narrower than 400 px: a block with a date or time field and three controls or more takes a column, each as
   * wide as the block (C17). Two controls fit in a row and stay in it. A grid, so that a control inside a wrapper without
   * a box of its own stretches too; `min-width` is for a width that an application wrote on a child. The selectors name
   * three classes, to be more specific than those of the row above.
   */
  @media (max-width: 399.98px) {
    .ads-space-compact.ads-space-compact-block.ads-space-compact-stacks {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
    }

    .ads-space-compact.ads-space-compact-block.ads-space-compact-stacks > :global(*) {
      min-width: 100%;
      --ads-compact-ss: 0px;
      --ads-compact-se: 0px;
      --ads-compact-es: 0px;
      --ads-compact-ee: 0px;
      --ads-compact-mi: 0px;
      --ads-compact-mb: calc(-1 * var(--ads-border-width));
    }

    .ads-space-compact.ads-space-compact-block.ads-space-compact-stacks > :global(:first-child),
    .ads-space-compact.ads-space-compact-block.ads-space-compact-stacks > :global([hidden]:first-child + *) {
      --ads-compact-ss: inherit;
      --ads-compact-se: inherit;
      --ads-compact-es: 0px;
    }

    .ads-space-compact.ads-space-compact-block.ads-space-compact-stacks > :global(:last-child) {
      --ads-compact-es: inherit;
      --ads-compact-ee: inherit;
      --ads-compact-mb: 0px;
    }
  }
</style>
