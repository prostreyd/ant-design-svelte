import type { Snippet } from 'svelte';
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
