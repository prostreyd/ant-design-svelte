import type { ComponentProps, Snippet } from 'svelte';
import type Button from '../Button/Button.svelte';
import type { ButtonType } from '../Button/types.js';
import type { PopoverArrow, PopoverContainer, PopoverPlacement, PopoverTrigger } from '../Popover/types.js';
import type { SemanticStyle } from '../internal/semantic.js';

/** What `title` and `description` take: text, a number, or a snippet. Empty (`undefined`, `null`, `''`) means none. */
export type PopconfirmText = string | number | Snippet | null;

/** What `okText` and `cancelText` take. */
export type PopconfirmButtonText = string | number | Snippet;

/** The props of the OK and Cancel buttons: those of Button. */
export type PopconfirmButtonProps = ComponentProps<typeof Button>;

/** The named parts that `classNames` and `styles` address. `content` is the description, as in Ant Design. */
export type PopconfirmSemanticName = 'root' | 'container' | 'icon' | 'title' | 'content' | 'buttons' | 'arrow';

export type PopconfirmClassNames = Partial<Record<PopconfirmSemanticName, string>>;

export type PopconfirmStyles = Partial<Record<PopconfirmSemanticName, SemanticStyle>>;

export type PopconfirmProps = {
  /** The question. It names the dialog. Empty (`undefined`, `null`, `''`) means none; `0` is shown. */
  title?: PopconfirmText;
  /** The explanation under the question. It describes the dialog. */
  description?: PopconfirmText;
  /** The mark left of the text. Default: the filled warning circle. `null` shows none. */
  icon?: Snippet | null;
  /** The text of the OK button. Default `'OK'`. */
  okText?: PopconfirmButtonText;
  /** The text of the Cancel button. Default `'Cancel'`. */
  cancelText?: PopconfirmButtonText;
  /** The `type` of the OK button. Default `'primary'`. */
  okType?: ButtonType;
  /** Props of the OK button (`danger`, `disabled`, `loading`, `autofocus`, `onclick`, ...). */
  okButtonProps?: PopconfirmButtonProps;
  /** Props of the Cancel button. */
  cancelButtonProps?: PopconfirmButtonProps;
  /** Shows the Cancel button. Default `true`. */
  showCancel?: boolean;
  /**
   * Whether a press outside, Escape, Tab out and the trigger close it while OK waits for the Promise of `onconfirm`. Default `true`, as
   * in Ant Design; `false` keeps the question open until the Promise settles. Cancel always closes it.
   */
  closeWhilePending?: boolean;
  /** The user cannot open it: the trigger works as if there were no Popconfirm. The parent still can (`open`). */
  disabled?: boolean;
  /**
   * OK was pressed. Return a Promise to keep OK loading until it settles: a resolve closes the Popconfirm, a reject keeps
   * it open.
   */
  onconfirm?: (event: MouseEvent) => unknown;
  /** Cancel was pressed. Escape and a press outside close it without calling this (see `onopenchange`). */
  oncancel?: (event: MouseEvent) => void;
  /** The trigger: one element. */
  children?: Snippet;
  /** Whether it is shown. `bind:open` for two-way use; a plain `open={x}` is the initial value. */
  open?: boolean;
  /** Called once per change caused by the user (trigger, OK, Cancel, Escape, outside press, Tab), not for a change made by the parent. */
  onopenchange?: (open: boolean) => void;
  /**
   * What opens it: one value or several. Default `'click'`. An empty array means it is only controlled: a press outside
   * does not close it either. Escape, OK and Cancel still do.
   */
  trigger?: PopoverTrigger | readonly PopoverTrigger[];
  /** Preferred placement. Default `'top'`. */
  placement?: PopoverPlacement;
  /** Delay before it shows on hover, in seconds. */
  mouseEnterDelay?: number;
  /** Delay before it hides after the pointer left, in seconds. */
  mouseLeaveDelay?: number;
  /** Shows an arrow. `{ pointAtCenter: true }` points it at the middle of the trigger. */
  arrow?: PopoverArrow;
  /** Flip to the opposite side when there is no room. */
  autoAdjustOverflow?: boolean;
  /** One of the 13 preset names, or any CSS color for the card. The text color follows. */
  color?: string;
  /** Overrides the z-index (default: the `--ads-popconfirm-z-index` token, 1060). */
  zIndex?: number;
  /** Where the card is moved to. Default `document.body`. */
  container?: PopoverContainer;
  /** Remove the content from the DOM on every close. */
  destroyOnHidden?: boolean;
  /** The element to place the card next to, instead of the first element of `children`. */
  anchor?: HTMLElement | null;
  /** Extra classes for the `root`, `container`, `icon`, `title`, `content`, `buttons` and `arrow` parts. */
  classNames?: PopconfirmClassNames;
  /** Inline styles for the same parts. */
  styles?: PopconfirmStyles;
};
