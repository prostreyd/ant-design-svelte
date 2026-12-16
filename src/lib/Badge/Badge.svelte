<script lang="ts">
  /**
   * The Badge (specs/badge.md): a number or a dot on the corner of an element, or, without children, a mark that stands in
   * the line, with a text after a dot. What is drawn is hidden from a screen reader, which reads one text instead.
   */
  import { untrack, type Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { BadgeClassNames, BadgeOffset, BadgeSize, BadgeStatus, BadgeStyles } from './types.js';
  import { fillStyle, resolveBadgeColor, textOn } from './colors.js';
  import { numberOf, shownText } from './number.js';
  import { waitForLeave } from '../internal/anim/leave.js';
  import { resolveOption } from '../internal/options.js';
  import { classList, styleText } from '../internal/semantic.js';
  import BadgeNumber from './BadgeNumber.svelte';

  type BadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'class' | 'style' | 'title'> & {
    /** The number, a short text, or a snippet that replaces the mark. */
    count?: number | string | Snippet;
    /** A larger number is shown as `<overflowCount>+`. Default `99`. */
    overflowCount?: number;
    /** Shows the mark when `count` is `0`. */
    showZero?: boolean;
    /** A dot instead of the number. */
    dot?: boolean;
    /** A dot in the color of a status; `processing` pulses. */
    status?: BadgeStatus;
    /** The text after a dot that stands alone. */
    text?: string | Snippet;
    /** The fill: a preset (`red`, `blue`…) or any CSS color. */
    color?: string;
    /** The size of the number. Default `'medium'`. */
    size?: BadgeSize;
    /** Moves the mark from its corner: `[towards the end of the line, down]`. */
    offset?: BadgeOffset;
    /** The tooltip, and what a screen reader reads instead of the number. `null` and `false` remove the tooltip only. */
    title?: string | null | false;
    /** The element that carries the mark. Without it the badge stands alone. */
    children?: Snippet;
    /** Extra classes for the `root` and `indicator` parts. */
    classNames?: BadgeClassNames;
    /** Inline styles for the two parts; they are written after the token-based values. */
    styles?: BadgeStyles;
    /** Additional CSS class appended to the root classes. */
    class?: string;
    /** Inline style of the root; `styles.root` is applied after it. */
    style?: string;
  };

  let {
    count = undefined,
    overflowCount = 99,
    showZero = false,
    dot = false,
    status: statusProp = undefined,
    text = undefined,
    color = undefined,
    size: sizeProp = 'medium',
    offset = undefined,
    title = undefined,
    children,
    classNames,
    styles,
    class: customClass,
    style: customStyle,
    ...rest
  }: BadgeProps = $props();

  const SIZES = ['medium', 'small'] as const satisfies readonly BadgeSize[];
  const STATUSES = ['success', 'processing', 'default', 'error', 'warning'] as const satisfies readonly BadgeStatus[];

  const size = $derived(resolveOption('Badge', 'size', sizeProp, SIZES, 'medium'));
  const status = $derived(
    statusProp === undefined ? undefined : resolveOption('Badge', 'status', statusProp, STATUSES, 'default')
  );

  /** What stands on the corner or in the line. */
  type Mark = { kind: 'dot' } | { kind: 'number'; text: string; full: string } | { kind: 'custom'; content: Snippet };

  const mark = $derived.by((): Mark | null => {
    const content = typeof count === 'function' ? count : undefined;
    const value = typeof count === 'number' || typeof count === 'string' ? count : '';
    // Zero hides every form of the mark, whatever its color (B2, B4).
    if (!showZero && numberOf(value) === 0) return null;
    if (dot) return { kind: 'dot' };
    if (content) return { kind: 'custom', content };
    if (String(value).trim() !== '') return { kind: 'number', text: shownText(value, overflowCount), full: String(value) };
    return status !== undefined || color ? { kind: 'dot' } : null;
  });

  // The mark that is leaving: it shrinks first, then goes (B10). One that comes after the first render grows.
  let leaving = $state.raw<Mark | null>(null);
  let appeared = $state(false);
  let before = untrack(() => mark);
  $effect.pre(() => {
    const now = mark;
    if (now !== null && before === null) appeared = true;
    leaving = now === null ? before : null;
    before = now;
  });
  let markElement = $state<HTMLElement | null>(null);
  $effect(() => {
    if (leaving === null) return;
    return waitForLeave(markElement, () => {
      leaving = null;
    });
  });
  const shown = $derived(mark ?? leaving);

  const fill = $derived(resolveBadgeColor(color));
  // A CSS color is read back from the browser, so that every form works (`hsl()`, a name, `var(--x)`).
  let measured = $state<string | null>(null);
  $effect(() => {
    if (fill?.kind !== 'custom' || markElement === null) {
      measured = null;
      return;
    }
    measured = textOn(getComputedStyle(markElement).backgroundColor);
  });

  const full = $derived(mark?.kind === 'number' ? mark.full : undefined);
  const tooltip = $derived((title === undefined ? full : title) || undefined);
  const spoken = $derived(mark === null ? undefined : title || full);

  const length = (value: number | string) => (typeof value === 'number' ? `${value}px` : value);
  const place = $derived(
    children && offset ? `inset-inline-end: calc(-1 * ${length(offset[0])}); top: ${length(offset[1])}` : undefined
  );

  const isStatus = $derived(shown?.kind === 'dot' && status !== undefined && fill === null);
  const markClass = $derived(
    classList(
      'ads-badge-indicator',
      shown !== null && `ads-badge-${shown.kind}`,
      shown?.kind === 'number' && shown.text.length > 1 && 'ads-badge-wide',
      shown?.kind === 'number' && size === 'small' && 'ads-badge-small',
      shown?.kind === 'dot' && status === 'processing' && 'ads-badge-processing',
      mark === null ? 'ads-badge-leave' : appeared && 'ads-badge-enter',
      classNames?.indicator
    )
  );
  const markStyle = $derived(
    styleText(
      shown?.kind !== 'custom' && fillStyle(fill, measured),
      isStatus && `--_bg: var(--ads-badge-status-${status})`,
      styles?.indicator
    )
  );
</script>

<span
  {...rest}
  class={classList('ads-badge', children ? 'ads-badge-wrapper' : 'ads-badge-alone', customClass, classNames?.root)}
  style={styleText(customStyle, styles?.root)}
  >{@render children?.()}{#if shown}<span class="ads-badge-place" style={place}
      ><span
        bind:this={markElement}
        class={markClass}
        style={markStyle}
        title={tooltip}
        aria-hidden={shown.kind === 'custom' ? undefined : 'true'}
        >{#if shown.kind === 'custom'}{@render shown.content()}{:else if shown.kind === 'number'}<BadgeNumber
            text={shown.text}
          />{/if}</span
      ></span
    >{/if}{#if spoken}<span class="ads-badge-spoken">{spoken}</span>{/if}{#if !children && shown?.kind === 'dot' && text}<span
      class="ads-badge-text">{#if typeof text === 'string'}{text}{:else}{@render text()}{/if}</span
    >{/if}</span
>

<style>
  .ads-badge {
    position: relative;
    box-sizing: border-box;
  }

  /* As high as the element it carries: the corner of the badge is the corner of the element. */
  .ads-badge-wrapper {
    display: inline-block;
    line-height: 1;
  }

  .ads-badge-alone {
    display: inline-flex;
    align-items: baseline;
    max-width: 100%;
  }

  /* A point on the corner: the mark is centered on it, in either direction of the text. */
  .ads-badge-wrapper > .ads-badge-place {
    position: absolute;
    top: 0;
    inset-inline-end: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 0;
    height: 0;
  }

  /* Alone, the mark is centered on a line of text, whose baseline is the one of the badge. */
  .ads-badge-alone > .ads-badge-place {
    display: inline-flex;
    flex: none;
    align-items: center;
  }

  .ads-badge-alone > .ads-badge-place::before {
    content: '\200b';
  }

  .ads-badge-indicator {
    flex: none;
    box-sizing: border-box;
  }

  .ads-badge-number {
    --_height: var(--ads-badge-height);
    display: inline-flex;
    /* The digits of a number go from left to right in every language. */
    direction: ltr;
    align-items: center;
    justify-content: center;
    min-width: var(--_height);
    height: var(--_height);
    border-radius: calc(var(--_height) / 2);
    background-color: var(--_bg, var(--ads-badge-bg));
    box-shadow: 0 0 0 var(--ads-badge-ring-width) var(--ads-badge-ring-color);
    color: var(--_text, var(--ads-badge-color));
    font-family: var(--ads-font-family);
    font-size: var(--ads-badge-font-size);
    font-weight: normal;
    font-variant-numeric: tabular-nums;
    line-height: var(--_line, var(--_height));
    white-space: nowrap;
  }

  .ads-badge-small {
    --_height: var(--ads-badge-height-sm);
  }

  .ads-badge-wide {
    padding-inline: var(--ads-badge-padding-inline);
  }

  .ads-badge-custom {
    display: inline-flex;
    line-height: 1;
  }

  .ads-badge-dot {
    position: relative;
    display: block;
    width: var(--ads-badge-dot-size);
    height: var(--ads-badge-dot-size);
    border-radius: 50%;
    background-color: var(--_bg, var(--ads-badge-bg));
  }

  .ads-badge-wrapper > .ads-badge-place > .ads-badge-dot {
    box-shadow: 0 0 0 var(--ads-badge-ring-width) var(--ads-badge-ring-color);
  }

  .ads-badge-processing::after {
    content: '';
    position: absolute;
    inset: 0;
    border: 1px solid var(--_bg, var(--ads-badge-bg));
    border-radius: 50%;
    opacity: 0;
    animation: ads-badge-pulse 1.2s ease-in-out infinite;
  }

  .ads-badge-text {
    min-width: 0;
    margin-inline-start: var(--ads-badge-text-gap);
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-badge-text-font-size);
    overflow-wrap: anywhere;
  }

  .ads-badge-spoken {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .ads-badge-enter {
    animation: ads-badge-in var(--ads-badge-motion-duration) var(--ads-badge-motion-ease);
  }

  .ads-badge-leave {
    animation: ads-badge-out var(--ads-badge-motion-duration) var(--ads-motion-ease) forwards;
  }

  @keyframes ads-badge-in {
    from {
      opacity: 0;
      transform: scale(0);
    }
  }

  @keyframes ads-badge-out {
    to {
      opacity: 0;
      transform: scale(0);
    }
  }

  @keyframes ads-badge-pulse {
    from {
      opacity: 0.5;
      transform: scale(0.8);
    }

    to {
      opacity: 0;
      transform: scale(2.4);
    }
  }

  /* The system drops the fills and the ring: a border draws the mark, and fills a dot. */
  @media (forced-colors: active) {
    /* The plate the system paints behind a text stays inside the border. */
    .ads-badge-number {
      --_line: calc(var(--_height) - 2px);
      border: 1px solid CanvasText;
    }

    .ads-badge-dot {
      border: calc(var(--ads-badge-dot-size) / 2) solid CanvasText;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-badge-enter,
    .ads-badge-leave,
    .ads-badge-processing::after {
      animation: none;
    }
  }
</style>
