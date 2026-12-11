<script lang="ts">
  /**
   * The Tag (specs/tag.md): a small label with an optional icon before the text and an optional close button after it.
   * The root is a `<span>`, or an `<a>` with `href`; it has no role. The close button is a real `<button>`.
   */
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { TagClassNames, TagClosable, TagStyles, TagVariant } from './types.js';
  import { CUSTOM_FILL_ALPHA, TAG_VARIANTS, namedColorStyle, resolveTagColor } from './colors.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { contrastText, parseComputedColor } from '../internal/contrast.js';
  import { isProduction } from '../internal/env.js';
  import Icon from '../internal/icons/Icon.svelte';

  type TagProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'class' | 'style'> & {
    /** A preset (`red`, `blue`…), a status (`success`, `processing`, `warning`, `error`, `default`) or any CSS color. */
    color?: string;
    /** `'filled'` (a light fill), `'solid'` (a full fill) or `'outlined'` (a light fill and a border). Default `'filled'`. */
    variant?: TagVariant;
    /** An icon before the text. */
    icon?: Snippet;
    /** Shows the close button; an object also sets its icon, its accessible name and whether it is disabled. */
    closable?: boolean | TagClosable;
    /** `true` shows the default cross, a snippet replaces it (and shows the button), `false` and `null` hide the button. */
    closeIcon?: Snippet | boolean | null;
    /** Called when the close button is pressed. Unless `event.preventDefault()` is called, the tag then removes itself. */
    onClose?: (event: MouseEvent) => void;
    /** Dims the tag; its close button and its link do nothing. */
    disabled?: boolean;
    /** Makes the tag a link (`<a>`). */
    href?: string;
    /** The `target` of the link; only with `href`. */
    target?: string;
    /** The text of the tag. */
    children?: Snippet;
    /** Extra classes for the `root`, `icon`, `content` and `close` parts. */
    classNames?: TagClassNames;
    /** Inline styles for the four parts; they are written after the token-based values. */
    styles?: TagStyles;
    /** Additional CSS class appended to the root classes. */
    class?: string;
    /** Inline style of the root; `styles.root` is applied after it. */
    style?: string;
  };

  let {
    color = undefined,
    variant: variantProp = 'filled',
    icon = undefined,
    closable = false,
    closeIcon = undefined,
    onClose = undefined,
    disabled = false,
    href = undefined,
    target = undefined,
    children,
    classNames,
    styles,
    class: customClass,
    style: customStyle,
    ...rest
  }: TagProps = $props();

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
  const closeLabel = $derived(closableObject?.['aria-label'] ?? 'Close');
  const closeDisabled = $derived(disabled || closableObject?.disabled === true);

  // Removed by its own close button; the owner who wants it back renders a new one.
  let closed = $state(false);

  function handleClose(event: MouseEvent): void {
    // A click sent by a script reaches a disabled button in some engines; it closes nothing.
    if (closeDisabled) return;
    // The press belongs to the button: it does not reach a click handler of the tag.
    event.stopPropagation();
    onClose?.(event);
    if (!event.defaultPrevented) closed = true;
  }

  // A custom color is read back from the browser, so that every CSS color works (`hsl()`, a name, `var(--x)`): the
  // light fill is that color at a tenth, the text on a full fill is black or white, whichever contrasts more.
  let rootElement = $state<HTMLElement | null>(null);
  let measured = $state<{ fill: string; text: string } | null>(null);
  $effect(() => {
    if (rootElement === null || resolved.kind !== 'custom') {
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
      `--_bg: ${measured?.fill ?? 'transparent'}`,
      measured ? `--_solid-color: ${measured.text}` : ''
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
    transition: background-color var(--ads-motion-duration-mid), color var(--ads-motion-duration-mid);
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
    transition: color var(--ads-motion-duration-mid);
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

  .ads-tag-colored .ads-tag-close,
  .ads-tag-solid .ads-tag-close {
    color: inherit;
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
