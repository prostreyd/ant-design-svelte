import type { Snippet } from 'svelte';
import type { PresetColor } from '../internal/presetColors.js';
import type { PopupArrow, PopupContainer, PopupPlacement, PopupTrigger } from '../internal/popup/types.js';
import type { SemanticStyle } from '../internal/semantic.js';

/** The 12 placements: the side of the trigger plus the alignment (`topLeft`: above, left edges aligned). */
export type PopoverPlacement = PopupPlacement;

/** What opens the popover. An array combines them; an empty array means it is only controlled (no outside press). */
export type PopoverTrigger = PopupTrigger;

/** `true` shows the arrow; `{ pointAtCenter: true }` points it at the middle of the trigger instead of its aligned edge. */
export type PopoverArrow = PopupArrow;

/** Where the card is moved to: an element, or a function that returns it. Default `document.body`. */
export type PopoverContainer = PopupContainer;

/** One of the 13 preset colors (the same as Tooltip's). */
export type PopoverPresetColor = PresetColor;

/** What `title` and `content` take: text, a number, or a snippet. Empty (`undefined`, `null`, `''`) means none. */
export type PopoverText = string | number | Snippet | null;

/** The named parts that `classNames` and `styles` address. */
export type PopoverSemanticName = 'root' | 'container' | 'title' | 'content' | 'arrow';

export type PopoverClassNames = Partial<Record<PopoverSemanticName, string>>;

export type PopoverStyles = Partial<Record<PopoverSemanticName, SemanticStyle>>;

/** The props of `Popover`. */
export type PopoverProps = {
  /** The heading of the card; it also names the dialog. Empty (`undefined`, `null`, `''`) means none. `0` is shown. */
  title?: PopoverText;
  /** The body of the card. With both `title` and `content` empty the popover never opens. */
  content?: PopoverText;
  /** The trigger: one element. The card is placed next to it and listens to it. */
  children?: Snippet;
  /** Whether the card is shown. `bind:open` for two-way use; a plain `open={x}` is the initial value. */
  open?: boolean;
  /** Called once per change caused by the user (trigger, Escape, outside press, Tab), not for a change made by the parent. */
  onopenchange?: (open: boolean) => void;
  /** Preferred placement. Mirrored in right-to-left layouts, flipped at the edge of the screen. */
  placement?: PopoverPlacement;
  /**
   * What opens it: one value or several. Default hover and focus. An empty array means it is only controlled: a press
   * outside does not close it either, so that a button of the page can show and hide it. Escape still closes it.
   */
  trigger?: PopoverTrigger | readonly PopoverTrigger[];
  /** Delay before it shows on hover, in seconds. */
  mouseEnterDelay?: number;
  /** Delay before it hides after the pointer left, in seconds. The pointer may rest in the card. */
  mouseLeaveDelay?: number;
  /** Shows an arrow. `{ pointAtCenter: true }` points it at the middle of the trigger. */
  arrow?: PopoverArrow;
  /** Flip to the opposite side when there is no room, and shift along the edge for an unaligned placement. */
  autoAdjustOverflow?: boolean;
  /** One of the 13 preset names, or any CSS color for the card. The text color follows. */
  color?: string;
  /** Overrides the z-index of the popover layer. */
  zIndex?: number;
  /** Where the card is moved to. Default `document.body`. */
  container?: PopoverContainer;
  /** Remove the content from the DOM on every close. Default: it stays mounted after the first opening. */
  destroyOnHidden?: boolean;
  /** Extra classes for the `root`, `container`, `title`, `content` and `arrow` parts. */
  classNames?: PopoverClassNames;
  /** Inline styles for the `root`, `container`, `title`, `content` and `arrow` parts. */
  styles?: PopoverStyles;
  /** The element to place the card next to, instead of the first element of `children`. */
  anchor?: HTMLElement | null;
};
