<script lang="ts">
  import type { Component } from 'svelte';
  import CheckCircleFilled from '../Icon/icons/CheckCircleFilled.svelte';
  import CloseCircleFilled from '../Icon/icons/CloseCircleFilled.svelte';
  import CloseOutlined from '../Icon/icons/CloseOutlined.svelte';
  import ExclamationCircleFilled from '../Icon/icons/ExclamationCircleFilled.svelte';
  import InfoCircleFilled from '../Icon/icons/InfoCircleFilled.svelte';
  import type { NamedIconProps } from '../Icon/types.js';
  import { motionAllowed, motionTiming } from '../internal/anim/motion.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { localeSection } from '../internal/config/locale.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { pick } from '../internal/config/merge.js';
  import { isProduction } from '../internal/env.js';
  import { classList, styleText } from '../internal/semantic.js';
  import type { AlertClosable, AlertContent, AlertGlobalConfig, AlertProps, AlertType, AlertVariant } from './types.js';

  const TYPES: readonly AlertType[] = ['success', 'info', 'warning', 'error'];
  const VARIANTS: readonly AlertVariant[] = ['outlined', 'filled'];
  const ICONS: Record<AlertType, Component<NamedIconProps>> = {
    success: CheckCircleFilled,
    info: InfoCircleFilled,
    warning: ExclamationCircleFilled,
    error: CloseCircleFilled
  };
  const WORDS: Record<AlertType, string> = { success: 'Success', info: 'Info', warning: 'Warning', error: 'Error' };

  let {
    type: typeOwn = undefined,
    title = undefined,
    description = undefined,
    showIcon = undefined,
    icon = undefined,
    action = undefined,
    banner = false,
    variant: variantOwn = undefined,
    closable: closableOwn = undefined,
    onclose = undefined,
    onafterclose = undefined,
    labels = undefined,
    role = undefined,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    ...rest
  }: AlertProps = $props();

  // The settings of the providers above (ConfigProvider): the texts of the language and the `alert` key.
  const config = readConfig();
  const lang = $derived(localeSection(config.current.locale, 'alert'));
  const preset = $derived(
    config.current.components.alert as (PresetLook & AlertGlobalConfig & Pick<AlertProps, 'variant' | 'closable'>) | undefined
  );
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  /** A value of the list; a wrong one throws outside production and is `fallback` in it. */
  function known<T extends string>(name: string, value: T, list: readonly T[], fallback: T): T {
    if (list.includes(value)) return value;
    if (!isProduction()) throw new Error(`Alert: ${name} must be one of ${list.join(', ')}; received ${String(value)}.`);
    return fallback;
  }

  const defaultType = $derived<AlertType>(banner ? 'warning' : 'info');
  const type = $derived(known('type', typeOwn ?? defaultType, TYPES, defaultType));
  const variant = $derived(known('variant', pick(variantOwn, preset?.variant, 'outlined'), VARIANTS, 'outlined'));

  /** `0` is a text; an empty one is not. */
  const filled = (content: AlertContent | null | undefined): content is AlertContent =>
    content !== undefined && content !== null && content !== '';

  /** Text in place of a drawing: it stands on the baseline of the title, a drawing is centered on the line. */
  const isText = (content: AlertContent | null | undefined): boolean => filled(content) && typeof content !== 'function';

  const iconShown = $derived(showIcon ?? banner);
  const iconContent = $derived(filled(icon) ? icon : preset?.[`${type}Icon`]);
  const TypeIcon = $derived(ICONS[type]);
  const word = $derived(labels?.[type] ?? lang?.[type] ?? WORDS[type]);

  // The close button: the object of the owner over the one of the provider, over its `closeIcon`, over the cross.
  const closable = $derived(pick(closableOwn, preset?.closable, false));
  const closeShown = $derived(closable !== false && closable !== null);
  const objectOf = (value: boolean | AlertClosable | null | undefined): AlertClosable =>
    typeof value === 'object' && value !== null ? value : {};
  const closeOwn = $derived(objectOf(closableOwn));
  const closePreset = $derived(objectOf(preset?.closable));
  const closeIcon = $derived([closeOwn.closeIcon, closePreset.closeIcon, preset?.closeIcon].find(filled));
  const closeDisabled = $derived((closeOwn.disabled ?? closePreset.disabled) === true);
  // A text in place of the cross names the button by itself (WCAG 2.5.3); a snippet cannot be read, so it needs a name.
  const closeName = $derived.by((): string | undefined => {
    if (closeOwn['aria-label'] !== undefined) return closeOwn['aria-label'];
    if (filled(closeOwn.closeIcon) && typeof closeOwn.closeIcon !== 'function') return undefined;
    if (closePreset['aria-label'] !== undefined) return closePreset['aria-label'];
    if (closeIcon !== undefined && typeof closeIcon !== 'function') return undefined;
    return lang?.close ?? 'Close';
  });

  let root = $state<HTMLElement | null>(null);
  // Removed by its own close button; the owner who wants it back renders a new one.
  let closed = $state(false);
  let leaving = false;
  let mounted = true;
  $effect(() => () => {
    mounted = false;
  });

  async function handleClose(event: MouseEvent): Promise<void> {
    // A click sent by a script reaches a disabled button in some engines; a second press lands on an alert that is leaving.
    if (closeDisabled || leaving) return;
    onclose?.(event);
    if (event.defaultPrevented) return;
    leaving = true;
    await leave(root as HTMLElement);
    // The owner removed it meanwhile: nothing is left to close.
    if (!mounted) return;
    closed = true;
    onafterclose?.();
  }

  /** The box folds up and fades, so that what stands under it slides into its place. */
  async function leave(element: HTMLElement): Promise<void> {
    if (!motionAllowed()) return;
    const style = getComputedStyle(element);
    // An engine never draws a border thinner than 1 px, so the two of them stay to the end; the margin takes them back.
    const borders = parseFloat(style.borderBlockStartWidth) + parseFloat(style.borderBlockEndWidth) || 0;
    const zero = {
      height: '0px',
      minHeight: '0px',
      paddingBlock: '0px',
      marginBlock: `0px ${-borders}px`,
      opacity: 0
    };
    const full = {
      height: `${element.offsetHeight}px`,
      minHeight: style.minHeight,
      paddingBlock: `${style.paddingBlockStart} ${style.paddingBlockEnd}`,
      marginBlock: `${style.marginBlockStart} ${style.marginBlockEnd}`,
      opacity: style.opacity
    };
    element.style.overflow = 'hidden';
    const fold = element.animate([full, zero], motionTiming(element, '--ads-motion-duration-slow', { fill: 'forwards' }));
    // A cancelled animation rejects; the alert has to go either way.
    await fold.finished.catch(() => undefined);
  }

  const large = $derived(filled(description));
