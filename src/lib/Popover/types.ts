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
