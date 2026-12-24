import type { HTMLAnchorAttributes, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
import type { PresetColor } from '../internal/presetColors.js';
import type { SemanticStyle } from '../internal/semantic.js';

export type ButtonType = 'primary' | 'default' | 'dashed' | 'text' | 'link';
/** One of the 13 preset colors of the palette. */
export type ButtonPresetColor = PresetColor;
export type ButtonColor = 'default' | 'primary' | 'danger' | ButtonPresetColor;
export type ButtonVariant = 'outlined' | 'dashed' | 'solid' | 'filled' | 'text' | 'link';
export type ButtonSize = 'large' | 'medium' | 'middle' | 'small';
export type ButtonShape = 'default' | 'circle' | 'round';
export type ButtonHTMLType = 'button' | 'submit' | 'reset';
export type ButtonIconPlacement = 'start' | 'end';
/** `delay` in milliseconds (none: at once); `icon` is drawn in place of the spinner. */
export type ButtonLoading = boolean | { delay?: number; icon?: Snippet };

/** The named parts of a Button that `classNames` and `styles` address. */
export type ButtonSemanticName = 'root' | 'icon' | 'content' | 'loadingIcon';

export type ButtonClassNames = Partial<Record<ButtonSemanticName, string>>;

export type ButtonStyles = Partial<Record<ButtonSemanticName, SemanticStyle>>;

/** What only the `button` key of a ConfigProvider holds. */
export interface ButtonGlobalConfig {
  /** The color of every button that names none by `color`, `danger` or `type`. */
  color?: ButtonColor;
  /** The variant of every button that names none by `variant` or `type`. */
  variant?: ButtonVariant;
  /** Drawn in place of the spinner of every loading button that has no `loading.icon` of its own. */
  loadingIcon?: Snippet;
}

/** The props of `Button`. */
export type ButtonProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'class' | 'style' | 'color' | 'onclick'> & {
  /** A short name for a pair of `color` and `variant`: `primary` is primary and solid, `dashed` is default and dashed. */
  type?: ButtonType;
  /** Color of the button. Wins over `danger` and over the color of `type`. */
  color?: ButtonColor;
  /** Surface of the button: a border, a fill, or neither. Wins over the one of `type`. */
  variant?: ButtonVariant;
  /** Size of the button. `middle` is a compatibility alias for `medium`. */
  size?: ButtonSize;
  /** Shape of the button. */
  shape?: ButtonShape;
  /** Whether the button is disabled. */
  disabled?: boolean;
  /** Shows a spinner, or an icon of your own, immediately or after the optional delay. It takes the place of `icon`. */
  loading?: ButtonLoading;
  /** Danger color scheme: the same as `color="danger"`. */
  danger?: boolean;
  /** Stretch the button to the full width of its container. */
  block?: boolean;
  /** Transparent background of the `solid`, `outlined` and `dashed` variants, for a button on a colored surface. */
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
  /** Side of the icon snippet, and of the spinner. */
  iconPlacement?: ButtonIconPlacement;
  /** Extra classes for the `root`, `icon`, `content` and `loadingIcon` parts. */
  classNames?: ButtonClassNames;
  /** Inline styles for the four parts; they are written after the token-based values. */
  styles?: ButtonStyles;
  /** Additional CSS class appended to the component classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
  /** Click handler. */
  onclick?: (event: MouseEvent) => void;
  /** Button label (default content snippet). */
  children?: Snippet;
};
