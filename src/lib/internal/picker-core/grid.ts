/**
 * What a panel of a picker shows and where the keys move in it (specs/date-picker.md, P1 to P4 and the keyboard table).
 * Pure functions over the date adapter.
 */
import {
  addDate,
  createDate,
  firstDayOfWeek,
  format,
  isBefore,
  isSame,
  lastDayOf,
  partsOf,
  startOf,
  type DateUnit
} from './adapter.js';
import type { DatePickerLocale, PickerType } from './locale.js';

/** A panel: what one of its cells stands for. A week is chosen on the panel of days. */
export type PanelMode = 'date' | 'month' | 'quarter' | 'year' | 'decade';

export const PANEL_MODES = ['date', 'month', 'quarter', 'year', 'decade'] as const;

export interface PanelCell {
  date: Date;
  /** Of the month, the year, the decade or the century the panel shows, not of a neighbor. */
  inView: boolean;
  text: string;
  /** The name of the cell for assistive technology. */
  name: string;
}

/** What the `cellRender` of a picker gets for a cell. */
export interface DateCell {
  date: Date;
  type: PanelMode;
  today: boolean;
  selected: boolean;
  inView: boolean;
  text: string;
}

export const COLUMNS: Record<PanelMode, number> = { date: 7, month: 3, quarter: 4, year: 3, decade: 3 };

/** The panel a picker starts on. */
export const baseMode = (picker: PickerType): PanelMode => (picker === 'week' ? 'date' : picker);

const rowsOf = <T>(cells: T[], columns: number): T[][] =>
  Array.from({ length: cells.length / columns }, (_, row) => cells.slice(row * columns, (row + 1) * columns));

const range = (length: number) => Array.from({ length }, (_, index) => index);

const yearName = (year: number) => String(year).padStart(4, '0');

/**
 * The name of a month cell holds the text it shows (WCAG 2.5.3): the full name where the text is a word of it ("May 2026",
 * "2026年1月"), else the text and the year ("Jan 2026"), or a number and the full name ("01 January 2026").
 */
function monthName(text: string, full: string, year: number): string {
  // A number is not a part of another one: the "02" of February is not the one in "2026".
  const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const whole = new RegExp(`(?:^|\\D)${escaped}(?![\\p{L}\\d])`, 'u').test(full);
  if (whole) return full;
  return /\p{L}/u.test(text) ? `${text} ${yearName(year)}` : `${text} ${full}`;
}

/** The first year of the century of the date. */
export const centuryOf = (date: Date): number => Math.floor(date.getFullYear() / 100) * 100;

/** The rows of cells of a panel that shows the period around `view`. */
export function cellsOf(mode: PanelMode, view: Date, locale: DatePickerLocale): PanelCell[][] {
  const { calendar, patterns } = locale;
  const { year, month } = partsOf(view);
  let cells: PanelCell[];
  if (mode === 'date') {
    const first = startOf(createDate(year, month, 1), 'week', calendar);
    // Six weeks hold any month, whatever its first day.
    cells = range(42).map((index) => {
      const date = addDate(first, index, 'date');
      return {
        date,
        inView: date.getMonth() === month,
        text: String(date.getDate()),
        name: format(date, patterns.day, calendar)
      };
    });
  } else if (mode === 'month') {
    cells = range(12).map((index) => {
      const date = createDate(year, index, 1);
      const text = format(date, patterns.monthCell, calendar);
      return { date, inView: true, text, name: monthName(text, format(date, patterns.month, calendar), year) };
    });
  } else if (mode === 'quarter') {
    cells = range(4).map((index) => {
      const date = createDate(year, index * 3, 1);
      return { date, inView: true, text: `Q${index + 1}`, name: `Q${index + 1} ${yearName(year)}` };
    });
  } else if (mode === 'year') {
    const decade = startOf(view, 'decade').getFullYear();
    // A year at each side leads into the neighbor decade.
    cells = range(12).map((index) => {
      const value = decade - 1 + index;
      return { date: createDate(value, 0, 1), inView: index > 0 && index < 11, text: yearName(value), name: yearName(value) };
    });
  } else {
    const century = centuryOf(view);
    cells = range(12).map((index) => {
      const value = century - 10 + index * 10;
      const text = `${yearName(value)}-${yearName(value + 9)}`;
      return { date: createDate(value, 0, 1), inView: index > 0 && index < 11, text, name: text };
    });
  }
  return rowsOf(cells, COLUMNS[mode]);
}

/** The heads of the weekday columns, from the first day of the week of the language. */
export function weekdaysOf(locale: DatePickerLocale): Array<{ short: string; name: string }> {
  const { calendar, patterns } = locale;
  // 2023-01-01 was a Sunday.
  const first = createDate(2023, 0, 1 + firstDayOfWeek(calendar));
  return range(7).map((index) => {
    const date = addDate(first, index, 'date');
    return { short: format(date, patterns.weekdayShort, calendar), name: format(date, patterns.weekday, calendar) };
  });
}

/**
 * Where a key moves the cursor of a grid: `null` when the key is not one of the grid. `mirrored` swaps the horizontal arrows
 * (right-to-left).
 */
