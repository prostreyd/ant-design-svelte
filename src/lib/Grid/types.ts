import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';

/** The screen-width steps of the grid, from the smallest. */
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';

/** A value per breakpoint. A value at a breakpoint applies from that width up (until the next given one). */
export type Responsive<T> = Partial<Record<Breakpoint, T>>;

/** Vertical alignment of the columns of a line. */
export type RowAlign = 'top' | 'middle' | 'bottom' | 'stretch';

/** Horizontal arrangement of the columns of a line. */
export type RowJustify = 'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly';

/** One gutter: pixels (a number) or a CSS length (a string such as `'2rem'`). */
export type GutterValue = number | string;

/** A gutter, fixed or per breakpoint. */
export type Gutter = GutterValue | Responsive<GutterValue>;

/** What a column can take at one breakpoint. */
export type ColSize = {
  /** Columns of the 24 to take; `0` hides the column. */
  span?: number;
  /** Empty columns before this one. */
  offset?: number;
  /** Columns to shift it towards the inline end, visually only. */
  push?: number;
  /** Columns to shift it towards the inline start, visually only. */
  pull?: number;
  /** The flex `order`. */
  order?: number;
  /** A raw flex value: a number `n` is `n n auto`, a string is used as written. */
  flex?: string | number;
};

/** The props of `Row`. */
export type RowProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style'> & {
  /** Vertical alignment of the columns of a line, or one value per breakpoint. Default `'top'`. */
  align?: RowAlign | Responsive<RowAlign>;
  /** Horizontal arrangement of the columns of a line, or one value per breakpoint. Default `'start'`. */
  justify?: RowJustify | Responsive<RowJustify>;
  /**
   * Space between the columns: pixels, a CSS length string, or one of them per breakpoint. A pair is
   * `[horizontal, vertical]`. Default `0`.
   */
  gutter?: Gutter | [Gutter, Gutter];
  /** Whether columns that do not fit move to the next line (`false`: they stay on one line and shrink). */
  wrap?: boolean;
  /** Additional CSS class appended to the component classes. */
  class?: string;
  /** Inline style of the root; it is written after the component's own, so it wins on the same property. */
  style?: string;
  /** The columns (`Col`). */
  children?: Snippet;
};

/** The props of `Col`. */
export type ColProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style'> & {
  /** How many of the 24 columns to take. `0` hides the column. Unset: the column keeps its content width. */
  span?: number;
  /** Empty columns before this one. */
  offset?: number;
  /** Columns to shift it towards the inline end, visually only (the DOM order does not change). */
  push?: number;
  /** Columns to shift it towards the inline start, visually only (the DOM order does not change). */
  pull?: number;
  /** The flex `order`, visually only (the DOM order does not change). */
  order?: number;
  /** A raw flex value: a number `n` is `n n auto`; a string is used as written (digits only: `n 1 0px`). */
  flex?: string | number;
  /** From 0 px up (the base of all widths). A number is a `span`. */
  xs?: number | ColSize;
  /** From 576 px up. A number is a `span`. */
  sm?: number | ColSize;
  /** From 768 px up. A number is a `span`. */
  md?: number | ColSize;
  /** From 992 px up. A number is a `span`. */
  lg?: number | ColSize;
  /** From 1200 px up. A number is a `span`. */
  xl?: number | ColSize;
  /** From 1600 px up. A number is a `span`. */
  xxl?: number | ColSize;
  /** From 1920 px up. A number is a `span`. */
  xxxl?: number | ColSize;
  /** Additional CSS class appended to the component classes. */
  class?: string;
  /** Inline style of the root; it is written after the component's own, so it wins on the same property. */
  style?: string;
  /** The content of the column. */
  children?: Snippet;
};
