<script lang="ts">
  import type {
    HTMLAnchorAttributes,
    HTMLAttributes,
    HTMLButtonAttributes
  } from 'svelte/elements';
  import type {
    ButtonHTMLType,
    ButtonIconPlacement,
    ButtonLoading,
    ButtonShape,
    ButtonSize,
    ButtonType
  } from './types.js';
  import type { Snippet } from 'svelte';
  import { getCompact } from '../internal/compact/context.js';
  import { isProduction } from '../internal/env.js';
  import { resolveOption } from '../internal/options.js';

  type ButtonProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'class' | 'onclick'> & {
    /** Visual style of the button. */
    type?: ButtonType;
    /** Size of the button. `middle` is a compatibility alias for `medium`. */
    size?: ButtonSize;
    /** Shape of the button. */
    shape?: ButtonShape;
    /** Whether the button is disabled. */
    disabled?: boolean;
    /** Shows a spinner immediately or after the optional delay. */
    loading?: ButtonLoading;
    /** Danger color scheme. */
    danger?: boolean;
    /** Stretch the button to the full width of its container. */
    block?: boolean;
    /** Transparent background (mainly for primary buttons on colored surfaces). */
    ghost?: boolean;
    /** Render an anchor instead of a button. */
    href?: string;
    /** Anchor target (only used when `href` is set). */
    target?: HTMLAnchorAttributes['target'];
    /** Anchor relationship (only used when `href` is set). */
    rel?: HTMLAnchorAttributes['rel'];
    /** Anchor download attribute (only used when `href` is set). */
    download?: string | boolean;
    /** Native `type` attribute of the `<button>` element. */
    htmlType?: ButtonHTMLType;
    /** Native button form association. */
    form?: HTMLButtonAttributes['form'];
    /** Native button name. */
    name?: HTMLButtonAttributes['name'];
    /** Native button value. */
    value?: HTMLButtonAttributes['value'];
    /** Icon snippet rendered before or after the label. */
    icon?: Snippet;
    /** Placement of the icon snippet. */
    iconPlacement?: ButtonIconPlacement;
    /** Additional CSS class appended to the component classes. */
    class?: string;
    /** Click handler. */
    onclick?: (event: MouseEvent) => void;
    /** Button label (default content snippet). */
    children?: Snippet;
  };

  let {
    type = 'default',
    size = undefined,
    shape = 'default',
    disabled = false,
    loading = false,
    danger = false,
    block = false,
    ghost = false,
    href = undefined,
    target = undefined,
    rel = undefined,
    download = undefined,
    htmlType = 'button',
    form = undefined,
    name = undefined,
    value = undefined,
    icon,
    iconPlacement = 'start',
    onclick,
    children,
    class: customClass,
    tabindex = undefined,
    'aria-busy': ariaBusy = undefined,
    'aria-disabled': ariaDisabled = undefined,
    ...rest
  }: ButtonProps = $props();

  const BUTTON_TYPES = ['primary', 'default', 'dashed', 'text', 'link'] as const;
  const BUTTON_SIZES = ['large', 'medium', 'middle', 'small'] as const;
  const BUTTON_SHAPES = ['default', 'circle', 'round'] as const;
  const BUTTON_HTML_TYPES = ['button', 'submit', 'reset'] as const;
  const BUTTON_ICON_PLACEMENTS = ['start', 'end'] as const;

  // In a compact block (specs/space.md): joined with its neighbors, and of the size of the block unless it names one.
  const compact = getCompact();

  // One derived object, so every option is validated on each render, whichever element is used.
  // Values outside the contract throw in development and fall back to the default in production.
  const resolved = $derived({
    type: resolveOption('Button', 'type', type, BUTTON_TYPES, 'default'),
    size: resolveOption('Button', 'size', size ?? compact?.size ?? 'medium', BUTTON_SIZES, 'medium'),
    shape: resolveOption('Button', 'shape', shape, BUTTON_SHAPES, 'default'),
    htmlType: resolveOption('Button', 'htmlType', htmlType, BUTTON_HTML_TYPES, 'button'),
    iconPlacement: resolveOption(
      'Button',
      'iconPlacement',
      iconPlacement,
      BUTTON_ICON_PLACEMENTS,
      'start'
    )
  });

  let delayedLoading = $state(false);

  const loadingDelay = $derived.by(() => {
    if (typeof loading === 'boolean') return 0;
    if (!Number.isFinite(loading.delay) || loading.delay < 0) {
      if (!isProduction()) {
        throw new RangeError('Button loading.delay must be a non-negative finite number.');
      }
      // Production fallback: the caller asked for loading, so show it immediately.
      return 0;
    }
    return loading.delay;
  });

  // Depends only on the derived `loadingDelay` number, so a new `{ delay }` object
  // with the same delay does not restart a pending timer. A zero delay fires on the
  // next macrotask, and `isLoading` already treats zero as immediate.
  $effect(() => {
    const delay = loadingDelay;
    delayedLoading = false;
    const timer = setTimeout(() => {
      delayedLoading = true;
    }, delay);

    return () => clearTimeout(timer);
  });

  const isLoading = $derived(
    typeof loading === 'boolean' ? loading : loadingDelay === 0 || delayedLoading
  );
  const isDisabled = $derived(disabled || isLoading);

  // A loading button stays focusable: a natively disabled element drops focus, which
  // would strand keyboard users the moment an action starts. Clicks are blocked in
  // `handleClick`, and `aria-disabled` tells assistive technology it is unavailable.
  // Attributes the consumer passes are kept unless the component's own state overrides them.
  const busyValue = $derived(isLoading ? true : ariaBusy);
  const buttonAriaDisabled = $derived(isLoading && !disabled ? true : ariaDisabled);
  const anchorAriaDisabled = $derived(isDisabled ? true : ariaDisabled);
  const anchorTabindex = $derived(isDisabled ? -1 : tabindex);

  const classes = $derived.by(() => {
    // `middle` is a legacy alias; it already maps to the `ads-btn-middle` class.
    const sizeClass = resolved.size === 'medium' ? 'middle' : resolved.size;
    const list: string[] = ['ads-btn', `ads-btn-${resolved.type}`, `ads-btn-${sizeClass}`];
    if (resolved.shape !== 'default') list.push(`ads-btn-${resolved.shape}`);
    if (danger) list.push('ads-btn-danger');
    if (ghost) list.push('ads-btn-ghost');
    if (block) list.push('ads-btn-block');
    if (isLoading) list.push('ads-btn-loading');
    // The disabled look belongs to `disabled` alone: a loading button keeps the colors of its type.
    if (disabled) list.push('ads-btn-disabled');
    if (compact) list.push('ads-btn-compact');
    if (compact?.vertical) list.push('ads-btn-compact-vertical');
    if (customClass) list.push(customClass);
    return list.join(' ');
  });

  // A boolean `download` maps to the bare attribute or to no attribute at all.
  // Any other rendering would still cause the link to download.
  const downloadAttribute = $derived(
    download === true ? '' : download === false ? undefined : download
  );

  function handleClick(event: MouseEvent): void {
    if (isDisabled) {
      event.preventDefault();
      return;
    }
    onclick?.(event);
  }
