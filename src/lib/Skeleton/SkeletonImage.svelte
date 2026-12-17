<script lang="ts">
  /** A shape of a picture that is still loading, with a drawing of one (specs/skeleton.md). */
  import type { SkeletonImageProps } from './types.js';
  import SkeletonShape from './SkeletonShape.svelte';

  let {
    active = false,
    class: customClass,
    style: customStyle,
    ...rest
  }: SkeletonImageProps = $props();
</script>

<SkeletonShape
  {...rest}
  kind="image"
  {active}
  class={customClass}
  looks={[customStyle]}
>
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <rect x="5" y="9" width="38" height="30" rx="4" />
    <circle cx="15.5" cy="18.5" r="3.5" />
    <path d="M6 35l10-9 7 6 9-11 10 11" />
  </svg>
</SkeletonShape>

<style>
  svg {
    width: var(--ads-skeleton-image-icon-size);
    max-width: 100%;
    max-height: 100%;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  @media (forced-colors: active) {
    svg {
      color: GrayText;
    }
  }
</style>
