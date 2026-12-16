import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

export type SpaceOrientation = 'horizontal' | 'vertical';
/** A gap by name or in pixels. `middle` is an alias of `medium`. */
export type SpaceSize = 'small' | 'medium' | 'middle' | 'large' | number;
export type SpaceAlign = 'start' | 'end' | 'center' | 'baseline' | 'stretch';
export type SpaceSemanticName = 'root' | 'item' | 'separator';
export type SpaceClassNames = Partial<Record<SpaceSemanticName, string>>;
export type SpaceStyles = Partial<Record<SpaceSemanticName, SemanticStyle>>;

export interface SpaceProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'style' | 'children'> {
  /** The direction of the row. When it is set it wins over `vertical`. */
  orientation?: SpaceOrientation;
  /** A shorthand for `orientation="vertical"`. */
  vertical?: boolean;
  /** The gap; a pair is `[between columns, between rows]`. */
  size?: SpaceSize | [SpaceSize, SpaceSize];
  /** Across the direction. Without it a horizontal row is centered. */
  align?: SpaceAlign;
  /** A horizontal row goes on in the next line. */
  wrap?: boolean;
  /** Drawn by each `SpaceItem` before itself, except by the first element of the row. */
  separator?: string | Snippet;
  classNames?: SpaceClassNames;
  styles?: SpaceStyles;
  class?: string;
  style?: string;
  children?: Snippet;
}

export interface SpaceItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'style' | 'children'> {
  class?: string;
  style?: string;
  children?: Snippet;
}

export interface SpaceCompactProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'style' | 'children'> {
  /** As wide as the parent. */
  block?: boolean;
  /** The direction of the block. When it is set it wins over `vertical`. */
  orientation?: SpaceOrientation;
  /** A shorthand for `orientation="vertical"`. */
  vertical?: boolean;
  /** The size of the controls that name none of their own. `middle` and `default` are aliases of `medium`. */
  size?: 'large' | 'medium' | 'middle' | 'small' | 'default';
  class?: string;
  style?: string;
  children?: Snippet;
}

export interface SpaceAddonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'style' | 'children'> {
  class?: string;
  style?: string;
  children?: Snippet;
}
