import type { Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
import type { DateCell, PanelMode } from '../internal/picker-core/grid.js';
import type { DatePickerLocale, PickerType } from '../internal/picker-core/locale.js';
import type { DisabledTimes, TimeOptions } from '../internal/picker-core/time.js';
import type { PopupContainer } from '../internal/popup/types.js';
import type { SemanticStyle } from '../internal/semantic.js';

export type { DateCell, PanelMode } from '../internal/picker-core/grid.js';
export type { DatePickerLocale, DatePickerPatterns, DatePickerTexts, PickerType } from '../internal/picker-core/locale.js';
export type { CalendarData } from '../internal/picker-core/adapter.js';
export type { DisabledTimes, TimeOptions } from '../internal/picker-core/time.js';

/** `middle` and `default` are aliases of `medium`. */
export type DatePickerSize = 'large' | 'medium' | 'middle' | 'small' | 'default';
export type DatePickerVariant = 'outlined' | 'filled' | 'borderless' | 'underlined';
export type DatePickerStatus = 'error' | 'warning';
/** The side of the field the panel prefers; it flips at the edge of the screen. */
export type DatePickerPlacement = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';

/** How a value is written in the field: a pattern, patterns (the first writes, each reads), or a function. */
export type DateFormat = string | string[] | ((date: Date) => string);

export interface DatePickerAllowClear {
  /** Replaces the clear icon. */
  clearIcon?: string | Snippet;
  /** Accessible name of the clear button (default: the `clear` text of the locale). */
  label?: string;
  /** `tabindex` of the clear button; `-1` removes it from the Tab order. */
  tabIndex?: number;
}

/** A quick choice beside the panel. */
export interface DatePickerPreset {
  label: string | Snippet;
  value: Date | (() => Date);
}

/** What `disabledDate` is told about a cell besides its date. */
export interface DisabledDateInfo {
  /** What the cell stands for. */
  type: PanelMode | 'week';
}

export type DatePickerSemanticName = 'root' | 'input' | 'prefix' | 'suffix' | 'popup' | 'header' | 'body' | 'cell' | 'footer';
export type DatePickerClassNames = Partial<Record<DatePickerSemanticName, string>>;
export type DatePickerStyles = Partial<Record<DatePickerSemanticName, SemanticStyle>>;

/** What `tagRender` receives for one value of `multiple`. */
export interface DatePickerTag {
  value: Date;
  /** The date as the field writes it. */
  label: string;
  closable: boolean;
  /** Removes the value, as the remove button of the default tag does. */
  onclose: () => void;
}

/** The value of a picker that holds one date, or of one that holds several (`multiple`). */
export type DatePickerValueProps =
  | {
      multiple?: false;
      /** The chosen date; a week, a month, a quarter or a year is its first day. Use `bind:value`. */
      value?: Date | null;
      /** The user changed the value. */
      onchange?: (value: Date | null, text: string) => void;
      /** A value was confirmed with OK or Enter, with `needConfirm`. */
      onok?: (value: Date) => void;
    }
  | {
      /** Several dates, each a tag in the field. */
      multiple: true;
      /** The chosen dates. Use `bind:value`. */
      value?: Date[];
      onchange?: (value: Date[], text: string[]) => void;
      onok?: (value: Date[]) => void;
    };

export type DatePickerProps = Omit<
  HTMLInputAttributes,
  'value' | 'size' | 'prefix' | 'class' | 'style' | 'onchange' | 'onfocus' | 'onblur' | 'type' | 'children' | 'min' | 'max' | 'disabled' | 'placeholder' | 'format' | 'multiple'
> & DatePickerValueProps & {
  /** `multiple`: show this many tags, the rest collapse into one; `'responsive'`: one row with as many as fit. */
  maxTagCount?: number | 'responsive';
  /** Content of the collapsed tag. */
  maxTagPlaceholder?: string | Snippet<[omitted: Date[]]>;
  /** A tag of `multiple`. */
  tagRender?: Snippet<[tag: DatePickerTag]>;
  /** `multiple`: the dates are kept in order. */
  order?: boolean;
  /** What is chosen. */
  picker?: PickerType;
  /** How the value is written; the default depends on `picker`. */
  format?: DateFormat;
  /** Dates that cannot be chosen. */
  disabledDate?: (date: Date, info: DisabledDateInfo) => boolean;
  /** The first date that can be chosen; the panel does not go before it. */
  minDate?: Date;
  /** The last date that can be chosen. */
  maxDate?: Date;
  /** The value changes on OK only; the default with `showTime`. */
  needConfirm?: boolean;
  /** A time next to the date (`picker="date"` only). */
  showTime?: boolean | TimeOptions;
  /** Hours, minutes and seconds that cannot be chosen, for the date given (`null`: none is chosen yet). */
  disabledTime?: (date: Date | null) => DisabledTimes;
  /** The "Today" button of a date picker. */
  showNow?: boolean;
  /** A column of week numbers on the panel of days (always with `picker="week"`). */
  showWeek?: boolean;
  /** Quick choices beside the panel. */
  presets?: DatePickerPreset[];
  /** The panel that is shown (controlled). */
  mode?: PanelMode;
  /** The period the panel shows. Use `bind:pickerValue`. */
  pickerValue?: Date;
  placeholder?: string;
  disabled?: boolean;
  /** The field cannot be typed in. */
  inputReadOnly?: boolean;
  /** A button that empties the value. */
  allowClear?: boolean | DatePickerAllowClear;
  size?: DatePickerSize;
  variant?: DatePickerVariant;
  status?: DatePickerStatus;
  prefix?: string | Snippet;
  /** Replaces the calendar icon; `null` hides it. */
  suffix?: string | Snippet | null;
  prevIcon?: Snippet;
  nextIcon?: Snippet;
  superPrevIcon?: Snippet;
  superNextIcon?: Snippet;
  /** The content of a cell of the panel. */
  cellRender?: Snippet<[cell: DateCell]>;
  /** Under the panel. */
  extraFooter?: string | Snippet<[mode: PanelMode]>;
  /** Whether the panel is shown. Use `bind:open`. */
  open?: boolean;
  placement?: DatePickerPlacement;
  /** Where the panel is moved to. Default `document.body`. */
  container?: PopupContainer;
  /** Names, texts and the first day of the week; English without it. */
  locale?: DatePickerLocale;
  onopenchange?: (open: boolean) => void;
  /** The panel moved to another period or another panel. */
  onpanelchange?: (value: Date, mode: PanelMode) => void;
  /** The clear button emptied the value. */
  onclear?: () => void;
  onfocus?: (event: FocusEvent) => void;
  onblur?: (event: FocusEvent) => void;
  classNames?: DatePickerClassNames;
  styles?: DatePickerStyles;
  class?: string;
  style?: string;
};
