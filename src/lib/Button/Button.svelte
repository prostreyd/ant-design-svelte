<script lang="ts">
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { fromList, pick } from '../internal/config/merge.js';
  import type { ButtonColor, ButtonGlobalConfig, ButtonProps, ButtonType, ButtonVariant } from './types.js';
  import { getCompact } from '../internal/compact/context.js';
  import { isProduction } from '../internal/env.js';
  import { resolveOption } from '../internal/options.js';
  import { PRESET_COLORS, presetColor } from '../internal/presetColors.js';
  import { classList, styleText } from '../internal/semantic.js';

  let {
    type: typeOwn = undefined,
    color: colorOwn = undefined,
    variant: variantOwn = undefined,
    size = undefined,
    shape: shapeOwn = undefined,
    disabled: disabledProp = undefined,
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
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass,
    style: ownStyle = undefined,
    tabindex = undefined,
    'aria-busy': ariaBusy = undefined,
    'aria-disabled': ariaDisabled = undefined,
    ...rest
  }: ButtonProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The look of the `button` key of the providers above joins the button's own (ConfigProvider, Q10, C13).
  const look = $derived(config.current.components.button as (PresetLook & ButtonGlobalConfig) | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const type = $derived(pick(typeOwn, undefined, 'default'));
  const shape = $derived(pick(shapeOwn, look?.shape as typeof shapeOwn, 'default'));
  const classNames = $derived(joinClassNames(look?.classNames, ownClassNames));
  const styles = $derived(joinStyles(look?.styles, ownStyles));
  const customClass = $derived(joinClass(look?.class, ownClass));
  const customStyle = $derived(joinStyle(look?.style, ownStyle));
  const disabled = $derived(pick(disabledProp, config.current.componentDisabled, false));

  const BUTTON_TYPES = ['primary', 'default', 'dashed', 'text', 'link'] as const;
  const BUTTON_COLORS = ['default', 'primary', 'danger', ...PRESET_COLORS] as const;
  const BUTTON_VARIANTS = ['outlined', 'dashed', 'solid', 'filled', 'text', 'link'] as const;
  const BUTTON_SIZES = ['large', 'medium', 'middle', 'small'] as const;
  const BUTTON_SHAPES = ['default', 'circle', 'round'] as const;
  const BUTTON_HTML_TYPES = ['button', 'submit', 'reset'] as const;
  const BUTTON_ICON_PLACEMENTS = ['start', 'end'] as const;

  /** What a `type` stands for (B6). */
  const TYPE_LOOK: Record<ButtonType, { color: ButtonColor; variant: ButtonVariant }> = {
    default: { color: 'default', variant: 'outlined' },
    primary: { color: 'primary', variant: 'solid' },
    dashed: { color: 'default', variant: 'dashed' },
    text: { color: 'default', variant: 'text' },
    link: { color: 'primary', variant: 'link' }
  };

  // In a compact block (specs/space.md): joined with its neighbors, and of the size of the block unless it names one.
  const compact = getCompact();

  // One derived object, so every option is validated on each render, whichever element is used.
  // Values outside the contract throw in development and fall back to the default in production.
  const resolved = $derived({
    type: resolveOption('Button', 'type', type, BUTTON_TYPES, 'default'),
    size: resolveOption('Button', 'size', size ?? compact?.size ?? fromList(config.current.componentSize, BUTTON_SIZES) ?? 'medium', BUTTON_SIZES, 'medium'),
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

  // The color and the variant are settled one by one (B7, B8): the prop, then `danger` for the color, then `type`, then the
  // providers above. An unknown value counts as not given in production.
  const named = $derived(typeOwn === undefined ? undefined : TYPE_LOOK[resolved.type]);
  const variant = $derived(knownVariant(variantOwn) ?? named?.variant ?? knownVariant(look?.variant) ?? 'outlined');
  const color = $derived(
    knownColor(colorOwn) ??
      (danger ? 'danger' : undefined) ??
      named?.color ??
      knownColor(look?.color) ??
      // A solid button that nobody gave a color is the main action.
      (variant === 'solid' ? 'primary' : 'default')
  );

  function knownVariant(value: ButtonVariant | undefined): ButtonVariant | undefined {
    return value === undefined ? undefined : resolveOption<ButtonVariant | ''>('Button', 'variant', value, BUTTON_VARIANTS, '') || undefined;
  }

  function knownColor(value: ButtonColor | undefined): ButtonColor | undefined {
    return value === undefined ? undefined : resolveOption<ButtonColor | ''>('Button', 'color', value, BUTTON_COLORS, '') || undefined;
  }

  // The palette of a preset comes from its tokens; the three main colors have theirs in the styles below.
  const PALETTE = ['solid', 'solid-hover', 'solid-active', 'solid-color', 'text', 'text-hover', 'text-active', 'bg', 'bg-hover', 'bg-active'];
  const presetStyle = $derived.by(() => {
    const preset = presetColor(color);
    return preset === null ? undefined : PALETTE.map((part) => `--_${part}: var(--ads-button-${preset}-${part})`).join('; ');
  });

  let element: HTMLElement | undefined = $state();
  let delayedLoading = $state(false);

  /** The object form of `loading`, or `null`. */
  const loadingConfig = $derived(typeof loading === 'object' ? loading : null);
  const loadingIcon = $derived(loadingConfig?.icon ?? look?.loadingIcon);

  const loadingDelay = $derived.by(() => {
    const delay = loadingConfig?.delay ?? 0;
    if (!Number.isFinite(delay) || delay < 0) {
      if (!isProduction()) {
        throw new RangeError('Button loading.delay must be a non-negative finite number.');
      }
      // Production fallback: the caller asked for loading, so show it immediately.
      return 0;
    }
    return delay;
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

  const isLoading = $derived(loadingConfig ? loadingDelay === 0 || delayedLoading : Boolean(loading));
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
    const list: string[] = ['ads-btn', `ads-btn-${resolved.type}`, `ads-btn-variant-${variant}`, `ads-btn-color-${color}`, `ads-btn-${sizeClass}`];
    if (resolved.shape !== 'default') list.push(`ads-btn-${resolved.shape}`);
    if (danger) list.push('ads-btn-danger');
    if (ghost) list.push('ads-btn-ghost');
    if (block) list.push('ads-btn-block');
    if (isLoading) list.push('ads-btn-loading');
    // The disabled look belongs to `disabled` alone: a loading button keeps the colors of its type.
    if (disabled) list.push('ads-btn-disabled');
    if (compact) list.push('ads-btn-compact');
    if (compact?.vertical) list.push('ads-btn-compact-vertical');
    return classList(...list, customClass, classNames?.root);
  });
  const rootStyle = $derived(styleText(presetStyle, customStyle, styles?.root));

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

  /** Moves focus to the button or the link. */
  export function focus(options?: FocusOptions): void {
    element?.focus(options);
  }

  /** Removes focus from the button or the link. */
  export function blur(): void {
    element?.blur();
  }
</script>

{#snippet spinner()}
  <span
    class={classList('ads-btn-loading-icon', loadingIcon && 'ads-btn-loading-custom', classNames?.loadingIcon)}
    style={styleText(styles?.loadingIcon)}
    aria-hidden="true">{@render loadingIcon?.()}</span>
{/snippet}

<!-- The spinner lies over the icon, which keeps its room: the button does not change its width when it starts to load. -->
{#snippet mark()}
  {#if icon}
    <span class={classList('ads-btn-icon', classNames?.icon)} style={styleText(styles?.icon)} aria-hidden="true"
      >{@render icon()}{#if isLoading}{@render spinner()}{/if}</span>
  {:else if isLoading}
    <span class="ads-btn-loading-place" aria-hidden="true">{@render spinner()}</span>
  {/if}
{/snippet}

{#snippet inside()}
  {#if resolved.iconPlacement === 'start'}{@render mark()}{/if}
  {#if children}
    <span class={classList('ads-btn-content', classNames?.content)} style={styleText(styles?.content)}>{@render children()}</span>
  {/if}
  {#if resolved.iconPlacement === 'end'}{@render mark()}{/if}
{/snippet}

{#if href !== undefined}
  <a
    {...rest}
    bind:this={element}
    style={rootStyle}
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
    {@render inside()}
  </a>
{:else}
  <button
    {...rest}
    bind:this={element}
    style={rootStyle}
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
    {@render inside()}
  </button>
{/if}

<style>
  /*
   * A color sets its palette: the solid fill and the text on it, the text without such a fill, the light fills. A variant
   * picks from the palette what it paints (`--_fg`, `--_bg`, `--_border`), and the hover and active rules read that. The
   * palette of a preset stands in the style of the element (its tokens carry the name of the preset).
   */
  /*
   * Old Safari gives a button a margin of its own, which would spread the controls of a `Space` and pull a compact block apart.
   * Without specificity, so that a margin from a class or a selector of the application still wins.
   */
  :where(.ads-btn) {
    margin: 0;
  }

  .ads-btn {
    /* The palette of the default color. */
    --_solid: var(--ads-button-default-solid);
    --_solid-hover: var(--ads-button-default-solid-hover);
    --_solid-active: var(--ads-button-default-solid-active);
    --_solid-color: var(--ads-button-default-solid-color);
    --_text: var(--ads-color-text);
    --_text-hover: var(--ads-color-primary-text-hover);
    --_text-active: var(--ads-color-primary-text-active);
    --_bg-color: var(--_text);
    --_bg: var(--ads-button-default-bg);
    --_bg-hover: var(--ads-button-default-bg-hover);
    --_bg-active: var(--ads-button-default-bg-active);

    /* What is painted: a button with a border. */
    --_fg: var(--_text);
    --_fg-hover: var(--_text-hover);
    --_fg-active: var(--_text-active);
    --_fill: var(--ads-color-bg-container);
    --_fill-hover: var(--_fill);
    --_fill-active: var(--_fill);
    --_border: var(--_text);
    --_border-hover: var(--_text-hover);
    --_border-active: var(--_text-active);

    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--ads-control-gap);
    box-sizing: border-box;
    max-width: 100%;
    height: var(--ads-control-height);
    padding: 0 var(--ads-control-padding-inline);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
    border: var(--ads-border-width) solid var(--_border);
    border-radius: var(--ads-radius-md);
    background: var(--_fill);
    /* `--ads-button-color` and its two states are the text color of the application (B12). */
    color: var(--ads-button-color, var(--_fg));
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

  /* A text with no room is cut inside the button. */
  .ads-btn-content {
    /* Room for the edge of the last letter, which takes no place. */
    margin-inline: -2px;
    padding-inline: 2px;
    min-width: 0;
    /* Only the width: a Badge over the text is not cut. A browser without `clip` shows the text whole. */
    overflow-x: clip;
    text-overflow: ellipsis;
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

  .ads-btn-color-primary {
    --_solid: var(--ads-color-primary-solid);
    --_solid-hover: var(--ads-color-primary-solid-hover);
    --_solid-active: var(--ads-color-primary-solid-active);
    --_solid-color: var(--ads-color-text-inverse);
    --_text: var(--ads-color-primary-text);
    --_bg-color: var(--ads-button-primary-bg-color);
    --_bg: var(--ads-button-primary-bg);
    --_bg-hover: var(--ads-button-primary-bg-hover);
    --_bg-active: var(--ads-button-primary-bg-active);
  }

  .ads-btn-color-danger {
    --_solid: var(--ads-color-danger-solid);
    --_solid-hover: var(--ads-color-danger-solid-hover);
    --_solid-active: var(--ads-color-danger-solid-active);
    --_solid-color: var(--ads-color-text-inverse);
    --_text: var(--ads-color-danger-text);
    --_text-hover: var(--ads-color-danger-text-hover);
    --_text-active: var(--ads-color-danger-text-active);
    --_bg-color: var(--ads-button-danger-bg-color);
    --_bg: var(--ads-button-danger-bg);
    --_bg-hover: var(--ads-button-danger-bg-hover);
    --_bg-active: var(--ads-button-danger-bg-active);
  }

  /* The border of a default button is gray, not of the color of its text. */
  .ads-btn-color-default {
    --_border: var(--ads-color-border);
  }

  .ads-btn-variant-dashed {
    border-style: dashed;
  }

  .ads-btn-variant-solid {
    --_fg: var(--_solid-color);
    --_fg-hover: var(--_solid-color);
    --_fg-active: var(--_solid-color);
    --_fill: var(--_solid);
    --_fill-hover: var(--_solid-hover);
    --_fill-active: var(--_solid-active);
  }

  .ads-btn-variant-filled {
    --_fg: var(--_bg-color);
    --_fg-hover: var(--_bg-color);
    --_fg-active: var(--_bg-color);
    --_fill: var(--_bg);
    --_fill-hover: var(--_bg-hover);
    --_fill-active: var(--_bg-active);
  }

  .ads-btn-variant-text {
    --_fill: transparent;
    --_fill-hover: var(--_bg);
    --_fill-active: var(--_bg-active);
  }

  .ads-btn-variant-link {
    --_fill: transparent;
  }

  .ads-btn-variant-solid,
  .ads-btn-variant-filled,
  .ads-btn-variant-text,
  .ads-btn-variant-link {
    --_border: transparent;
    --_border-hover: transparent;
    --_border-active: transparent;
  }

  /* A default text button keeps its text color on hover and pressed and only gets a background. */
  .ads-btn-color-default.ads-btn-variant-text {
    --_fg-hover: var(--_text);
    --_fg-active: var(--_text);
    --_fill-hover: var(--ads-button-text-hover-bg);
    --_fill-active: var(--ads-button-text-active-bg);
  }

  .ads-btn-color-primary.ads-btn-variant-link {
    --_fg: var(--ads-color-link);
    --_fg-hover: var(--ads-color-link-hover);
    --_fg-active: var(--ads-color-link-active);
  }

  /* Ghost: transparent surface; the text and border keep the button's own colours. */
  .ads-btn-ghost.ads-btn-variant-outlined,
  .ads-btn-ghost.ads-btn-variant-dashed,
  .ads-btn-ghost.ads-btn-variant-solid {
    --_fill: transparent;
    --_fill-hover: transparent;
    --_fill-active: transparent;
  }

  .ads-btn-ghost.ads-btn-variant-solid {
    --_fg: var(--_text);
    --_fg-hover: var(--_text-hover);
    --_fg-active: var(--_text-active);
    --_border: var(--_text);
    --_border-hover: var(--_text-hover);
    --_border-active: var(--_text-active);
  }

  .ads-btn:not(.ads-btn-disabled):not(.ads-btn-loading):hover {
    color: var(--ads-button-color-hover, var(--ads-button-color, var(--_fg-hover)));
    background: var(--_fill-hover);
    border-color: var(--_border-hover);
  }

  .ads-btn:not(.ads-btn-disabled):not(.ads-btn-loading):active {
    color: var(--ads-button-color-active, var(--ads-button-color, var(--_fg-active)));
    background: var(--_fill-active);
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
  .ads-btn-compact.ads-btn-variant-solid:not(.ads-btn-compact-vertical)
    + :global(.ads-btn-compact.ads-btn-variant-solid:not(.ads-btn-ghost):not(:disabled)) {
    border-inline-start-color: var(--ads-space-compact-divider);
  }

  .ads-btn-compact-vertical.ads-btn-variant-solid
    + :global(.ads-btn-compact-vertical.ads-btn-variant-solid:not(.ads-btn-ghost):not(:disabled)) {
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

  .ads-btn-disabled.ads-btn-variant-filled {
    border-color: transparent;
  }

  .ads-btn-disabled.ads-btn-variant-text,
  .ads-btn-disabled.ads-btn-variant-link {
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

  /* The icon gives its place to the spinner and keeps its room; an icon that draws nothing leaves room for the spinner. */
  .ads-btn-loading .ads-btn-icon {
    position: relative;
    /* Less than any real icon, or the button would grow. */
    min-width: 10px;
    visibility: hidden;
  }

  .ads-btn-loading-icon {
    visibility: visible;
  }

  /*
   * The place of a spinner with no icon under it. It holds a line of text of no width: the button stands in a line of the page
   * by its first part, and would move down when that part became a ring.
   */
  .ads-btn-loading-place {
    position: relative;
    flex: none;
    min-width: var(--ads-button-loading-size);
  }

  .ads-btn-loading-place::before {
    content: '\200b';
  }

  .ads-btn-loading-icon:not(.ads-btn-loading-custom) {
    display: inline-block;
    box-sizing: border-box;
    width: var(--ads-button-loading-size);
    height: var(--ads-button-loading-size);
    border: var(--ads-button-loading-border-width) solid currentColor;
    border-top-color: transparent;
    border-radius: 50%;
    animation: ads-btn-spin var(--ads-motion-duration-spinner) linear infinite;
  }

  /* Centered in its place, whatever the size of the icon under it. */
  .ads-btn-loading-icon:not(.ads-btn-loading-custom) {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: calc(var(--ads-button-loading-size) / -2) 0 0 calc(var(--ads-button-loading-size) / -2);
  }

  .ads-btn-icon > .ads-btn-loading-custom {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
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

    /* The system would paint the open side of the ring too, and the turning could not be seen. */
    .ads-btn-loading-icon:not(.ads-btn-loading-custom) {
      forced-color-adjust: none;
      border-color: ButtonText;
      border-top-color: transparent;
    }

    /* A link has no disabled color of the system, as a native button has. */
    .ads-btn-disabled {
      color: GrayText;
      border-color: GrayText;
    }
  }

  /* Honour the OS "reduce motion" setting: no colour transitions, a slower spinner. */
  @media (prefers-reduced-motion: reduce) {
    .ads-btn {
      transition: none;
    }

    .ads-btn-loading-icon:not(.ads-btn-loading-custom) {
      animation-duration: var(--ads-motion-duration-spinner-reduced);
    }
  }
</style>
