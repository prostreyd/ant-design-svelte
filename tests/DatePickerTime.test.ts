// A time next to the date (specs/date-picker.md, T1 to T5, A4). The geometry and the scrolling are in e2e/date-picker.spec.ts.
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DatePicker from '../src/lib/DatePicker/DatePicker.svelte';
import ru from '../src/lib/DatePicker/locales/ru';
import { format } from '../src/lib/internal/picker-core/adapter';
import { applyTime, columnsOf, isTimeAllowed, itemsOf, timeFormat, valueOf } from '../src/lib/internal/picker-core/time';
import { button, cell, dialog, field, queryButton, removePopups } from './datePickerHelpers';

const named = { 'aria-label': 'Start', showTime: true };
const at = (value: Date | null | undefined) => (value ? format(value, 'YYYY-MM-DD HH:mm:ss.SSS') : 'null');
const column = (name: string) => screen.getByRole('listbox', { name });
const items = (name: string) => Array.from(column(name).querySelectorAll<HTMLElement>('[role="option"]'));
const texts = (name: string) => items(name).map((item) => item.textContent?.trim());
const option = (name: string, text: string) => items(name).find((item) => item.textContent?.trim() === text) as HTMLElement;
const selected = (name: string) => items(name).filter((item) => item.getAttribute('aria-selected') === 'true').map((item) => item.textContent?.trim());
const columnNames = () => screen.queryAllByRole('listbox').map((list) => list.getAttribute('aria-label'));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 15, 10, 30, 45, 500));
});
afterEach(() => {
  vi.useRealTimers();
  removePopups();
});

const open = async () => {
  const user = userEvent.setup();
  await user.click(field());
  return user;
};

describe('the columns of a time', () => {
  const time = new Date(2026, 0, 1, 14, 5, 9);

  it('the default pattern follows the hours and the seconds asked for', () => {
    expect(timeFormat({})).toBe('HH:mm:ss');
    expect(timeFormat({ showSecond: false })).toBe('HH:mm');
    expect(timeFormat({ use12Hours: true })).toBe('hh:mm:ss a');
    expect(timeFormat({ format: 'H.mm' })).toBe('H.mm');
  });

  it('T2: the pattern decides the columns', () => {
    expect(columnsOf('HH:mm:ss', {})).toEqual(['hour', 'minute', 'second']);
    expect(columnsOf('HH:mm', {})).toEqual(['hour', 'minute']);
    expect(columnsOf('mm:ss', {})).toEqual(['minute', 'second']);
    expect(columnsOf('h:mm A', {})).toEqual(['hour', 'minute', 'period']);
    expect(columnsOf('YYYY-MM-DD HH [hours, seconds]', {})).toEqual(['hour']);
    expect(columnsOf('HH:mm:ss', { showSecond: false, use12Hours: true })).toEqual(['hour', 'minute', 'period']);
  });

  it('T2: the numbers by the steps, in 24 and in 12 hours', () => {
    const list = (column: Parameters<typeof itemsOf>[0], columns: Parameters<typeof itemsOf>[2], options = {}) =>
      itemsOf(column, time, columns, options, {}, ['AM', 'PM']);
    expect(list('hour', ['hour'])).toHaveLength(24);
    expect(list('hour', ['hour'], { hourStep: 6 }).map((item) => item.text)).toEqual(['00', '06', '12', '18']);
    expect(list('minute', ['minute'], { minuteStep: 15 }).map((item) => item.value)).toEqual([0, 15, 30, 45]);
    expect(list('second', ['second'], { secondStep: 0 })).toHaveLength(60);
    // In 12 hours the list shows 12 first and gives the hours of the half of the day of the time.
    const twelve = list('hour', ['hour', 'period']);
    expect(twelve.map((item) => item.text).slice(0, 3)).toEqual(['12', '01', '02']);
    expect(twelve.map((item) => item.value).slice(0, 3)).toEqual([12, 13, 14]);
    expect(itemsOf('hour', new Date(2026, 0, 1, 3), ['hour', 'period'], {}, {}, ['AM', 'PM'])[1].value).toBe(1);
    expect(list('period', ['period']).map((item) => item.text)).toEqual(['AM', 'PM']);
  });

  it('T2: disabled numbers, also hidden ones; a half of the day with every hour disabled', () => {
    const disabled = {
      disabledHours: () => Array.from({ length: 12 }, (_, hour) => hour),
      disabledMinutes: (hour: number) => (hour === 14 ? [5] : []),
      disabledSeconds: (hour: number, minute: number) => (hour === 14 && minute === 5 ? [9] : [])
    };
    const list = (column: Parameters<typeof itemsOf>[0], options = {}) => itemsOf(column, time, ['hour', 'period'], options, disabled, ['AM', 'PM']);
    expect(list('period').map((item) => item.disabled)).toEqual([true, false]);
    expect(itemsOf('hour', time, ['hour'], {}, disabled, ['AM', 'PM']).filter((item) => item.disabled)).toHaveLength(12);
    expect(itemsOf('hour', time, ['hour'], { hideDisabledOptions: true }, disabled, ['AM', 'PM'])).toHaveLength(12);
    expect(list('minute').find((item) => item.value === 5)?.disabled).toBe(true);
    expect(list('second').find((item) => item.value === 9)?.disabled).toBe(true);
  });

  it('the number of a column of a time, and a time with another one', () => {
    expect([valueOf('hour', time), valueOf('minute', time), valueOf('second', time), valueOf('period', time)]).toEqual([14, 5, 9, 12]);
    expect(valueOf('period', new Date(2026, 0, 1, 3))).toBe(0);
    expect(applyTime(time, 'hour', 3).getHours()).toBe(3);
    expect(applyTime(time, 'minute', 59).getMinutes()).toBe(59);
    expect(applyTime(time, 'period', 0).getHours()).toBe(2);
    expect(applyTime(new Date(2026, 0, 1, 2), 'period', 12).getHours()).toBe(14);
  });

  it('T5: whether a time can be chosen', () => {
    expect(isTimeAllowed(time, {})).toBe(true);
    expect(isTimeAllowed(time, { disabledHours: () => [14] })).toBe(false);
    expect(isTimeAllowed(time, { disabledMinutes: () => [5] })).toBe(false);
    expect(isTimeAllowed(time, { disabledSeconds: () => [9] })).toBe(false);
  });
});

