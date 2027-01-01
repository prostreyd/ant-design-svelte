<script lang="ts">
  import { localeSection } from '../internal/config/locale.js';
  import { pick } from '../internal/config/merge.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import type { TagVariant, TagProps } from './types.js';
  import { CUSTOM_FILL_ALPHA, TAG_VARIANTS, namedColorStyle, resolveTagColor } from './colors.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { canChooseText, contrastText, contrastTextCss, parseComputedColor } from '../internal/contrast.js';
  import { isProduction } from '../internal/env.js';
  import Icon from '../internal/icons/Icon.svelte';

  let {
    color = undefined,
    variant: variantOwn = undefined,
    icon = undefined,
    closable = false,
    closeIcon: closeIconOwn = undefined,
    onclose = undefined,
    disabled = false,
    href = undefined,
    target = undefined,
    children,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    ...rest
  }: TagProps = $props();

  // The settings of the providers above (ConfigProvider).
  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'tag'));
  // The look of the `tag` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.tag as PresetLook | undefined);
  const variantProp = $derived(pick(variantOwn, preset?.variant as typeof variantOwn, 'filled'));
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const closeIcon = $derived(pick(closeIconOwn, preset?.closeIcon as typeof closeIconOwn, undefined));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  const variant = $derived.by((): TagVariant => {
    if ((TAG_VARIANTS as readonly string[]).includes(variantProp)) return variantProp;
    if (!isProduction()) {
      throw new Error(`Tag: variant must be one of ${TAG_VARIANTS.join(', ')}; received ${String(variantProp)}.`);
    }
    return 'filled';
  });

  const resolved = $derived(resolveTagColor(color));

  // The close button: shown by `closable`, or by a `closeIcon` that is `true` or a snippet; `false` and `null` hide it.
  const closableObject = $derived(typeof closable === 'object' && closable !== null ? closable : null);
  const closeShown = $derived(
    closeIcon === false || closeIcon === null ? false : closable === true || closableObject !== null || closeIcon !== undefined
  );
  const closeSnippet = $derived(closableObject?.closeIcon ?? (typeof closeIcon === 'function' ? closeIcon : undefined));
  const closeLabel = $derived(closableObject?.['aria-label'] ?? lang?.close ?? 'Close');
  const closeDisabled = $derived(disabled || closableObject?.disabled === true);

  // Removed by its own close button; the owner who wants it back renders a new one.
  let closed = $state(false);

  function handleClose(event: MouseEvent): void {
    // A click sent by a script reaches a disabled button in some engines; it closes nothing.
    if (closeDisabled) return;
    // The press belongs to the button: it does not reach a click handler of the tag.
    event.stopPropagation();
    onclose?.(event);
    if (!event.defaultPrevented) closed = true;
  }

  // A custom color can be any CSS color (`hsl()`, `oklch()`, `var(--x)`): the light fill is that color at a tenth, the
  // text on a full fill is black or white, whichever contrasts more. The browser works both out in CSS, so they follow
  // the theme. One without relative colors gets the color read back once and measured.
  const inCss = canChooseText();
  let rootElement = $state<HTMLElement | null>(null);
  let measured = $state<{ fill: string; text: string } | null>(null);
  $effect(() => {
    if (inCss || rootElement === null || resolved.kind !== 'custom') {
      measured = null;
      return;
    }
    void resolved.value;
    const rgb = parseComputedColor(getComputedStyle(rootElement).getPropertyValue('text-decoration-color'));
    measured =
      rgb === null
        ? null
        : {
            fill: `rgba(${rgb.map(Math.round).join(', ')}, ${CUSTOM_FILL_ALPHA})`,
            // A color read as three channels always has a text color.
            text: contrastText(`rgb(${rgb.join(', ')})`) as string
          };
  });

  const colorStyle = $derived.by((): string | undefined => {
    if (resolved.kind === 'named') return namedColorStyle(resolved.name);
    if (resolved.kind !== 'custom') return undefined;
    const value = resolved.value;
    return [
      `text-decoration-color: ${value}`,
      `--_color: ${value}`,
      `--_border: ${value}`,
      `--_solid-bg: ${value}`,
      `--_bg: ${inCss ? `rgb(from ${value} r g b / ${CUSTOM_FILL_ALPHA})` : (measured?.fill ?? 'transparent')}`,
      inCss ? `--_solid-color: ${contrastTextCss(value)}` : measured ? `--_solid-color: ${measured.text}` : '',
      // The measured colors come after the first paint: a fade to them would pass through a text that cannot be read.
      inCss ? '' : 'transition: none'
    ]
      .filter(Boolean)
      .join('; ');
  });

  const colored = $derived(resolved.kind === 'custom' || (resolved.kind === 'named' && resolved.name !== 'default'));
  const isLink = $derived(href !== undefined);
  // A button may not stand inside a link: a tag with both keeps a `<span>` root and puts the link around its text.
  const linkInside = $derived(isLink && closeShown);
  const rootTag = $derived(isLink && !linkInside ? 'a' : 'span');

  const rootClass = $derived(
    classList(
      'ads-tag',
      `ads-tag-${variant}`,
      resolved.kind === 'named' && `ads-tag-${resolved.name}`,
      colored && 'ads-tag-colored',
      disabled && 'ads-tag-disabled',
      customClass,
      classNames?.root
    )
  );
  const rootStyle = $derived(styleText(colorStyle, customStyle, styles?.root));
