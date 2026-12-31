// DatePicker (specs/date-picker.md, F1 to F8, P1 to P8). The geometry and the real focus are in e2e/date-picker.spec.ts, the
// keyboard of the grid and the roles in tests/DatePickerA11y.test.ts.
import { fireEvent, render, screen, waitFor, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DatePicker from '../src/lib/DatePicker/DatePicker.svelte';
import en from '../src/lib/DatePicker/locales/en';
import ru from '../src/lib/DatePicker/locales/ru';
import zhCn from '../src/lib/DatePicker/locales/zh-cn';
import ControlledHost from './fixtures/ControlledHost.svelte';
import { button, cell, cells, date, day, dialog, field, grid, queryButton, removePopups, root } from './datePickerHelpers';

const named = { 'aria-label': 'Date' };
const text = (value: string) => createRawSnippet(() => ({ render: () => `<b>${value}</b>` }));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 1, 10, 30));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  removePopups();
});

const open = async (user = userEvent.setup()) => {
  await user.click(field());
  return user;
};

describe('DatePicker: the field and the panel', () => {
  it('shows the value in the format of the picker, and the placeholder without one', async () => {
    const view = render(DatePicker, { props: { ...named, value: date('2026-12-24') } });
    expect(field()).toHaveValue('2026-12-24');
    await view.rerender({ value: null });
    expect(field()).toHaveValue('');
    expect(field()).toHaveAttribute('placeholder', 'Select date');
    await view.rerender({ placeholder: 'When?' });
    expect(field()).toHaveAttribute('placeholder', 'When?');
  });

  it.each([
    ['week', '2026-W52', 'gggg-wo', 'Select week', '2026-52nd'],
    ['month', '', 'YYYY-MM', 'Select month', '2026-12'],
    ['quarter', '', 'YYYY-[Q]Q', 'Select quarter', '2026-Q4'],
    ['year', '', 'YYYY', 'Select year', '2026']
  ] as const)('picker %s: its own default format and placeholder', (picker, _, __, placeholder, written) => {
    render(DatePicker, { props: { ...named, picker, value: date('2026-12-24') } });
    expect(field()).toHaveValue(written);
    expect(field()).toHaveAttribute('placeholder', placeholder);
  });

  it('a value that is no date shows nothing', () => {
    render(DatePicker, { props: { ...named, value: new Date('nonsense') } });
    expect(field()).toHaveValue('');
  });

  it('format: a pattern, patterns (the first writes) or a function', async () => {
    const view = render(DatePicker, { props: { ...named, value: date('2026-12-24'), format: 'DD.MM.YYYY' } });
    expect(field()).toHaveValue('24.12.2026');
    await view.rerender({ format: ['D/M/YYYY', 'DD.MM.YYYY'] });
    expect(field()).toHaveValue('24/12/2026');
    await view.rerender({ format: (value: Date) => `day ${value.getDate()}` });
    expect(field()).toHaveValue('day 24');
  });

  it('locale: the names, texts and the first day of the week', async () => {
    render(DatePicker, { props: { ...named, locale: ru, format: 'D MMMM YYYY', value: date('2026-12-24') } });
    expect(field()).toHaveValue('24 декабря 2026');
    await open();
    expect(dialog()).toHaveAccessibleName('Выбор даты');
    expect(grid().querySelector('thead th')).toHaveTextContent('пн');
    expect(button('Сегодня')).toBeInTheDocument();
  });

  it('locale: an own first day of the week moves the days with their names, and the other fields keep theirs', async () => {
    const onchange = vi.fn();
    const monday = { ...en, calendar: { name: 'en', weekStart: 1 } };
    render(DatePicker, { props: { ...named, value: date('2026-12-24') } });
    render(DatePicker, { props: { 'aria-label': 'Monday', locale: monday, value: date('2026-12-24'), onchange } });
    const user = userEvent.setup();
    await user.click(screen.getByRole('combobox', { name: 'Monday' }));
    const heads = () => within(grid()).getAllByRole('columnheader').map((head) => head.textContent?.trim());
    expect(heads()).toEqual(['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']);
    expect(cells()[0]).toHaveAccessibleName('November 30, 2026');
    await user.click(cell('December 10, 2026'));
    expect(onchange).toHaveBeenCalledWith(expect.any(Date), '2026-12-10');
    expect(day(onchange.mock.calls[0][0])).toBe('2026-12-10');
    await user.click(screen.getByRole('combobox', { name: 'Date' }));
    await waitFor(() => expect(heads()[0]).toBe('Su'));
    expect(cells()[0]).toHaveAccessibleName('November 29, 2026');
  });

  it('locale: Chinese puts the year before the month', async () => {
    render(DatePicker, { props: { ...named, locale: zhCn, value: date('2026-12-24') } });
    await open();
    expect(Array.from(dialog()!.querySelectorAll('.ads-picker-title button')).map((item) => item.textContent)).toEqual(['2026年', '12月']);
  });

  it('F1: a press opens the panel and leaves the focus in the input; the focus alone does not open it', async () => {
    const onopenchange = vi.fn();
    render(DatePicker, { props: { ...named, onopenchange } });
    field().focus();
    await tick();
    expect(dialog()).toBeNull();
    await open();
    expect(dialog()).toBeVisible();
    expect(field()).toHaveFocus();
    expect(onopenchange.mock.calls).toEqual([[true]]);
  });

  it('F1: a press on the frame or the icon opens too; the view starts at the value, else at today', async () => {
    const view = render(DatePicker, { props: { ...named } });
    await userEvent.setup().click(root().querySelector('.ads-picker-suffix')!);
    expect(field()).toHaveFocus();
    expect(grid()).toHaveAccessibleName('December 2026');
    view.unmount();
    removePopups();
    render(DatePicker, { props: { ...named, value: date('2024-02-29') } });
    await open();
    expect(grid()).toHaveAccessibleName('February 2024');
    expect(cell('February 29, 2024')).toHaveAttribute('aria-selected', 'true');
  });

  it('F3: choosing a day takes it, calls onchange once, closes the panel and keeps the focus in the input', async () => {
    const onchange = vi.fn();
    const onopenchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange, onopenchange } });
    const user = await open();
    await user.click(cell('December 24, 2026'));
    expect(field()).toHaveValue('2026-12-24');
    expect(onchange).toHaveBeenCalledTimes(1);
    expect(day(onchange.mock.calls[0][0])).toBe('2026-12-24');
    expect(onchange.mock.calls[0][0].getHours()).toBe(0);
    expect(onchange.mock.calls[0][1]).toBe('2026-12-24');
    expect(onopenchange).toHaveBeenLastCalledWith(false);
    expect(field()).toHaveFocus();
    await waitFor(() => expect(field()).toHaveAttribute('aria-expanded', 'false'));
  });

  it('F3: choosing the chosen day closes and calls nothing', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, value: date('2026-12-24'), onchange } });
    const user = await open();
    await user.click(cell('December 24, 2026'));
    expect(onchange).not.toHaveBeenCalled();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('P1: a day of another month can be chosen', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    const user = await open();
    await user.click(cell('November 29, 2026'));
    expect(day(onchange.mock.calls[0][0])).toBe('2026-11-29');
  });

  it('F6: a change of value from outside is shown and calls nothing', async () => {
    const onchange = vi.fn();
    const view = render(DatePicker, { props: { ...named, onchange } });
    await view.rerender({ value: date('2027-01-05') });
    expect(field()).toHaveValue('2027-01-05');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('F2: typing a date moves the panel there; Enter takes it', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    const user = await open();
    await user.type(field(), '2027-03-15');
    expect(grid()).toHaveAccessibleName('March 2027');
    expect(onchange).not.toHaveBeenCalled();
    await user.keyboard('{Enter}');
    expect(day(onchange.mock.calls[0][0])).toBe('2027-03-15');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('F2: typing opens a closed panel', async () => {
    render(DatePicker, { props: { ...named } });
    field().focus();
    await userEvent.setup().keyboard('2');
    expect(field()).toHaveAttribute('aria-expanded', 'true');
  });

  it('F2: leaving the field takes a typed date; a text that is no date is thrown away', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, value: date('2026-12-01'), onchange } });
    const user = userEvent.setup();
    await user.clear(field());
    await user.type(field(), '2027-02-30');
    await user.tab();
    await waitFor(() => expect(field()).toHaveValue('2026-12-01'));
    expect(onchange).not.toHaveBeenCalled();
    await user.clear(field());
    await user.type(field(), '2027-02-28');
    await user.tab({ shift: true });
    await user.tab();
    await waitFor(() => expect(day(onchange.mock.calls[0]?.[0])).toBe('2027-02-28'));
  });

  it('F2: a typed date that is disabled is not taken', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, minDate: date('2026-12-10'), onchange } });
    const user = await open();
    await user.type(field(), '2026-12-05{Enter}');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('F2: each pattern of format reads a typed date', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, format: ['DD.MM.YYYY', 'YYYY-MM-DD'], onchange } });
    const user = await open();
    await user.type(field(), '2026-12-07{Enter}');
    expect(field()).toHaveValue('07.12.2026');
  });

  it('F4: Escape closes the panel and drops what was typed', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, value: date('2026-12-01'), onchange } });
    const user = await open();
    await user.clear(field());
    await user.type(field(), '2027');
    await user.keyboard('{Escape}');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(field()).toHaveValue('2026-12-01');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('F2: a press outside takes a typed date, as leaving by the keyboard does', async () => {
    const onchange = vi.fn();
    const onblur = vi.fn();
    render(DatePicker, { props: { ...named, onchange, onblur } });
    const user = await open();
    await user.type(field(), '2027-02-28');
    await user.click(document.body);
    await waitFor(() => expect(onblur).toHaveBeenCalledTimes(1));
    expect(onchange).toHaveBeenCalledTimes(1);
    expect(day(onchange.mock.calls[0][0])).toBe('2027-02-28');
    expect(field()).toHaveValue('2027-02-28');
  });

  it('F4: a press outside closes the panel', async () => {
    render(DatePicker, { props: { ...named } });
    const user = await open();
    await user.click(document.body);
    await waitFor(() => expect(field()).toHaveAttribute('aria-expanded', 'false'));
  });

  it('F5: the clear button empties the value, calls onclear and onchange, and does not open the panel', async () => {
    const onchange = vi.fn();
    const onclear = vi.fn();
    const view = render(DatePicker, { props: { ...named, value: date('2026-12-24'), onchange, onclear } });
    await userEvent.setup().click(button('Clear'));
    expect(field()).toHaveValue('');
    expect(onclear).toHaveBeenCalledTimes(1);
    expect(onchange.mock.calls).toEqual([[null, '']]);
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(button('Clear')).toHaveClass('ads-picker-clear-hidden');
    await view.rerender({ allowClear: false });
    expect(queryButton('Clear')).toBeNull();
  });

  it('F5: the clear button takes a label, an icon and a tab index', () => {
    render(DatePicker, { props: { ...named, value: date('2026-12-24'), allowClear: { label: 'Reset', clearIcon: text('x'), tabIndex: -1 } } });
    expect(button('Reset')).toHaveAttribute('tabindex', '-1');
    expect(button('Reset').querySelector('b')).toHaveTextContent('x');
  });

  it('disabled: no opening, no clear button to use, the input is disabled', async () => {
    const onopenchange = vi.fn();
    render(DatePicker, { props: { ...named, value: date('2026-12-24'), disabled: true, open: true, onopenchange } });
    expect(field()).toBeDisabled();
    expect(root()).toHaveClass('ads-picker-disabled');
    expect(dialog()).toBeNull();
    expect(button('Clear')).toHaveClass('ads-picker-clear-hidden');
    await userEvent.setup().click(root());
    expect(onopenchange).not.toHaveBeenCalled();
  });

  it('F5: inputReadOnly: nothing can be typed, the panel chooses and the clear button empties', async () => {
    const onchange = vi.fn();
    const view = render(DatePicker, { props: { ...named, inputReadOnly: true, value: date('2026-12-24'), onchange } });
    expect(field()).toHaveAttribute('readonly');
    const user = await open();
    await user.click(cell('December 25, 2026'));
    expect(field()).toHaveValue('2026-12-25');
    expect(button('Clear')).not.toHaveClass('ads-picker-clear-hidden');
    await user.click(button('Clear'));
    expect(field()).toHaveValue('');
    expect(onchange.mock.lastCall![0]).toBeNull();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(button('Clear')).toHaveClass('ads-picker-clear-hidden');
    await view.rerender({ value: date('2026-12-26'), disabled: true });
    expect(button('Clear')).toHaveClass('ads-picker-clear-hidden');
    await view.rerender({ disabled: false, allowClear: false });
    expect(queryButton('Clear')).toBeNull();
  });

  it('open: controlled by the parent, with onopenchange for the user only', async () => {
    const onopenchange = vi.fn();
    const view = render(DatePicker, { props: { ...named, open: true, onopenchange } });
    expect(dialog()).toBeVisible();
    await view.rerender({ open: false });
    await waitFor(() => expect(field()).toHaveAttribute('aria-expanded', 'false'));
    expect(onopenchange).not.toHaveBeenCalled();
  });

  it('size, variant, status, class, style and the semantic parts', async () => {
    const view = render(DatePicker, {
      props: {
        ...named,
        size: 'large',
        variant: 'filled',
        status: 'warning',
        class: 'mine',
        style: 'max-width: 200px',
        prefix: 'On',
        classNames: { root: 'r', input: 'i', prefix: 'p', suffix: 's', popup: 'pop', header: 'h', body: 'b', cell: 'c', footer: 'f' },
        styles: { root: { margin: '1px' }, input: { color: 'red' }, popup: { width: 'auto' } }
      }
    });
    expect(root()).toHaveClass('ads-picker-large', 'ads-picker-filled', 'ads-picker-status-warning', 'mine', 'r');
    expect(root().style.maxWidth).toBe('200px');
    expect(root().style.margin).toBe('1px');
    expect(field()).toHaveClass('i');
    expect(field().style.color).toBe('red');
    expect(root().querySelector('.ads-picker-prefix')).toHaveClass('p');
    expect(root().querySelector('.ads-picker-suffix')).toHaveClass('s');
    await open();
    for (const part of ['.ads-picker-popup.pop', '.ads-picker-header.h', '.ads-picker-body.b', '.ads-picker-cell.c', '.ads-picker-footer.f']) {
      expect(dialog()!.querySelector(part), part).not.toBeNull();
    }
    await view.rerender({ size: 'middle', status: 'error', suffix: null });
    expect(root()).toHaveClass('ads-picker-medium', 'ads-picker-status-error');
    expect(field()).toHaveAttribute('aria-invalid', 'true');
    expect(root().querySelector('.ads-picker-suffix')).toBeNull();
    await view.rerender({ suffix: text('cal'), size: 'small' });
    expect(root().querySelector('.ads-picker-suffix b')).toHaveTextContent('cal');
    expect(root()).toHaveClass('ads-picker-small');
  });

  it.each([['picker'], ['size'], ['variant'], ['status'], ['placement'], ['mode']])('%s outside the contract throws while developing', (name) => {
    expect(() => render(DatePicker, { props: { ...named, [name]: 'nonsense' as never } })).toThrow(new RegExp(`DatePicker ${name} must be one of`));
  });

  it('native attributes go to the input; the id is its own or the given one', () => {
    render(DatePicker, { props: { id: 'born', name: 'born', 'aria-describedby': 'hint', 'data-testid': 'x' } as never });
    expect(field()).toHaveAttribute('id', 'born');
    expect(field()).toHaveAttribute('name', 'born');
    expect(field()).toHaveAttribute('aria-describedby', 'hint');
    expect(screen.getByTestId('x')).toBe(field());
  });

  it('focus() and blur() reach the input; onfocus and onblur fire once for the field and its panel together', async () => {
    const onfocus = vi.fn();
    const onblur = vi.fn();
    const view = render(DatePicker, { props: { ...named, onfocus, onblur } });
    (view.component as unknown as { focus(): void }).focus();
    expect(field()).toHaveFocus();
    await open();
    button('Next month').focus();
    expect(onfocus).toHaveBeenCalledTimes(1);
    expect(onblur).not.toHaveBeenCalled();
    field().focus();
    (view.component as unknown as { blur(): void }).blur();
    await waitFor(() => expect(onblur).toHaveBeenCalledTimes(1));
  });
});