describe('DatePicker with a time', () => {
  it('T1, A4: the columns beside the calendar, named; the head has the chosen time', async () => {
    render(DatePicker, { props: { ...named, value: new Date(2026, 11, 24, 8, 15, 30) } });
    expect(field()).toHaveValue('2026-12-24 08:15:30');
    await open();
    expect(columnNames()).toEqual(['Hour', 'Minute', 'Second']);
    expect([selected('Hour'), selected('Minute'), selected('Second')]).toEqual([['08'], ['15'], ['30']]);
    expect(dialog()!.querySelector('.ads-picker-time-title')).toHaveTextContent('08:15:30');
  });

  it('T1: without a value nothing is marked and the head is empty', async () => {
    render(DatePicker, { props: named });
    await open();
    expect(selected('Hour')).toEqual([]);
    expect(dialog()!.querySelector('.ads-picker-time-title')).toHaveTextContent('');
  });

  it('only a date picker takes a time', async () => {
    render(DatePicker, { props: { ...named, picker: 'month' } });
    await open();
    expect(columnNames()).toEqual([]);
    expect(field()).toHaveAttribute('placeholder', 'Select month');
  });

  it('T2: showTime.format and the columns of 12 hours', async () => {
    render(DatePicker, { props: { ...named, showTime: { format: 'h:mm A' }, value: new Date(2026, 11, 24, 20, 5) } });
    expect(field()).toHaveValue('2026-12-24 8:05 PM');
    await open();
    expect(columnNames()).toEqual(['Hour', 'Minute', 'AM or PM']);
    expect([selected('Hour'), selected('AM or PM')]).toEqual([['08'], ['PM']]);
  });

  it('T2: a format of the values decides the columns when showTime has none', async () => {
    render(DatePicker, { props: { ...named, format: 'DD.MM HH:mm' } });
    await open();
    expect(columnNames()).toEqual(['Hour', 'Minute']);
  });

  it('T2: the first of several formats decides', async () => {
    render(DatePicker, { props: { ...named, format: ['HH', 'HH:mm'] } });
    await open();
    expect(columnNames()).toEqual(['Hour']);
  });

  it('T2: a function as the format leaves the default columns', async () => {
    render(DatePicker, { props: { ...named, format: () => 'x' } });
    await open();
    expect(columnNames()).toEqual(['Hour', 'Minute', 'Second']);
  });

  it('T4: the value waits for OK: a date, then the numbers of the time', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(DatePicker, { props: { ...named, onchange, onok } });
    const user = await open();
    expect(button('OK')).toBeDisabled();
    await user.click(cell('December 24, 2026'));
    expect(field()).toHaveValue('2026-12-24 00:00:00');
    await user.click(option('Hour', '18'));
    await user.click(option('Minute', '45'));
    expect(field()).toHaveValue('2026-12-24 18:45:00');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(button('OK'));
    expect(at(onchange.mock.calls[0][0])).toBe('2026-12-24 18:45:00.000');
    expect(at(onok.mock.calls[0][0])).toBe('2026-12-24 18:45:00.000');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('T3: a time chosen before a date takes today; a date keeps the time chosen', async () => {
    render(DatePicker, { props: named });
    const user = await open();
    await user.click(option('Hour', '09'));
    expect(field()).toHaveValue('2026-12-15 09:00:00');
    await user.click(cell('December 24, 2026'));
    expect(field()).toHaveValue('2026-12-24 09:00:00');
  });

  it('T3: defaultOpenValue gives the day and the time to start from', async () => {
    render(DatePicker, { props: { ...named, showTime: { defaultOpenValue: new Date(2027, 0, 2, 12, 30) } } });
    const user = await open();
    await user.click(cell('December 24, 2026'));
    expect(field()).toHaveValue('2026-12-24 12:30:00');
    await user.keyboard('{Escape}');
    await user.click(field());
    await user.click(option('Minute', '05'));
    expect(field()).toHaveValue('2027-01-02 12:05:00');
  });

  it('T4: with needConfirm={false} every choice is taken and the panel stays open', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: false, onchange } });
    const user = await open();
    await user.click(cell('December 24, 2026'));
    await user.click(option('Hour', '07'));
    expect(onchange.mock.calls.map(([value]) => at(value))).toEqual(['2026-12-24 00:00:00.000', '2026-12-24 07:00:00.000']);
    expect(dialog()).toBeVisible();
    expect(queryButton('OK')).toBeNull();
  });

  it('T4: "Now" fills the present moment without its milliseconds and waits for OK', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange, value: new Date(2026, 0, 1) } });
    const user = await open();
    expect(queryButton('Today')).toBeNull();
    await user.click(button('Now'));
    expect(field()).toHaveValue('2026-12-15 10:30:45');
    expect(dialog()!.querySelector('.ads-picker-grid')).toHaveAccessibleName('December 2026');
    await user.click(button('OK'));
    expect(at(onchange.mock.calls[0][0])).toBe('2026-12-15 10:30:45.000');
  });

  it('T5: a disabled time disables its number, "Now", OK and a typed text', async () => {
    const onchange = vi.fn();
    const disabledTime = vi.fn(() => ({ disabledHours: () => [10, 11] }));
    render(DatePicker, { props: { ...named, disabledTime, onchange, value: new Date(2026, 11, 24, 8) } });
    const user = await open();
    expect(option('Hour', '10')).toHaveAttribute('aria-disabled', 'true');
    await user.click(option('Hour', '10'));
    expect(field()).toHaveValue('2026-12-24 08:00:00');
    expect(button('Now')).toBeDisabled();
    await user.clear(field());
    await user.type(field(), '2026-12-24 11:00:00{Enter}');
    expect(onchange).not.toHaveBeenCalled();
    expect(disabledTime).toHaveBeenCalledWith(expect.any(Date));
  });

  it('T5: OK is disabled for a chosen time that is disabled', async () => {
    const disabledTime = (value: Date | null) => ({ disabledHours: () => (value && value.getDate() === 25 ? [0] : []) });
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, disabledTime, onchange } });
    const user = await open();
    await user.click(cell('December 25, 2026'));
    expect(button('OK')).toBeDisabled();
    await fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onchange).not.toHaveBeenCalled();
    await user.click(option('Hour', '01'));
    expect(button('OK')).toBeEnabled();
  });

  it('a typed date with a time is taken with Enter', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    const user = await open();
    await user.type(field(), '2027-01-05 06:07:08{Enter}');
    expect(at(onchange.mock.calls[0][0])).toBe('2027-01-05 06:07:08.000');
  });

  it('a preset with a time moves the panel and waits for OK', async () => {
    render(DatePicker, { props: { ...named, presets: [{ label: 'Deadline', value: new Date(2027, 2, 1, 17) }] } });
    const user = await open();
    await user.click(button('Deadline'));
    expect(field()).toHaveValue('2027-03-01 17:00:00');
    expect(dialog()!.querySelector('.ads-picker-grid')).toHaveAccessibleName('March 2027');
  });

  it('locale: the columns and "Now" in Russian', async () => {
    render(DatePicker, { props: { ...named, locale: ru } });
    await open();
    expect(columnNames()).toEqual(['Часы', 'Минуты', 'Секунды']);
    expect(button('Сейчас')).toBeInTheDocument();
  });

  it('A4: the keyboard moves in a column and between columns; Enter and Space take', async () => {
    render(DatePicker, { props: { ...named, value: new Date(2026, 11, 24, 8, 15, 30) } });
    const user = await open();
    option('Hour', '08').focus();
    const focused = () => `${document.activeElement?.closest('[role="listbox"]')?.getAttribute('aria-label')} ${document.activeElement?.textContent?.trim()}`;
    const steps: Array<[string, string]> = [
      ['{ArrowDown}', 'Hour 09'],
      ['{ArrowDown}', 'Hour 10'],
      ['{ArrowUp}', 'Hour 09'],
      ['{End}', 'Hour 23'],
      ['{ArrowDown}', 'Hour 23'],
      ['{Home}', 'Hour 00'],
      ['{ArrowUp}', 'Hour 00'],
      ['{ArrowRight}', 'Minute 15'],
      ['{ArrowRight}', 'Second 30'],
      ['{ArrowRight}', 'Second 30'],
      ['{ArrowLeft}', 'Minute 15'],
      ['{ArrowLeft}', 'Hour 00'],
      ['{ArrowLeft}', 'Hour 00']
    ];
    for (const [keys, expected] of steps) {
      await user.keyboard(keys);
      await waitFor(() => expect(focused(), keys).toBe(expected));
    }
    expect(field()).toHaveValue('2026-12-24 08:15:30');
    await user.keyboard('{Enter}');
    expect(field()).toHaveValue('2026-12-24 00:15:30');
    await user.keyboard('{ArrowDown} ');
    expect(field()).toHaveValue('2026-12-24 01:15:30');
  });

  it('A4: each column is one Tab stop; a disabled number takes no choice; other keys are left alone', async () => {
    render(DatePicker, { props: { ...named, disabledTime: () => ({ disabledHours: () => [0] }) } });
    const user = await open();
    for (const name of ['Hour', 'Minute', 'Second']) {
      expect(items(name).filter((item) => item.tabIndex === 0)).toHaveLength(1);
      // The box that scrolls is not a stop of its own (Firefox makes it one otherwise).
      expect(screen.getByRole('listbox', { name })).toHaveAttribute('tabindex', '-1');
    }
    option('Hour', '00').focus();
    await user.keyboard('{Enter}');
    expect(field()).toHaveValue('');
    for (const init of [{ key: 'ArrowDown', ctrlKey: true }, { key: 'ArrowDown', altKey: true }, { key: 'ArrowDown', metaKey: true }, { key: 'x' }]) {
      expect(await fireEvent.keyDown(option('Hour', '00'), init)).toBe(true);
    }
  });

  it('A4, A7: right-to-left swaps the arrows between the columns', async () => {
    render(DatePicker, { props: named });
    const user = await open();
    (dialog()!.querySelector('.ads-picker-time') as HTMLElement).style.direction = 'rtl';
    option('Hour', '10').focus();
    await user.keyboard('{ArrowLeft}');
    await waitFor(() => expect(document.activeElement?.closest('[role="listbox"]')).toBe(column('Minute')));
  });

  it('A4: a column left empty by hidden numbers is stepped over by nothing', async () => {
    render(DatePicker, {
      props: { ...named, showTime: { hideDisabledOptions: true }, disabledTime: () => ({ disabledMinutes: () => Array.from({ length: 60 }, (_, m) => m) }) }
    });
    const user = await open();
    expect(texts('Minute')).toEqual([]);
    option('Hour', '00').focus();
    await user.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(option('Hour', '00'));
  });

  it('A6: axe finds nothing in a panel with a time', async () => {
    render(DatePicker, { props: { ...named, showTime: { use12Hours: true } } });
    await open();
    const result = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
    expect(result.violations).toEqual([]);
  });

  it('the classes and styles of the parts reach the time panel', async () => {
    render(DatePicker, { props: { ...named, classNames: { body: 'b' }, styles: { body: { opacity: 1 } } } });
    await open();
    expect(dialog()!.querySelector('.ads-picker-time')).toHaveClass('b');
  });

  it('a value from the parent moves the marks of the time', async () => {
    const view = render(DatePicker, { props: { ...named, value: new Date(2026, 11, 24, 8) } });
    await open();
    await view.rerender({ value: new Date(2026, 11, 24, 21) });
    expect(selected('Hour')).toEqual(['21']);
  });
});

