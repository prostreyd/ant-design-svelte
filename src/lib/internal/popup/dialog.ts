/**
 * What a component built on Popover tells its card (specs/popconfirm.md, Q1): the role, what names and describes it, and
 * whether the user may open it. Popconfirm puts its title and description in the content of the Popover, so without this
 * the card would be a `dialog` with no name. Not public: no prop of Popover changes.
 *
 * The values are read through functions, so a change of the props of the outer component reaches the card. Popover takes
 * the setting for itself and hides it from what it renders, so a Popover inside the content is a plain one.
 */
import { getContext, hasContext, setContext } from 'svelte';

export interface PopupDialog {
  /** The role of the card. */
  role: () => 'dialog' | 'alertdialog';
  /** The id of what names the card, when there is something. */
  labelledby: () => string | undefined;
  /** The id of what describes the card, when there is something. */
  describedby: () => string | undefined;
  /** The user cannot open it: the trigger does nothing and gets no state. The parent still can. */
  disabled: () => boolean;
}

const KEY = Symbol('ads-popup-dialog');

/** Called by the outer component during its initialization, before it renders the Popover. */
export function providePopupDialog(dialog: PopupDialog): void {
  setContext(KEY, dialog);
}

/** Called by Popover during its initialization: the setting meant for it, or `undefined`. */
export function takePopupDialog(): PopupDialog | undefined {
  if (!hasContext(KEY)) return undefined;
  const dialog = getContext<PopupDialog | undefined>(KEY);
  setContext(KEY, undefined);
  return dialog;
}