describe('DatePicker: the panels', () => {
  it('P2: the second click of a double click that lands on a day of the month just opened chooses nothing', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    const user = await open();
    // May 1 as a month and as a day is one date: the panel tells them apart.
    for (const landed of ['May 6, 2026', 'May 1, 2026']) {
      await user.click(button(/Choose a month/));
      await fireEvent.click(cell('May 2026'), { detail: 1 });
      await fireEvent.click(cell(landed), { detail: 2 });
      expect(onchange).not.toHaveBeenCalled();
      expect(dialog()).not.toBeNull();
      expect(field()).toHaveValue('');
    }
    // A double click on a day itself chooses it once, and so does a click without a series (a screen reader, a script).
    await fireEvent.click(cell('May 6, 2026'), { detail: 1 });
    expect(day(onchange.mock.calls[0][0])).toBe('2026-05-06');
    await user.click(field());
    await waitFor(() => expect(dialog()).not.toBeNull());
    cell('May 7, 2026').click();
    await tick();
    expect(day(onchange.mock.calls[1][0])).toBe('2026-05-07');
    expect(onchange).toHaveBeenCalledTimes(2);
  });

  it('P2: the second click of a double click on the field that lands on the panel it opened chooses nothing', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    await open();
    await fireEvent.click(cell('December 10, 2026'), { detail: 2 });
    expect(onchange).not.toHaveBeenCalled();
    expect(dialog()).not.toBeNull();
    await fireEvent.click(cell('December 10, 2026'), { detail: 1 });
    expect(day(onchange.mock.calls[0][0])).toBe('2026-12-10');
  });

  it('P2: both clicks of a double click on one cell of a panel that stays count', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, multiple: true, onchange } });
    await open();
    await fireEvent.click(cell('December 10, 2026'), { detail: 1 });
    await fireEvent.click(cell('December 10, 2026'), { detail: 2 });
    expect(onchange.mock.calls.map(([value]) => (value as Date[]).map(day))).toEqual([['2026-12-10'], []]);
  });

  it('P2: the header moves by a month and a year', async () => {
    const onpanelchange = vi.fn();
    render(DatePicker, { props: { ...named, onpanelchange } });
    const user = await open();
    await user.click(button('Next month'));
    expect(grid()).toHaveAccessibleName('January 2027');
    await user.click(button('Previous year'));
    expect(grid()).toHaveAccessibleName('January 2026');
    await user.click(button('Previous month'));
    await user.click(button('Next year'));
    expect(grid()).toHaveAccessibleName('December 2026');
    expect(onpanelchange.mock.calls.map(([value, mode]) => `${day(value).slice(0, 7)} ${mode}`)).toEqual([
      '2027-01 date', '2026-01 date', '2025-12 date', '2026-12 date'
    ]);
  });

  it('P2: the month and the year buttons open their panels; choosing there returns to the days', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    const user = await open();
    await user.click(button('2026, Choose a year'));
    expect(grid()).toHaveAccessibleName('2020-2029');
    await user.click(button('2020-2029, Choose a decade'));
    expect(grid()).toHaveAccessibleName('2000-2099');
    expect(button('Previous century')).toBeInTheDocument();
    await user.click(cell('2030-2039'));
    expect(grid()).toHaveAccessibleName('2030-2039');
    await user.click(cell('2031'));
    expect(grid()).toHaveAccessibleName('December 2031');
    await user.click(button('Dec, Choose a month'));
    await user.click(cell('Mar 2031'));
    expect(grid()).toHaveAccessibleName('March 2031');
    expect(onchange).not.toHaveBeenCalled();
    expect(dialog()).toBeVisible();
  });

  it.each([
    ['month', 'Mar 2027', '2027-03-01', '2027-03'],
    ['quarter', 'Q3 2027', '2027-07-01', '2027-Q3'],
    ['year', '2027', '2027-01-01', '2027']
  ] as const)('P4: picker %s chooses the first day of the period', async (picker, name, expected, written) => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, picker, onchange, pickerValue: date('2027-05-05') } });
    const user = await open();
    await user.click(cell(name));
    expect(day(onchange.mock.calls[0][0])).toBe(expected);
    expect(field()).toHaveValue(written);
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('P4: a month picker goes through the years and back to the months', async () => {
    render(DatePicker, { props: { ...named, picker: 'month' } });
    const user = await open();
    await user.click(button('2026, Choose a year'));
    await user.click(cell('2028'));
    expect(grid()).toHaveAccessibleName('2028');
    expect(cell('Jan 2028')).toBeInTheDocument();
  });

  it('P3: a week picker chooses rows, shows week numbers and gives the first day of the week', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, picker: 'week', onchange, value: date('2026-12-09') } });
    const user = await open();
    expect(grid().querySelectorAll('.ads-picker-week')).toHaveLength(6);
    expect(grid().querySelector('.ads-picker-row-selected')).toHaveTextContent(/^50/);
    expect(cell('December 11, 2026')).toHaveAttribute('aria-selected', 'true');
    await user.click(cell('December 16, 2026'));
    expect(day(onchange.mock.calls[0][0])).toBe('2026-12-13');
    expect(field()).toHaveValue('2026-51st');
  });

  it('showWeek: a column of week numbers on a date picker', async () => {
    render(DatePicker, { props: { ...named, showWeek: true } });
    await open();
    expect(grid().querySelectorAll('tbody .ads-picker-week')).toHaveLength(6);
    expect(grid().querySelectorAll('thead th')).toHaveLength(8);
  });

  it('P5: today is marked', async () => {
    render(DatePicker, { props: { ...named } });
    await open();
    expect(cell('December 1, 2026')).toHaveAttribute('aria-current', 'date');
    expect(cells().filter((item) => item.hasAttribute('aria-current'))).toHaveLength(1);
  });

  it('P6: disabledDate, minDate and maxDate disable cells, which choose nothing', async () => {
    const onchange = vi.fn();
    const disabledDate = vi.fn((value: Date) => value.getDay() === 0);
    render(DatePicker, { props: { ...named, minDate: date('2026-12-03'), maxDate: date('2026-12-29'), disabledDate, onchange } });
    const user = await open();
    for (const name of ['December 2, 2026', 'December 30, 2026', 'December 6, 2026']) {
      expect(cell(name), name).toHaveAttribute('aria-disabled', 'true');
      await user.click(cell(name));
    }
    expect(cell('December 3, 2026')).not.toHaveAttribute('aria-disabled');
    expect(cell('December 29, 2026')).not.toHaveAttribute('aria-disabled');
    expect(onchange).not.toHaveBeenCalled();
    expect(disabledDate).toHaveBeenCalledWith(expect.any(Date), { type: 'date' });
  });

  it('P6: a header button that leads only past the limits is disabled', async () => {
    render(DatePicker, { props: { ...named, minDate: date('2026-12-01'), maxDate: date('2027-01-15') } });
    const user = await open();
    expect(button('Previous month')).toBeDisabled();
    expect(button('Previous year')).toBeDisabled();
    expect(button('Next month')).toBeEnabled();
    expect(button('Next year')).toBeDisabled();
    await user.click(button('Next month'));
    expect(button('Next month')).toBeDisabled();
  });

  it('P6: a month panel of a date picker disables the months outside the limits', async () => {
    const disabledDate = vi.fn(() => false);
    render(DatePicker, { props: { ...named, minDate: date('2026-03-20'), disabledDate } });
    const user = await open();
    await user.click(button('Dec, Choose a month'));
    expect(cell('Feb 2026')).toHaveAttribute('aria-disabled', 'true');
    expect(cell('Mar 2026')).not.toHaveAttribute('aria-disabled');
    expect(disabledDate).toHaveBeenCalledWith(expect.any(Date), { type: 'month' });
  });

  it('P6: an arrow is off only when nothing lies that way: from a view past a limit the way back is open', async () => {
    const view = render(DatePicker, { props: { ...named, pickerValue: date('2030-06-01'), minDate: date('2026-01-10'), maxDate: date('2026-02-20') } });
    await open();
    const arrows = () => ['Previous year', 'Previous month', 'Next month', 'Next year'].map((name) => button(name).disabled);
    expect(arrows()).toEqual([false, false, true, true]);
    await view.rerender({ pickerValue: date('2020-06-01') });
    expect(arrows()).toEqual([true, true, false, false]);
  });

  it.each([
    ['before the first', '2027-06-20', '2027-08-01', 'June 2027', 'June 20, 2027'],
    ['past the last', '2024-01-01', '2024-03-05', 'March 2024', 'March 5, 2024'],
    ['between them', '2026-01-01', '2027-01-01', 'December 2026', 'December 1, 2026']
  ])('P6: with nothing to show the panel opens at the date nearest to today: today %s', async (_, min, max, shown, focused) => {
    render(DatePicker, { props: { ...named, minDate: date(min), maxDate: date(max) } });
    const user = await open();
    expect(grid()).toHaveAccessibleName(shown);
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(cell(focused)).toHaveFocus());
  });

  it('P6: a value and a pickerValue of the owner go before the nearest date; a limit that is no date is none', async () => {
    const limits = { minDate: date('2027-06-20') };
    const view = render(DatePicker, { props: { ...named, ...limits, value: date('2026-02-03') } });
    await open();
    expect(grid()).toHaveAccessibleName('February 2026');
    view.unmount();
    const held = render(DatePicker, { props: { ...named, ...limits, pickerValue: date('2028-02-03') } });
    await open();
    expect(grid()).toHaveAccessibleName('February 2028');
    held.unmount();
    render(DatePicker, { props: { ...named, minDate: new Date('nonsense') } });
    await open();
    expect(grid()).toHaveAccessibleName('December 2026');
  });

  const off = () => cells().filter((item) => item.hasAttribute('aria-disabled')).map((item) => item.textContent?.trim());

  it('P6: a month, a year and a decade are off only when everything in them is refused', async () => {
    vi.setSystemTime(new Date(2026, 7, 15, 10));
    const today = date('2026-08-15');
    render(DatePicker, { props: { ...named, disabledDate: (value: Date) => value < today } });
    const user = await open();
    await user.click(button('Aug, Choose a month'));
    expect(off()).toEqual(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']);
    await user.click(button('2026, Choose a year'));
    expect(off()).toEqual(['2019', '2020', '2021', '2022', '2023', '2024', '2025']);
    await user.click(button('2020-2029, Choose a decade'));
    expect(off()).toEqual(['1990-1999', '2000-2009', '2010-2019']);
    await user.click(cell('2020-2029'));
    await user.click(cell('2026'));
    expect(grid()).toHaveAccessibleName('August 2026');
  });

  it('P6: one day in the middle keeps its month and its year; a function that refuses months by their type still does', async () => {
    const only = date('2026-05-13').getTime();
    const view = render(DatePicker, { props: { ...named, disabledDate: (value: Date) => value.getTime() !== only } });
    const user = await open();
    await user.click(button('Dec, Choose a month'));
    expect(off()).toEqual(['Jan', 'Feb', 'Mar', 'Apr', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']);
    view.unmount();
    render(DatePicker, { props: { ...named, disabledDate: (value: Date, { type }: { type: string }) => type === 'month' && value.getMonth() === 2 } });
    await open(user);
    await user.click(button('Dec, Choose a month'));
    expect(off()).toEqual(['Mar']);
  });

  it('P6: in a month picker a year is off when all its months are, and a month as the function says', async () => {
    render(DatePicker, { props: { ...named, picker: 'month', disabledDate: (value: Date) => value < date('2026-08-15') } });
    const user = await open();
    // The month is the value here: it is asked about by its first day.
    expect(off()).toEqual(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']);
    await user.click(button('2026, Choose a year'));
    expect(off()).toEqual(['2019', '2020', '2021', '2022', '2023', '2024', '2025']);
  });

  it('P6: a period past a limit is off without a question about its days', async () => {
    const disabledDate = vi.fn<(value: Date) => boolean>(() => false);
    render(DatePicker, { props: { ...named, minDate: date('2026-03-20'), mode: 'decade', disabledDate } });
    await open();
    expect(off()).toEqual(['1990-1999', '2000-2009', '2010-2019']);
    expect(disabledDate.mock.calls.some(([value]) => value.getFullYear() < 2020)).toBe(false);
  });

  it.each([
    ['month', 'date', Array.from({ length: 16 }, (_, index) => String(index + 16))],
    ['year', 'month', ['Aug', 'Sep', 'Oct', 'Nov', 'Dec']]
  ] as const)('P6: a %s picker held on the panel of a finer %s asks about each cell alone', async (picker, mode, expected) => {
    const last = date('2026-07-15');
    const props = { ...named, picker, mode, pickerValue: date('2026-07-01') };
    const view = render(DatePicker, { props: { ...props, maxDate: last } });
    await open();
    expect(off().slice(0, expected.length)).toEqual(expected);
    view.unmount();
    render(DatePicker, { props: { ...props, disabledDate: (value: Date) => value > last } });
    await open();
    expect(off().slice(0, expected.length)).toEqual(expected);
  });

  it.each([
    ['en', undefined, 'May 2026', 'Jan 2026'],
    ['ru', ru, 'май 2026', 'янв. 2026'],
    ['zh-cn', zhCn, '2026年5月', '2026年1月']
  ] as const)('P2: the name of a month cell holds the text it shows, in %s', async (_, locale, may, january) => {
    render(DatePicker, { props: { ...named, picker: 'month', locale } });
    await open();
    for (const item of cells()) expect(item.getAttribute('aria-label')).toContain(item.textContent!.trim());
    expect(cells()[4]).toHaveAccessibleName(may);
    expect(cells()[0]).toHaveAccessibleName(january);
  });

  it('P2: a choice of a month, a year or a decade tells of the panel once, with the period it leads to', async () => {
    const onpanelchange = vi.fn();
    render(DatePicker, { props: { ...named, onpanelchange } });
    const user = await open();
    await user.click(button('Dec, Choose a month'));
    await user.click(cell('Mar 2026'));
    await user.click(button('2026, Choose a year'));
    await user.click(button('2020-2029, Choose a decade'));
    await user.click(cell('2030-2039'));
    await user.click(cell('2031'));
    expect(onpanelchange.mock.calls.map(([value, mode]) => `${day(value).slice(0, 7)} ${mode}`)).toEqual([
      '2026-12 month', '2026-03 date', '2026-03 year', '2026-03 decade', '2036-03 year', '2031-03 date'
    ]);
  });

  it('F6: the day already held, chosen again, is no change: the hour of the value stays; OK gives what is held', async () => {
    const value = new Date(2026, 11, 10, 15, 30);
    const onchange = vi.fn();
    const onok = vi.fn();
    const view = render(DatePicker, { props: { ...named, value, onchange, onok } });
    const user = await open();
    await user.click(cell('December 10, 2026'));
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    await view.rerender({ needConfirm: true });
    await open(user);
    await user.click(cell('December 10, 2026'));
    await user.click(button('OK'));
    expect(onchange).not.toHaveBeenCalled();
    expect(onok.mock.calls).toEqual([[value]]);
    await open(user);
    await user.click(cell('December 11, 2026'));
    await user.click(button('OK'));
    expect(onchange.mock.calls.map(([next]) => day(next))).toEqual(['2026-12-11']);
  });

  it('P6: a week picker asks disabledDate about weeks', async () => {
    const disabledDate = vi.fn(() => false);
    render(DatePicker, { props: { ...named, picker: 'week', disabledDate } });
    await open();
    expect(disabledDate).toHaveBeenCalledWith(expect.any(Date), { type: 'week' });
  });

  it('P7: Today chooses today; it is disabled when today cannot be chosen, and showNow={false} removes it', async () => {
    const onchange = vi.fn();
    const view = render(DatePicker, { props: { ...named, value: date('2026-01-05'), onchange } });
    const user = await open();
    await user.click(button('Today'));
    expect(day(onchange.mock.calls[0][0])).toBe('2026-12-01');
    await view.rerender({ minDate: date('2027-01-01') });
    await open(user);
    expect(button('Today')).toBeDisabled();
    await view.rerender({ showNow: false });
    expect(queryButton('Today')).toBeNull();
    expect(dialog()!.querySelector('.ads-picker-footer')).toBeNull();
  });

  it('P7: other pickers have no Today button', async () => {
    render(DatePicker, { props: { ...named, picker: 'month' } });
    await open();
    expect(queryButton('Today')).toBeNull();
  });

  it('P7: needConfirm takes the value on OK only; leaving the panel drops it', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: true, onchange, onok } });
    const user = await open();
    expect(button('OK')).toBeDisabled();
    await user.click(cell('December 24, 2026'));
    expect(field()).toHaveValue('2026-12-24');
    expect(cell('December 24, 2026')).toHaveAttribute('aria-selected', 'true');
    expect(onchange).not.toHaveBeenCalled();
    await user.keyboard('{Escape}');
    expect(field()).toHaveValue('');
    await open(user);
    await user.click(cell('December 25, 2026'));
    await user.click(button('OK'));
    expect(day(onchange.mock.calls[0][0])).toBe('2026-12-25');
    expect(day(onok.mock.calls[0][0])).toBe('2026-12-25');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('P7: needConfirm with a typed date: Enter confirms it, leaving does not take it', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: true, onchange, onok } });
    const user = await open();
    await user.type(field(), '2026-12-08');
    await user.tab();
    await waitFor(() => expect(field()).toHaveValue(''));
    expect(onchange).not.toHaveBeenCalled();
    await user.click(field());
    await user.type(field(), '2026-12-09{Enter}');
    expect(day(onok.mock.calls[0][0])).toBe('2026-12-09');
  });

  it('P7: a parent that closes the panel drops what waits for OK', async () => {
    const view = render(DatePicker, { props: { ...named, needConfirm: true, open: true } });
    await userEvent.setup().click(cell('December 24, 2026'));
    await view.rerender({ open: false });
    await waitFor(() => expect(field()).toHaveValue(''));
  });

  it('P7: extraFooter as a text or a snippet of the panel', async () => {
    const view = render(DatePicker, { props: { ...named, extraFooter: 'Note' } });
    await open();
    expect(dialog()!.querySelector('.ads-picker-extra')).toHaveTextContent('Note');
    const extraFooter = createRawSnippet((mode: () => string) => ({ render: () => `<i>${mode()}</i>` })) as never;
    await view.rerender({ extraFooter });
    expect(dialog()!.querySelector('.ads-picker-extra i')).toHaveTextContent('date');
    await view.rerender({ showNow: false });
    expect(dialog()!.querySelector('.ads-picker-actions')).toBeNull();
  });

  it('P7: needConfirm of a picker without Today has the OK button alone', async () => {
    render(DatePicker, { props: { ...named, picker: 'month', needConfirm: true } });
    await open();
    expect(Array.from(dialog()!.querySelectorAll('.ads-picker-actions button')).map((item) => item.textContent?.trim())).toEqual(['OK']);
  });

  it('P8: a preset takes its value; one that cannot be chosen is disabled', async () => {
    const onchange = vi.fn();
    const presets = [
      { label: 'Yesterday', value: date('2026-11-30') },
      { label: text('Next week'), value: () => date('2026-12-08') }
    ];
    render(DatePicker, { props: { ...named, presets, minDate: date('2026-12-01'), onchange } });
    const user = await open();
    expect(button('Yesterday')).toBeDisabled();
    // The column cuts a long name; an own label is not read.
    expect(button('Yesterday')).toHaveAttribute('title', 'Yesterday');
    expect(button('Next week')).not.toHaveAttribute('title');
    await user.click(button('Next week'));
    expect(day(onchange.mock.calls[0][0])).toBe('2026-12-08');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('P8: with needConfirm a preset only fills the panel', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: true, presets: [{ label: 'New Year', value: date('2027-01-01') }], onchange } });
    const user = await open();
    await user.click(button('New Year'));
    expect(grid()).toHaveAccessibleName('January 2027');
    expect(field()).toHaveValue('2027-01-01');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('mode: the parent holds the panel; onpanelchange asks for another', async () => {
    const onpanelchange = vi.fn();
    render(DatePicker, { props: { ...named, mode: 'month', onpanelchange } });
    const user = await open();
    expect(grid()).toHaveAccessibleName('2026');
    await user.click(cell('Mar 2026'));
    expect(grid()).toHaveAccessibleName('2026');
    expect(onpanelchange).toHaveBeenLastCalledWith(expect.any(Date), 'date');
  });

  it('pickerValue: the parent sets what the panel shows, and it follows the user', async () => {
    const view = render(DatePicker, { props: { ...named, pickerValue: date('2030-06-01') } });
    const user = await open();
    expect(grid()).toHaveAccessibleName('June 2030');
    await user.click(button('Next month'));
    expect(grid()).toHaveAccessibleName('July 2030');
    await view.rerender({ pickerValue: date('2031-01-01') });
    expect(grid()).toHaveAccessibleName('January 2031');
  });

  it('F2: a date pasted into the closed field is shown by the calendar that opens, and the arrows start from it', async () => {
    const onpanelchange = vi.fn();
    render(DatePicker, { props: { ...named, value: date('2026-12-10'), onpanelchange } });
    const user = userEvent.setup();
    field().focus();
    field().select();
    await user.paste('2027-03-05');
    expect(field()).toHaveValue('2027-03-05');
    expect(grid()).toHaveAccessibleName('March 2027');
    expect(onpanelchange.mock.calls.map(([shown]) => day(shown))).toEqual(['2027-03-05']);
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(cell('March 5, 2027')).toHaveFocus());
  });

  it('F2: a pasted text that is no date opens the calendar of the value', async () => {
    render(DatePicker, { props: { ...named, value: date('2026-12-10') } });
    field().focus();
    field().select();
    await userEvent.setup().paste('soon');
    expect(grid()).toHaveAccessibleName('December 2026');
  });

  it('pickerValue: a variable that starts empty gets the month the user moves to, and every opening starts from today', async () => {
    const { component } = render(ControlledHost, { props: { of: 'DatePicker', prop: 'pickerValue', start: undefined, props: named } });
    const shown = () => day(component.held() as Date | undefined);
    const user = await open();
    await user.click(button('Next month'));
    expect(grid()).toHaveAccessibleName('January 2027');
    expect(shown()).toBe('2027-01-01');
    await user.click(button('Next month'));
    expect(shown()).toBe('2027-02-01');
    await user.keyboard('{Escape}');
    await open();
    expect(grid()).toHaveAccessibleName('December 2026');
    expect(shown()).toBe('2026-12-01');
    component.give(date('2030-06-01'));
    await tick();
    expect(grid()).toHaveAccessibleName('June 2030');
    await user.click(button('Next month'));
    expect(shown()).toBe('2030-07-01');
    await user.keyboard('{Escape}');
    await open();
    expect(grid()).toHaveAccessibleName('July 2030');
  });

  it('pickerValue: a month given by the parent is kept at the next opening, also when the user moves to one he was at before', async () => {
    const { component } = render(ControlledHost, { props: { of: 'DatePicker', prop: 'pickerValue', start: undefined, props: named } });
    const user = await open();
    await user.click(button('Next month'));
    const before = component.held() as Date;
    component.give(new Date(2026, 11, 1, 10, 30));
    await tick();
    await user.click(button('Next month'));
    expect(component.held()).toEqual(before);
    await user.keyboard('{Escape}');
    await open();
    expect(grid()).toHaveAccessibleName('January 2027');
  });

  it('pickerValue: a month the parent writes back in onpanelchange is kept at the next opening', async () => {
    const view = render(DatePicker, {
      props: { ...named, pickerValue: undefined as Date | undefined, onpanelchange: (shown: Date) => void view.rerender({ pickerValue: shown }) }
    });
    const user = await open();
    await user.click(button('Next month'));
    await user.click(button('Next month'));
    expect(grid()).toHaveAccessibleName('February 2027');
    await user.keyboard('{Escape}');
    await open();
    expect(grid()).toHaveAccessibleName('February 2027');
  });

  it('F: without pickerValue a panel opened again starts from today, not from where the user left it', async () => {
    render(DatePicker, { props: named });
    const user = await open();
    await user.click(button('Next month'));
    expect(grid()).toHaveAccessibleName('January 2027');
    await user.keyboard('{Escape}');
    await open();
    expect(grid()).toHaveAccessibleName('December 2026');
  });

  it('cellRender and the header icons are drawn by the consumer', async () => {
    const cellRender = createRawSnippet((item: () => { text: string; inView: boolean; today: boolean; selected: boolean; type: string }) => ({
      render: () => `<em data-view="${item().inView}" data-today="${item().today}" data-selected="${item().selected}" data-type="${item().type}">${item().text}!</em>`
    })) as never;
    render(DatePicker, {
      props: { ...named, value: date('2026-12-02'), cellRender, prevIcon: text('p'), nextIcon: text('n'), superPrevIcon: text('P'), superNextIcon: text('N') }
    });
    await open();
    expect(cell('December 2, 2026').querySelector('em')).toHaveTextContent('2!');
    expect(cell('December 2, 2026').querySelector('em')).toHaveAttribute('data-selected', 'true');
    expect(cell('December 1, 2026').querySelector('em')).toHaveAttribute('data-today', 'true');
    expect(cell('November 29, 2026').querySelector('em')).toHaveAttribute('data-view', 'false');
    expect(cell('December 1, 2026').querySelector('em')).toHaveAttribute('data-type', 'date');
    expect(button('Previous month').querySelector('b')).toHaveTextContent('p');
    expect(button('Next month').querySelector('b')).toHaveTextContent('n');
    expect(button('Previous year').querySelector('b')).toHaveTextContent('P');
    expect(button('Next year').querySelector('b')).toHaveTextContent('N');
  });

  it('a controlled mode that is a decade shows the century as text', async () => {
    render(DatePicker, { props: { ...named, mode: 'decade' } });
    await open();
    expect(dialog()!.querySelector('.ads-picker-title-text')).toHaveTextContent('2000-2099');
  });

  it('F7: placement and container go to the popup', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    render(DatePicker, { props: { ...named, placement: 'topRight', container } });
    await open();
    expect(container.contains(dialog())).toBe(true);
    container.remove();
  });

  it('F8: in a compact block the field is joined', async () => {
    const { default: Harness } = await import('./fixtures/DatePickerCompactHarness.svelte');
    render(Harness);
    expect(root()).toHaveClass('ads-picker-compact', 'ads-picker-large');
  });

  it('a focus that is lost for a moment and stays in the field is not leaving it', async () => {
    const onblur = vi.fn();
    render(DatePicker, { props: { ...named, onblur } });
    await open();
    await fireEvent.focusOut(field());
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(onblur).not.toHaveBeenCalled();
    expect(field()).toHaveAttribute('aria-expanded', 'true');
  });

  it('a focus that goes nowhere leaves the field', async () => {
    const onblur = vi.fn();
    render(DatePicker, { props: { ...named, onblur } });
    await open();
    field().blur();
    await waitFor(() => expect(onblur).toHaveBeenCalledTimes(1));
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it.each([[false, 1], [true, 0]] as const)('F2: a focus that goes nowhere takes a typed date unless it waits for OK (%s)', async (needConfirm, calls) => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm, onchange } });
    await open();
    await fireEvent.input(field(), { target: { value: '2026-12-24' } });
    field().blur();
    await waitFor(() => expect(field()).toHaveAttribute('aria-expanded', 'false'));
    expect(onchange).toHaveBeenCalledTimes(calls);
  });

  it('a typed text keeps the cursor where it was when it is no date', async () => {
    render(DatePicker, { props: { ...named } });
    const user = await open();
    await fireEvent.input(field(), { target: { value: 'soon' } });
    expect(grid()).toHaveAccessibleName('December 2026');
    expect(field()).toHaveValue('soon');
    await user.keyboard('{Enter}');
    expect(field()).toHaveValue('soon');
  });
});

