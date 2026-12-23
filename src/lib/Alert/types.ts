import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** What an alert says: its colors, its icon, its role and the hidden type word. */
export type AlertType = 'success' | 'info' | 'warning' | 'error';

/** `filled` hides the border. */
export type AlertVariant = 'outlined' | 'filled';

/** A text, or a snippet that draws anything. */
export type AlertContent = string | number | Snippet;

/** The close button, set as an object: the same shape as the `closable` of the Tag and the Modal. */
export interface AlertClosable {
  /** Replaces the cross. A text is also the accessible name of the button. */
  closeIcon?: AlertContent;
  /** The button is shown, and does nothing. */
  disabled?: boolean;
  /** The accessible name of the button. Default `Close`, or the text of `closeIcon`. */
  'aria-label'?: string;
}

/** The hidden word read before the text, per type; `''` removes it. */
export type AlertLabels = Partial<Record<AlertType, string>>;

/** The named parts of an Alert that `classNames` and `styles` address. */
export type AlertSemanticName = 'root' | 'icon' | 'section' | 'title' | 'description' | 'actions' | 'close';

export type AlertClassNames = Partial<Record<AlertSemanticName, string>>;

export type AlertStyles = Partial<Record<AlertSemanticName, SemanticStyle>>;

/** The props of `Alert`. */
export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style' | 'title' | 'onclose'> & {
  /** What the alert says. Default `'info'`, with `banner` `'warning'`. */
  type?: AlertType;
  /** The main text. */
  title?: AlertContent;
  /** More text under the title; switches to the larger layout. */
  description?: AlertContent;
  /** Shows the icon. Default `false`, with `banner` `true`. */
  showIcon?: boolean;
  /** Replaces the icon of the type; drawn only with `showIcon`. Decorative: hidden from a screen reader. */
  icon?: AlertContent;
  /** Buttons or links after the text. */
  action?: AlertContent;
  /** A strip for the top of a page: no border, no rounded corners. */
  banner?: boolean;
  /** Default `'outlined'`. */
  variant?: AlertVariant;
  /** Shows the close button; an object also sets its icon, its accessible name and whether it is disabled. */
  closable?: boolean | AlertClosable;
  /** Called when the close button is pressed. Unless `event.preventDefault()` is called, the alert then removes itself. */
  onclose?: (event: MouseEvent) => void;
  /** Called once the alert has left the page. */
  onafterclose?: () => void;
  /** The hidden type words; what is left out comes from the language of ConfigProvider, else is English. */
  labels?: AlertLabels;
  /** Extra classes for the seven parts. */
  classNames?: AlertClassNames;
  /** Inline styles for the seven parts; they are written after the token-based values. */
  styles?: AlertStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};

/** What the `alert` key of ConfigProvider gives besides the look: the icons have no prop of the same name on an Alert. */
export interface AlertGlobalConfig {
  /** Replaces the cross of the alerts that are closable; it does not show the button. */
  closeIcon?: AlertContent;
  /** The icon of the `success` alerts that show one. */
  successIcon?: AlertContent;
  /** The icon of the `info` alerts that show one. */
  infoIcon?: AlertContent;
  /** The icon of the `warning` alerts that show one. */
  warningIcon?: AlertContent;
  /** The icon of the `error` alerts that show one. */
  errorIcon?: AlertContent;
}

/** The props of `AlertErrorBoundary`. */
export interface AlertErrorBoundaryProps {
  /** The title of the alert shown instead of the content. Default: the message of the error. */
  title?: AlertContent;
  /** The description. Default: the stack of the error outside production, nothing in production. */
  description?: AlertContent;
  /** Called with the error, and with a function that draws the content again. */
  onerror?: (error: unknown, reset: () => void) => void;
  /** The content that may fail while it is drawn. */
  children?: Snippet;
}