</script>

{#snippet body()}
  {#if icon}
    <span class={classList('ads-tag-icon', classNames?.icon)} style={styleText(styles?.icon)}>{@render icon()}</span>
  {/if}
  {#if children}
    <span class={classList('ads-tag-content', classNames?.content)} style={styleText(styles?.content)}>
      {@render children()}
    </span>
  {/if}
{/snippet}

{#if !closed}
  <svelte:element
    this={rootTag}
    bind:this={rootElement}
    {...rest}
    href={rootTag === 'a' && !disabled ? href : undefined}
    target={rootTag === 'a' && !disabled ? target : undefined}
    role={rootTag === 'a' && disabled ? 'link' : rest.role}
    aria-disabled={rootTag === 'a' && disabled ? 'true' : rest['aria-disabled']}
    class={rootClass}
    style={rootStyle}
  >
    {#if linkInside}
      <a
        class="ads-tag-link"
        href={disabled ? undefined : href}
        target={disabled ? undefined : target}
        role={disabled ? 'link' : undefined}
        aria-disabled={disabled ? 'true' : undefined}>{@render body()}</a
      >
    {:else}
      {@render body()}
    {/if}
    {#if closeShown}
      <button
        type="button"
        class={classList('ads-tag-close', classNames?.close)}
        style={styleText(styles?.close)}
        aria-label={closeLabel}
        disabled={closeDisabled}
        onclick={handleClose}
      >
        {#if closeSnippet}{@render closeSnippet()}{:else}<Icon name="close" />{/if}
      </button>
    {/if}
  </svelte:element>
{/if}

<style>
  .ads-tag {
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    max-width: 100%;
    height: var(--ads-tag-height);
    padding-inline: var(--ads-tag-padding-inline);
    border: var(--ads-border-width) solid transparent;
    border-radius: var(--ads-tag-radius);
    background: var(--_bg, var(--ads-tag-default-bg));
    color: var(--_color, var(--ads-tag-default-color));
    font-family: var(--ads-font-family);
    font-size: var(--ads-tag-font-size);
    line-height: var(--ads-tag-line-height);
    white-space: nowrap;
    vertical-align: middle;
    text-decoration: none;
    transition: background-color var(--ads-motion-duration), border-color var(--ads-motion-duration), color var(--ads-motion-duration);
  }

  .ads-tag-outlined {
    border-color: var(--_border, var(--ads-tag-default-border));
  }

  .ads-tag-solid {
    border-color: var(--_solid-bg, var(--ads-tag-default-solid-bg));
    background: var(--_solid-bg, var(--ads-tag-default-solid-bg));
    color: var(--_solid-color, var(--ads-tag-default-solid-color));
  }

  .ads-tag-disabled,
  .ads-tag-disabled.ads-tag-solid {
    border-color: transparent;
    background: var(--ads-tag-disabled-bg);
    color: var(--ads-tag-disabled-color);
    cursor: not-allowed;
  }

  .ads-tag-disabled.ads-tag-outlined {
    border-color: var(--ads-tag-disabled-border);
  }

  a.ads-tag:not(.ads-tag-disabled),
  .ads-tag-link:not([aria-disabled]) {
    cursor: pointer;
  }

  /* The link inside a tag that also has a close button: it looks like the text around it. */
  .ads-tag-link {
    display: inline-flex;
    align-items: center;
    min-width: 0;
    color: inherit;
    text-decoration: none;
  }

  a.ads-tag:focus-visible,
  .ads-tag-link:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  .ads-tag-icon {
    display: inline-flex;
    flex: none;
    align-items: center;
  }

  .ads-tag-icon:not(:last-child) {
    margin-inline-end: var(--ads-tag-icon-gap);
  }

  /* Long text stays on one line and ends with an ellipsis; the tag is never wider than its container (Q8). */
  .ads-tag-content {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ads-tag-close {
    position: relative;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    margin: 0;
    margin-inline-start: var(--ads-tag-close-gap);
    padding: 0;
    border: 0;
    border-radius: var(--ads-tag-close-radius);
    background: none;
    color: var(--ads-tag-close-color);
    font: inherit;
    font-size: var(--ads-tag-close-size);
    line-height: 1;
    cursor: pointer;
    transition: color var(--ads-motion-duration);
  }

  .ads-tag-close:first-child {
    margin-inline-start: 0;
  }

  /* The cross is 10 px; the press lands on a larger box around it, up to the edges of the tag and a little over the text. */
  .ads-tag-close::after {
    content: '';
    position: absolute;
    inset-block: var(--ads-tag-close-hit-inset);
    inset-inline: calc(var(--ads-tag-close-gap) * -1) calc(var(--ads-tag-padding-inline) * -1);
  }

  @media (hover: hover) {
    .ads-tag-close:hover:not(:disabled) {
      color: var(--ads-tag-close-color-hover);
    }
  }

  /* No transition of its own: the cross follows the text, and WebKit would run the two one after the other. */
  .ads-tag-colored .ads-tag-close,
  .ads-tag-solid .ads-tag-close {
    color: inherit;
    transition: none;
  }

  @media (hover: hover) {
    .ads-tag-colored .ads-tag-close:hover:not(:disabled),
    .ads-tag-solid .ads-tag-close:hover:not(:disabled) {
      color: inherit;
    }
  }

  /* Inside the cross's own box: an offset would lay the ring on the last letter, 3 px away. */
  .ads-tag-close:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 0;
  }

  /* On a full fill the common ring color can be the fill itself: the ring takes the color of the text. */
  .ads-tag-solid .ads-tag-close:focus-visible {
    outline-color: currentColor;
  }

  .ads-tag-close:disabled,
  .ads-tag-colored .ads-tag-close:disabled,
  .ads-tag-solid .ads-tag-close:disabled {
    color: var(--ads-tag-disabled-color);
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    .ads-tag {
      border-color: CanvasText;
    }

    .ads-tag-disabled,
    .ads-tag-disabled .ads-tag-close {
      border-color: GrayText;
      color: GrayText;
    }

    .ads-tag-close {
      color: ButtonText;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-tag,
    .ads-tag-close {
      transition: none;
    }
  }
</style>
