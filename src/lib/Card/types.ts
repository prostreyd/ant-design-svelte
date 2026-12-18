import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';
import type { TabItem, TabsProps } from '../Tabs/types.js';

/** Text, a number, or a snippet. */
export type CardContent = string | number | Snippet;

/** `middle` and `default` are other names of `medium`. */
export type CardSize = 'medium' | 'small' | 'middle' | 'default';

export const CARD_SIZES = ['medium', 'small'] as const;

/** `borderless`: a light shadow in place of the border. */
export type CardVariant = 'outlined' | 'borderless';

export const CARD_VARIANTS = ['outlined', 'borderless'] as const;

/** A card inside another card. */
export type CardType = 'inner';

/** One action. A snippet gets the index of its entry; an empty entry is skipped. */
export type CardAction = string | number | Snippet<[index: number]> | null | undefined | false;

/** A tab of the header. Its content is the content of the card. */
export type CardTab = Pick<TabItem, 'key' | 'label' | 'icon' | 'disabled' | 'closable' | 'closeIcon'>;

/** The props of the Tabs in the header, without the ones the card sets itself. */
export type CardTabProps = Omit<TabsProps, 'items' | 'children' | 'activeKey' | 'tabPlacement'>;

/** The named parts of a Card that `classNames` and `styles` address. */
export type CardSemanticName = 'root' | 'header' | 'title' | 'extra' | 'cover' | 'body' | 'actions';

export type CardClassNames = Partial<Record<CardSemanticName, string>>;

export type CardStyles = Partial<Record<CardSemanticName, SemanticStyle>>;

/** The named parts of a CardMeta that `classNames` and `styles` address. */
export type CardMetaSemanticName = 'root' | 'avatar' | 'section' | 'title' | 'description';

export type CardMetaClassNames = Partial<Record<CardMetaSemanticName, string>>;

export type CardMetaStyles = Partial<Record<CardMetaSemanticName, SemanticStyle>>;

type RootAttributes = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style' | 'title'>;

/** The props of `Card`. */
export type CardProps = RootAttributes & {
  /** The title in the header. A text stays on one line, a snippet is shown whole. */
  title?: CardContent;
  /** Content at the end of the header, such as a link. */
  extra?: CardContent;
  /** A picture from edge to edge, above the content. */
  cover?: Snippet;
  /** The row at the bottom, in cells of equal width. */
  actions?: readonly CardAction[];
  /** The content. */
  children?: Snippet;
  /** Default `medium`. */
  size?: CardSize;
  /** `inner`: a card inside another card, with a gray header. */
  type?: CardType;
  /** Default `outlined`. */
  variant?: CardVariant;
  /** The card is raised under a mouse. A look only: put a link or a button in the card. */
  hoverable?: boolean;
  /** A skeleton in place of the content. */
  loading?: boolean;
  /** Tabs in the header. The page shows the content of the selected one as `children`. */
  tabList?: readonly CardTab[];
  /** The key of the selected tab. `bind:activeTabKey` for two-way use. Default: the first enabled tab. */
  activeTabKey?: string;
  /** Content beside the tabs. */
  tabBarExtraContent?: TabsProps['tabBarExtraContent'];
  /** Props of the Tabs in the header. */
  tabProps?: CardTabProps;
  /** The user selected another tab. */
  ontabchange?: (key: string) => void;
  /** Extra classes for the named parts. */
  classNames?: CardClassNames;
  /** Inline styles for the named parts; they are written after the token-based values. */
  styles?: CardStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};

/** The props of `CardMeta`. */
export type CardMetaProps = RootAttributes & {
  /** A picture or an icon before the text. */
  avatar?: Snippet;
  /** A text stays on one line, a snippet is shown whole. */
  title?: CardContent;
  description?: CardContent;
  /** Extra classes for the named parts. */
  classNames?: CardMetaClassNames;
  /** Inline styles for the named parts; they are written after the token-based values. */
  styles?: CardMetaStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};

/** The props of `CardGrid`. */
export type CardGridProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style'> & {
  /** The cell is raised under a mouse. Default `true`. */
  hoverable?: boolean;
  /** The content of the cell. */
  children?: Snippet;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the cell. Default width: a third of the card. */
  style?: string;
};
