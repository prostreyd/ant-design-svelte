/** The language of a picker (specs/date-picker.md, D6): the calendar data and the texts of the component. */
import type { CalendarData } from './adapter.js';

export type PickerType = 'date' | 'week' | 'month' | 'quarter' | 'year';

/** What a field of several dates says after a choice, after the date: "2026-12-02 selected" (specs/date-picker.md, D10). */
export interface DatePickerAnnounceTexts {
  selected: string;
  removed: string;
}

/** The texts of a time picker (specs/time-picker.md, L1). */
export interface DatePickerTimeTexts {
  /** The placeholder of the field. */
  placeholder: string;
  /** The name of the panel for assistive technology. */
  dialog: string;
  /** A range: the names of its two inputs, also their placeholders. */
  range: [string, string];
  /** A range: the name of the panel while the start, and while the end, is asked. */
  rangeDialog: [string, string];
}

export interface DatePickerTexts {
  /** The placeholder of the field, by what is chosen. */
  placeholder: Record<PickerType, string>;
  /** The name of the panel for assistive technology, by what is chosen. */
  dialog: Record<PickerType, string>;
  /** A range: the names of its two inputs, also their placeholders. */
  range: Record<PickerType, [string, string]>;
  /** A range: the name of the panel while the start, and while the end, is asked. */
  rangeDialog: Record<PickerType, [string, string]>;
  today: string;
  /** The button of the present moment, where a time is chosen. */
  now: string;
  /** The names of the columns of a time. */
  hour: string;
  minute: string;
  second: string;
  period: string;
  ok: string;
  clear: string;
  /** The name of the remove button of a tag, before the date. */
  remove: string;
  previousMonth: string;
  nextMonth: string;
  previousYear: string;
  nextYear: string;
  previousDecade: string;
  nextDecade: string;
  previousCentury: string;
  nextCentury: string;
  chooseMonth: string;
  chooseYear: string;
  chooseDecade: string;
  /** The head of the column of week numbers. */
  week: string;
  /** The texts of `TimePicker` and `TimeRangePicker`; without them English. */
  time?: DatePickerTimeTexts;
  /** What is said when a date of `multiple` is chosen or removed; without them English. */
  announce?: DatePickerAnnounceTexts;
}

/** How the panels write dates, as `dayjs` patterns. The values of the fields have their own `format`. */
export interface DatePickerPatterns {
  /** The month button of the header. */
  monthButton: string;
  /** The year button of the header. */
  yearButton: string;
  /** Whether the year button stands before the month button. */
  yearFirst: boolean;
  /** The name of the grid of days. */
  month: string;
  /** The name of a day cell. */
  day: string;
  /** The head of a weekday column and its full name. */
  weekdayShort: string;
  weekday: string;
  /** The text of a month cell. */
  monthCell: string;
}

export interface DatePickerLocale {
  /** Names of months and days and the week rule, in the shape of a `dayjs` locale; without them English. */
  calendar?: CalendarData;
  texts: DatePickerTexts;
  patterns: DatePickerPatterns;
}
