/**
 * The one file that does date math (specs/date-picker.md, D1): the pickers speak in native `Date` values and ask here. It is
 * the only importer of `dayjs`, so a public adapter of the consumer's own can take its place later.
 */
import dayjs, { type Dayjs } from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat.js';
import customParseFormat from 'dayjs/plugin/customParseFormat.js';
import quarterOfYear from 'dayjs/plugin/quarterOfYear.js';
import weekOfYear from 'dayjs/plugin/weekOfYear.js';
import weekYear from 'dayjs/plugin/weekYear.js';

dayjs.extend(advancedFormat);
dayjs.extend(customParseFormat);
dayjs.extend(quarterOfYear);
dayjs.extend(weekOfYear);
dayjs.extend(weekYear);

/**
 * The calendar data of a language, in the shape of a `dayjs` locale: the name, the names of months and days, the first day of
 * the week, the week rule. The locales of `dayjs` fit it.
 */
export interface CalendarData {
  name: string;
  /** The first day of the week: 0 is Sunday. */
  weekStart?: number;
}

/** A period of the calendar. A week starts where the calendar data say. */
export type DateUnit = 'date' | 'week' | 'month' | 'quarter' | 'year' | 'decade';
export type TimeUnit = 'hour' | 'minute' | 'second';

/** The calendars that `dayjs` holds, by the names it finds them by. */
const known = new Map<string, CalendarData>([['en', { name: 'en' }]]);

const textOf = (value: unknown) => JSON.stringify(value, (_, part) => (typeof part === 'function' ? String(part) : part));

/**
 * Whether two calendars say the same. What they hold is compared, not the objects: an owner may build them anew at every
 * drawing, and a server for every request, and each would stay registered.
 */
function sameCalendar(a: CalendarData, b: CalendarData): boolean {
  const keys = Object.keys(a) as Array<keyof CalendarData>;
  return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key] || textOf(a[key]) === textOf(b[key]));
}

/**
 * `dayjs` finds a locale by name when it parses, so data that are not registered yet are registered. Other data of a name that
 * is taken (the same language with another first day of the week) get a name of their own, so both can be on one page.
 */
function nameOf(data: CalendarData | undefined): string {
  if (!data) return 'en';
  let name = data.name;
  for (let copy = 2; ; copy += 1) {
    const holder = known.get(name);
    if (!holder) break;
    if (sameCalendar(holder, data)) return name;
    name = `${data.name}-${copy}`;
  }
  // What the data leave out, such as the names of the English months, is English.
  dayjs.locale({ ...dayjs.Ls.en, ...data, name }, undefined, true);
  known.set(name, { ...data });
  return name;
}

const wrap = (date: Date, data?: CalendarData): Dayjs => dayjs(date).locale(nameOf(data));

export const isValidDate = (date: unknown): date is Date => date instanceof Date && !Number.isNaN(date.getTime());

/** The date when it is a valid one. */
export const validDate = (date: unknown): Date | undefined => (isValidDate(date) ? date : undefined);

/** A date of a local calendar day; a day past the end of the month goes on into the next one. */
export function createDate(year: number, month: number, day: number, hour = 0, minute = 0, second = 0): Date {
  const date = new Date(2000, 0, 1, hour, minute, second, 0);
  // `new Date(5, 0, 1)` means 1905: the full year is set on its own.
  date.setFullYear(year, month, day);
  return date;
}

export interface DateParts {
  year: number;
  /** 0 is January. */
  month: number;
  day: number;
  /** 0 is Sunday. */
  weekday: number;
  hour: number;
  minute: number;
  second: number;
}

export const partsOf = (date: Date): DateParts => ({
  year: date.getFullYear(),
  month: date.getMonth(),
  day: date.getDate(),
  weekday: date.getDay(),
  hour: date.getHours(),
  minute: date.getMinutes(),
  second: date.getSeconds()
});

/** The date with another time of day. */
export function withTime(date: Date, time: Partial<Record<TimeUnit, number>>): Date {
  const next = new Date(date.getTime());
  next.setHours(time.hour ?? next.getHours(), time.minute ?? next.getMinutes(), time.second ?? next.getSeconds(), 0);
  return next;
}

/** The first moment of the period that holds the date. A decade starts in a year that ends in 0. */
export function startOf(date: Date, unit: DateUnit, data?: CalendarData): Date {
  if (unit === 'decade') return createDate(Math.floor(date.getFullYear() / 10) * 10, 0, 1);
  return wrap(date, data).startOf(unit).toDate();
}

/** The last day of the period that holds the date, at its first moment. */
export function lastDayOf(date: Date, unit: DateUnit, data?: CalendarData): Date {
  if (unit === 'decade') return createDate(startOf(date, 'decade').getFullYear() + 9, 11, 31);
  return wrap(date, data).endOf(unit).startOf('date').toDate();
}

/** The date moved by `amount` periods; the day of a month that does not have it becomes the last one. */
export function addDate(date: Date, amount: number, unit: DateUnit): Date {
  const start = wrap(date);
  if (unit === 'decade') return start.add(amount * 10, 'year').toDate();
  if (unit === 'quarter') return start.add(amount * 3, 'month').toDate();
  return start.add(amount, unit === 'date' ? 'day' : unit).toDate();
}

export const addTime = (date: Date, amount: number, unit: TimeUnit): Date => wrap(date).add(amount, unit).toDate();

const keyOf = (date: Date, unit: DateUnit, data?: CalendarData) => startOf(date, unit, data).getTime();

