<script lang="ts">
  /**
   * One gray shape of a skeleton (specs/skeleton.md), not exported: the fill, the light of `active` and the sizes are the
   * same for the lines of `Skeleton` and for the five separate shapes. It carries no information, so it is hidden from
   * assistive technology. A `<span>`, so that a shape may stand in a line of text.
   */
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { classList, styleText, type SemanticStyle } from '../internal/semantic.js';

  type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'class' | 'style'> & {
    kind: 'title' | 'line' | 'button' | 'avatar' | 'input' | 'image' | 'node';
    active?: boolean;
    /** A step of the control heights, or pixels. */
    size?: 'large' | 'medium' | 'small' | number;
    shape?: 'default' | 'circle' | 'round' | 'square';
    block?: boolean;
    children?: Snippet;
    class?: string;
    /** Written in order, a later one wins. */
    looks?: ReadonlyArray<string | SemanticStyle | undefined>;
  };

  let { kind, active = false, size, shape, block = false, children, class: className, looks = [], ...rest }: Props = $props();
</script>

<span
  aria-hidden="true"
  {...rest}
  class={classList(
    'ads-skeleton-shape',
    `ads-skeleton-${kind}`,
    typeof size === 'string' && `ads-skeleton-${size}`,
    shape && `ads-skeleton-${shape}`,
    block && 'ads-skeleton-block',
    active && 'ads-skeleton-active',
    className
  )}
  style={styleText(typeof size === 'number' && `--_height: ${size}px`, ...looks)}>{@render children?.()}</span
>

<style>
  .ads-skeleton-shape {
    --_height: var(--ads-control-height);
    box-sizing: border-box;
    display: inline-block;
    /* In a crowded row or column a shape keeps its size, as the control with its text does: a circle stays a circle. */
    flex-shrink: 0;
    max-width: 100%;
    height: var(--_height);
    /* A line of text that holds a shape is not higher than the shape. */
    vertical-align: top;
    border-radius: var(--ads-skeleton-radius);
    background-color: var(--ads-skeleton-color);
  }

  .ads-skeleton-large {
    --_height: var(--ads-control-height-lg);
  }

  .ads-skeleton-small {
    --_height: var(--ads-control-height-sm);
  }

  .ads-skeleton-title,
  .ads-skeleton-line {
    display: block;
  }

  .ads-skeleton-title {
    height: var(--ads-skeleton-title-height);
  }

  .ads-skeleton-line {
    height: var(--ads-skeleton-line-height);
  }

  .ads-skeleton-line + :global(.ads-skeleton-line) {
    margin-block-start: var(--ads-skeleton-line-gap);
  }

  /* The corners of the controls: they do not change when the Button or the Input comes. */
  .ads-skeleton-button {
    display: inline-flex;
    align-items: center;
    width: calc(var(--_height) * 2);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    vertical-align: baseline;
    border-radius: var(--ads-radius-md);
  }

  .ads-skeleton-button.ads-skeleton-large {
    font-size: var(--ads-font-size-lg);
  }

  .ads-skeleton-button.ads-skeleton-small {
    font-size: var(--ads-font-size-sm);
  }

  /* An empty line gives the shape the baseline of a Button, so the words around it stay where they are. */
  .ads-skeleton-button::before {
    content: '\200b';
    line-height: 0;
  }

  .ads-skeleton-input {
    width: calc(var(--_height) * 5);
    border-radius: var(--ads-input-radius);
  }

  .ads-skeleton-input.ads-skeleton-large {
    border-radius: var(--ads-input-radius-lg);
  }

  .ads-skeleton-input.ads-skeleton-small {
    border-radius: var(--ads-input-radius-sm);
  }

  .ads-skeleton-block {
    display: flex;
    flex-shrink: 1;
    width: 100%;
  }

  /* Shares a row, but is never lower than its line: the height stays in a crowded column. A lower one of `style` cuts it. */
  .ads-skeleton-block::before {
    content: '\200b';
    max-height: 100%;
    overflow: hidden;
    line-height: var(--_height);
  }

  .ads-skeleton-avatar,
  .ads-skeleton-button.ads-skeleton-circle,
  .ads-skeleton-button.ads-skeleton-square {
    width: var(--_height);
    border-radius: var(--ads-radius-md);
  }

  .ads-skeleton-circle.ads-skeleton-shape {
    border-radius: 50%;
  }

  .ads-skeleton-round.ads-skeleton-shape {
    border-radius: 100vmax;
  }

  .ads-skeleton-image,
  .ads-skeleton-node {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--ads-skeleton-image-size);
    height: var(--ads-skeleton-image-size);
    overflow: hidden;
    color: var(--ads-skeleton-image-color);
    overflow-wrap: anywhere;
  }

  /*
   * The light is a band half as wide as the shape, drawn over its fill as a background, so the corners always cut it. The
   * positions put it just before and just after the shape.
   */
  .ads-skeleton-active {
    background-image: linear-gradient(90deg, transparent, var(--ads-skeleton-color-highlight), transparent);
    background-repeat: no-repeat;
    background-size: 50% 100%;
    background-position: -100% 0;
    animation: ads-skeleton-light var(--ads-skeleton-motion-duration) ease-in-out infinite;
  }

  :global([dir='rtl']) .ads-skeleton-active {
    animation-direction: reverse;
  }

  :global([dir='rtl'] [dir='ltr']) .ads-skeleton-active {
    animation-direction: normal;
  }

  @keyframes ads-skeleton-light {
    from {
      background-position: -100% 0;
    }

    to {
      background-position: 200% 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-skeleton-active {
      background-image: none;
      animation: none;
    }
  }

  /* The system drops the fill: an outline draws the shape and takes no room. */
  @media (forced-colors: active) {
    .ads-skeleton-shape {
      outline: 1px solid GrayText;
      outline-offset: -1px;
    }

    .ads-skeleton-active {
      background-image: none;
      animation: none;
    }
  }
</style>
