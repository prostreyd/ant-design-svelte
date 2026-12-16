import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLInputAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** The identity of a checkbox inside a `CheckboxGroup` and the native `value` of its input. */
export type CheckboxValue = string | number;

/** The named parts of a Checkbox that `classNames` and `styles` address. */
export type CheckboxSemanticName = 'root' | 'icon' | 'label';

export type CheckboxClassNames = Partial<Record<CheckboxSemanticName, string>>;

export type CheckboxStyles = Partial<Record<CheckboxSemanticName, SemanticStyle>>;

/**
 * The named parts of a CheckboxGroup: `root` is the group element; `item`, `itemIcon` and
 * `itemLabel` reach the `root`, `icon` and `label` parts of every checkbox inside.
 */
export type CheckboxGroupSemanticName = 'root' | 'item' | 'itemIcon' | 'itemLabel';

export type CheckboxGroupClassNames = Partial<Record<CheckboxGroupSemanticName, string>>;

export type CheckboxGroupStyles = Partial<Record<CheckboxGroupSemanticName, SemanticStyle>>;

/** One entry of the `options` of a CheckboxGroup. A plain string or number is both the value and the label. */
export interface CheckboxOption {
  /** Label content: plain text, or a snippet for icons and markup. */
  label: string | Snippet;
  /** The value; it must be unique within the group. */
  value: CheckboxValue;
  /** Disables this option alone. */
  disabled?: boolean;
  /** Native `title` of the option's root label. */
  title?: string;
  /** Extra class of the option's root. */
  class?: string;
  /** Inline style of the option's root. */
  style?: string;
  /** Called when this option is toggled by the user, before the group's `onchange`. */
  onchange?: (checked: boolean, event: Event) => void;
}

/** The props of `Checkbox`. */
export type CheckboxProps = Omit<
  HTMLInputAttributes,
  | 'children'
  | 'class'
  | 'style'
  | 'type'
  | 'checked'
  | 'indeterminate'
  | 'value'
  | 'disabled'
  | 'name'
  | 'title'
  | 'onchange'
> & {
  /**
   * Whether the checkbox is checked. Use `bind:checked` for two-way binding. Inside a
   * `CheckboxGroup` the state comes from the group's `value` and this prop is ignored.
   */
  checked?: boolean;
  /**
   * The "partly checked" look of a "check all" control. It changes only the appearance and the
   * state assistive technology reads (`mixed`); `checked` stays the value that is reported.
   */
  indeterminate?: boolean;
  /** Whether the checkbox is disabled. A group's `disabled` applies as well. */
  disabled?: boolean;
  /** Identity inside a `CheckboxGroup` and the native `value` of the input. */
  value?: CheckboxValue;
  /** Native `name` of the input. Inside a group the group's `name` wins. */
  name?: string;
  /** Label content; it is the accessible name of the checkbox. */
  children?: Snippet;
  /** Called once per user toggle, after the state changed, with the new value and the native `change` event. */
  onchange?: (checked: boolean, event: Event) => void;
  /** Extra classes for the `root`, `icon` and `label` parts. */
  classNames?: CheckboxClassNames;
  /** Inline styles for the `root`, `icon` and `label` parts. */
  styles?: CheckboxStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
  /** Native `title` of the root label, so the tooltip covers the box and the text. */
  title?: string;
};

/** The props of `CheckboxGroup`. */
export type CheckboxGroupProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'class' | 'style' | 'role' | 'onchange'
> & {
  /** The selected values. Use `bind:value` for two-way binding. */
  value?: CheckboxValue[];
  /** Renders one checkbox per entry. A string or a number is both the value and the label. */
  options?: ReadonlyArray<CheckboxValue | CheckboxOption>;
  /** Custom markup with `Checkbox` elements inside; ignored when `options` has entries. */
  children?: Snippet;
  /** Disables every checkbox of the group. */
  disabled?: boolean;
  /** Native `name` of every input of the group. */
  name?: string;
  /** Called once per user toggle with the new array and the `change` event of the toggled input. */
  onchange?: (value: CheckboxValue[], event: Event) => void;
  /** Extra classes for the `root`, `item`, `itemIcon` and `itemLabel` parts. */
  classNames?: CheckboxGroupClassNames;
  /** Inline styles for the `root`, `item`, `itemIcon` and `itemLabel` parts. */
  styles?: CheckboxGroupStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
