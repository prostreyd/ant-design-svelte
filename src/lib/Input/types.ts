import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLInputAttributes, HTMLTextareaAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';

/** `middle` (Vue) and `default` (Vue, Angular) are compatibility aliases of `medium`. */
export type InputSize = 'large' | 'medium' | 'middle' | 'small' | 'default';

/** The validation look of the field. */
export type InputStatus = 'error' | 'warning';

/** The visual variant of the field. */
export type InputVariant = 'outlined' | 'filled' | 'borderless' | 'underlined';

/** What a character counter formatter receives. */
export interface InputCountInfo {
  /** The current text. */
  value: string;
  /** The count of the text (code points, or what `count.strategy` returns). */
  count: number;
  /** The limit shown next to the count: `count.max`, else the native `maxlength`. */
  maxLength?: number;
}

/** Character counting configuration (the `count` prop). */
export interface InputCountConfig {
  /** A soft limit: past it the count turns red and the field is marked invalid, the text is not cut. */
  max?: number;
  /** Replaces the default count (code points), for example to count an emoji as one. */
  strategy?: (value: string) => number;
  /** Shows the count (as `showCount`); a function formats the text of the count. */
  show?: boolean | ((info: InputCountInfo) => string);
  /** Cuts the text when it passes `max`. Without it nothing is cut. */
  exceedFormatter?: (value: string, config: { max: number }) => string;
}

/** The object form of `allowClear`. */
export interface InputAllowClear {
  /** Replaces the clear icon: plain text or a snippet. */
  clearIcon?: string | Snippet;
  /** Accessible name of the clear button (default `Clear`). */
  label?: string;
  /** `tabindex` of the clear button; `-1` removes it from the Tab order (default 0). */
  tabIndex?: number;
}

/** The options of `focus()`. */
export interface InputFocusOptions {
  /** Do not scroll the field into view. */
  preventScroll?: boolean;
  /** Where to put the caret: the start, the end, or select all the text. */
  cursor?: 'start' | 'end' | 'all';
}

/** The named parts of an Input (and InputPassword) that `classNames` and `styles` address. */
export type InputSemanticName = 'root' | 'prefix' | 'input' | 'suffix' | 'clear' | 'count';
/** The named parts of an InputSearch: those of an Input, and the search `button`. */
export type InputSearchSemanticName = InputSemanticName | 'button';
/** The named parts of an InputTextArea. */
export type InputTextAreaSemanticName = 'root' | 'textarea' | 'clear' | 'count';
/** The named parts of an InputOTP. */
export type InputOTPSemanticName = 'root' | 'input' | 'separator';

export type InputClassNames = Partial<Record<InputSemanticName, string>>;
export type InputStyles = Partial<Record<InputSemanticName, SemanticStyle>>;
export type InputSearchClassNames = Partial<Record<InputSearchSemanticName, string>>;
export type InputSearchStyles = Partial<Record<InputSearchSemanticName, SemanticStyle>>;
export type InputTextAreaClassNames = Partial<Record<InputTextAreaSemanticName, string>>;
export type InputTextAreaStyles = Partial<Record<InputTextAreaSemanticName, SemanticStyle>>;
export type InputOTPClassNames = Partial<Record<InputOTPSemanticName, string>>;
export type InputOTPStyles = Partial<Record<InputOTPSemanticName, SemanticStyle>>;

/** The props that `Input` and `InputTextArea` share. */
interface FieldProps {
  /** Whether the field is disabled. */
  disabled?: boolean;
  /** Size of the field. `middle` and `default` are compatibility aliases of `medium`. */
  size?: InputSize;
  /** Visual variant. */
  variant?: InputVariant;
  /** Validation look; `error` also sets `aria-invalid`. Not given: the status of the `FormItem` around; `''`: none, whatever the item says. */
  status?: InputStatus | '';
  /** Shows a clear button while there is text; the object form tunes the button. */
  allowClear?: boolean | InputAllowClear;
  /** Shows the length of the text; the object form formats it. */
  showCount?: boolean | { formatter: (info: InputCountInfo) => string };
  /** Character counting configuration (a soft limit, a custom count, cutting). */
  count?: InputCountConfig;
  /**
   * Called once per user edit, with the new text and the event of the edit: the native `input` event, or
   * `compositionend` when the browser ends an IME composition before its last `input` event (Firefox does).
   */
  onchange?: (value: string, event: Event) => void;
  /** Called when the clear button emptied the text. */
  onclear?: (event: MouseEvent) => void;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
}

export type InputProps = Omit<
  HTMLInputAttributes,
  | 'children'
  | 'class'
  | 'style'
  | 'size'
  | 'prefix'
  | 'type'
  | 'value'
  | 'disabled'
  | 'onchange'