describe('T5: with needConfirm={false}, what is refused is never taken', () => {
  const morning = () => ({ disabledHours: () => [0, 1, 2, 3, 4, 5, 6, 7, 8] });

  it('a day whose carried time is refused is shown and waits for a time that is allowed', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: false, disabledTime: morning, onchange } });
    const user = await open();
    // The day comes with midnight, which is refused.
    await user.click(cell('December 18, 2026'));
    expect(field()).toHaveValue('2026-12-18 00:00:00');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(option('Hour', '10'));
    expect(onchange.mock.calls.map(([value]) => at(value))).toEqual(['2026-12-18 10:00:00.000']);
  });

  it('leaving without an allowed time brings the value back', async () => {
    const onchange = vi.fn();
    const value = new Date(2026, 11, 20, 12, 0, 0);
    render(DatePicker, { props: { ...named, value, needConfirm: false, disabledTime: () => ({ disabledSeconds: () => [0] }), onchange } });
    const user = await open();
    await user.click(cell('December 18, 2026'));
    await user.click(document.body);
    await waitFor(() => expect(field()).toHaveValue('2026-12-20 12:00:00'));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('a time chosen first does not take a day that is refused', async () => {
    const onchange = vi.fn();
    const today = (value: Date) => value.getDate() === 15;
    render(DatePicker, { props: { ...named, needConfirm: false, disabledDate: today, onchange } });
    const user = await open();
    await user.click(option('Hour', '10'));
    expect(onchange).not.toHaveBeenCalled();
    await user.click(document.body);
    await waitFor(() => expect(field()).toHaveValue(''));
    expect(onchange).not.toHaveBeenCalled();
  });
});

