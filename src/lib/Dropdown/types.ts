import type { Snippet } from 'svelte';
import type { PopupArrow, PopupContainer, PopupPlacement } from '../internal/popup/types.js';
import type { SemanticStyle } from '../internal/semantic.js';
import type { MenuProps } from '../Menu/types.js';

/** What opens the panel with a pointer. The keyboard opens a `click` or a `hover` Dropdown whichever it is. */
export type DropdownTrigger = 'click' | 'hover' | 'contextMenu';

export const DROPDOWN_TRIGGERS = ['click', 'hover', 'contextMenu'] as const;

/** The 12 placements: the side of the trigger plus the alignment (`bottomLeft`: below, left edges aligned). */
export type DropdownPlacement = PopupPlacement;

/** `true` shows the arrow; `{ pointAtCenter: true }` points it at the middle of the trigger instead of its aligned edge. */
export type DropdownArrow = PopupArrow;

/** Where the panel is moved to: an element, or a function that returns it. Default `document.body`. */
export type DropdownContainer = PopupContainer;

/** Who changed the open state: a choice in the menu, or anything else (the trigger, `Escape`, a press outside). */
export type DropdownOpenSource = 'trigger' | 'menu';

export interface DropdownOpenChangeInfo {
  source: DropdownOpenSource;
}

/**
 * The menu of a Dropdown given as an object: the props of a Menu. The ones left out have no effect, because the menu of a
 * Dropdown is always vertical.
 */
export type DropdownMenuProps = Omit<
  MenuProps,
  'mode' | 'inlineCollapsed' | 'inlineIndent' | 'overflowedIndicator' | 'overflowLabel' | 'tooltip'
>;

/** What the `popupRender` snippet gets. `menu` draws the menu: render it where it should go. */
export interface DropdownPopupInfo {
  menu: Snippet;
}

/** The named parts that `classNames` and `styles` address. */
export type DropdownSemanticName = 'root' | 'menu' | 'item' | 'itemTitle' | 'itemContent' | 'itemIcon';

export type DropdownClassNames = Partial<Record<DropdownSemanticName, string>>;

export type DropdownStyles = Partial<Record<DropdownSemanticName, SemanticStyle>>;

export interface DropdownProps {
  /** The menu of the panel: the props of a Menu, or a snippet that writes a `<Menu>`. */
  menu?: DropdownMenuProps | Snippet;
  /** The trigger: one element. The panel is placed next to it and listens to it. */
  children?: Snippet;
  /** Whether the panel is shown. `bind:open` for two-way use; a plain `open={x}` is the initial value. */
  open?: boolean;
  /** Called once per change caused by the user, not for a change made by the parent. */
  onopenchange?: (open: boolean, info: DropdownOpenChangeInfo) => void;
  /**
   * What opens it with a pointer: one value or several. An empty array means it is only controlled: a press outside does
   * not close it, `Escape` and a choice do. Default hover.
   */
  trigger?: DropdownTrigger | readonly DropdownTrigger[];
  /** Preferred placement. Mirrored in right-to-left layouts, flipped at the edge of the screen. */
  placement?: DropdownPlacement;
  /** Shows an arrow. `{ pointAtCenter: true }` points it at the middle of the trigger. */
  arrow?: DropdownArrow;
  /** Nothing opens, and an open panel closes. */
  disabled?: boolean;
  /** Flip to the opposite side when there is no room, and shift along the edge for an unaligned placement. */
  autoAdjustOverflow?: boolean;
  /** Delay before it shows on hover, in seconds. */
  mouseEnterDelay?: number;
  /** Delay before it hides after the pointer left, in seconds. */
  mouseLeaveDelay?: number;
  /** Where the panel is moved to. Default `document.body`. */
  container?: DropdownContainer;
  /** Remove the content from the DOM on every close. Default: it stays mounted after the first opening. */
  destroyOnHidden?: boolean;
  /** Wraps or extends the content of the panel. */
  popupRender?: Snippet<[DropdownPopupInfo]>;
  /** Extra classes of the parts. */
  classNames?: DropdownClassNames;
  /** Inline styles of the parts. */
  styles?: DropdownStyles;
}
