import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** The direction of the line. */
export type DividerOrientation = 'horizontal' | 'vertical';

/** Where the title stands in a horizontal line; logical, so `start` is on the right in a right-to-left page. */
export type DividerTitlePlacement = 'start' | 'center' | 'end';

/** The style of the line. */
export type DividerVariant = 'solid' | 'dashed' | 'dotted';

/** The space above and below a horizontal line: 8, 16 or 24 px. `middle` is another name of `medium`. */
export type DividerSize = 'small' | 'medium' | 'middle' | 'large';

/** The named parts of a Divider that `classNames` and `styles` address. */
export type DividerSemanticName = 'root' | 'rail' | 'content';

export type DividerClassNames = Partial<Record<DividerSemanticName, string>>;

export type DividerStyles = Partial<Record<DividerSemanticName, SemanticStyle>>;

/** The props of `Divider`. */
export type DividerProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'class' | 'style'> & {
  /** The direction of the line. Wins over `vertical`. Default `'horizontal'`. */
  orientation?: DividerOrientation;
  /** A shorter way to write `orientation="vertical"`. */
  vertical?: boolean;
  /** Where the title stands: `'start'`, `'center'` (default) or `'end'`. */
  titlePlacement?: DividerTitlePlacement;
  /** The title as body text instead of a heading. */
  plain?: boolean;
  /** A dashed line, the same as `variant="dashed"`. */
  dashed?: boolean;
  /** The style of the line. Wins over `dashed`. Default `'solid'`. */
  variant?: DividerVariant;
  /** The space above and below a horizontal line. Unset: 24 px without a title, 16 px with one. */
  size?: DividerSize;
  /** The title, in a horizontal line only. */
  children?: Snippet;
  /** Extra classes for the `root`, `rail` (every piece of the line) and `content` (the title) parts. */
  classNames?: DividerClassNames;
  /** Inline styles for the three parts; they are written after the token-based values. */
  styles?: DividerStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
