import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLInputAttributes } from 'svelte/elements';
import type { DateCell, PanelMode } from '../internal/picker-core/grid.js';
import type { DatePickerLocale, PickerType } from '../internal/picker-core/locale.js';
import type { DisabledTimes, TimeOptions } from '../internal/picker-core/time.js';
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

export type { DateCell, PanelMode } from '../internal/picker-core/grid.js';
export type {
  DatePickerAnnounceTexts,
  DatePickerLocale,
  DatePickerPatterns,
  DatePickerTexts,
  DatePickerTimeTexts,
  PickerType
} from '../internal/picker-core/locale.js';
export type { CalendarData } from '../internal/picker-core/adapter.js';
export type { DisabledTimes, TimeOptions } from '../internal/picker-core/time.js';
export type { DateRange, RangeEnd } from '../internal/picker-core/types.js';

/** `middle` and `default` are aliases of `medium`. */
export type DatePickerSize = PickerSize;
export type DatePickerVariant = PickerVariant;
export type DatePickerStatus = PickerStatus;
/** The side of the field the panel prefers; it flips at the edge of the screen. */
export type DatePickerPlacement = PickerPlacement;

/** How a value is written in the field: a pattern, patterns (the first writes, each reads), or a function. */
export type DateFormat = PickerFormat;

export type DatePickerAllowClear = PickerAllowClear;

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

/** The value of a picker: one date or none, or with `multiple` the list of dates. */
export type DatePickerValue<Multiple extends boolean = false> = Multiple extends true ? Date[] : Date | null;

/** The props whose types follow `multiple`. */
export interface DatePickerValueProps<Multiple extends boolean = false> {
  /** Several dates, each a tag in the field. */
  multiple?: Multiple;
  /** The chosen date or dates; a week, a month, a quarter or a year is its first day. Use `bind:value`. */
  value?: DatePickerValue<Multiple>;
  /** The user changed the value. */
  onchange?: (value: DatePickerValue<Multiple>, text: Multiple extends true ? string[] : string) => void;
  /** A value was confirmed with OK or Enter, with `needConfirm`. */
  onok?: (value: Multiple extends true ? Date[] : Date) => void;
}

/** What `DatePicker` and `DateRangePicker` share. */
export interface PickerCommonProps {
  /** What is chosen. */
  picker?: PickerType;
  /** How the value is written; the default depends on `picker`. */
  format?: DateFormat;
  /** The first day that can be chosen, whole: its time does not count (`disabledTime`). The panel does not go before it. */
  minDate?: Date;
  /** The last day that can be chosen, whole: its time does not count. */
  maxDate?: Date;
  /** The value changes on OK only; the default with `showTime`. */
  needConfirm?: boolean;
  /** A time next to the date (`picker="date"` only). */
  showTime?: boolean | TimeOptions;
  /** The "Today" button of a date picker, "Now" with a time. */
  showNow?: boolean;
  /** A column of week numbers on the panel of days (always with `picker="week"`). */
  showWeek?: boolean;
  /** The panel that is shown (controlled). */
  mode?: PanelMode;
  /** The period the panel shows; without it that of the value, else of today or of the nearest limit. Use `bind:pickerValue`. */
  pickerValue?: Date;
  /** The field cannot be typed in; the panel and the clear button still change the value. */
  inputReadOnly?: boolean;
  /** A button that empties the value. */
  allowClear?: boolean | DatePickerAllowClear;
  size?: DatePickerSize;
  variant?: DatePickerVariant;
  /** Validation look; `error` also sets `aria-invalid`. Not given: the status of the `FormItem` around; `''`: none, whatever the item says. */
  status?: DatePickerStatus | '';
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
  /** The panel moved to another period or another panel: one call for both. */
  onpanelchange?: (value: Date, mode: PanelMode) => void;
  /** The clear button emptied the value. */
  onclear?: () => void;
  classNames?: DatePickerClassNames;
  styles?: DatePickerStyles;
  class?: string;
  style?: string;
}

/** `DatePickerProps` are those of one date, `DatePickerProps<true>` those of several. */
export type DatePickerProps<Multiple extends boolean = false> = Omit<
  HTMLInputAttributes,
  'value' | 'size' | 'prefix' | 'class' | 'style' | 'onchange' | 'onfocus' | 'onblur' | 'type' | 'children' | 'min' | 'max' | 'disabled' | 'placeholder' | 'format' | 'multiple'
> &
  DatePickerValueProps<Multiple> &
  PickerCommonProps & {
    /** `multiple`: show this many tags, the rest collapse into one; `'responsive'`: one row with as many as fit. */
    maxTagCount?: number | 'responsive';
    /** Content of the collapsed tag. */
    maxTagPlaceholder?: string | Snippet<[omitted: Date[]]>;
    /** A tag of `multiple`. */
    tagRender?: Snippet<[tag: DatePickerTag]>;
    /** `multiple`: the dates are kept in order. */
    order?: boolean;
    /** Dates that cannot be chosen. A month or a year is off when every date in it is. */
    disabledDate?: (date: Date, info: DisabledDateInfo) => boolean;
    /** Hours, minutes and seconds that cannot be chosen, for the date given (`null`: none is chosen yet). */
    disabledTime?: (date: Date | null) => DisabledTimes;
    /** Quick choices beside the panel. */
    presets?: DatePickerPreset[];
    placeholder?: string;
    disabled?: boolean;
    onfocus?: (event: FocusEvent) => void;
    onblur?: (event: FocusEvent) => void;
  };

export interface DateRangePreset {
  label: string | Snippet;
  value: [Date, Date] | (() => [Date, Date]);
}

export type DateRangePickerProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'class' | 'style' | 'prefix' | 'onchange' | 'onfocus' | 'onblur' | 'children' | 'id' | 'placeholder'
> &
  PickerCommonProps & {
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
    /** An end chosen before the start swaps the two. */
    order?: boolean;
    /** The ids of the two inputs. */
    id?: { start?: string; end?: string };
    autofocus?: boolean;
    /** Dates that cannot be chosen; `from` is the other end, when it is chosen. A month or a year is off when every date in it is. */
    disabledDate?: (date: Date, info: DisabledDateInfo & { from?: Date }) => boolean;
    disabledTime?: (date: Date | null, range: RangeEnd) => DisabledTimes;
    presets?: DateRangePreset[];
    /** The user changed the range. */
    onchange?: (value: DateRange | null, text: [string, string]) => void;
    /** An end was chosen. */
    oncalendarchange?: (value: DateRange, text: [string, string], info: { range: RangeEnd }) => void;
    /** A range was confirmed with OK or Enter, with `needConfirm`. */
    onok?: (value: DateRange) => void;
    onfocus?: (event: FocusEvent, info: { range: RangeEnd }) => void;
    onblur?: (event: FocusEvent, info: { range: RangeEnd }) => void;
  };