</script>

{#snippet draw(content: AlertContent)}{#if typeof content === 'function'}{@render content()}{:else}{content}{/if}{/snippet}

{#if !closed}
  <div
    bind:this={root}
    {...rest}
    role={role ?? (type === 'error' || type === 'warning' ? 'alert' : 'status')}
    class={classList(
      'ads-alert',
      `ads-alert-${type}`,
      `ads-alert-${variant}`,
      large && 'ads-alert-with-description',
      banner && 'ads-alert-banner',
      customClass,
      classNames?.root
    )}
    style={styleText(customStyle, styles?.root)}
  >
    {#if iconShown}
      <span class={classList('ads-alert-icon', isText(iconContent) && 'ads-alert-text', classNames?.icon)} style={styleText(styles?.icon)} aria-hidden="true">
        {#if filled(iconContent)}{@render draw(iconContent)}{:else}<TypeIcon label="" />{/if}
      </span>
    {/if}
    <div class={classList('ads-alert-section', classNames?.section)} style={styleText(styles?.section)}>
      {#if word}<span class="ads-alert-word">{`${word}: `}</span>{/if}
      {#if filled(title)}
        <div class={classList('ads-alert-title', classNames?.title)} style={styleText(styles?.title)}>{@render draw(title)}</div>
      {/if}
      {#if filled(description)}
        <div class={classList('ads-alert-description', classNames?.description)} style={styleText(styles?.description)}>
          {@render draw(description)}
        </div>
      {/if}
    </div>
    {#if filled(action)}
      <div class={classList('ads-alert-actions', classNames?.actions)} style={styleText(styles?.actions)}>{@render draw(action)}</div>
    {/if}
    {#if closeShown}
      <button
        type="button"
        class={classList('ads-alert-close', isText(closeIcon) && 'ads-alert-text', classNames?.close)}
        style={styleText(styles?.close)}
        aria-label={closeName}
        disabled={closeDisabled}
        onclick={handleClose}
      >
        {#if closeIcon !== undefined}{@render draw(closeIcon)}{:else}<CloseOutlined label="" />{/if}
      </button>
    {/if}
  </div>
{/if}

<style>
  /*
   * The parts share the baseline of the first line, so the icon, the actions and the cross stand on the line of the title
   * whatever its height, and stay there when the title wraps (specs/alert.md, Q4). The icon and the close button have no
   * text: a zero-width character gives them the line.
   */
  .ads-alert {
    --_title-size: var(--ads-font-size);

    position: relative;
    display: flex;
    align-items: baseline;
    box-sizing: border-box;
    padding: var(--ads-alert-padding);
    border: var(--ads-border-width) solid var(--_border);
    border-radius: var(--ads-alert-radius);
    background: var(--_bg);
    color: var(--ads-alert-text-color);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
    overflow-wrap: break-word;
  }

  .ads-alert-success {
    --_bg: var(--ads-alert-success-bg);
    --_border: var(--ads-alert-success-border);
    --_icon: var(--ads-alert-success-icon);
  }

  .ads-alert-info {
    --_bg: var(--ads-alert-info-bg);
    --_border: var(--ads-alert-info-border);
    --_icon: var(--ads-alert-info-icon);
  }

  .ads-alert-warning {
    --_bg: var(--ads-alert-warning-bg);
    --_border: var(--ads-alert-warning-border);
    --_icon: var(--ads-alert-warning-icon);
  }

  .ads-alert-error {
    --_bg: var(--ads-alert-error-bg);
    --_border: var(--ads-alert-error-border);
    --_icon: var(--ads-alert-error-icon);
  }

  .ads-alert-filled {
    border-color: transparent;
  }

  .ads-alert-with-description {
    --_title-size: var(--ads-alert-title-size);

    padding: var(--ads-alert-with-description-padding);
  }

  .ads-alert-banner {
    border: 0;
    border-radius: 0;
  }

  .ads-alert-icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    /* For a text in place of a drawing. */
    max-width: 50%;
    margin-inline-end: var(--ads-alert-icon-gap);
    color: var(--_icon);
    font-size: var(--ads-alert-icon-size);
  }

  .ads-alert-with-description .ads-alert-icon {
    margin-inline-end: var(--ads-alert-with-description-icon-gap);
    font-size: var(--ads-alert-with-description-icon-size);
  }

  /* A text in these parts: a long word breaks instead of leaving the part (`anywhere` also lets a flex item shrink). */
  .ads-alert-icon,
  .ads-alert-actions,
  .ads-alert-close {
    overflow-wrap: anywhere;
  }

  .ads-alert-icon::before,
  .ads-alert-close::before {
    content: '\200b';
    width: 0;
    font-size: var(--_title-size);
  }

  .ads-alert-section {
    flex: 1 1 0;
    min-width: 0;
  }

  /* The type, for a screen reader only. */
  .ads-alert-word {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  .ads-alert-title {
    font-size: var(--_title-size);
  }

  .ads-alert-title:not(:last-child) {
    margin-block-end: var(--ads-alert-title-gap);
  }

  /* At most half of the width, so the text keeps its room on a phone; the buttons wrap. */
  .ads-alert-actions {
    display: flex;
    flex: 0 1 auto;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: flex-end;
    gap: 8px;
    box-sizing: border-box;
    min-width: 0;
    max-width: 50%;
    margin-inline-start: var(--ads-alert-actions-gap);
  }

  .ads-alert-close {
    position: relative;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    max-width: 50%;
    margin: 0;
    margin-inline-start: var(--ads-alert-actions-gap);
    padding: 0;
    border: 0;
    border-radius: var(--ads-radius-sm);
    background: none;
    color: var(--ads-alert-close-color);
    font: inherit;
    font-size: var(--ads-alert-close-size);
    cursor: pointer;
    transition: color var(--ads-motion-duration);
  }

  /* Of several lines the first one is beside the title. */
  .ads-alert-text {
    align-items: baseline;
  }

  /* The cross is 12 px; the press lands on a box of at least 24 px around it (WCAG 2.5.8). */
  .ads-alert-close::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: max(24px, 100%);
    height: max(24px, 100%);
    transform: translate(-50%, -50%);
  }

  @media (hover: hover) {
    .ads-alert-close:hover:not(:disabled) {
      color: var(--ads-alert-close-color-hover);
    }
  }

  .ads-alert-close:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  .ads-alert-close:disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  /* The color of the box is gone: a border shows where every form of it ends. */
  @media (forced-colors: active) {
    .ads-alert,
    .ads-alert-banner {
      border: var(--ads-border-width) solid CanvasText;
    }

    .ads-alert-icon {
      color: CanvasText;
    }

    .ads-alert-close {
      color: ButtonText;
    }

    .ads-alert-close:disabled {
      color: GrayText;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-alert-close {
      transition: none;
    }
  }
</style>
