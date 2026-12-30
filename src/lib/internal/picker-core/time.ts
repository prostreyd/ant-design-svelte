/**
 * The columns of a time panel (specs/date-picker.md, T1 to T3). Pure functions: which columns a format asks for, the numbers
 * in them, which are disabled, and the time that a choice gives.
 */
import { isProduction } from '../env.js';
import { createDate, format, partsOf, withTime, type CalendarData } from './adapter.js';
import type { RangeEnd } from './types.js';

export interface TimeOptions {
  /** The pattern of the time; it decides the columns. */
  format?: string;
  hourStep?: number;
  minuteStep?: number;
  secondStep?: number;
  /** Hours from 1 to 12 with AM or PM. */
  use12Hours?: boolean;
  /** The time and the day a choice starts from. */
  defaultOpenValue?: Date;
  /** Disabled numbers are not shown. */
  hideDisabledOptions?: boolean;
  /** `false`: no seconds. */
  showSecond?: boolean;
}

export interface DisabledTimes {
  disabledHours?: () => number[];
  disabledMinutes?: (hour: number) => number[];
  disabledSeconds?: (hour: number, minute: number) => number[];
}

export type TimeColumn = 'hour' | 'minute' | 'second' | 'period';

/** What `cellRender` of a time picker is told about a number. */
export interface TimeCell {
  column: TimeColumn;
  /** The hour (0 to 23), the minute, the second, or 0 for the morning and 12 for the afternoon. */
  value: number;
  /** The text the number has without a content of its own; it stays the name of the option. */
  text: string;
  selected: boolean;
  disabled: boolean;
  /** The end of a range the column shows. */
  range?: RangeEnd;
}

export interface TimeItem {
  /** The hour (0 to 23), the minute, the second, or 0 for the morning and 12 for the afternoon. */
  value: number;
  text: string;
  disabled: boolean;
}

/** The patterns of a `format` prop: an empty one is none, `null` is as not given. */
export const givenFormats = <Format>(format: Format | Format[] | null | undefined): Format[] =>
  (format === undefined || format === null ? [] : [format].flat() as Format[]).filter((entry) => entry !== '');

/** The pattern of the time that is given; one that names no hour, minute or second (an empty one) counts as none. */
export const ownTimeFormat = (options: TimeOptions): string | undefined =>
  options.format && columnsOf(options.format, options).some((column) => column !== 'period') ? options.format : undefined;

/** The pattern of the time: the one given, else the default of the hours and the seconds asked for. */
export function timeFormat(options: TimeOptions): string {
  const own = ownTimeFormat(options);
  if (own !== undefined) return own;
  const clock = options.use12Hours ? 'hh:mm' : 'HH:mm';
  return `${clock}${options.showSecond === false ? '' : ':ss'}${options.use12Hours ? ' a' : ''}`;
}

/** The seconds of the day of a time, to compare times that stand on different days. */
export function timeOfDay(time: Date): number {
  const { hour, minute, second } = partsOf(time);
  return hour * 3600 + minute * 60 + second;
}

/** The columns a pattern asks for; text in brackets is not a token. */
export function columnsOf(format: string, options: TimeOptions): TimeColumn[] {
  const tokens = format.replace(/\[[^\]]*\]/g, '');
  const columns: TimeColumn[] = [];
  if (/[Hh]/.test(tokens)) columns.push('hour');
  if (/m/.test(tokens)) columns.push('minute');
  if (/s/.test(tokens) && options.showSecond !== false) columns.push('second');
  if (options.use12Hours || /h/.test(tokens) || /[aA]/.test(tokens)) columns.push('period');
  return columns;
}

/** The patterns already warned about. */
const warned = new Set<string>();

/**
 * The patterns of a time picker (specs/time-picker.md, T1): the pattern of the columns is the first that is a text; one that
 * names no hour, minute or second gives the default columns, with a warning while developing.
 */
export function columnPattern(component: string, formats: ReadonlyArray<unknown>, options: TimeOptions): string {
  const written = formats.find((format) => typeof format === 'string');
  const fallback = timeFormatOfPicker(options.use12Hours);
  if (written === undefined) return fallback;
  if (columnsOf(written, options).some((column) => column !== 'period')) return written;
  if (!isProduction() && !warned.has(`${component} ${written}`)) {
    warned.add(`${component} ${written}`);
    console.warn(`${component} format "${written}" names no hour, minute or second: the columns are those of "${fallback}".`);
  }
  return fallback;
}

/** The default pattern of a time picker: with 12 hours the hour has no leading zero. */
export const timeFormatOfPicker = (use12Hours: boolean | undefined): string => (use12Hours ? 'h:mm:ss a' : 'HH:mm:ss');

