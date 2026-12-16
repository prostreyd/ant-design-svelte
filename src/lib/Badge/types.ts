import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** What a status dot says. */
export type BadgeStatus = 'success' | 'processing' | 'default' | 'error' | 'warning';

/** The height of the number: 20 px or 14 px. */
export type BadgeSize = 'medium' | 'small';

/** How far the mark is moved from its corner: towards the end of the line, and down. A number is pixels. */
export type BadgeOffset = readonly [number | string, number | string];

/** The named parts of a Badge that `classNames` and `styles` address. */
export type BadgeSemanticName = 'root' | 'indicator';

export type BadgeClassNames = Partial<Record<BadgeSemanticName, string>>;

export type BadgeStyles = Partial<Record<BadgeSemanticName, SemanticStyle>>;

/** The side of the ribbon; it follows the direction of the text. */
export type BadgeRibbonPlacement = 'start' | 'end';

/** The named parts of a BadgeRibbon that `classNames` and `styles` address. */
export type BadgeRibbonSemanticName = 'root' | 'indicator' | 'content';

export type BadgeRibbonClassNames = Partial<Record<BadgeRibbonSemanticName, string>>;

export type BadgeRibbonStyles = Partial<Record<BadgeRibbonSemanticName, SemanticStyle>>;

/** The props of `Badge`. */
export type BadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'class' | 'style' | 'title'> & {
  /** The number, a short text, or a snippet that replaces the mark. */
  count?: number | string | Snippet;
  /** A larger number is shown as `<overflowCount>+`. Default `99`. */
  overflowCount?: number;
  /** Shows the mark when `count` is `0`. */
  showZero?: boolean;
  /** A dot instead of the number. */
  dot?: boolean;
  /** A dot in the color of a status; `processing` pulses. */
  status?: BadgeStatus;
  /** The text after a dot that stands alone. */
  text?: string | Snippet;
  /** The fill: a preset (`red`, `blue`…) or any CSS color. */
  color?: string;
  /** The size of the number. Default `'medium'`. */
  size?: BadgeSize;
  /** Moves the mark from its corner: `[towards the end of the line, down]`. */
  offset?: BadgeOffset;
  /** The tooltip, and what a screen reader reads instead of the number. `null` and `false` remove the tooltip only. */
  title?: string | null | false;
  /** The element that carries the mark. Without it the badge stands alone. */
  children?: Snippet;
  /** Extra classes for the `root` and `indicator` parts. */
  classNames?: BadgeClassNames;
  /** Inline styles for the two parts; they are written after the token-based values. */
  styles?: BadgeStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};

/** The props of `BadgeRibbon`. */
export type BadgeRibbonProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style'> & {
  /** The text of the ribbon; without it no ribbon is drawn. */
  text?: string | Snippet;
  /** The fill: a preset (`red`, `blue`…) or any CSS color. */
  color?: string;
  /** The side, in the direction of the text. Default `'end'`. */
  placement?: BadgeRibbonPlacement;
  /** The card under the ribbon. */
  children?: Snippet;
  /** Extra classes for the `root`, `indicator` and `content` parts. */
  classNames?: BadgeRibbonClassNames;
  /** Inline styles for the three parts; they are written after the token-based values. */
  styles?: BadgeRibbonStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
