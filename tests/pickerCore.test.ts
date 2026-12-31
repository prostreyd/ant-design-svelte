// The date adapter and the panels of the pickers (specs/date-picker.md, D1, P1 to P4, P6, the keyboard table).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import dayjs from 'dayjs';
import { fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { DatePicker, DateRangePicker, TimePicker, TimeRangePicker } from '../src/lib/index';
import {
  addDate,
  addTime,
  createDate,
  firstDayOfWeek,
  format,
  isBefore,
  isSame,
  isValidDate,
  lastDayOf,
  parse,
  partsOf,
  startOf,
  weekNumber,
  withTime
} from '../src/lib/internal/picker-core/adapter';
import { baseMode, cellsOf, isAllRefused, moveCursor, outsideLimits, shownPeriod, weekdaysOf } from '../src/lib/internal/picker-core/grid';
import en from '../src/lib/DatePicker/locales/en';
import ru from '../src/lib/DatePicker/locales/ru';
import zhCn from '../src/lib/DatePicker/locales/zh-cn';

/** `YYYY-MM-DD` of a date, to read the results. */
const day = (date: Date) => format(date, 'YYYY-MM-DD');
const date = (text: string) => {
  const [year, month, dayOfMonth] = text.split('-').map(Number);
  return createDate(year, month - 1, dayOfMonth);
};

describe('D1: only the adapter does date math', () => {
  it('no other file of the library imports dayjs but the adapter and the locales (their data only)', () => {
    const root = join(import.meta.dirname, '..', 'src', 'lib');
    const files = (folder: string): string[] =>
      readdirSync(folder).flatMap((name) => {
        const path = join(folder, name);
        return statSync(path).isDirectory() ? files(path) : /\.(ts|svelte)$/.test(name) ? [path] : [];
      });
    const importers = files(root)
      .filter((file) => /from 'dayjs|import\('dayjs/.test(readFileSync(file, 'utf8')))
      .map((file) => file.slice(root.length + 1))
      .sort();
    expect(importers).toEqual(['DatePicker/locales/ru.ts', 'DatePicker/locales/zh-cn.ts', 'internal/picker-core/adapter.ts']);
    for (const locale of ['ru', 'zh-cn']) {
      expect(readFileSync(join(root, 'DatePicker', 'locales', `${locale}.ts`), 'utf8').match(/from 'dayjs[^']*'/g)).toEqual([`from 'dayjs/locale/${locale}.js'`]);
    }
  });
});

describe('adapter', () => {
  it('createDate: a local day, also of a year below 100, and a day past the end goes on', () => {
    expect(partsOf(createDate(2026, 11, 1))).toEqual({ year: 2026, month: 11, day: 1, weekday: 2, hour: 0, minute: 0, second: 0 });
    expect(createDate(99, 0, 1).getFullYear()).toBe(99);
    expect(day(createDate(2026, 0, 32))).toBe('2026-02-01');
    expect(partsOf(createDate(2026, 0, 1, 10, 20, 30))).toMatchObject({ hour: 10, minute: 20, second: 30 });
  });

  it('isValidDate: a Date with a time', () => {
    expect(isValidDate(new Date())).toBe(true);
    expect(isValidDate(new Date('nonsense'))).toBe(false);
    expect(isValidDate('2026-01-01')).toBe(false);
    expect(isValidDate(null)).toBe(false);
  });

  it('withTime and addTime', () => {
    const moment = createDate(2026, 4, 5, 1, 2, 3);
    expect(format(withTime(moment, { hour: 23 }), 'HH:mm:ss')).toBe('23:02:03');
    expect(format(withTime(moment, { minute: 0, second: 0 }), 'HH:mm:ss')).toBe('01:00:00');
    expect(format(addTime(moment, 90, 'minute'), 'HH:mm')).toBe('02:32');
    expect(day(moment)).toBe('2026-05-05');
  });

  it('startOf and lastDayOf: every period, the week by the language', () => {
    const moment = date('2026-12-01');
    expect(day(startOf(moment, 'week', en.calendar))).toBe('2026-11-29');
    expect(day(startOf(moment, 'week', ru.calendar))).toBe('2026-11-30');
    expect(day(startOf(moment, 'month'))).toBe('2026-12-01');
    expect(day(startOf(moment, 'quarter'))).toBe('2026-10-01');
    expect(day(startOf(moment, 'year'))).toBe('2026-01-01');
    expect(day(startOf(moment, 'decade'))).toBe('2020-01-01');
    expect(day(lastDayOf(moment, 'month'))).toBe('2026-12-31');
    expect(day(lastDayOf(moment, 'decade'))).toBe('2029-12-31');
    expect(day(lastDayOf(moment, 'week', ru.calendar))).toBe('2026-12-06');
  });

  it('addDate: a month that is shorter ends on its last day; quarters and decades', () => {
    expect(day(addDate(date('2026-01-31'), 1, 'month'))).toBe('2026-02-28');
    expect(day(addDate(date('2024-02-29'), 1, 'year'))).toBe('2025-02-28');
    expect(day(addDate(date('2026-01-15'), 1, 'quarter'))).toBe('2026-04-15');
    expect(day(addDate(date('2026-01-15'), -1, 'decade'))).toBe('2016-01-15');
    expect(day(addDate(date('2026-01-31'), 1, 'date'))).toBe('2026-02-01');
    expect(day(addDate(date('2026-01-31'), 2, 'week'))).toBe('2026-02-14');
  });

  it('isSame and isBefore by a period', () => {
    expect(isSame(date('2026-04-01'), date('2026-06-30'), 'quarter')).toBe(true);
    expect(isSame(date('2026-04-01'), date('2026-07-01'), 'quarter')).toBe(false);
    expect(isSame(date('2020-01-01'), date('2029-12-31'), 'decade')).toBe(true);
    expect(isBefore(date('2026-04-30'), date('2026-05-01'), 'month')).toBe(true);
    expect(isBefore(date('2026-05-01'), date('2026-05-31'), 'month')).toBe(false);
  });

  it('the first day of the week and the week numbers follow the language', () => {
    expect([firstDayOfWeek(en.calendar), firstDayOfWeek(ru.calendar), firstDayOfWeek(zhCn.calendar)]).toEqual([0, 1, 1]);
    // 2027-01-01 is a Friday: in English it is in week 1 of 2027, in Russian in week 53 of 2026.
    expect(weekNumber(date('2027-01-01'), en.calendar)).toBe(1);
    expect(weekNumber(date('2027-01-01'), ru.calendar)).toBe(53);
  });

  it('two calendars of one language with different first days work side by side', () => {
    const moment = date('2026-12-01');
    const monday = { name: 'en', weekStart: 1 };
    const saturday = { ...ru.calendar!, weekStart: 6 };
    // In turns, and as new objects each time, as an owner that draws again would give them.
    for (let turn = 0; turn < 2; turn += 1) {
      expect(day(startOf(moment, 'week', en.calendar))).toBe('2026-11-29');
      expect(day(startOf(moment, 'week', { ...monday }))).toBe('2026-11-30');
      expect(day(startOf(moment, 'week', ru.calendar))).toBe('2026-11-30');
      expect(day(startOf(moment, 'week', { ...saturday }))).toBe('2026-11-28');
    }
    // English data without the names get them; the names of another language stay its own, also when they are typed.
    expect(format(moment, 'dddd, MMMM Do YYYY', monday)).toBe('Tuesday, December 1st 2026');
    expect(day(parse('1 Dec 2026', ['D MMM YYYY'], monday)!)).toBe('2026-12-01');
    expect(day(parse('1 декабря 2026', ['D MMMM YYYY'], saturday)!)).toBe('2026-12-01');
    // January 3, 2027 is a Sunday: the last day of the week that starts on Monday, the first of the one that starts on Sunday.
    expect([weekNumber(date('2027-01-03'), monday), weekNumber(date('2027-01-03'), en.calendar)]).toEqual([1, 2]);
    // One object whose first day is changed is another calendar from then on.
    monday.weekStart = 3;
    expect(day(startOf(moment, 'week', monday))).toBe('2026-11-25');
  });

  it('a calendar that is built anew each time is registered once', () => {
    const build = () => ({ name: 'own', weekStart: 1, months: Array.from({ length: 12 }, (_, month) => `Month ${month + 1}`), ordinal: (n: number) => `${n}!` });
    const before = Object.keys(dayjs.Ls).length;
    for (let turn = 0; turn < 3; turn += 1) expect(format(date('2026-12-01'), 'MMMM Do', build())).toBe('Month 12 1!');
    expect(Object.keys(dayjs.Ls)).toHaveLength(before + 1);
    expect(format(date('2026-12-01'), 'MMMM Do', { ...build(), months: Array(12).fill('Moon') } as never)).toBe('Moon 1!');
  });

  it('format writes the names of the language', () => {
    expect(format(date('2026-12-01'), 'D MMMM YYYY', ru.calendar)).toBe('1 декабря 2026');
    expect(format(date('2026-12-01'), 'MMMM D, YYYY', en.calendar)).toBe('December 1, 2026');
    expect(format(date('2026-12-01'), 'YYYY-[Q]Q')).toBe('2026-Q4');
  });

  it.each([
    ['2026-12-01', ['YYYY-MM-DD'], '2026-12-01'],
    [' 2026-12-01 ', ['YYYY-MM-DD'], '2026-12-01'],
    ['01.12.2026', ['YYYY-MM-DD', 'DD.MM.YYYY'], '2026-12-01'],
    ['dec 1 2026', ['MMM D YYYY'], '2026-12-01'],
    ['2026-Q4', ['YYYY-[Q]Q'], '2026-10-01'],
    ['2026', ['YYYY'], '2026-01-01'],
    ['2026-12', ['YYYY-MM'], '2026-12-01']
  ])('parse: %j by %j', (text, patterns, expected) => {
    expect(day(parse(text, patterns)!)).toBe(expected);
  });

  it.each([['2026-02-30'], ['2026-13-01'], ['2026-1-1'], ['soon'], [''], ['   ']])('parse: %j is no date', (text) => {
    expect(parse(text, ['YYYY-MM-DD'])).toBeNull();
  });

  it('parse: names of the language, in any form and letter case', () => {
    // `dayjs` alone reads this one as December of 2027.
    expect(day(parse('1 декабря 2026', ['D MMMM YYYY'], ru.calendar)!)).toBe('2026-12-01');
    expect(day(parse('1 Декабря 2026', ['D MMMM YYYY'], ru.calendar)!)).toBe('2026-12-01');
    expect(day(parse('декабрь 2026', ['MMMM YYYY'], ru.calendar)!)).toBe('2026-12-01');
    expect(day(parse('1 дек. 2026', ['D MMM YYYY'], ru.calendar)!)).toBe('2026-12-01');
    expect(day(parse('5 мая 2026', ['D MMMM YYYY'], ru.calendar)!)).toBe('2026-05-05');
    expect(day(parse('JUNE 7, 2026', ['MMMM D, YYYY'])!)).toBe('2026-06-07');
    expect(day(parse('12月 1, 2026', ['MMM D, YYYY'], zhCn.calendar)!)).toBe('2026-12-01');
    expect(parse('1 декабря 2026', ['D MMMM YYYY'], en.calendar)).toBeNull();
    // Text in brackets is not a token, though it spells one.
    expect(day(parse('MMM 2026-05', ['[MMM] YYYY-MM'])!)).toBe('2026-05-01');
  });

  it('parse: a week is read back as it is written, by the week rule of the language', () => {
    for (const locale of [en, ru, zhCn]) {
      for (const first of ['2026-01-01', '2026-06-17', '2026-12-28', '2027-01-01']) {
        const text = format(date(first), 'gggg-wo', locale.calendar);
        const read = parse(text, ['gggg-wo'], locale.calendar);
        expect(read && format(read, 'gggg-wo', locale.calendar), `${first} ${text}`).toBe(text);
        expect(isSame(read!, date(first), 'week', locale.calendar), `${first} ${text}`).toBe(true);
      }
    }
    // The year of the week, not of its first day: the week of 1 January 2026 starts in 2025.
    expect(format(startOf(date('2026-01-01'), 'week'), 'gggg-wo')).toBe('2026-1st');
    expect(parse('2026-99th', ['gggg-wo'])).toBeNull();
    expect(parse('week', ['gggg-wo'])).toBeNull();
  });
});

describe('panels', () => {
  it.each([
    ['MM', 'MMMM YYYY', '01 January 2026', '02 February 2026'],
    ['M', 'MMMM YYYY', '1 January 2026', '2 February 2026'],
    ['MM', 'MM.YYYY', '01.2026', '02.2026'],
    ['M月', 'YYYY年M月', '2026年1月', '2026年2月'],
    ['MMM', 'MMMM YYYY', 'Jan 2026', 'Feb 2026']
  ])('P2: a month shown as %s and named %s: a number is not taken for a part of the year', (monthCell, month, first, second) => {
    const locale = { ...en, patterns: { ...en.patterns, monthCell, month } };
    const names = cellsOf('month', createDate(2026, 0, 1), locale).flat().map((each) => each.name);
    expect(names.slice(0, 2)).toEqual([first, second]);
  });

  it.each([
    ['month', 'date', 2024, 1, 29, '2024-2-1', '2024-2-29'],
    ['month', 'week', 2026, 7, 6, '2026-7-26', '2026-8-30'],
    ['quarter', 'date', 2026, 4, 91, '2026-4-1', '2026-6-30'],
    ['year', 'quarter', 2026, 5, 4, '2026-1-1', '2026-10-1'],
    ['decade', 'month', 2026, 5, 120, '2020-1-1', '2029-12-1'],
    ['decade', 'date', 50, 0, 3652, '50-1-1', '59-12-31']
  ] as const)('P6: a refused %s is asked about by each %s of it: the year %s, the month %s', (mode, unit, year, month, count, first, last) => {
    const asked = new Set<string>();
    const refused = isAllRefused(createDate(year, month, 1), mode, unit, en.calendar, (each) => {
      asked.add(`${each.getFullYear()}-${each.getMonth() + 1}-${each.getDate()}`);
      return true;
    });
    expect(refused).toBe(true);
    expect(asked.size).toBe(count);
    expect([asked.has(first), asked.has(last)]).toEqual([true, true]);
  });

  const texts = (rows: ReturnType<typeof cellsOf>) => rows.map((row) => row.map((cell) => cell.text));
  const inView = (rows: ReturnType<typeof cellsOf>) => rows.flat().filter((cell) => cell.inView).length;

  it('P1: six weeks of days from the first day of the week, the days of other months marked', () => {
    const rows = cellsOf('date', date('2026-12-15'), en);
    expect(rows).toHaveLength(6);
    expect(texts(rows)[0]).toEqual(['29', '30', '1', '2', '3', '4', '5']);
    expect(inView(rows)).toBe(31);
    expect(rows[0][2].name).toBe('December 1, 2026');
    expect(texts(cellsOf('date', date('2026-12-15'), ru))[0]).toEqual(['30', '1', '2', '3', '4', '5', '6']);
  });

  it('P1: the weekday heads start with the first day of the week', () => {
    expect(weekdaysOf(en).map((head) => head.short)).toEqual(['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']);
    expect(weekdaysOf(ru)[0]).toEqual({ short: 'пн', name: 'понедельник' });
    expect(weekdaysOf(zhCn).map((head) => head.short)).toEqual(['一', '二', '三', '四', '五', '六', '日']);
  });

  it('P4: months, quarters, years of a decade with one at each side, decades of a century', () => {
    expect(texts(cellsOf('month', date('2026-05-05'), en))).toEqual([['Jan', 'Feb', 'Mar'], ['Apr', 'May', 'Jun'], ['Jul', 'Aug', 'Sep'], ['Oct', 'Nov', 'Dec']]);
    expect(texts(cellsOf('quarter', date('2026-05-05'), en))).toEqual([['Q1', 'Q2', 'Q3', 'Q4']]);
    expect(cellsOf('quarter', date('2026-05-05'), en)[0][1].name).toBe('Q2 2026');
    const years = cellsOf('year', date('2026-05-05'), en);
    expect(texts(years)[0]).toEqual(['2019', '2020', '2021']);
    expect(texts(years)[3]).toEqual(['2028', '2029', '2030']);
    expect(inView(years)).toBe(10);
    const decades = cellsOf('decade', date('2026-05-05'), en);
    expect(texts(decades)[0]).toEqual(['1990-1999', '2000-2009', '2010-2019']);
    expect(inView(decades)).toBe(10);
    expect(decades[1][0].date.getFullYear()).toBe(2020);
  });

  it('the base panel of a picker', () => {
    expect([baseMode('date'), baseMode('week'), baseMode('month'), baseMode('quarter'), baseMode('year')]).toEqual(['date', 'date', 'month', 'quarter', 'year']);
  });

  it.each([
    ['date', 'ArrowLeft', false, '2026-12-14'],
    ['date', 'ArrowRight', false, '2026-12-16'],
    ['date', 'ArrowUp', false, '2026-12-08'],
    ['date', 'ArrowDown', false, '2026-12-22'],
    ['date', 'Home', false, '2026-12-13'],
    ['date', 'End', false, '2026-12-19'],
    ['date', 'PageUp', false, '2026-11-15'],
    ['date', 'PageDown', false, '2027-01-15'],
    ['date', 'PageUp', true, '2025-12-15'],
    ['date', 'PageDown', true, '2027-12-15'],
    ['month', 'ArrowRight', false, '2027-01-15'],
    ['month', 'ArrowUp', false, '2026-09-15'],
    ['month', 'Home', false, '2026-10-15'],
    ['month', 'End', false, '2026-12-15'],
    ['month', 'PageDown', false, '2027-12-15'],
    ['quarter', 'ArrowLeft', false, '2026-09-15'],
    ['quarter', 'ArrowDown', false, '2027-12-15'],
    ['quarter', 'Home', false, '2026-03-15'],
    ['quarter', 'End', false, '2026-12-15'],
    ['quarter', 'PageUp', false, '2025-12-15'],
    ['year', 'ArrowRight', false, '2027-12-15'],
    ['year', 'ArrowDown', false, '2029-12-15'],
    // The row of 2025 to 2027 in the grid that starts with 2019.
    ['year', 'Home', false, '2025-12-15'],
    ['year', 'End', false, '2027-12-15'],
    ['year', 'PageUp', false, '2016-12-15'],
    ['decade', 'ArrowRight', false, '2036-12-15'],
    ['decade', 'ArrowDown', false, '2056-12-15'],
    ['decade', 'PageDown', false, '2126-12-15']
  ] as const)('keys: %s %s (shift %s) moves from 2026-12-15 to %s', (mode, key, shift, expected) => {
    expect(day(moveCursor(date('2026-12-15'), key, shift, mode, en, false)!)).toBe(expected);
  });

  it('keys: Home and End on the first cell of a row stay there', () => {
    expect(day(moveCursor(date('2026-10-01'), 'Home', false, 'month', en, false)!)).toBe('2026-10-01');
    expect(day(moveCursor(date('2026-12-01'), 'End', false, 'month', en, false)!)).toBe('2026-12-01');
  });

  it('keys: the week of the language bounds Home and End; right-to-left swaps the horizontal arrows', () => {
    expect(day(moveCursor(date('2026-12-15'), 'Home', false, 'date', ru, false)!)).toBe('2026-12-14');
    expect(day(moveCursor(date('2026-12-15'), 'ArrowLeft', false, 'date', en, true)!)).toBe('2026-12-16');
    expect(day(moveCursor(date('2026-12-15'), 'ArrowRight', false, 'date', en, true)!)).toBe('2026-12-14');
  });

  it('keys: other keys are not of the grid', () => {
    expect(moveCursor(date('2026-12-15'), 'a', false, 'date', en, false)).toBeNull();
  });

  it('P6: the shown period of each panel, and whether it lies outside the limits', () => {
    const period = (mode: Parameters<typeof shownPeriod>[0]) => shownPeriod(mode, date('2026-05-05')).map(day);
    expect(period('date')).toEqual(['2026-05-01', '2026-05-31']);
    expect(period('month')).toEqual(['2026-01-01', '2026-12-31']);
    expect(period('quarter')).toEqual(['2026-01-01', '2026-12-31']);
    expect(period('year')).toEqual(['2020-01-01', '2029-12-31']);
    expect(period('decade')).toEqual(['2000-01-01', '2099-12-31']);
    const view = date('2026-05-05');
    expect(outsideLimits('date', view, date('2026-05-31'), undefined)).toBe(false);
    expect(outsideLimits('date', view, date('2026-06-01'), undefined)).toBe(true);
    expect(outsideLimits('date', view, undefined, date('2026-05-01'))).toBe(false);
    expect(outsideLimits('date', view, undefined, date('2026-04-30'))).toBe(true);
    expect(outsideLimits('date', view, undefined, undefined)).toBe(false);
  });
});

describe('a native reset of the form around a picker', () => {
  const morning = new Date(2026, 4, 6, 7, 8, 9);
  const evening = new Date(2026, 4, 9, 19, 8, 9);
  const pickers = [
    ['DatePicker', DatePicker, { value: morning }, ['2026-05-06']],
    ['DateRangePicker', DateRangePicker, { value: [morning, evening] }, ['2026-05-06', '2026-05-09']],
    ['TimePicker', TimePicker, { value: morning }, ['07:08:09']],
    ['TimeRangePicker', TimeRangePicker, { value: [morning, evening] }, ['07:08:09', '19:08:09']]
  ] as const;
  const texts = () => (screen.getAllByRole('combobox') as HTMLInputElement[]).map((input) => input.value);

  it.each(pickers)('%s keeps showing the value it holds, and shows a value that `onreset` gives', async (_, component, props, shown) => {
    vi.useFakeTimers();
    try {
      const form = document.createElement('form');
      document.body.append(form);
      const view = render(component as typeof DatePicker, { target: form, props: { 'aria-label': 'When', ...props } as never });
      await tick();
      expect(texts()).toEqual(shown);
      form.reset();
      await vi.runAllTimersAsync();
      expect(texts()).toEqual(shown);

      form.addEventListener('reset', () => void view.rerender({ value: null } as never), { once: true });
      form.reset();
      await vi.runAllTimersAsync();
      expect(texts()).toEqual(shown.map(() => ''));

      form.reset();
      view.unmount();
      await expect(vi.runAllTimersAsync()).resolves.not.toThrow();
      form.remove();
    } finally {
      vi.useRealTimers();
    }
  });

  it.each(pickers)('%s forgets the text that is being typed, and keeps it when the reset is prevented', async (_, component, props, shown) => {
    vi.useFakeTimers();
    const form = document.createElement('form');
    document.body.append(form);
    try {
      const onchange = vi.fn();
      const view = render(component as typeof DatePicker, { target: form, props: { 'aria-label': 'When', ...props, onchange } as never });
      const typed = shown.map((text) => text.replace('0', '1'));
      const type = async () => {
        for (const [index, input] of screen.getAllByRole('combobox').entries()) {
          input.focus();
          await fireEvent.input(input, { target: { value: typed[index] } });
        }
      };
      await type();
      const last = typed.length - 1;
      form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
      form.reset();
      await vi.advanceTimersByTimeAsync(10);
      expect(texts()[last]).toBe(typed[last]);

      onchange.mockClear();
      form.addEventListener('reset', () => void view.rerender({ value: null } as never), { once: true });
      form.reset();
      await vi.advanceTimersByTimeAsync(10);
      expect(texts()).toEqual(shown.map(() => ''));
      await fireEvent.keyDown(document.activeElement!, { key: 'Tab' });
      expect(onchange).not.toHaveBeenCalled();
      view.unmount();
    } finally {
      form.remove();
      vi.useRealTimers();
    }
  });
});
