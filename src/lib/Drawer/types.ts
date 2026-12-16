import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** The eleven named parts that `classNames` and `styles` address (specs/drawer.md, "Parts and elements"). */
export const DRAWER_PARTS = [
  'root',
  'mask',
  'wrapper',
  'section',
  'header',
  'title',
  'close',
  'extra',
  'body',
  'footer',
  'dragger'
] as const;

export type DrawerSemanticName = (typeof DRAWER_PARTS)[number];

export type DrawerClassNames = Partial<Record<DrawerSemanticName, string>>;
export type DrawerStyles = Partial<Record<DrawerSemanticName, SemanticStyle>>;

/** The four sides, physical (as in all three libraries). */
export const DRAWER_PLACEMENTS = ['top', 'right', 'bottom', 'left'] as const;

export type DrawerPlacement = (typeof DRAWER_PLACEMENTS)[number];

/** `default` is 378 px, `large` 736 px, a number is px, a string is any CSS length. */
export type DrawerSize = 'default' | 'large' | number | string;

/** A text, or the content of one. `0` is shown. */
export type DrawerText = string | number | Snippet;

export interface DrawerClosable {
  /** Replaces the cross. */
  closeIcon?: Snippet;
  /** The button is shown, and does nothing. */
  disabled?: boolean;
  /** At which end of the header the button stands. Logical: it mirrors in right-to-left. Default `'start'`. */
  placement?: 'start' | 'end';
  /** The accessible name of the button. Default `Close`. */
  'aria-label'?: string;
}

export interface DrawerMask {
  /** `false` draws no mask and makes the Drawer non-modal. Default `true`. */
  enabled?: boolean;
  /** A press on the mask asks the Drawer to close. Default `true`. */
  closable?: boolean;
}

export interface DrawerFocusable {
  /** Tab and Shift+Tab stay inside (a modal Drawer). Default `true`. */
  trap?: boolean;
  /** Focus goes back to what had it before the Drawer opened. Default `true`. */
  focusTriggerAfterClose?: boolean;
}

export interface DrawerPush {
  /** How far the Drawer moves when a nested one of the same side opens. A number is px. Default `180`. */
  distance?: string | number;
}

export interface DrawerResizable {
  /** A drag (or a key press) starts. */
  onresizestart?: () => void;
  /** The size changed: the new size in px. */
  onresize?: (size: number) => void;
  /** A drag (or a key press) ends. */
  onresizeend?: () => void;
  /** The accessible name of the strip. Default `Resize`. */
  'aria-label'?: string;
}

/** An element, a function that returns one, a selector, or `false` to leave the Drawer where it is written (local, non-modal). */
export type DrawerContainer = HTMLElement | (() => HTMLElement) | string | false;

export type DrawerProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style' | 'title' | 'onclose'> & {
  /** Whether the Drawer is shown. `bind:open` works: a way to close sets it to `false`. */
  open?: boolean;
  /** The title. */
  title?: DrawerText | null;
  /** The actions at the end of the header. */
  extra?: DrawerText | null;
  /** The body. */
  children?: Snippet;
  /** The footer. None without it. */
  footer?: DrawerText | null;
  /** Default `'right'`. */
  placement?: DrawerPlacement;
  /** The width (`left`, `right`) or the height (`top`, `bottom`). Default `'default'`. */
  size?: DrawerSize;
  closable?: boolean | DrawerClosable;
  closeIcon?: Snippet;
  /** `false` or `{ enabled: false }` draws no mask and makes the Drawer non-modal. */
  mask?: boolean | DrawerMask;
  /** Escape closes. Default `true`. */
  keyboard?: boolean;
  /** How this Drawer moves when a nested one of the same side opens. `false` keeps it still. Default `{ distance: 180 }`. */
  push?: boolean | DrawerPush;
  zIndex?: number;
  container?: DrawerContainer;
  /** The content is removed on every close. */
  destroyOnHidden?: boolean;
  /** The Drawer is in the page, hidden, before the first opening. */
  forceRender?: boolean;
  focusable?: DrawerFocusable;
  /** A strip on the inner edge that the pointer or the arrow keys move. */
  resizable?: boolean | DrawerResizable;
  /** The largest size, in px, while resizing. Default: the container. */
  maxSize?: number;
  /** The smallest size, in px, while resizing. Default `100`. */
  minSize?: number;
  /** Gets the content of the panel (header, body, footer) and may wrap it. */
  drawerRender?: Snippet<[Snippet]>;
  class?: string;
  style?: string;
  rootClassName?: string;
  rootStyle?: string;
  classNames?: DrawerClassNames;
  styles?: DrawerStyles;
  /** The close button, the mask or Escape asked to close. `event.preventDefault()` keeps the Drawer open. */
  onclose?: (event: MouseEvent | KeyboardEvent) => void;
  /** After the enter (`true`) or the leave (`false`) animation ends. */
  onafteropenchange?: (open: boolean) => void;
};
