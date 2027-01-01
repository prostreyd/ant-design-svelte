import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** How the color is drawn: a light fill (default), a full fill, or a light fill with a border. */
export type TagVariant = 'filled' | 'solid' | 'outlined';

/** The statuses a `color` can name, besides the presets and any CSS color. */
export type TagStatus = 'success' | 'processing' | 'warning' | 'error' | 'default';

/** The close button, set as an object (specs/tag.md, Q4): the same shape as the `closable` of the Modal. */
export interface TagClosable {
  /** Replaces the cross. */
  closeIcon?: Snippet;
  /** The button is shown, and does nothing. */
  disabled?: boolean;
  /** The accessible name of the button. Default `Close`. */
  'aria-label'?: string;
}

/** The named parts of a Tag that `classNames` and `styles` address. */
export type TagSemanticName = 'root' | 'icon' | 'content' | 'close';

export type TagClassNames = Partial<Record<TagSemanticName, string>>;

export type TagStyles = Partial<Record<TagSemanticName, SemanticStyle>>;

/** A value of a `CheckableTagGroup`. */
export type CheckableTagValue = string | number;

/** One item of a `CheckableTagGroup`; a plain string or number is both the value and the label. */
export interface CheckableTagOption {
  value: CheckableTagValue;
  /** The text of the tag, or a snippet. Default: the value. */
  label?: string | Snippet;
  /** Extra class of this item. */
  class?: string;
  /** Inline style of this item. */
  style?: string;
  /** This item does not toggle. */
  disabled?: boolean;
}

/** The named parts of a `CheckableTagGroup` that `classNames` and `styles` address. */
export type CheckableTagGroupSemanticName = 'root' | 'item';

export type CheckableTagGroupClassNames = Partial<Record<CheckableTagGroupSemanticName, string>>;

export type CheckableTagGroupStyles = Partial<Record<CheckableTagGroupSemanticName, SemanticStyle>>;

/** The props of `Tag`. */
export type TagProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'class' | 'style' | 'onclose'> & {
  /** A preset (`red`, `blue`…), a status (`success`, `processing`, `warning`, `error`, `default`) or any CSS color. */
  color?: string;
  /** `'filled'` (a light fill), `'solid'` (a full fill) or `'outlined'` (a light fill and a border). Default `'filled'`. */
  variant?: TagVariant;
  /** An icon before the text. */
  icon?: Snippet;
  /** Shows the close button; an object also sets its icon, its accessible name and whether it is disabled. */
  closable?: boolean | TagClosable;
  /** `true` shows the default cross, a snippet replaces it (and shows the button), `false` and `null` hide the button. */
  closeIcon?: Snippet | boolean | null;
  /**
   * Called when the close button is pressed. Unless `event.preventDefault()` is called, the tag then removes itself.
   * In a list, give `{#each}` a key (`{#each names as name (name)}`) or call `event.preventDefault()` and remove the item
   * yourself: without a key, or with the index as the key, Svelte reuses the closed tag for the next item, and that item
   * is not seen.
   */
  onclose?: (event: MouseEvent) => void;
  /** Dims the tag; its close button and its link do nothing. */
  disabled?: boolean;
  /** Makes the tag a link (`<a>`). */
  href?: string;
  /** The `target` of the link; only with `href`. */
  target?: string;
  /** The text of the tag. */
  children?: Snippet;
  /** Extra classes for the `root`, `icon`, `content` and `close` parts. */
  classNames?: TagClassNames;
  /** Inline styles for the four parts; they are written after the token-based values. */
  styles?: TagStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};

/** The props of `CheckableTag`. */
export type CheckableTagProps = Omit<HTMLButtonAttributes, 'children' | 'class' | 'style' | 'type' | 'onchange'> & {
  /** Whether the tag is checked. Use `bind:checked` for two-way binding. */
  checked?: boolean;
  /** Called once per press with the new state. */
  onchange?: (checked: boolean) => void;
  /** An icon before the text. */
  icon?: Snippet;
  /** The tag does not toggle. */
  disabled?: boolean;
  /** The text of the tag. */
  children?: Snippet;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root. */
  style?: string;
};

export type CheckableTagGroupValue = CheckableTagValue | CheckableTagValue[] | null;

/** The props of `CheckableTagGroup`. */
export type CheckableTagGroupProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'class' | 'style' | 'role' | 'onchange'
> & {
  /** The items. A string or a number is both the value and the label. */
  options?: ReadonlyArray<CheckableTagValue | CheckableTagOption>;
  /**
   * The checked value (`null` for none) or, with `multiple`, the checked values: in the order of the options, then those
   * that match no option now (remove the ones that are gone for good yourself). Use `bind:value`.
   */
  value?: CheckableTagGroupValue;
  /** Several items can be checked; the value is then an array. */
  multiple?: boolean;
  /** No item toggles. */
  disabled?: boolean;
  /** Called once per press with the new value. */
  onchange?: (value: CheckableTagGroupValue) => void;
  /** Extra classes for the `root` and `item` parts. */
  classNames?: CheckableTagGroupClassNames;
  /** Inline styles for the `root` and `item` parts. */
  styles?: CheckableTagGroupStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
