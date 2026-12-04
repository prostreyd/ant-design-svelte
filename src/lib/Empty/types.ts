import type { Snippet } from 'svelte';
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