describe('wrong and changing values', () => {
  const wrong = new Date(NaN);

  it('pickerValue: an invalid date is none: the panel shows the month of today and moves', async () => {
    render(DatePicker, { props: { ...named, pickerValue: wrong } });
    await userEvent.setup().click(field());
    const before = grid().getAttribute('aria-label');
    expect(before).toBe('December 2026');
    await fireEvent.click(button('Next month'));
    expect(grid().getAttribute('aria-label')).not.toBe(before);
  });

  it('presets: a choice with an invalid date is off', async () => {
    render(DatePicker, { props: { ...named, presets: [{ label: 'Bad', value: wrong }, { label: 'Good', value: date('2026-12-24') }] } });
    await userEvent.setup().click(field());
    expect(button('Bad').disabled).toBe(true);
    expect(button('Good').disabled).toBe(false);
  });

  it('picker: another kind shows its panel at once, also while the panel is open', async () => {
    const view = render(DatePicker, { props: { ...named, picker: 'year', value: date('2026-12-24') } });
    await userEvent.setup().click(field());
    expect(dialog()!.querySelector('.ads-picker-panel-year')).not.toBeNull();
    await view.rerender({ picker: 'date' });
    expect(dialog()!.querySelector('.ads-picker-panel-date')).not.toBeNull();
    await view.rerender({ picker: 'month' });
    expect(dialog()!.querySelector('.ads-picker-panel-month')).not.toBeNull();
  });

  it('format: an empty pattern or list means the default', async () => {
    const view = render(DatePicker, { props: { ...named, format: '', value: date('2026-12-24') } });
    expect(field().value).toBe('2026-12-24');
    await view.rerender({ format: [] });
    expect(field().value).toBe('2026-12-24');
    await view.rerender({ format: ['', 'DD.MM.YYYY'] });
    expect(field().value).toBe('24.12.2026');
  });
});

