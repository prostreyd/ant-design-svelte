<script lang="ts">
  /** The ribbon (specs/badge.md): a strip with a short text over the top corner of a card, with a folded end. */
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { BadgeRibbonClassNames, BadgeRibbonPlacement, BadgeRibbonStyles } from './types.js';
  import { fillStyle, resolveBadgeColor, textOn } from './colors.js';
  import { resolveOption } from '../internal/options.js';
  import { classList, styleText } from '../internal/semantic.js';

  type BadgeRibbonProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style'> & {
    /** The text of the ribbon; without it no ribbon is drawn. */
    text?: string | Snippet;
    /** The fill: a preset (`red`, `blue`…) or any CSS color. */
    color?: string;
    /** The side, in the direction of the text. Default `'end'`. */
    placement?: BadgeRibbonPlacement;
    /** The card under the ribbon. */
    children?: Snippet;
    /** Extra classes for the `root`, `indicator` and `content` parts. */
    classNames?: BadgeRibbonClassNames;
    /** Inline styles for the three parts; they are written after the token-based values. */
    styles?: BadgeRibbonStyles;
    /** Additional CSS class appended to the root classes. */
    class?: string;
    /** Inline style of the root; `styles.root` is applied after it. */
    style?: string;
  };

  let {
    text = undefined,
    color = undefined,
    placement: placementProp = 'end',
    children,
    classNames,
    styles,
    class: customClass,
    style: customStyle,
    ...rest
  }: BadgeRibbonProps = $props();

  const PLACEMENTS = ['start', 'end'] as const satisfies readonly BadgeRibbonPlacement[];
  const placement = $derived(resolveOption('BadgeRibbon', 'placement', placementProp, PLACEMENTS, 'end'));

  const fill = $derived(resolveBadgeColor(color));
  let ribbon = $state<HTMLElement | null>(null);
  let measured = $state<string | null>(null);
  $effect(() => {
    if (fill?.kind !== 'custom' || ribbon === null) {
      measured = null;
      return;
    }
    measured = textOn(getComputedStyle(ribbon).backgroundColor);
  });
</script>

<div
  {...rest}
  class={classList('ads-badge-ribbon', customClass, classNames?.root)}
  style={styleText(customStyle, styles?.root)}
>
  {@render children?.()}
  {#if text}
    <div
      bind:this={ribbon}
      class={classList('ads-badge-ribbon-strip', `ads-badge-ribbon-${placement}`, classNames?.indicator)}
      style={styleText(fillStyle(fill, measured), styles?.indicator)}
    >
      <span class={classList('ads-badge-ribbon-content', classNames?.content)} style={styleText(styles?.content)}
        >{#if typeof text === 'string'}{text}{:else}{@render text()}{/if}</span
      >
      <span class="ads-badge-ribbon-fold"></span>
    </div>
  {/if}
</div>

<style>
  .ads-badge-ribbon {
    position: relative;
  }

  .ads-badge-ribbon-strip {
    position: absolute;
    top: var(--ads-badge-ribbon-top);
    box-sizing: border-box;
    max-width: 100%;
    height: var(--ads-badge-ribbon-height);
    padding-inline: var(--ads-badge-ribbon-padding-inline);
    border-radius: var(--ads-badge-ribbon-radius);
    background-color: var(--_bg, var(--ads-badge-ribbon-bg));
    color: var(--_text, var(--ads-badge-ribbon-color));
    font-family: var(--ads-font-family);
    font-size: var(--ads-badge-ribbon-font-size);
    line-height: var(--ads-badge-ribbon-height);
    white-space: nowrap;
  }

  .ads-badge-ribbon-end {
    inset-inline-end: calc(-1 * var(--ads-badge-ribbon-overhang));
    border-end-end-radius: 0;
  }

  .ads-badge-ribbon-start {
    inset-inline-start: calc(-1 * var(--ads-badge-ribbon-overhang));
    border-end-start-radius: 0;
  }

  .ads-badge-ribbon-content {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* The part of the strip folded behind the card: a darker triangle under the end that sticks out. */
  .ads-badge-ribbon-fold {
    position: absolute;
    top: 100%;
    width: 0;
    height: 0;
    border-block-start: calc(var(--ads-badge-ribbon-overhang) * 0.75) solid var(--_bg, var(--ads-badge-ribbon-bg));
    filter: brightness(75%);
  }

  .ads-badge-ribbon-end > .ads-badge-ribbon-fold {
    inset-inline-end: 0;
    border-inline-end: var(--ads-badge-ribbon-overhang) solid transparent;
  }

  .ads-badge-ribbon-start > .ads-badge-ribbon-fold {
    inset-inline-start: 0;
    border-inline-start: var(--ads-badge-ribbon-overhang) solid transparent;
  }

  /* The system drops the fill: a border draws the strip, and the fold, which is only a shade, goes. */
  @media (forced-colors: active) {
    .ads-badge-ribbon-strip {
      border: 1px solid CanvasText;
      line-height: calc(var(--ads-badge-ribbon-height) - 2px);
    }

    .ads-badge-ribbon-fold {
      display: none;
    }
  }
</style>