export function moveCursor(
  cursor: Date,
  key: string,
  shift: boolean,
  mode: PanelMode,
  locale: DatePickerLocale,
  mirrored: boolean
): Date | null {
  const unit: DateUnit = mode;
  const columns = COLUMNS[mode];
  const step = (amount: number) => addDate(cursor, amount, unit);
  switch (key) {
    case 'ArrowLeft':
      return step(mirrored ? 1 : -1);
    case 'ArrowRight':
      return step(mirrored ? -1 : 1);
    case 'ArrowUp':
      return step(-columns);
    case 'ArrowDown':
      return step(columns);
    case 'Home':
    case 'End': {
      const end = key === 'End';
      if (mode === 'date') return end ? lastDayOf(cursor, 'week', locale.calendar) : startOf(cursor, 'week', locale.calendar);
      const cells = cellsOf(mode, cursor, locale);
      const row = cells.find((cellsOfRow) => cellsOfRow.some((cell) => isSame(cell.date, cursor, unit, locale.calendar))) as PanelCell[];
      return step(
        (end ? row[row.length - 1] : row[0]).date.getTime() === startOf(cursor, unit, locale.calendar).getTime()
          ? 0
          : offsetBetween(cursor, (end ? row[row.length - 1] : row[0]).date, mode)
      );
    }
    case 'PageUp':
    case 'PageDown': {
      const back = key === 'PageUp' ? -1 : 1;
      if (mode === 'date') return addDate(cursor, back, shift ? 'year' : 'month');
      if (mode === 'month' || mode === 'quarter') return addDate(cursor, back, 'year');
      if (mode === 'year') return addDate(cursor, back, 'decade');
      return addDate(cursor, back * 10, 'decade');
    }
    default:
      return null;
  }
}

/** How many cells of the panel lie from one date to another. */
function offsetBetween(from: Date, to: Date, mode: PanelMode): number {
  const months = (date: Date) => date.getFullYear() * 12 + date.getMonth();
  const size = { date: 1, month: 1, quarter: 3, year: 12, decade: 120 }[mode];
  return Math.round((months(to) - Math.floor(months(from) / size) * size) / size);
}

/** The step of the two header buttons on each side: the near one and the far one. */
export const HEADER_STEPS: Record<PanelMode, { near?: DateUnit; far: { amount: number; unit: DateUnit } }> = {
  date: { near: 'month', far: { amount: 1, unit: 'year' } },
  month: { far: { amount: 1, unit: 'year' } },
  quarter: { far: { amount: 1, unit: 'year' } },
  year: { far: { amount: 1, unit: 'decade' } },
  decade: { far: { amount: 10, unit: 'decade' } }
};

/** The first and the last day of the period a panel shows. */
export function shownPeriod(mode: PanelMode, view: Date): [Date, Date] {
  if (mode === 'decade') {
    const century = centuryOf(view);
    return [createDate(century, 0, 1), createDate(century + 99, 11, 31)];
  }
  const unit: DateUnit = mode === 'date' ? 'month' : mode === 'year' ? 'decade' : 'year';
  return [startOf(view, unit), lastDayOf(view, unit)];
}

/** The date, or the limit it is past. */
export function nearestDate(date: Date, min: Date | undefined, max: Date | undefined): Date {
  if (min && isBefore(date, min, 'date')) return min;
  return max && isBefore(max, date, 'date') ? max : date;
}

/** Whether a panel stands above the one of the picker: a cell of it holds several values. */
export const isAbove = (mode: PanelMode | 'week', unit: DateUnit): mode is PanelMode =>
  mode !== 'week' && PANEL_MODES.indexOf(mode) > Math.max(0, PANEL_MODES.indexOf(unit as PanelMode));

const MONTHS_IN: Partial<Record<DateUnit, number>> = { month: 1, quarter: 3, year: 12, decade: 120 };

/**
 * Whether every value (`unit`) of a period of a panel above the one of the picker is refused (P6). It stops at the first that is
 * not, and asks about the last one first: that answers "nothing before today" at once. A decade has 3650 days, so they are
 * counted without the date library, which would take most of the time.
 */
export function isAllRefused(
  date: Date,
  mode: PanelMode,
  unit: DateUnit,
  calendar: DatePickerLocale['calendar'],
  refused: (date: Date) => boolean
): boolean {
  const months = MONTHS_IN[mode]!;
  const year = mode === 'decade' ? Math.floor(date.getFullYear() / 10) * 10 : date.getFullYear();
  const month = Math.floor(date.getMonth() / months) * months;
  const last = createDate(year, month + months, 0);
  const step = MONTHS_IN[unit];
  if (step) {
    for (let index = months - step; index >= 0; index -= step) {
      if (!refused(createDate(year, month + index, 1))) return false;
    }
    return true;
  }
  const start = (each: Date) => (unit === 'week' ? startOf(each, unit, calendar) : each);
  if (!refused(start(last))) return false;
  const days = unit === 'week' ? 7 : 1;
  let each = start(createDate(year, month, 1));
  while (each <= last) {
    if (!refused(each)) return false;
    each = createDate(each.getFullYear(), each.getMonth(), each.getDate() + days);
  }
  return true;
}

/** Whether the whole period of `view` lies outside the limits: a button that leads only there is disabled (P6). */
export function outsideLimits(mode: PanelMode, view: Date, min: Date | undefined, max: Date | undefined): boolean {
  const [first, last] = shownPeriod(mode, view);
  return Boolean((min && isBefore(last, min, 'date')) || (max && isBefore(max, first, 'date')));
}
