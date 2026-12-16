import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** `default` is a compatibility alias of `medium` (the Vue and Angular name). */
export type SwitchSize = 'medium' | 'small' | 'default';

/** The named parts of a Switch that `classNames` and `styles` address. */
export type SwitchSemanticName = 'root' | 'content' | 'indicator';

export type SwitchClassNames = Partial<Record<SwitchSemanticName, string>>;

export type SwitchStyles = Partial<Record<SwitchSemanticName, SemanticStyle>>;

/** The props of `Switch`. */
export type SwitchProps = Omit<
  HTMLAttributes<HTMLButtonElement>,
  'children' | 'class' | 'style' | 'onclick' | 'onchange' | 'role'
> & {
  /** Whether the switch is on. Use `bind:checked` for two-way binding. */
  checked?: boolean;
  /** Called once per user toggle, after the state flips, with the new value. */
  onchange?: (checked: boolean, event: MouseEvent) => void;
  /** Native click callback. Runs before the state flips; `preventDefault()` cancels the toggle. */
  onclick?: (event: MouseEvent) => void;
  /** Whether the switch is disabled. */
  disabled?: boolean;
  /** Shows a spinner in the handle and ignores activation. The switch keeps focus. */
  loading?: boolean;
  /** Size. `default` is a compatibility alias of `medium`. */
  size?: SwitchSize;
  /**
   * Content shown while the switch is on: plain text, or a snippet for icons and markup.
   * Hidden from assistive technology. It stays mounted while the switch is off, so the
   * switch keeps the width of the wider content.
   */
  checkedChildren?: string | Snippet;
  /**
   * Content shown while the switch is off: plain text, or a snippet for icons and markup.
   * Hidden from assistive technology. It stays mounted while the switch is on, so the
   * switch keeps the width of the wider content.
   */
  unCheckedChildren?: string | Snippet;
  /** Extra classes for the `root`, `content` and `indicator` parts. */
  classNames?: SwitchClassNames;
  /** Inline styles for the `root`, `content` and `indicator` parts. */
  styles?: SwitchStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
