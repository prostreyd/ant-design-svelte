import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** Size of a shape, the one of the control it stands for. `middle` and `default` are compatibility aliases of `medium`. */
export type SkeletonSize = 'large' | 'medium' | 'middle' | 'small' | 'default';

export type SkeletonAvatarShape = 'circle' | 'square';

export type SkeletonButtonShape = 'default' | 'circle' | 'round' | 'square';

/** A width: a number is pixels, a string is used as it is. */
export type SkeletonWidth = number | string;

/** The object form of `avatar`. */
export interface SkeletonAvatarOptions {
  /** A keyword or a number of pixels. Default `large`. */
  size?: SkeletonSize | number;
  /** Default `circle`, or `square` beside a title with no paragraph. */
  shape?: SkeletonAvatarShape;
}

/** The object form of `title`. */
export interface SkeletonTitleOptions {
  width?: SkeletonWidth;
}

/** The object form of `paragraph`. */
export interface SkeletonParagraphOptions {
  /** The number of lines. Default 3, or 2 with an avatar or without a title. */
  rows?: number;
  /** One width is of the last line; an array goes line by line. */
  width?: SkeletonWidth | readonly SkeletonWidth[];
}

/** The named parts of a Skeleton that `classNames` and `styles` address. */
export type SkeletonSemanticName = 'root' | 'header' | 'section' | 'avatar' | 'title' | 'paragraph';

export type SkeletonClassNames = Partial<Record<SkeletonSemanticName, string>>;

export type SkeletonStyles = Partial<Record<SkeletonSemanticName, SemanticStyle>>;

/** The props of `Skeleton`. */
export type SkeletonProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style' | 'title'> & {
  /** Shows the skeleton; `false` shows `children` in its place. */
  loading?: boolean;
  /** A light runs over the shapes. */
  active?: boolean;
  /** A placeholder of an avatar before the text. */
  avatar?: boolean | SkeletonAvatarOptions;
  /** The first, shorter line. */
  title?: boolean | SkeletonTitleOptions;
  /** The lines of text. */
  paragraph?: boolean | SkeletonParagraphOptions;
  /** Fully rounded ends of the title and the lines. */
  round?: boolean;
  /** The loaded content, shown when `loading` is `false`. */
  children?: Snippet;
  /** Extra classes for the named parts. */
  classNames?: SkeletonClassNames;
  /** Inline styles for the named parts; they are written after the token-based values. */
  styles?: SkeletonStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};

type ShapeAttributes = Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'class' | 'style'>;

/** The props of `SkeletonButton`. */
export type SkeletonButtonProps = ShapeAttributes & {
  /** A light runs over the shape. */
  active?: boolean;
  /** The height of a Button of the same size. */
  size?: SkeletonSize;
  /** `square` is as wide as it is high. */
  shape?: SkeletonButtonShape;
  /** As wide as the container. */
  block?: boolean;
  /** Additional CSS class. */
  class?: string;
  /** Inline style, for another width or height. */
  style?: string;
};

/** The props of `SkeletonAvatar`. */
export type SkeletonAvatarProps = ShapeAttributes & {
  /** A light runs over the shape. */
  active?: boolean;
  /** A keyword or a number of pixels. */
  size?: SkeletonSize | number;
  shape?: SkeletonAvatarShape;
  /** Additional CSS class. */
  class?: string;
  /** Inline style, for another width or height. */
  style?: string;
};

/** The props of `SkeletonInput`. */
export type SkeletonInputProps = ShapeAttributes & {
  /** A light runs over the shape. */
  active?: boolean;
  /** The height of an Input of the same size. */
  size?: SkeletonSize;
  /** As wide as the container. */
  block?: boolean;
  /** Additional CSS class. */
  class?: string;
  /** Inline style, for another width or height. */
  style?: string;
};

/** The props of `SkeletonImage`. */
export type SkeletonImageProps = ShapeAttributes & {
  /** A light runs over the shape. */
  active?: boolean;
  /** Additional CSS class. */
  class?: string;
  /** Inline style, for another width or height. */
  style?: string;
};

/** The props of `SkeletonNode`. */
export type SkeletonNodeProps = ShapeAttributes & {
  /** A light runs over the shape. */
  active?: boolean;
  /** What stands in the middle of the shape; hidden from screen readers. */
  children?: Snippet;
  /** Additional CSS class. */
  class?: string;
  /** Inline style, for another width or height. */
  style?: string;
};
