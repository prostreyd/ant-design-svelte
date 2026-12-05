<script lang="ts">
  /**
   * The drawn box of a checkbox (specs/tree.md, "Dependencies"): the square, the check mark and the bar of "partly
   * checked". It is a picture only, with no role and no input: `Checkbox` lays its input over it, `Tree` says the state on
   * its row. It fills its parent, which is `--ads-checkbox-size` square.
   *
   * What happens around it reaches it through two custom properties that an owner sets while the pointer is over its
   * control, `--_checkbox-hover-border` and `--_checkbox-hover-bg`; an input that has the keyboard focus right before the
   * box draws the focus ring on it.
   */
  import { classList } from '../semantic.js';

  let {
    checked = false,
    indeterminate = false,
    disabled = false,
    class: customClass = undefined,
    style = undefined
  }: {
    checked?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    class?: string;
    style?: string;
  } = $props();
</script>

<span
  class={classList(
    'ads-checkbox-icon',
    checked && 'ads-checkbox-icon-checked',
    indeterminate && 'ads-checkbox-icon-indeterminate',
    disabled && 'ads-checkbox-icon-disabled',
    customClass
  )}
  {style}
  aria-hidden="true"
></span>

<style>
  /*
   * The states only set the private `--_*` variables; the rules that paint the box read them, so
   * checked, indeterminate, hover and disabled combine without fighting over specificity. The
   * colors come from the `--ads-checkbox-*` tokens.
   */
  .ads-checkbox-icon {
    --_border: var(--_checkbox-hover-border, var(--ads-checkbox-border));
    --_bg: var(--ads-checkbox-bg);
    --_mark: var(--ads-checkbox-check-color);
    --_bar: var(--ads-checkbox-indeterminate-color);

    position: absolute;
    inset: 0;
    box-sizing: border-box;
    border: var(--ads-checkbox-border-width) solid var(--_border);
    border-radius: var(--ads-checkbox-radius);
    background-color: var(--_bg);
    transition:
      border-color var(--ads-motion-duration-fast) var(--ads-motion-ease),
      background-color var(--ads-motion-duration-fast) var(--ads-motion-ease);
  }

  /* The check mark is a rotated corner, drawn with borders; the indeterminate bar reuses the same box. */
  .ads-checkbox-icon::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    box-sizing: border-box;
    width: calc(var(--ads-checkbox-size) * 0.3125);
    height: calc(var(--ads-checkbox-size) * 0.5625);
    border: solid var(--_mark);
    border-width: 0 var(--ads-checkbox-check-width) var(--ads-checkbox-check-width) 0;
    transform: translate(-50%, -58%) rotate(45deg) scale(0);
    opacity: 0;
    transition:
      opacity var(--ads-motion-duration-fast) var(--ads-motion-ease),
      transform var(--ads-motion-duration-slow) var(--ads-motion-ease-out-back);
  }

  .ads-checkbox-icon-checked {
    --_border: var(--_checkbox-hover-bg, var(--ads-checkbox-checked-bg));
    --_bg: var(--_checkbox-hover-bg, var(--ads-checkbox-checked-bg));
  }

  .ads-checkbox-icon-checked::after {
    transform: translate(-50%, -58%) rotate(45deg) scale(1);
    opacity: 1;
  }

  /* The bar replaces the check mark whatever the checked state. */
  .ads-checkbox-icon-indeterminate {
    --_border: var(--_checkbox-hover-border, var(--ads-checkbox-border));
    --_bg: var(--ads-checkbox-bg);
  }

  .ads-checkbox-icon-indeterminate::after {
    width: calc(var(--ads-checkbox-size) / 2);
    height: calc(var(--ads-checkbox-size) / 2);
    border: 0;
    background-color: var(--_bar);
    transform: translate(-50%, -50%);
    opacity: 1;
  }

  :global(:focus-visible) + .ads-checkbox-icon {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  /* Last, so the disabled colors win over the checked and indeterminate ones. */
  .ads-checkbox-icon-disabled {
    --_border: var(--ads-checkbox-disabled-border);
    --_bg: var(--ads-checkbox-disabled-bg);
    --_mark: var(--ads-checkbox-disabled-check-color);
    --_bar: var(--ads-checkbox-disabled-check-color);
  }

  /*
   * Forced colors (Windows High Contrast): the system replaces the author's backgrounds, and the bar of an
   * indeterminate box is a background, so it would vanish and the box would look unchecked. The bar and the
   * disabled parts take system colors. The check mark is a border and keeps showing.
   */
  @media (forced-colors: active) {
    .ads-checkbox-icon-indeterminate::after {
      background-color: ButtonText;
    }

    .ads-checkbox-icon-disabled {
      border-color: GrayText;
    }

    .ads-checkbox-icon-disabled::after {
      border-color: GrayText;
    }

    .ads-checkbox-icon-disabled.ads-checkbox-icon-indeterminate::after {
      background-color: GrayText;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-checkbox-icon,
    .ads-checkbox-icon::after {
      transition: none;
    }
  }
</style>
