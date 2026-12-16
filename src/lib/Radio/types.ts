import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLInputAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** The identity of a radio inside a `RadioGroup` and the native `value` of its input (written as text). */
export type RadioValue = string | number | boolean;

/**
 * The size of the buttons of a group (it does not touch plain radios). `middle` and `default` are
 * aliases of `medium`: React's current name is `medium`, Vue and Angular say `default`.
 */
export type RadioSize = 'large' | 'medium' | 'middle' | 'small' | 'default';

/** How a checked `RadioButton` is drawn: a colored outline, or a solid fill. */
export type RadioButtonStyle = 'outline' | 'solid';

/** What the `options` of a group render: plain radios, or buttons. */
export type RadioOptionType = 'default' | 'button';

/** The direction of the items of a group. */
export type RadioOrientation = 'horizontal' | 'vertical';

/** The named parts of a Radio that `classNames` and `styles` address. */
export type RadioSemanticName = 'root' | 'icon' | 'label';

export type RadioClassNames = Partial<Record<RadioSemanticName, string>>;

export type RadioStyles = Partial<Record<RadioSemanticName, SemanticStyle>>;

/** A RadioButton has no mark, so it has no `icon` part. */
export type RadioButtonSemanticName = 'root' | 'label';

export type RadioButtonClassNames = Partial<Record<RadioButtonSemanticName, string>>;

export type RadioButtonStyles = Partial<Record<RadioButtonSemanticName, SemanticStyle>>;

/**
 * The named parts of a RadioGroup: `root` is the group element; `item`, `itemIcon` and `itemLabel`
 * reach the `root`, `icon` and `label` parts of every radio inside (`itemIcon` does nothing for buttons).
 */
export type RadioGroupSemanticName = 'root' | 'item' | 'itemIcon' | 'itemLabel';

export type RadioGroupClassNames = Partial<Record<RadioGroupSemanticName, string>>;

export type RadioGroupStyles = Partial<Record<RadioGroupSemanticName, SemanticStyle>>;

/** One entry of the `options` of a RadioGroup. A plain string, number or boolean is both the value and the label. */
export interface RadioOption {
  /** Label content: plain text, or a snippet for icons and markup. */
  label: string | Snippet;
  /** The value; it must be unique within the group. */
  value: RadioValue;
  /** Disables this option alone. */
  disabled?: boolean;
  /** Native `title` of the option's root label. */
  title?: string;
  /** Native `id` of the option's input, so an external `<label for>` or `aria-labelledby` can reach it. */
  id?: string;
  /** Native `required` of the option's input (one required radio makes the whole native group required). */
  required?: boolean;
  /** Extra class of the option's root. */
  class?: string;
  /** Inline style of the option's root. */
  style?: string;
  /** Called when this option is selected by the user, before the group's `onchange`. */
  onchange?: (checked: boolean, event: Event) => void;
}

/** The props of `Radio`. */
export type RadioProps = Omit<
  HTMLInputAttributes,
  | 'children'
  | 'class'
  | 'style'
  | 'type'
  | 'checked'
  | 'value'
  | 'disabled'
  | 'name'
  | 'title'
  | 'onchange'
> & {
  /**
   * Whether the radio is selected. Use `bind:checked` for two-way binding. Inside a `RadioGroup`
   * the state comes from the group's `value` and this prop is ignored.
   */
  checked?: boolean;
  /** Whether the radio is disabled. A group's `disabled` applies as well. */
  disabled?: boolean;
  /** Identity inside a `RadioGroup` and the native `value` of the input (written as text). */
  value?: RadioValue;
  /** Native `name` of the input. Inside a group the group's name wins. */
  name?: string;
  /** Label content; it is the accessible name of the radio. */
  children?: Snippet;
  /**
   * Called once when the user selects the radio, after the state changed, with `true` and the native
   * `change` event. A radio cannot be unchecked by the user, so the first argument is always `true`.
   */
  onchange?: (checked: boolean, event: Event) => void;
  /** Extra classes for the `root`, `icon` and `label` parts. */
  classNames?: RadioClassNames;
  /** Inline styles for the `root`, `icon` and `label` parts. */
  styles?: RadioStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
  /** Native `title` of the root label, so the tooltip covers the mark and the text. */
  title?: string;
};

/** The props of `RadioButton`. */
export type RadioButtonProps = Omit<
  HTMLInputAttributes,
  | 'children'
  | 'class'
  | 'style'
  | 'type'
  | 'checked'
  | 'value'
  | 'disabled'
  | 'name'
  | 'title'
  | 'onchange'
> & {
  /**
   * Whether the button is selected. Use `bind:checked` for two-way binding. Inside a `RadioGroup`
   * the state comes from the group's `value` and this prop is ignored.
   */
  checked?: boolean;
  /** Whether the button is disabled. A group's `disabled` applies as well. */
  disabled?: boolean;
  /** Identity inside a `RadioGroup` and the native `value` of the input (written as text). */
  value?: RadioValue;
  /** Native `name` of the input. Inside a group the group's name wins. */
  name?: string;
  /** Label content; it is the accessible name of the button. */
  children?: Snippet;
  /**
   * Called once when the user selects the button, after the state changed, with `true` and the native
   * `change` event. A radio cannot be unchecked by the user, so the first argument is always `true`.
   */
  onchange?: (checked: boolean, event: Event) => void;
  /** Extra classes for the `root` and `label` parts. */
  classNames?: RadioButtonClassNames;
  /** Inline styles for the `root` and `label` parts. */
  styles?: RadioButtonStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
  /** Native `title` of the root label. */
  title?: string;
};

/** The props of `RadioGroup`. */
export type RadioGroupProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'class' | 'style' | 'role' | 'onchange'
> & {
  /**
   * The selected value; `undefined` and `null` mean nothing is selected. Use `bind:value` for
   * two-way binding.
   */
  value?: RadioValue | null;
  /** Renders one radio per entry. A string, a number or a boolean is both the value and the label. */
  options?: ReadonlyArray<RadioValue | RadioOption>;
  /** What `options` render: plain radios (`default`) or buttons (`button`). */
  optionType?: RadioOptionType;
  /** Custom markup with `Radio` and `RadioButton` elements inside; ignored when `options` has entries. */
  children?: Snippet;
  /** How a checked button is drawn, for every `RadioButton` inside. */
  buttonStyle?: RadioButtonStyle;
  /** The size of the buttons; plain radios ignore it. `middle` and `default` are aliases of `medium`. */
  size?: RadioSize;
  /** The direction of the items. When it is set it wins over `vertical`. */
  orientation?: RadioOrientation;
  /** A shorthand for `orientation="vertical"`. */
  vertical?: boolean;
  /** The group fills the width of its parent and its items share it equally. */
  block?: boolean;
  /** Disables every radio of the group. */
  disabled?: boolean;
  /** Native `name` of every input of the group. Without one the group makes a unique name of its own. */
  name?: string;
  /** Called once per user selection with the new value and the `change` event of the selected input. */
  onchange?: (value: RadioValue, event: Event) => void;
  /** Extra classes for the `root`, `item`, `itemIcon` and `itemLabel` parts. */
  classNames?: RadioGroupClassNames;
  /** Inline styles for the `root`, `item`, `itemIcon` and `itemLabel` parts. */
  styles?: RadioGroupStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