/** Whether the two dates are in the same period. */
export const isSame = (a: Date, b: Date, unit: DateUnit, data?: CalendarData): boolean => keyOf(a, unit, data) === keyOf(b, unit, data);

/** Whether the period of `a` is before the period of `b`. */
export const isBefore = (a: Date, b: Date, unit: DateUnit, data?: CalendarData): boolean => keyOf(a, unit, data) < keyOf(b, unit, data);

/** The day the week starts on: 0 is Sunday. */
export const firstDayOfWeek = (data?: CalendarData): number => data?.weekStart ?? 0;

/** The number of the week in its week year. */
export const weekNumber = (date: Date, data?: CalendarData): number => wrap(date, data).week();

export const format = (date: Date, pattern: string, data?: CalendarData): string => wrap(date, data).format(pattern);

/** The tokens of a pattern that name a month, long before short; text in brackets is not a token. */
const MONTH_TOKEN = /\[[^\]]*\]|MMMM|MMM/g;

/** Every way the language writes the name of a month, long and short, alone and beside a day, with the number of the month. */
function monthNames(token: string, data: CalendarData | undefined): Array<{ name: string; month: number }> {
  return Array.from({ length: 12 }, (_, month) => {
    const day = wrap(createDate(2001, month, 1), data);
    const beside = day.format(`D ${token}`).slice(2);
    return [day.format(token), beside].map((name) => ({ name: name.toLocaleLowerCase(), month: month + 1 }));
  })
    .flat()
    // The longest first, so that a name is not taken for a shorter one that begins it.
    .sort((a, b) => b.name.length - a.name.length);
}

/**
 * Puts the number of a month in the place of its name, in the text and in the pattern. `dayjs` reads names in one letter case
 * only, and reads some forms (the Russian "декабря") as a month of the next year.
 */
function numberMonth(text: string, pattern: string, data: CalendarData | undefined): [string, string] | null {
  const token = [...pattern.matchAll(MONTH_TOKEN)].find((match) => !match[0].startsWith('['));
  if (!token) return [text, pattern];
  const lower = text.toLocaleLowerCase();
  const found = monthNames(token[0], data).find((month) => lower.includes(month.name));
  if (!found) return null;
  const at = lower.indexOf(found.name);
  return [
    text.slice(0, at) + found.month + text.slice(at + found.name.length),
    `${pattern.slice(0, token.index)}M${pattern.slice(token.index + token[0].length)}`
  ];
}

/**
 * Reads a text by the patterns, in order, strictly: what the pattern would write has to be what stands there (letters in any
 * case). A week pattern (`wo`, `w`) cannot be read by `dayjs`, so it is found by writing the weeks of the year.
 */
export function parse(text: string, patterns: readonly string[], data?: CalendarData): Date | null {
  const typed = text.trim();
  if (!typed) return null;
  const name = nameOf(data);
  for (const pattern of patterns) {
    if (/w/.test(pattern.replace(/\[[^\]]*\]/g, ''))) {
      const found = parseWeek(typed, pattern, data);
      if (found) return found;
      continue;
    }
    const numbered = numberMonth(typed, pattern, data);
    if (!numbered) continue;
    const [value, form] = numbered;
    // `dayjs` reads AM and PM in the letter case of the pattern only: the other cases are tried as well.
    for (const written of new Set([value, value.toLocaleLowerCase(), value.toLocaleUpperCase()])) {
      const read = dayjs(written, form, name);
      if (!read.isValid()) continue;
      // `dayjs` takes some words for the wrong half of the day (the Russian "дня", the Chinese "中午"): the other half is
      // tried as well.
      const date = read.toDate();
      for (const each of [date, withTime(date, { hour: (date.getHours() + 12) % 24 })]) {
        // The comparison is the strictness: it also refuses a day that its month does not have.
        if (format(each, form, data).toLocaleLowerCase() === value.toLocaleLowerCase()) return each;
      }
    }
  }
  return null;
}

/** A day on which no time zone changes its clock, so that no time of day is refused for the day it is read on. */
const ANY_DAY = '2001-01-15';
/** The tokens of a pattern that name a part of a date; text in brackets is not a token. */
const DATE_TOKEN = /[YMDdQWwGgXx]/;

/**
 * Reads a time of day by the patterns, in order. The date of the answer means nothing, unless the pattern itself names one.
 */
export function parseTime(text: string, patterns: readonly string[], data?: CalendarData): Date | null {
  const typed = text.trim();
  if (!typed) return null;
  for (const pattern of patterns) {
    const dated = DATE_TOKEN.test(pattern.replace(/\[[^\]]*\]/g, ''));
    const read = dated ? parse(typed, [pattern], data) : parse(`${ANY_DAY} ${typed}`, [`YYYY-MM-DD ${pattern}`], data);
    if (read) return read;
  }
  return null;
}

/** The first day of the week that the pattern writes as `text`, looked for in the years the text may name. */
function parseWeek(text: string, pattern: string, data?: CalendarData): Date | null {
  const year = Number(/\d{4}/.exec(text)?.[0]);
  if (!year) return null;
  const wanted = text.toLocaleLowerCase();
  const end = createDate(year + 1, 0, 15);
  for (let day = startOf(createDate(year - 1, 11, 15), 'week', data); day <= end; day = addDate(day, 1, 'week')) {
    if (format(day, pattern, data).toLocaleLowerCase() === wanted) return day;
  }
  return null;
}
