<script lang="ts">
  /**
   * The drawn circle of a radio (specs/table.md, Q7): the ring, the dot and their states. It is a picture only, with no role
   * and no input: `Radio` lays its input over it, the filter of a `Table` says the state on its menu item. It fills its
   * parent, which is `--ads-radio-size` square.
   *
   * What happens around it reaches it through two custom properties that an owner sets while the pointer is over its
   * control, `--_radio-hover-border` and `--_radio-hover-bg`; an input that has the keyboard focus right before the circle
   * draws the focus ring on it.
   */
  import { classList } from '../semantic.js';

  let {
    checked = false,
    disabled = false,
    class: customClass = undefined,
    style = undefined
  }: {
    checked?: boolean;
    disabled?: boolean;
    class?: string;
    style?: string;
  } = $props();
</script>

<span
  class={classList(
    'ads-radio-icon',
    checked && 'ads-radio-icon-checked',
    disabled && 'ads-radio-icon-disabled',
    customClass
  )}
  {style}
  aria-hidden="true"
></span>

<style>
  /*
   * The states only set the private `--_*` variables; the rules that paint the mark read them, so checked, hover and
   * disabled combine without fighting over specificity. The colors come from the `--ads-radio-*` tokens.
   */
  .ads-radio-icon {
    --_border: var(--_radio-hover-border, var(--ads-radio-border));
    --_bg: var(--ads-radio-bg);
    --_dot: var(--ads-radio-dot-color);

    position: absolute;
    inset: 0;
    box-sizing: border-box;
    border: var(--ads-radio-border-width) solid var(--_border);
    border-radius: 50%;
    background-color: var(--_bg);
    transition:
      border-color var(--ads-motion-duration) ease,
      background-color var(--ads-motion-duration) ease;
  }

  /* The dot is drawn inside the mark and only scaled, so selecting never changes the size of anything. */
  .ads-radio-icon::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    box-sizing: border-box;
    width: var(--ads-radio-dot-size);
    height: var(--ads-radio-dot-size);
    border-radius: 50%;
    background-color: var(--_dot);
    transform: translate(-50%, -50%) scale(0);
    opacity: 0;
    transition:
      opacity var(--ads-motion-duration) ease,
      transform var(--ads-motion-duration-slow) var(--ads-motion-ease-in-out-circ);
  }

  .ads-radio-icon-checked {
    --_border: var(--_radio-hover-bg, var(--ads-radio-checked-bg));
    --_bg: var(--_radio-hover-bg, var(--ads-radio-checked-bg));
  }

  .ads-radio-icon-checked::after {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }

  :global(:focus-visible) + .ads-radio-icon {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  /* Last, so the disabled colors win over the checked ones. */
  .ads-radio-icon-disabled {
    --_border: var(--ads-radio-disabled-border);
    --_bg: var(--ads-radio-disabled-bg);
    --_dot: var(--ads-radio-disabled-dot-color);
  }

  /*
   * Forced colors (Windows High Contrast): the system replaces the author's backgrounds, and the dot is a background, so it
   * would vanish and a checked radio would look unchecked. The ring and the dot take system colors: unchecked and checked
   * differ by the dot (and the ring color), disabled uses GrayText.
   */
  @media (forced-colors: active) {
    .ads-radio-icon {
      border-color: ButtonText;
    }

    .ads-radio-icon-checked {
      border-color: Highlight;
    }

    .ads-radio-icon::after {
      background-color: Highlight;
    }

    .ads-radio-icon-disabled,
    .ads-radio-icon-disabled.ads-radio-icon-checked {
      border-color: GrayText;
    }

    .ads-radio-icon-disabled::after {
      background-color: GrayText;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-radio-icon,
    .ads-radio-icon::after {
      transition: none;
    }
  }
</style>
