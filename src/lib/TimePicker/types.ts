import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLInputAttributes } from 'svelte/elements';
import type { DatePickerLocale } from '../internal/picker-core/locale.js';
import type { DisabledTimes, TimeCell } from '../internal/picker-core/time.js';
import type {
  DateRange,
  PickerAllowClear,
  PickerFormat,
  PickerPlacement,
  PickerSize,
  PickerStatus,
  PickerVariant,
  RangeEnd
} from '../internal/picker-core/types.js';
import type { PopupContainer } from '../internal/popup/types.js';
import type { SemanticStyle } from '../internal/semantic.js';

export type { TimeCell } from '../internal/picker-core/time.js';

/** `middle` and `default` are aliases of `medium`. */
export type TimePickerSize = PickerSize;
export type TimePickerVariant = PickerVariant;
export type TimePickerStatus = PickerStatus;
/** The side of the field the panel prefers; it flips at the edge of the screen. */
export type TimePickerPlacement = PickerPlacement;

/** How a time is written in the field: a pattern, patterns (the first writes, each reads), or a function. */
export type TimeFormat = PickerFormat;

export type TimePickerAllowClear = PickerAllowClear;

export type TimePickerSemanticName = 'root' | 'input' | 'prefix' | 'suffix' | 'popup' | 'body' | 'cell' | 'footer';
export type TimePickerClassNames = Partial<Record<TimePickerSemanticName, string>>;
export type TimePickerStyles = Partial<Record<TimePickerSemanticName, SemanticStyle>>;

/** What `TimePicker` and `TimeRangePicker` share. */
export interface TimePickerCommonProps {
  /** How the time is written, `HH:mm:ss` (with `use12Hours` `h:mm:ss a`) by default; the pattern decides the columns. */
  format?: TimeFormat;
  /** Hours from 1 to 12 and a column of AM and PM. */
  use12Hours?: boolean;
  /** The distance between the hours of their column. */
  hourStep?: number;
  minuteStep?: number;
  secondStep?: number;
  /** Disabled numbers are not shown. */
  hideDisabledOptions?: boolean;
  /** The time and the date a choice starts from; today at 00:00:00 without it. */
  defaultOpenValue?: Date;
  /** The value changes on OK only (the default). */
  needConfirm?: boolean;
  /** The "Now" button. */
  showNow?: boolean;
  /** The number a column comes to rest on, after the user scrolled it, is chosen. */
  changeOnScroll?: boolean;
  /** The content of a number of a column. */
  cellRender?: Snippet<[cell: TimeCell]>;
  /** Under the columns. */
  extraFooter?: string | Snippet;
  /** The field cannot be typed in; the panel and the clear button still change the value. */
  inputReadOnly?: boolean;
  /** A button that empties the value. */
  allowClear?: boolean | TimePickerAllowClear;
  size?: TimePickerSize;
  variant?: TimePickerVariant;
  /** Validation look; `error` also sets `aria-invalid`. Not given: the status of the `FormItem` around; `''`: none, whatever the item says. */
  status?: TimePickerStatus | '';
  prefix?: string | Snippet;
  /** Replaces the clock icon; `null` hides it. */
  suffix?: string | Snippet | null;
  /** Whether the panel is shown. Use `bind:open`. */
  open?: boolean;
  placement?: TimePickerPlacement;
  /** Where the panel is moved to. Default `document.body`. */
  container?: PopupContainer;
  /** The texts and the names of AM and PM; English without it. The locales of `DatePicker` serve here too. */
  locale?: DatePickerLocale;
  onopenchange?: (open: boolean) => void;
  /** The clear button emptied the value. */
  onclear?: () => void;
  classNames?: TimePickerClassNames;
  styles?: TimePickerStyles;
  class?: string;
  style?: string;
}

export type TimePickerProps = Omit<
  HTMLInputAttributes,
  'value' | 'size' | 'prefix' | 'class' | 'style' | 'onchange' | 'onfocus' | 'onblur' | 'type' | 'children' | 'min' | 'max' | 'disabled' | 'placeholder' | 'format' | 'multiple'
> &
  TimePickerCommonProps & {
    /** The chosen time, on a date. Use `bind:value`. */
    value?: Date | null;
    /** Hours, minutes and seconds that cannot be chosen, for the time given (`null`: none is chosen yet). */
    disabledTime?: (date: Date | null) => DisabledTimes;
    placeholder?: string;
    disabled?: boolean;
    /** The user changed the value. */
    onchange?: (value: Date | null, text: string) => void;
    /** A time was confirmed with OK or Enter, with `needConfirm`. */
    onok?: (value: Date) => void;
    onfocus?: (event: FocusEvent) => void;
    onblur?: (event: FocusEvent) => void;
  };

/** A quick choice beside the columns of a range. */
export interface TimeRangePreset {
  label: string | Snippet;
  value: [Date, Date] | (() => [Date, Date]);
}

export type TimeRangePickerProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'class' | 'style' | 'prefix' | 'onchange' | 'onfocus' | 'onblur' | 'children' | 'id' | 'placeholder'
> &
  TimePickerCommonProps & {
    /** The chosen start and end. Use `bind:value`. */
    value?: DateRange | null;
    /** The placeholders of the two inputs. */
    placeholder?: [string, string];
    /** The names of the two inputs for assistive technology (default: from the locale). */
    inputLabels?: [string, string];
    /** Both ends, or each of them. */
    disabled?: boolean | [boolean, boolean];
    /** An end that may stay empty. */
    allowEmpty?: [boolean, boolean];
    /** Between the two inputs. */
    separator?: string | Snippet;
    /** The start is not after the end, by the time of day. */
    order?: boolean;
    /** The ids of the two inputs. */
    id?: { start?: string; end?: string };
    autofocus?: boolean;
    disabledTime?: (date: Date | null, range: RangeEnd) => DisabledTimes;
    presets?: TimeRangePreset[];
    /** The user changed the range. */
    onchange?: (value: DateRange | null, text: [string, string]) => void;
    /** An end was chosen. */
    oncalendarchange?: (value: DateRange, text: [string, string], info: { range: RangeEnd }) => void;
    /** A range was confirmed with OK or Enter, with `needConfirm`. */
    onok?: (value: DateRange) => void;
    onfocus?: (event: FocusEvent, info: { range: RangeEnd }) => void;
    onblur?: (event: FocusEvent, info: { range: RangeEnd }) => void;
  };
