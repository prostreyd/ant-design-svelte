import type { HTMLAnchorAttributes, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';

export type ButtonType = 'primary' | 'default' | 'dashed' | 'text' | 'link';
export type ButtonSize = 'large' | 'medium' | 'middle' | 'small';
export type ButtonShape = 'default' | 'circle' | 'round';
export type ButtonHTMLType = 'button' | 'submit' | 'reset';
export type ButtonIconPlacement = 'start' | 'end';
export type ButtonLoading = boolean | { delay: number };

/** The props of `Button`. */
export type ButtonProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'class' | 'onclick'> & {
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
