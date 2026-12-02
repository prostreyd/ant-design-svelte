// What a screen reader needs from the pickers, found with Orca (specs/date-picker.md, D10): the value of an input said as its
// description, the date of several said after it is chosen or removed, and a month said only when it changes. The speech itself
// is in screen-reader/date-picker.spec.ts.
import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import en from '../src/lib/DatePicker/locales/en';
import ru from '../src/lib/DatePicker/locales/ru';
import DatePicker from '../src/lib/DatePicker/DatePicker.svelte';
import DateRangePicker from '../src/lib/DatePicker/DateRangePicker.svelte';
import TimePicker from '../src/lib/TimePicker/TimePicker.svelte';
import TimeRangePicker from '../src/lib/TimePicker/TimeRangePicker.svelte';
import { button, cell, date, dialog, field, removePopups } from './datePickerHelpers';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 12 - 1, 15, 10, 30));
});
afterEach(() => {
  vi.useRealTimers();
  removePopups();
});

/** The live region of the field of several dates, which says what happened to a date. */
const said = () => document.querySelector<HTMLElement>('.ads-picker-announce')!;
/** The live region of the panel, which says the month when it changes. */
const month = () => dialog()!.querySelector<HTMLElement>('[aria-live="polite"]')!;
const QUIET = ' ';
const inputs = () => screen.getAllByRole('combobox') as HTMLInputElement[];

describe('the value of an input is its description (D10)', () => {
  it('DatePicker: the text of the value, none without a value, and it follows a choice', async () => {
    render(DatePicker, { props: { 'aria-label': 'Day' } });
    expect(field()).not.toHaveAttribute('aria-describedby');
    const user = userEvent.setup();
    await user.click(field());
    await user.click(cell('December 24, 2026'));
    expect(field()).toHaveAccessibleDescription('2026-12-24');
    const target = document.getElementById(field().getAttribute('aria-describedby')!)!;
    expect(target).toHaveAttribute('hidden');
    expect(target.textContent).toBe('2026-12-24');
  });

  it('DatePicker: what is typed does not change it; the format and the locale write it; a description of the consumer stays', async () => {
    render(DatePicker, { props: { 'aria-label': 'Day', value: date('2026-12-24'), format: 'D MMMM YYYY', locale: ru, 'aria-describedby': 'hint' } });
    const hint = document.createElement('p');
    hint.id = 'hint';
    hint.textContent = 'Pick a day';
    document.body.append(hint);
    await userEvent.setup().type(field(), '2026');
    expect(field()).toHaveAccessibleDescription('Pick a day 24 декабря 2026');
    hint.remove();
  });

  it('DatePicker: with several dates the list of the dates is the only description', () => {
    render(DatePicker, { props: { 'aria-label': 'Days', multiple: true, value: [date('2026-12-24'), date('2026-12-31')] } });
    expect(field()).toHaveAccessibleDescription('2026-12-24, 2026-12-31');
    expect(document.querySelectorAll('[hidden]')).toHaveLength(1);
  });

  it('DateRangePicker: each end says its own value, and an empty end says nothing', () => {
    render(DateRangePicker, { props: { 'aria-label': 'Stay', value: [date('2026-12-10'), null] } });
    const [start, end] = inputs();
    expect(start).toHaveAccessibleDescription('2026-12-10');
    expect(end).not.toHaveAttribute('aria-describedby');
    expect(document.getElementById(start.id)).toBe(start);
    expect(start.getAttribute('aria-describedby')).not.toBe(end.getAttribute('aria-describedby'));
  });

  it('TimePicker and TimeRangePicker: the same', () => {
    const view = render(TimePicker, { props: { 'aria-label': 'At', value: new Date(2026, 2, 10, 14, 5, 9) } });
    expect(field()).toHaveAccessibleDescription('14:05:09');
    view.unmount();
    render(TimeRangePicker, { props: { 'aria-label': 'Shift', value: [new Date(2026, 2, 10, 9), new Date(2026, 2, 10, 17, 30)] } });
    const [start, end] = inputs();
    expect(start).toHaveAccessibleDescription('09:00:00');
    expect(end).toHaveAccessibleDescription('17:30:00');
  });
});