/**
 * The width of the input in characters (`size`): the longest text the pattern writes in the language, so that the half of the
 * day and the names of the month and the weekday are seen, and no less than `least`. A character of Chinese is as wide as two.
 * What a function writes is not known.
 */
export function timeSize(pattern: unknown, calendar: CalendarData | undefined, least = 10): number {
  if (typeof pattern !== 'string') return least;
  const width = (month: number, day: number, hour: number) =>
    [...format(createDate(2000, month, day, hour, 58, 58), pattern, calendar)].reduce((sum, letter) => sum + (letter > '\u2e7f' ? 2 : 1), 0);
  /** The place of the longest one of so many texts. */
  const longest = (count: number, widthAt: (index: number) => number) => {
    const widths = Array.from({ length: count }, (_, index) => widthAt(index));
    return widths.indexOf(Math.max(...widths));
  };
  // The parts are looked for one after another: a name is as long with every hour.
  const hour = longest(24, (index) => width(11, 20, index));
  const month = longest(12, (index) => width(index, 20, hour));
  const day = 20 + longest(7, (index) => width(month, 20 + index, hour));
  return Math.max(least, width(month, day, hour));
}

export const isTwelveHours = (columns: readonly TimeColumn[]): boolean => columns.includes('period');

const two = (value: number) => String(value).padStart(2, '0');

/** The numbers from 0 up to the limit, by whole steps: a part of a step is dropped, and one below 1 is 1. */
function stepped(limit: number, step: number): number[] {
  const whole = Math.min(limit, Math.max(1, Math.floor(step) || 1));
  return Array.from({ length: Math.ceil(limit / whole) }, (_, index) => index * whole);
}

/** The numbers of a column for the time shown. `periodNames` writes the morning and the afternoon. */
export function itemsOf(
  column: TimeColumn,
  time: Date,
  columns: readonly TimeColumn[],
  options: TimeOptions,
  disabled: DisabledTimes,
  periodNames: readonly [string, string]
): TimeItem[] {
  const { hour, minute } = partsOf(time);
  const twelve = isTwelveHours(columns);
  const hours = disabled.disabledHours?.() ?? [];
  let items: TimeItem[];
  if (column === 'hour') {
    const afternoon = hour >= 12 ? 12 : 0;
    items = stepped(twelve ? 12 : 24, options.hourStep ?? 1).map((shown) => {
      const value = twelve ? afternoon + shown : shown;
      return { value, text: two(twelve && shown === 0 ? 12 : shown), disabled: hours.includes(value) };
    });
  } else if (column === 'minute') {
    const off = disabled.disabledMinutes?.(hour) ?? [];
    items = stepped(60, options.minuteStep ?? 1).map((value) => ({ value, text: two(value), disabled: off.includes(value) }));
  } else if (column === 'second') {
    const off = disabled.disabledSeconds?.(hour, minute) ?? [];
    items = stepped(60, options.secondStep ?? 1).map((value) => ({ value, text: two(value), disabled: off.includes(value) }));
  } else {
    // A half of the day is disabled when all its hours are.
    items = [0, 12].map((value, index) => ({
      value,
      text: periodNames[index],
      disabled: Array.from({ length: 12 }, (_, offset) => value + offset).every((each) => hours.includes(each))
    }));
  }
  return options.hideDisabledOptions ? items.filter((item) => !item.disabled) : items;
}

/**
 * "Now" as the columns can give it: the parts smaller than the smallest column are zero, as in a time that is typed. A pattern
 * that names no hour, minute or second hides the whole time: it stays.
 */
export function inColumns(time: Date, columns: readonly TimeColumn[]): Date {
  if (columns.includes('second')) return withTime(time, {});
  if (columns.includes('minute')) return withTime(time, { second: 0 });
  return withTime(time, columns.includes('hour') ? { minute: 0, second: 0 } : {});
}

/** The number of a column that the time has. */
export function valueOf(column: TimeColumn, time: Date): number {
  const parts = partsOf(time);
  if (column === 'period') return parts.hour >= 12 ? 12 : 0;
  return parts[column];
}

/** The time with the number chosen in a column. */
export function applyTime(time: Date, column: TimeColumn, value: number): Date {
  if (column === 'period') return withTime(time, { hour: (partsOf(time).hour % 12) + value });
  return withTime(time, { [column]: value });
}

/** Whether the time is one that can be chosen. */
export function isTimeAllowed(time: Date, disabled: DisabledTimes): boolean {
  const { hour, minute, second } = partsOf(time);
  return !(
    disabled.disabledHours?.().includes(hour) ||
    disabled.disabledMinutes?.(hour).includes(minute) ||
    disabled.disabledSeconds?.(hour, minute).includes(second)
  );
}
