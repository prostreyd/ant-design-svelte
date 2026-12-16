import type { Snippet } from 'svelte';
import type { PopupArrow, PopupContainer, PopupPlacement, PopupTrigger } from '../internal/popup/types.js';
import { PRESET_COLORS, type PresetColor } from '../internal/presetColors.js';
import type { SemanticStyle } from '../internal/semantic.js';

/** The 12 placements: the side of the trigger plus the alignment (`topLeft`: above, left edges aligned). */
export type TooltipPlacement = PopupPlacement;

/** What opens the tooltip. An array combines them; an empty array means it is only controlled (no outside press). */
export type TooltipTrigger = PopupTrigger;

/** `true` shows the arrow; `{ pointAtCenter: true }` points it at the middle of the trigger instead of its aligned edge. */
export type TooltipArrow = PopupArrow;

/** Where the panel is moved to: an element, or a function that returns it. Default `document.body`. */
export type TooltipContainer = PopupContainer;

/** The 13 preset colors of the Ant Design palette. */
export const TOOLTIP_PRESET_COLORS = PRESET_COLORS;

export type TooltipPresetColor = PresetColor;

/** The named parts that `classNames` and `styles` address. */
export type TooltipSemanticName = 'root' | 'container' | 'arrow';

export type TooltipClassNames = Partial<Record<TooltipSemanticName, string>>;

export type TooltipStyles = Partial<Record<TooltipSemanticName, SemanticStyle>>;

/** The props of `Tooltip`. */
export type TooltipProps = {
  /**
   * The text or the content of the tip. Empty (`undefined`, `null`, `''`) means no tooltip: it never opens, even when
   * `open` is `true`. `0` is shown.
   */
  title?: string | number | Snippet | null;
  /** The trigger: one element. The tooltip is placed next to it and listens to it. */
  children?: Snippet;
  /** Whether the tooltip is shown. `bind:open` for two-way use; a plain `open={x}` is the initial value. */
  open?: boolean;
  /** Called once per change caused by the user (trigger, Escape, outside press), not for a change made by the parent. */
  onopenchange?: (open: boolean) => void;
  /** Preferred placement. Mirrored in right-to-left layouts, flipped at the edge of the screen. */
  placement?: TooltipPlacement;
  /**
   * What opens it: one value or several. Default hover and focus. An empty array means it is only controlled: a press
   * outside does not close it either, so that a button of the page can show and hide it. Escape still closes it.
   */
  trigger?: TooltipTrigger | readonly TooltipTrigger[];
  /** Delay before it shows on hover, in seconds. */
  mouseEnterDelay?: number;
  /** Delay before it hides after the pointer left, in seconds. The pointer may rest in the panel. */
  mouseLeaveDelay?: number;
  /** Shows an arrow. `{ pointAtCenter: true }` points it at the middle of the trigger. */
  arrow?: TooltipArrow;
  /** Flip to the opposite side when there is no room, and shift along the edge for an unaligned placement. */
  autoAdjustOverflow?: boolean;
  /** One of the 13 preset names, or any CSS color for the background. The text color follows. */
  color?: string;
  /** Overrides the z-index of the tooltip layer. */
  zIndex?: number;
  /** Where the panel is moved to. Default `document.body`. */
  container?: TooltipContainer;
  /** Remove the content from the DOM on every close. Default: it stays mounted after the first opening. */
  destroyOnHidden?: boolean;
  /** Extra classes for the `root`, `container` and `arrow` parts. */
  classNames?: TooltipClassNames;
  /** Inline styles for the `root`, `container` and `arrow` parts. */
  styles?: TooltipStyles;
  /** The element to place the tooltip next to, instead of the first element of `children`. */
  anchor?: HTMLElement | null;
};