describe('the columns of a panel opened again', () => {
  it('start from the time, not from where the focus was', async () => {
    render(DatePicker, { props: { ...named, value: new Date(2026, 11, 15, 9, 20, 30) } });
    const user = await open();
    option('Hour', '09').focus();
    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(option('Hour', '11')).toHaveAttribute('tabindex', '0');
    await user.keyboard('{Escape}');
    await user.click(field());
    await waitFor(() => expect(option('Hour', '09')).toHaveAttribute('tabindex', '0'));
    expect(option('Hour', '11')).toHaveAttribute('tabindex', '-1');
  });
});

describe('AM and PM (specs/time-picker.md, L2 and F2)', () => {
  const morning = new Date(2026, 11, 15, 9, 5);

  it('the column names the halves of the day as the language writes the hour shown', async () => {
    render(DatePicker, { props: { ...named, value: morning, locale: ru, showTime: { format: 'h:mm a', use12Hours: true } } });
    await open();
    // 9:05 is a morning hour in Russian, 21:05 an evening one; 01:00 and 13:00 are named otherwise.
    expect(texts('Половина дня')).toEqual([format(morning, 'A', ru.calendar), format(new Date(2026, 11, 15, 21, 5), 'A', ru.calendar)]);
    expect(texts('Половина дня')).toEqual(['утра', 'вечера']);
  });

  it.each([
    ['h:mm a', '1:05 PM'],
    ['h:mm A', '1:05 pm'],
    ['h:mm a', '1:05 Pm']
  ])('a typed half of the day is read in any letter case (%s, "%s")', async (time, typed) => {
    const onchange = vi.fn();
    render(DatePicker, { props: { 'aria-label': 'Start', showTime: true, format: `YYYY-MM-DD ${time}`, needConfirm: false, onchange } });
    const user = userEvent.setup();
    await user.type(field(), `2026-12-15 ${typed}{Enter}`);
    expect(at(onchange.mock.lastCall?.[0])).toBe('2026-12-15 13:05:00.000');
  });
});

