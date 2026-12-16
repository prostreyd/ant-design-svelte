import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/**
 * The picture: `'default'` and `'simple'` are the two built-in drawings, any other string is the URL of an image (write a
 * file with one of those two names as `./simple`), a snippet is the consumer's own picture; `false`, `null` and `''` draw none.
 */
export type EmptyImage = 'default' | 'simple' | (string & {}) | Snippet | false | null;

/** The text under the picture. A string is text, never HTML; `false`, `null` and `''` draw none; `0` is shown. */
export type EmptyDescription = string | number | Snippet | false | null;

/** The named parts of an Empty that `classNames` and `styles` address. */
export type EmptySemanticName = 'root' | 'image' | 'description' | 'footer';

export type EmptyClassNames = Partial<Record<EmptySemanticName, string>>;

export type EmptyStyles = Partial<Record<EmptySemanticName, SemanticStyle>>;

/** The props of `Empty`. */
export type EmptyProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style'> & {
  /** The text under the picture. `false`, `null` and `''` draw none; `0` is shown. */
  description?: EmptyDescription;
  /** `'default'`, `'simple'`, the URL of an image or a snippet; `false`, `null` and `''` draw no picture. */
  image?: EmptyImage;
  /** The text alternative of a built-in or URL picture. `''` makes it decorative. */
  imageAlt?: string;
  /** The footer: actions under the text. */
  children?: Snippet;
  /** Extra classes for the `root`, `image`, `description` and `footer` parts. */
  classNames?: EmptyClassNames;
  /** Inline styles for the four parts; they are written after the token-based values. */
  styles?: EmptyStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
