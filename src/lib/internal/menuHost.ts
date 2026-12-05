/**
 * Where a menu is (specs/dropdown.md): a component that shows a Menu in its panel says so through this context, and the
 * Menu inside behaves as the menu of that panel. Neither component imports the other (rule 5.5).
 */
import { getContext, setContext } from 'svelte';
import type { SemanticStyle } from './semantic.js';

/** The parts of the menu that the host can add classes and styles to. */
export type HostedMenuPart = 'menu' | 'item' | 'itemTitle' | 'itemContent' | 'itemIcon';

export interface HostedMenuFocusOptions {
  item?: 'first' | 'last';
  preventScroll?: boolean;
}

/** What the host can ask of a menu in its panel. */
export interface HostedMenu {
  focus(options?: HostedMenuFocusOptions): void;
  /** The root list, once it is on the page. */
  element(): HTMLElement | null;
  /** The node is in the menu: in its root list or in the popup of one of its submenus. */
  contains(node: Node): boolean;
  /** The color theme of the menu. */
  theme(): 'light' | 'dark';
}

/** The panel that holds the menu. Every member is read when it is needed, so it is reactive. */
export interface MenuHost {
  /** The panel is shown. When it closes, the menu closes its submenus. */
  readonly open: boolean;
  /** The id of the element that names a menu without a name of its own. */
  readonly labelledBy: string | undefined;
  /** The content around the menu draws the surface (background, shadow); the menu draws none. */
  readonly framed: boolean;
  readonly classNames: Partial<Record<HostedMenuPart, string>> | undefined;
  readonly styles: Partial<Record<HostedMenuPart, SemanticStyle>> | undefined;
  /** The menu is on the page. Returns the function that forgets it. */
  register(menu: HostedMenu): () => void;
  /** An item is about to be chosen, before the callbacks of the menu; `closes`: the panel will close. */
  choosing(closes: boolean): void;
  /** The item was chosen and the callbacks ran. */
  chosen(closes: boolean): void;
  /** `Tab` was pressed in the popup of a submenu: it is outside the panel, so the panel does not see the key. */
  tab(event: KeyboardEvent): void;
}

const KEY = Symbol('ads-menu-host');

/** Says that the menus below are in a panel; `undefined` says that the menus below are not. */
export function setMenuHost(host: MenuHost | undefined): void {
  setContext(KEY, host);
}

export function getMenuHost(): MenuHost | undefined {
  return getContext<MenuHost | undefined>(KEY);
}