> &
  FieldProps & {
    /** The text of the field. Use `bind:value` for two-way binding; a plain value is the initial text. */
    value?: string;
    /** Native `type`. Text-like types are supported (`text`, `search`, `email`, `tel`, `url`, `number`). */
    type?: string;
    /** Content before the text, inside the field: plain text or a snippet. */
    prefix?: string | Snippet;
    /** Content after the text, inside the field: plain text or a snippet. */
    suffix?: string | Snippet;
    /** A cell before the field, outside its border: plain text or a snippet. */
    addonBefore?: string | Snippet;
    /** A cell after the field, outside its border: plain text or a snippet. */
    addonAfter?: string | Snippet;
    /** Called on Enter, not while an IME composition is open. */
    onpressenter?: (event: KeyboardEvent) => void;
    /** Extra classes for the parts. */
    classNames?: InputClassNames;
    /** Inline styles for the parts. */
    styles?: InputStyles;
  };

export type InputTextAreaProps = Omit<
  HTMLTextareaAttributes,
  'children' | 'class' | 'style' | 'value' | 'disabled' | 'onchange'
> &
  FieldProps & {
    /** The text of the field. Use `bind:value` for two-way binding; a plain value is the initial text. */
    value?: string;
    /** The height follows the content, optionally within `minRows` and `maxRows` lines. */
    autoSize?: boolean | { minRows?: number; maxRows?: number };
    /** Called on Enter, not while an IME composition is open. */
    onpressenter?: (event: KeyboardEvent) => void;
    /** Extra classes for the parts. */
    classNames?: InputTextAreaClassNames;
    /** Inline styles for the parts. */
    styles?: InputTextAreaStyles;
  };

/** The props of `InputPassword`. */
export type InputPasswordProps = Omit<InputProps, 'type'> & {
  /** Whether the text is shown. Use `bind:visible` for two-way binding; a plain value is the initial state. */
  visible?: boolean;
  /** Shows the toggle button. The object form tunes it: `tabIndex` and the accessible name `label`. */
  visibilityToggle?: boolean | { tabIndex?: number; label?: string };
  /** Called once per user toggle with the new visibility. */
  onvisiblechange?: (visible: boolean) => void;
  /** Custom content of the toggle button, given the current visibility. */
  iconRender?: Snippet<[visible: boolean]>;
};

/** The props of `InputSearch`. */
export type InputSearchProps = Omit<InputProps, 'classNames' | 'styles'> & {
  /** A button after the field: `true` for the search icon, a string or a snippet for its content. */
  enterButton?: boolean | string | Snippet;
  /** Shows a spinner in place of the search icon; the search action is ignored meanwhile. */
  loading?: boolean;
  /** Called on the search icon or button, on Enter, and on the clear button (`source: 'clear'`). */
  onsearch?: (value: string, event: Event, info: { source: 'input' | 'clear' }) => void;
  /** Custom search icon: plain text or a snippet. */
  searchIcon?: string | Snippet;
  /** Extra classes for the parts, with the search `button`. */
  classNames?: InputSearchClassNames;
  /** Inline styles for the parts, with the search `button`. */
  styles?: InputSearchStyles;
};

/** The props of `InputOTP`. */
export type InputOTPProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'style' | 'onchange' | 'oninput'> & {
  /** The characters entered so far, without gaps. Use `bind:value` for two-way binding; a plain value is the initial text. */
  value?: string;
  /** Number of cells. */
  length?: number;
  /** Hides the characters: `true` shows a bullet, a string is the single character shown instead. */
  mask?: boolean | string;
  /** Maps the whole text to the displayed text; the cell at index `i` shows the `i`-th character of the result. */
  formatter?: (value: string) => string;
  /** Rendered after the cell at the given index: plain text, or a snippet that receives the index. */
  separator?: string | Snippet<[index: number]>;
  /** Whether every cell is disabled. */
  disabled?: boolean;
  /** Size of the cells. `middle` and `default` are compatibility aliases of `medium`. */
  size?: InputSize;
  /** Visual variant of the cells. */
  variant?: InputVariant;
  /** Validation look of the cells. Not given: the status of the `FormItem` around; `''`: none, whatever the item says. */
  status?: InputStatus | '';
  /** Native `autocomplete` of every cell. The default, `one-time-code`, lets a device offer a code from a message; `off` turns it off. */
  autocomplete?: HTMLInputAttributes['autocomplete'];
  /** Called when every cell is filled, with the whole text. */
  onchange?: (value: string) => void;
  /** Called on each change, with one entry per cell (`''` for an empty one). */
  oninput?: (values: string[]) => void;
  /** Extra classes for the `root`, the cells (`input`) and the `separator`. */
  classNames?: InputOTPClassNames;
  /** Inline styles for the `root`, the cells (`input`) and the `separator`. */
  styles?: InputOTPStyles;
  /** Additional CSS class appended to the root classes. */
  class?: string;
  /** Inline style of the root; `styles.root` is applied after it. */
  style?: string;
};