describe('OK takes a typed time (specs/date-picker.md, F2, F3)', () => {
  it('OK is on for a typed date and time that reads and is allowed; it takes it, calls onok and closes', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(DatePicker, { props: { ...named, onchange, onok } });
    const user = userEvent.setup();
    await user.type(field(), '2026-12-15 14:25:36');
    expect(button('OK')).toBeEnabled();
    await user.click(button('OK'));
    expect(at(onchange.mock.lastCall?.[0])).toBe('2026-12-15 14:25:36.000');
    expect(onok).toHaveBeenCalledOnce();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(field());
  });

  it('OK stays off for a text that does not read, and for a time that is refused', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange, disabledTime: () => ({ disabledHours: () => [14] }) } });
    const user = userEvent.setup();
    await user.type(field(), '2026-12-15 14:25:36');
    expect(button('OK')).toBeDisabled();
    await user.clear(field());
    await user.type(field(), '2026-12-15 25:00:00');
    expect(button('OK')).toBeDisabled();
    expect(onchange).not.toHaveBeenCalled();
  });

  it('a typed time wins over what waited: OK takes the typed one', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    const user = await open();
    await user.click(option('Hour', '09'));
    await user.clear(field());
    await user.type(field(), '2026-12-15 14:25:36');
    await user.click(button('OK'));
    expect(at(onchange.mock.lastCall?.[0])).toBe('2026-12-15 14:25:36.000');
  });
});

