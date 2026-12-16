import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** `default` is a compatibility alias of `medium` (the Vue and Angular name). */
export type SpinSize = 'small' | 'medium' | 'large' | 'default';

/**
 * The named parts of a Spin that `classNames` and `styles` address. A standalone Spin has one
 * element for `root` and `section`; `container` exists only around embedded content.
 */
export type SpinSemanticName = 'root' | 'section' | 'indicator' | 'description' | 'container';

export type SpinClassNames = Partial<Record<SpinSemanticName, string>>;

export type SpinStyles = Partial<Record<SpinSemanticName, SemanticStyle>>;

/** The props of `Spin`. */
export type SpinProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style' | 'role'> & {
  /** Whether the Spin is active. `undefined` counts as the default (`true`). */
  spinning?: boolean;
  /** Milliseconds to wait, every time `spinning` becomes true, before the indicator appears. */
  delay?: number;
  /** Size of the dot box: 14, 20 or 32 px. `default` is a compatibility alias of `medium`. */
  size?: SpinSize;
  /** Text or content shown under the indicator. It is what a screen reader announces. */
  description?: string | Snippet;
  /** Replaces the default dots. Drawn in a box of the dot size; the component does not turn it. */
  indicator?: Snippet;
  /** A progress ring (0 to 100) in place of the dots, or `'auto'` for an indeterminate ring. */
  percent?: number | 'auto';
  /** A dimmed backdrop over the viewport with the indicator in the middle. Drawn in place. */
  fullscreen?: boolean;
  /** Embedded mode: the content the Spin covers while it is spinning. */
  children?: Snippet;
  /** Extra classes for the `root`, `section`, `indicator`, `description` and `container` parts. */
  classNames?: SpinClassNames;
  /** Inline styles for the five parts; they are written after the token-based values. */
  styles?: SpinStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