describe('a panel lower than its content (P8)', () => {
  it.each([
    ['below what is seen: to its lower edge', 180, 210, 60],
    ['above it: to its upper edge', 80, 110, -20],
    ['in sight: nothing moves', 110, 140, 0]
  ])('the focus on a day %s', async (_, top, bottom, moved) => {
    render(DatePicker, { props: named });
    await open();
    const row = grid().closest('.ads-picker-body-row')!;
    const target = cell('December 15, 2026');
    const rect = (from: number, to: number) => () => ({ top: from, bottom: to }) as DOMRect;
    row.getBoundingClientRect = rect(100, 150);
    target.getBoundingClientRect = rect(top, bottom);
    let scrolled = 0;
    Object.defineProperty(row, 'scrollTop', { get: () => scrolled, set: (value: number) => (scrolled = value) });
    target.focus();
    expect(scrolled).toBe(moved);
  });
});

describe('the width of the field (F8)', () => {
  it.each([
    [{}, 12],
    [{ picker: 'month' }, 12],
    [{ showTime: true }, 19],
    [{ showTime: { use12Hours: true } }, 22],
    [{ format: ['dddd, D MMMM YYYY', 'YYYY-MM-DD'] }, 'Wednesday, 20 September 2026'.length],
    [{ format: 'D MMMM YYYY', locale: ru }, '20 сентября 2026'.length],
    // Of what a function writes and of tags nothing is known.
    [{ format: () => 'the day after Christmas' }, 12],
    [{ multiple: true, format: 'dddd, D MMMM YYYY' }, 1]
  ] as const)('%o: room for %d characters, the longest text of the format', (props, size) => {
    render(DatePicker, { props: { ...named, ...props } as never });
    expect(field()).toHaveAttribute('size', String(size));
  });
});