describe('a typed time that is not taken yet (specs/date-picker.md, T4)', () => {
  const typeDate = async (props = {}) => {
    render(DatePicker, { props: { ...named, value: new Date(2026, 11, 10), ...props } });
    const user = await open();
    await user.clear(field());
    await user.keyboard('2027-03-05 14:30:20');
    return user;
  };

  it('T4: the columns mark it', async () => {
    await typeDate();
    expect([selected('Hour'), selected('Minute'), selected('Second')]).toEqual([['14'], ['30'], ['20']]);
  });

  it('T4: a number pressed keeps the typed day, a day pressed keeps the typed time', async () => {
    const user = await typeDate();
    await user.click(option('Minute', '45'));
    expect(field()).toHaveValue('2027-03-05 14:45:20');
    await user.clear(field());
    await user.keyboard('2027-03-05 16:20:10');
    await user.click(cell('March 8, 2027'));
    expect(field()).toHaveValue('2027-03-08 16:20:10');
  });

  it('T5: the numbers that are off are those of the typed day', async () => {
    await typeDate({ disabledTime: (day: Date | null) => ({ disabledHours: () => (day?.getMonth() === 2 ? [9] : [8]) }) });
    expect(option('Hour', '09')).toHaveAttribute('aria-disabled', 'true');
    expect(option('Hour', '08')).not.toHaveAttribute('aria-disabled');
  });
});

describe('wrong values of showTime', () => {
  it('a step with a fraction drops it, and one that is no number is 1', () => {
    const numbers = (minuteStep: number) => itemsOf('minute', new Date(2026, 0, 1), ['minute'], { minuteStep }, {}, ['AM', 'PM']).map((item) => item.value);
    expect(numbers(1.5)).toHaveLength(60);
    expect(numbers(15.9)).toEqual([0, 15, 30, 45]);
    expect(numbers(0.5)).toHaveLength(60);
    expect(numbers(NaN)).toHaveLength(60);
    expect(numbers(1000)).toEqual([0]);
  });

  it('format: a pattern that names no time gives the default columns and text', async () => {
    const view = render(DatePicker, { props: { ...named, showTime: { format: '' }, value: new Date(2026, 11, 24, 9, 5) } });
    expect(field().value).toBe('2026-12-24 09:05:00');
    await open();
    expect(columnNames()).toEqual(['Hour', 'Minute', 'Second']);
    await view.rerender({ showTime: { format: '   ', use12Hours: true } });
    expect(columnNames()).toEqual(['Hour', 'Minute', 'Second', 'AM or PM']);
  });

  it('defaultOpenValue: an invalid date is none', async () => {
    render(DatePicker, { props: { ...named, needConfirm: false, showTime: { defaultOpenValue: new Date(NaN) } } });
    await open();
    await fireEvent.click(cell('December 24, 2026'));
    expect(field().value).toBe('2026-12-24 00:00:00');
  });
});
