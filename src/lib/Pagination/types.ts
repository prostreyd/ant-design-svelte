import type { ComponentProps, Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';
import type Select from '../Select/Select.svelte';

/** `middle` and `default` are compatibility aliases of `medium`. */
export type PaginationSize = 'large' | 'medium' | 'middle' | 'small' | 'default';

export type PaginationAlign = 'start' | 'center' | 'end';

/** What a control of the list does. */
export type PaginationItemType = 'page' | 'prev' | 'next' | 'jump-prev' | 'jump-next';

/** The named parts that `classNames` and `styles` address. `item` is previous, next and every page. */
export type PaginationSemanticName = 'root' | 'item';

export type PaginationClassNames = Partial<Record<PaginationSemanticName, string>>;
export type PaginationStyles = Partial<Record<PaginationSemanticName, SemanticStyle>>;

/** The texts of a Pagination. */
export interface PaginationLocale {
  /** The name of the navigation landmark. */
  label: string;
  prevPage: string;
  nextPage: string;
  /** The jump controls, and their names with `showLessItems`. */
  prev5: string;
  next5: string;
  prev3: string;
  next3: string;
  /** The name of the field of the simple form. */
  page: string;
  /** The name of the button of one page. */
  pageNumber: (page: number) => string;
  /** Written after the number in the size changer: `10 / page`. */
  itemsPerPage: string;
  /** The name of the size changer. */
  pageSize: string;
  /** Written before the field of the quick jumper, and the name of the field. */
  jumpTo: string;
  /** Written after the field of the quick jumper. */
  jumpToUnit: string;
  /** The button of `showQuickJumper={{ goButton: true }}`. */
  jumpToConfirm: string;
}

/** Spread on the element that `itemRender` draws: a `<button>` or a link. */
export interface PaginationItemAttributes {
  class: string;
  'aria-label': string;
  'aria-current': 'page' | undefined;
  'aria-disabled': 'true' | undefined;
  disabled: boolean | undefined;
  tabindex: -1 | undefined;
  onclick: (event: MouseEvent) => void;
}

/** What `itemRender` receives for one control. */
export interface PaginationItemInfo {
  type: PaginationItemType;
  /** The page the control leads to. */
  page: number;
  /** The control of the current page. */
  active: boolean;
  disabled: boolean;
  /** What makes the element work: spread it on a `<button>` or on a link. */
  attributes: PaginationItemAttributes;
  /** The default content: the number, or the icon. */
  content: Snippet;
}

/** The object form of `showQuickJumper`. */
export interface PaginationQuickJumper {
  /** A button that applies the typed page: `true` for the default text, a text, or a snippet. */
  goButton?: boolean | string | Snippet;
}

/** The object form of `simple`. */
export interface PaginationSimple {
  /** The page is shown as text instead of a field. */
  readOnly?: boolean;
}

/** The props of the `Select` that chooses the page size. */
export type PaginationSizeChangerProps = ComponentProps<typeof Select>;

export interface PaginationChangeInfo {
  /** The page of the new size that holds the first item of the old page. */
  recommendPage: number;
}

export type PaginationProps = Omit<HTMLAttributes<HTMLElement>, 'class' | 'style' | 'children' | 'onchange'> & {
  /** The current page, from 1. Use `bind:current`; a plain value is the initial one. */
  current?: number;
  /** The number of items on a page. Use `bind:pageSize`. */
  pageSize?: number;
  /** The number of items, not of pages. */
  total?: number;
  disabled?: boolean;
  size?: PaginationSize;
  /** Without `size`: small on a window narrower than 576 px. */
  responsive?: boolean;
  align?: PaginationAlign;
  /** Draw nothing while there is one page or none. */
  hideOnSinglePage?: boolean;
  /** Fewer numbers near the ends, and jumps of 3 pages instead of 5. */
  showLessItems?: boolean;
  /** The selector of the page size. An object is given to its `Select`. Default: shown when `total` is above the boundary. */
  showSizeChanger?: boolean | PaginationSizeChangerProps;
  totalBoundaryShowSizeChanger?: number;
  pageSizeOptions?: ReadonlyArray<number | string>;
  /** A field that jumps to a page. */
  showQuickJumper?: boolean | PaginationQuickJumper;
  /** One field instead of the page numbers. */
  simple?: boolean | PaginationSimple;
  /** Native tooltips on the controls. */
  showTitle?: boolean;
  /** A text about the totals, before the controls. It gets the total and the first and last item of the page. */
  showTotal?: Snippet<[total: number, range: [number, number]]>;
  /** Draws a control in place of the default button. */
  itemRender?: Snippet<[item: PaginationItemInfo]>;
  locale?: Partial<PaginationLocale>;
  /** The page or the page size changed. `info` only when the size changed. */
  onchange?: (page: number, pageSize: number, info?: PaginationChangeInfo) => void;
  /** The page size was chosen; called before `onchange`, with the page of before. */
  onshowsizechange?: (current: number, size: number) => void;
  classNames?: PaginationClassNames;
  styles?: PaginationStyles;
  /** Additional CSS class of the root. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
