import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { PopupContainer } from '../internal/popup/types.js';
import type { SemanticStyle } from '../internal/semantic.js';

/** `line`: a strip under the selected tab. `card`: tabs with a frame. `editable-card`: cards that can be closed and added. */
export type TabsType = 'line' | 'card' | 'editable-card';

export const TABS_TYPES = ['line', 'card', 'editable-card'] as const;

/** `middle` and `default` are other names of `medium`. */
export type TabsSize = 'small' | 'medium' | 'large' | 'middle' | 'default';

export const TABS_SIZES = ['small', 'medium', 'large'] as const;

/** The side of the panel the tabs stand at. `start` and `end` follow the direction of the text. */
export type TabsPlacement = 'top' | 'end' | 'bottom' | 'start';

export const TABS_PLACEMENTS = ['top', 'end', 'bottom', 'start'] as const;

export type TabsIndicatorAlign = 'start' | 'center' | 'end';

export const TABS_ALIGNS = ['start', 'center', 'end'] as const;

/** The strip under the selected tab. `size`: pixels, or a function of the length of the tab. */
export interface TabsIndicator {
  size?: number | ((origin: number) => number);
  align?: TabsIndicatorAlign;
}

export interface TabsAnimated {
  /** The strip slides to the new tab. */
  inkBar?: boolean;
  /** The new panel fades in. */
  tabPane?: boolean;
}

/** Text, a number, or a snippet. */
export type TabsContent = string | number | Snippet;

/** Extra content at the two ends of the bar; `left` is the start and `right` the end, also in right-to-left. */
export interface TabsExtraContent {
  left?: string | Snippet;
  right?: string | Snippet;
}

/** One tab and its panel. */
export interface TabItem {
  /** Unique among the tabs. */
  key: string;
  /** What the tab says. */
  label?: TabsContent;
  /** An icon before the label: a snippet, or text such as an emoji. Hidden from assistive technology. */
  icon?: string | Snippet;
  /** The content of the panel. Without it the tab has no panel. */
  children?: TabsContent;
  disabled?: boolean;
  /** Only `editable-card`: the tab has a close button. Default `true`. */
  closable?: boolean;
  /** Only `editable-card`: the icon of the close button. `null` and `false` hide the button. */
  closeIcon?: string | Snippet | null | false;
  /** Mounts the panel before its first showing, and keeps it. */
  forceRender?: boolean;
  /** Removes the panel when it is hidden. Default: the one of the Tabs. */
  destroyOnHidden?: boolean;
  /** Extra class of the panel. */
  class?: string;
  /** Inline style of the panel. */
  style?: string;
}

/** A tab written as markup: the fields of `TabItem`, and the panel as the content of the component. */
export type TabPaneProps = Omit<TabItem, 'children'> & { children?: Snippet };

/** What the `renderTabBar` snippet gets. `tabBar` draws the bar: render it where it should go. */
export interface TabBarInfo {
  tabBar: Snippet;
}

/** What the `more.popupRender` snippet gets. */
export interface TabsPopupInfo {
  /** Draws the list of the hidden tabs. */
  menu: Snippet;
  /** The tabs that are not fully visible in the bar. */
  restTabs: TabItem[];
  /** Closes the list. */
  close: () => void;
}

export type TabsMoreTrigger = 'hover' | 'click';

export const TABS_MORE_TRIGGERS = ['hover', 'click'] as const;

/** The "…" button, which holds the tabs that do not fit, and its list. */
export interface TabsMore {
  /** The icon of the button. Default: an ellipsis. */
  icon?: string | Snippet;
  /** What opens the list with a mouse. A tap and the keyboard always do. Default `hover`. */
  trigger?: TabsMoreTrigger;
  /** The content of the list: around the menu or in place of it. */
  popupRender?: Snippet<[TabsPopupInfo]>;
  /** Where the list is moved to. Default `document.body`. */
  container?: PopupContainer;
}

/** The names a screen reader says for the buttons with no text. */
export interface TabsLocale {
  add: string;
  /** Said before the name of the tab. */
  remove: string;
  more: string;
}

/** A press on "+" gives its event and `add`; a closing of a tab gives its key and `remove`. */
export type TabsEditHandler = (...args: [event: MouseEvent, action: 'add'] | [key: string, action: 'remove']) => void;

export interface TabsScrollInfo {
  direction: 'left' | 'right' | 'top' | 'bottom';
}

/** The named parts that `classNames` and `styles` address. */
export type TabsSemanticName = 'root' | 'header' | 'item' | 'remove' | 'indicator' | 'body' | 'content' | 'popup';

export type TabsClassNames = Partial<Record<TabsSemanticName, string>>;

export type TabsStyles = Partial<Record<TabsSemanticName, SemanticStyle>>;

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style' | 'onchange'> {
  /** The tabs. With a non-empty list the `TabPane` markup is ignored. */
  items?: TabItem[];
  /** `TabPane` components. */
  children?: Snippet;
  /** The key of the selected tab. `bind:activeKey` for two-way use; a plain value is the initial one. Default: the first enabled tab. */
  activeKey?: string;
  type?: TabsType;
  size?: TabsSize;
  tabPlacement?: TabsPlacement;
  /** The tabs stand in the middle of the bar while they fit. */
  centered?: boolean;
  /** The distance between two tabs in pixels. */
  tabBarGutter?: number;
  /** Inline style of the bar. It wins over `styles.header`. */
  tabBarStyle?: string | SemanticStyle;
  /** Content beside the tabs. Alone it stands at the end of the bar. */
  tabBarExtraContent?: string | Snippet | TabsExtraContent;
  /** Default: the strip slides, the panel does not fade. */
  animated?: boolean | TabsAnimated;
  indicator?: TabsIndicator;
  /** Only `editable-card`: no "+" button. */
  hideAdd?: boolean;
  /** Only `editable-card`: the icon of the "+" button. */
  addIcon?: string | Snippet;
  /** Only `editable-card`: the icon of the close buttons. */
  removeIcon?: string | Snippet;
  /** Removes a panel when it is hidden. Default: it stays, with its state. */
  destroyOnHidden?: boolean;
  more?: TabsMore;
  /** Draws something around the bar. */
  renderTabBar?: Snippet<[TabBarInfo]>;
  locale?: Partial<TabsLocale>;
  /** The user selected another tab. */
  onchange?: (activeKey: string) => void;
  /** Only `editable-card`: the user asks for a new tab, or to close one. The page changes its list. */
  onedit?: TabsEditHandler;
  /** A press on an enabled tab, also on the selected one. */
  ontabclick?: (key: string, event: MouseEvent | KeyboardEvent) => void;
  /** The bar was scrolled. */
  ontabscroll?: (info: TabsScrollInfo) => void;
  class?: string;
  style?: string;
  classNames?: TabsClassNames;
  styles?: TabsStyles;
}