describe('a date of several is said after it is chosen or removed (D10)', () => {
  const several = { 'aria-label': 'Days', multiple: true as const };

  it('chosen, chosen again, and removed by the button of its tag; the words and the date are the ones of the field', async () => {
    render(DatePicker, { props: { ...several, value: [date('2026-12-02')] } });
    expect(said()).toHaveAttribute('aria-live', 'polite');
    expect(said()).toHaveTextContent('');
    const user = userEvent.setup();
    await user.click(field());
    await user.click(cell('December 24, 2026'));
    expect(said()).toHaveTextContent('2026-12-24 selected');
    await user.click(cell('December 24, 2026'));
    expect(said()).toHaveTextContent('2026-12-24 removed');
    await user.click(button('Remove 2026-12-02'));
    expect(said()).toHaveTextContent('2026-12-02 removed');
  });

  it('the words of the locale, and English for a locale of the consumer that gives none', async () => {
    const view = render(DatePicker, { props: { ...several, locale: ru, format: 'DD.MM.YYYY' } });
    const user = userEvent.setup();
    await user.click(field());
    await user.click(cell('24 декабря 2026'));
    expect(said()).toHaveTextContent('24.12.2026 выбрано');
    view.unmount();
    removePopups();
    const own = { ...en, texts: { ...en.texts, announce: undefined } };
    render(DatePicker, { props: { ...several, locale: own } });
    await user.click(field());
    await user.click(cell('December 24, 2026'));
    expect(said()).toHaveTextContent('2026-12-24 selected');
  });

  it('the same words said again are said again: the text is put in anew', async () => {
    render(DatePicker, { props: { ...several, needConfirm: true } });
    const user = userEvent.setup();
    await user.click(field());
    await user.click(cell('December 24, 2026'));
    const first = said().firstChild;
    expect(said()).toHaveTextContent('2026-12-24 selected');
    // Escape drops what was not confirmed, and the same choice says the same words.
    await user.keyboard('{Escape}');
    await user.click(field());
    await user.click(cell('December 24, 2026'));
    expect(said()).toHaveTextContent('2026-12-24 selected');
    expect(said().firstChild).not.toBe(first);
  });

  it('a field of one date has no such region', async () => {
    render(DatePicker, { props: { 'aria-label': 'Day' } });
    const user = userEvent.setup();
    await user.click(field());
    await user.click(cell('December 24, 2026'));
    expect(document.querySelector('.ads-picker-announce')).toBeNull();
  });
});

describe('the month is said when it changes, not when the panel opens (D10)', () => {
  it('quiet at the opening and at every opening; the name after a change of the month', async () => {
    render(DatePicker, { props: { 'aria-label': 'Day', value: date('2026-12-24') } });
    const user = userEvent.setup();
    await user.click(field());
    expect(month().textContent).toBe(QUIET);
    await user.click(button('Next month'));
    await waitFor(() => expect(month().textContent).toBe('January 2027'));
    await user.keyboard('{Escape}');
    await waitFor(() => expect(dialog()).toBeNull());
    // Opened again on the month of the value: the grid moved, and nothing is said about it.
    await user.click(field());
    expect(screen.getByRole('grid')).toHaveAccessibleName('December 2026');
    expect(month().textContent).toBe(QUIET);
  });

  it('a range has the same in each of its two panels', async () => {
    render(DateRangePicker, { props: { 'aria-label': 'Stay' } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    const regions = Array.from(dialog()!.querySelectorAll('[aria-live="polite"]'));
    expect(regions.map((region) => region.textContent)).toEqual([QUIET, QUIET]);
    await user.click(dialog()!.querySelector<HTMLButtonElement>('.ads-picker-header-next')!);
    await waitFor(() => expect(regions.map((region) => region.textContent)).toEqual(['January 2027', 'February 2027']));
  });
});