</script>

{#if href !== undefined}
  <a
    {...rest}
    class={classes}
    href={isDisabled ? undefined : href}
    role={isDisabled ? 'link' : undefined}
    {target}
    {rel}
    download={downloadAttribute}
    aria-disabled={anchorAriaDisabled}
    aria-busy={busyValue}
    tabindex={anchorTabindex}
    onclick={handleClick}
  >
    {#if isLoading}<span class="ads-btn-loading-icon" aria-hidden="true"></span>{/if}
    {#if icon && resolved.iconPlacement === 'start'}
      <span class="ads-btn-icon" aria-hidden="true">{@render icon()}</span>
    {/if}
    {#if children}<span class="ads-btn-content">{@render children()}</span>{/if}
    {#if icon && resolved.iconPlacement === 'end'}
      <span class="ads-btn-icon" aria-hidden="true">{@render icon()}</span>
    {/if}
  </a>
{:else}
  <button
    {...rest}
    class={classes}
    type={resolved.htmlType}
    {disabled}
    {form}
    {name}
    {value}
    {tabindex}
    aria-disabled={buttonAriaDisabled}
    aria-busy={busyValue}
    onclick={handleClick}
  >
    {#if isLoading}<span class="ads-btn-loading-icon" aria-hidden="true"></span>{/if}
    {#if icon && resolved.iconPlacement === 'start'}
      <span class="ads-btn-icon" aria-hidden="true">{@render icon()}</span>
    {/if}
    {#if children}<span class="ads-btn-content">{@render children()}</span>{/if}
    {#if icon && resolved.iconPlacement === 'end'}
      <span class="ads-btn-icon" aria-hidden="true">{@render icon()}</span>
    {/if}
  </button>
{/if}

<style>
  /*
   * Every variant only sets the private `--_*` colour variables below. The hover,
   * focus-visible and active rules then read them, so type, `danger` and `ghost`
   * combine without fighting over specificity. Solid fills use the `-solid` tokens and
   * foreground colours on the page background use the `-text` tokens; both keep
   * WCAG AA contrast (4.5:1) in the light and dark themes.
   */
  /*
   * Old Safari gives a button a margin of its own, which would spread the controls of a `Space` and pull a compact block apart.
   * Without specificity, so that a margin from a class or a selector of the application still wins.
   */
  :where(.ads-btn) {
    margin: 0;
  }

  .ads-btn {
    --_fg: var(--ads-color-text);
    --_fg-hover: var(--ads-color-primary-text-hover);
    --_fg-active: var(--ads-color-primary-text-active);
    --_bg: var(--ads-color-bg-container);
    --_bg-hover: var(--_bg);
    --_bg-active: var(--_bg);
    --_border: var(--ads-color-border);
    --_border-hover: var(--ads-color-primary-text-hover);
    --_border-active: var(--ads-color-primary-text-active);

    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--ads-control-gap);
    height: var(--ads-control-height);
    padding: 0 var(--ads-control-padding-inline);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
    border: var(--ads-border-width) solid var(--_border);
    border-radius: var(--ads-radius-md);
    background: var(--_bg);
    color: var(--_fg);
    cursor: pointer;
    white-space: nowrap;
    user-select: none;
    touch-action: manipulation;
    text-decoration: none;
    transition:
      color var(--ads-motion-duration) var(--ads-motion-ease),
      background var(--ads-motion-duration) var(--ads-motion-ease),
      border-color var(--ads-motion-duration) var(--ads-motion-ease),
      opacity var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-btn:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  .ads-btn-large {
    height: var(--ads-control-height-lg);
    font-size: var(--ads-font-size-lg);
  }

  .ads-btn-small {
    height: var(--ads-control-height-sm);
    padding: 0 var(--ads-control-padding-inline-sm);
    font-size: var(--ads-font-size-sm);
  }

  /* Danger palette for the interactive states; the types below decide what applies. */
  .ads-btn-danger {
    --_fg-hover: var(--ads-color-danger-text-hover);
    --_fg-active: var(--ads-color-danger-text-active);
    --_border-hover: var(--ads-color-danger-text-hover);
    --_border-active: var(--ads-color-danger-text-active);
  }

  /* default keeps the base variables. */

  .ads-btn-primary {
    --_fg: var(--ads-color-text-inverse);
    --_fg-hover: var(--ads-color-text-inverse);
    --_fg-active: var(--ads-color-text-inverse);
    --_bg: var(--ads-color-primary-solid);
    --_bg-hover: var(--ads-color-primary-solid-hover);
    --_bg-active: var(--ads-color-primary-solid-active);
    --_border: transparent;
    --_border-hover: transparent;
    --_border-active: transparent;
  }

  .ads-btn-dashed {
    border-style: dashed;
  }

  /* A text button keeps its text color on hover and pressed and only gets a background. */
  .ads-btn-text {
    --_fg-hover: var(--ads-color-text);
    --_fg-active: var(--ads-color-text);
    --_bg: transparent;
    --_bg-hover: var(--ads-button-text-hover-bg);
    --_bg-active: var(--ads-button-text-active-bg);
    --_border: transparent;
    --_border-hover: transparent;
    --_border-active: transparent;
  }

  .ads-btn-link {
    --_fg: var(--ads-color-link);
    --_fg-hover: var(--ads-color-link-hover);
    --_fg-active: var(--ads-color-link-active);
    --_bg: transparent;
    --_border: transparent;
    --_border-hover: transparent;
    --_border-active: transparent;
  }

  .ads-btn-danger.ads-btn-default,
  .ads-btn-danger.ads-btn-dashed,
  .ads-btn-danger.ads-btn-text,
  .ads-btn-danger.ads-btn-link {
    --_fg: var(--ads-color-danger-text);
  }

  /* More specific than the text and link rules above, so a danger one keeps its danger states. */
  .ads-btn-danger.ads-btn-text,
  .ads-btn-danger.ads-btn-link {
    --_fg-hover: var(--ads-color-danger-text-hover);
    --_fg-active: var(--ads-color-danger-text-active);
  }

  .ads-btn-danger.ads-btn-primary {
    --_bg: var(--ads-color-danger-solid);
    --_bg-hover: var(--ads-color-danger-solid-hover);
    --_bg-active: var(--ads-color-danger-solid-active);
  }

  /* Ghost: transparent surface; the text and border keep the button's own colours. */
  .ads-btn-ghost.ads-btn-default,
  .ads-btn-ghost.ads-btn-dashed,
  .ads-btn-ghost.ads-btn-primary {
    --_bg: transparent;
    --_bg-hover: transparent;
    --_bg-active: transparent;
  }

  .ads-btn-ghost.ads-btn-primary {
    --_fg: var(--ads-color-primary-text);
    --_fg-hover: var(--ads-color-primary-text-hover);
    --_fg-active: var(--ads-color-primary-text-active);
    --_border: var(--ads-color-primary-text);
    --_border-hover: var(--ads-color-primary-text-hover);
    --_border-active: var(--ads-color-primary-text-active);
  }

  .ads-btn-ghost.ads-btn-primary.ads-btn-danger {
    --_fg: var(--ads-color-danger-text);
    --_fg-hover: var(--ads-color-danger-text-hover);
    --_fg-active: var(--ads-color-danger-text-active);
    --_border: var(--ads-color-danger-text);
    --_border-hover: var(--ads-color-danger-text-hover);
    --_border-active: var(--ads-color-danger-text-active);
  }

  .ads-btn:not(.ads-btn-disabled):not(.ads-btn-loading):is(:hover, :focus-visible) {
    color: var(--_fg-hover);
    background: var(--_bg-hover);
    border-color: var(--_border-hover);
  }

  .ads-btn:not(.ads-btn-disabled):not(.ads-btn-loading):active {
    color: var(--_fg-active);
    background: var(--_bg-active);
    border-color: var(--_border-active);
  }

  /* In a compact block the corners and the overlap come from the block; a circle stays a circle. */
  .ads-btn-compact {
    margin-inline-end: var(--ads-compact-mi, 0px);
    margin-block-end: var(--ads-compact-mb, 0px);
    border-start-start-radius: var(--ads-compact-ss, var(--ads-radius-md));
    border-start-end-radius: var(--ads-compact-se, var(--ads-radius-md));
    border-end-start-radius: var(--ads-compact-es, var(--ads-radius-md));
    border-end-end-radius: var(--ads-compact-ee, var(--ads-radius-md));
  }

  /* The border of the button in use lies over its neighbors' (C4). */
  .ads-btn-compact:hover {
    position: relative;
    z-index: 2;
  }

  .ads-btn-compact:focus {
    position: relative;
    z-index: 3;
  }

  .ads-btn-circle {
    min-width: var(--ads-control-height);
    padding: 0;
    border-radius: 50%;
  }

  .ads-btn-circle.ads-btn-large {
    min-width: var(--ads-control-height-lg);
  }

  .ads-btn-circle.ads-btn-small {
    min-width: var(--ads-control-height-sm);
  }

  .ads-btn-round {
    border-radius: var(--ads-control-height);
  }

  .ads-btn-compact.ads-btn-round {
    border-start-start-radius: var(--ads-compact-ss, var(--ads-control-height));
    border-start-end-radius: var(--ads-compact-se, var(--ads-control-height));
    border-end-start-radius: var(--ads-compact-es, var(--ads-control-height));
    border-end-end-radius: var(--ads-compact-ee, var(--ads-control-height));
  }

  /* Two solid buttons side by side stay told apart by a line between them (C11). */
  .ads-btn-compact.ads-btn-primary:not(.ads-btn-compact-vertical)
    + :global(.ads-btn-compact.ads-btn-primary:not(.ads-btn-ghost):not(:disabled)) {
    border-inline-start-color: var(--ads-space-compact-divider);
  }

  .ads-btn-compact-vertical.ads-btn-primary
    + :global(.ads-btn-compact-vertical.ads-btn-primary:not(.ads-btn-ghost):not(:disabled)) {
    border-block-start-color: var(--ads-space-compact-divider);
  }

  .ads-btn-block {
    display: flex;
    width: 100%;
  }

  .ads-btn-disabled,
  .ads-btn:disabled {
    cursor: not-allowed;
    color: var(--ads-color-text-disabled);
    border-color: var(--ads-color-border);
    background: var(--ads-color-bg-container-disabled);
    box-shadow: none;
  }

  .ads-btn-disabled.ads-btn-text,
  .ads-btn-disabled.ads-btn-link {
    background: transparent;
    border-color: transparent;
  }

  /* Loading is not disabled: the button is only dimmed. With `disabled` as well, the disabled look above is all it gets. */
  .ads-btn-loading:not(.ads-btn-disabled) {
    cursor: default;
    opacity: var(--ads-button-loading-opacity);
  }

  /* The button keeps focus while loading and the dimming reaches its ring too: the darker color keeps 3:1 on the page. */
  .ads-btn-loading:not(.ads-btn-disabled):focus-visible {
    outline-color: var(--ads-color-primary-text-active);
  }

  .ads-btn-loading-icon {
    display: inline-block;
    width: var(--ads-button-loading-size);
    height: var(--ads-button-loading-size);
    border: var(--ads-button-loading-border-width) solid currentColor;
    border-top-color: transparent;
    border-radius: 50%;
    animation: ads-btn-spin var(--ads-motion-duration-spinner) linear infinite;
  }

  @keyframes ads-btn-spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* Forced colors replace the colors of the theme; dimming them would only take contrast away. */
  @media (forced-colors: active) {
    .ads-btn-loading:not(.ads-btn-disabled) {
      opacity: 1;
    }
  }

  /* Honour the OS "reduce motion" setting: no colour transitions, a slower spinner. */
  @media (prefers-reduced-motion: reduce) {
    .ads-btn {
      transition: none;
    }

    .ads-btn-loading-icon {
      animation-duration: var(--ads-motion-duration-spinner-reduced);
    }
  }
</style>
