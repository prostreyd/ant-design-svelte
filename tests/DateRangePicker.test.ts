// DateRangePicker (specs/date-picker.md, R1 to R5, A5). The geometry and the real focus are in e2e/date-picker.spec.ts.
import { fireEvent, render, screen, waitFor, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DateRangePicker from '../src/lib/DatePicker/DateRangePicker.svelte';
import ru from '../src/lib/DatePicker/locales/ru';
import { format } from '../src/lib/internal/picker-core/adapter';
import { button, date, day, dialog, queryButton, removePopups } from './datePickerHelpers';
import CompactHarness from './fixtures/DatePickerCompactHarness.svelte';
import ControlledHost from './fixtures/ControlledHost.svelte';
import FormHarness from './fixtures/DateRangeFormHarness.svelte';

const start = () => screen.getByRole('combobox', { name: 'Start date' }) as HTMLInputElement;
const end = () => screen.getByRole('combobox', { name: 'End date' }) as HTMLInputElement;
const root = () => document.querySelector('.ads-picker-range') as HTMLElement;
const grids = () => Array.from(dialog()!.querySelectorAll<HTMLElement>('[role="grid"]'));
const gridNames = () => grids().map((grid) => grid.getAttribute('aria-label'));
/** The cell of a date by its full name: the one in its own month, not the grey one beside the next month. */
const cell = (name: string) => {
  const cells = screen.getAllByRole('gridcell', { name });
  return cells.find((item) => item.classList.contains('ads-picker-cell-in-view')) ?? cells[0];
};
const classed = (name: string) => Array.from(dialog()!.querySelectorAll(`.ads-picker-cell-${name}`)).map((item) => item.getAttribute('aria-label'));
const days = (range: Array<Date | null> | null | undefined) => (range ? range.map((value) => day(value)) : range);
const two: [Date, Date] = [date('2026-12-10'), date('2026-12-20')];

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 1, 10, 30, 15, 200));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  removePopups();
});

async function openAt(input: () => HTMLInputElement = start, user = userEvent.setup()) {
  await user.click(input());
  return user;
}

describe('DateRangePicker: the field', () => {
  it('R1, A5: two inputs with names from the locale, a separator, a group with the given name', () => {
    render(DateRangePicker, { props: { value: two, 'aria-label': 'Stay' } });
    expect(screen.getByRole('group', { name: 'Stay' })).toBe(root());
    expect(start()).toHaveValue('2026-12-10');
    expect(end()).toHaveValue('2026-12-20');
    expect(start()).toHaveAttribute('placeholder', 'Start date');
    expect(root().querySelector('.ads-picker-separator svg')).not.toBeNull();
    expect(root().querySelector('.ads-picker-separator')).toHaveAttribute('aria-hidden', 'true');
  });

  it('inputLabels, placeholder, separator, ids and the locale', async () => {
    const view = render(DateRangePicker, {
      props: { inputLabels: ['From', 'Until'], placeholder: ['a', 'b'], separator: '—', id: { start: 'from', end: 'until' } }
    });
    const from = screen.getByRole('combobox', { name: 'From' });
    expect(from).toHaveAttribute('id', 'from');
    expect(from).toHaveAttribute('placeholder', 'a');
    expect(screen.getByRole('combobox', { name: 'Until' })).toHaveAttribute('id', 'until');
    expect(root().querySelector('.ads-picker-separator')).toHaveTextContent('—');
    view.unmount();
    const separator = createRawSnippet(() => ({ render: () => '<b>to</b>' }));
    render(DateRangePicker, { props: { locale: ru, separator } });
    expect(screen.getByRole('combobox', { name: 'Дата начала' })).toHaveAttribute('placeholder', 'Дата начала');
    expect(root().querySelector('.ads-picker-separator b')).toHaveTextContent('to');
  });

  it('an end that is no date is empty', () => {
    render(DateRangePicker, { props: { value: [new Date('nonsense'), date('2026-12-20')] } });
    expect(start()).toHaveValue('');
    expect(end()).toHaveValue('2026-12-20');
  });

  it('R2: the second click of a double click on a month chooses no day in either calendar', async () => {
    render(DateRangePicker);
    const user = await openAt();
    for (const landed of ['May 6, 2026', 'June 3, 2026']) {
      await user.click(screen.getAllByRole('button', { name: /Choose a month/ })[0]);
      await fireEvent.click(cell('May 2026'), { detail: 1 });
      await fireEvent.click(cell(landed), { detail: 2 });
      expect(gridNames()).toEqual(['May 2026', 'June 2026']);
      expect([start().value, end().value]).toEqual(['', '']);
    }
  });

  it.each(['2026-05-', '2026-05-07'])('R4: another tab or window keeps "%s" as it was typed, with the panel open', async (text) => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { onchange } });
    const user = await openAt();
    await user.keyboard(text);
    // The page loses the focus and its active element stays: the browser says a blur and names nothing that took the focus.
    start().dispatchEvent(new FocusEvent('blur'));
    start().dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect([start().value, end().value]).toEqual([text, '']);
    start().dispatchEvent(new FocusEvent('focus'));
    start().dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    await tick();
    expect([start().value, end().value]).toEqual([text, '']);
    expect(dialog()).not.toBeNull();
    expect(onchange).not.toHaveBeenCalled();
    // Enter goes on from there: a whole text is taken and the other end is asked, a part of one waits.
    await user.keyboard('{Enter}');
    expect(document.activeElement).toBe(text === '2026-05-07' ? end() : start());
    expect([start().value, end().value]).toEqual([text, '']);
  });

  it('R4: after another tab or window the calendar stays at the typed date, and the arrows start from it', async () => {
    const onpanelchange = vi.fn();
    render(DateRangePicker, { props: { value: two, onpanelchange } });
    const user = await openAt();
    await user.clear(start());
    await user.keyboard('2027-03-05');
    onpanelchange.mockClear();
    start().dispatchEvent(new FocusEvent('blur'));
    start().dispatchEvent(new FocusEvent('focus'));
    await tick();
    expect(gridNames()).toEqual(['March 2027', 'April 2027']);
    expect(onpanelchange).not.toHaveBeenCalled();
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(cell('March 5, 2027')).toHaveFocus());
  });

  it('R1: a bound variable with no value yet is an empty range, and takes the one that is chosen', async () => {
    const onfinish = vi.fn();
    render(FormHarness, { props: { onfinish } });
    expect(start()).toHaveValue('');
    expect(end()).toHaveValue('');
    const user = await openAt();
    await user.click(cell('December 10, 2026'));
    await user.click(cell('December 20, 2026'));
    expect(start()).toHaveValue('2026-12-10');
    expect(end()).toHaveValue('2026-12-20');
    await user.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(onfinish).toHaveBeenCalledTimes(1));
    expect(days(onfinish.mock.calls[0][0].stay)).toEqual(['2026-12-10', '2026-12-20']);
  });

  it('size, variant, status, classes and styles of the parts; autofocus goes to the start', async () => {
    const view = render(DateRangePicker, {
      props: {
        size: 'large',
        variant: 'filled',
        status: 'error',
        class: 'mine',
        autofocus: true,
        prefix: 'P',
        classNames: { root: 'r', input: 'i', popup: 'pop', cell: 'c' },
        styles: { input: { color: 'red' } }
      }
    });
    expect(root()).toHaveClass('ads-picker-large', 'ads-picker-filled', 'ads-picker-status-error', 'mine', 'r');
    expect(start()).toHaveClass('i');
    expect(start()).toHaveAttribute('aria-invalid', 'true');
    expect(start().style.color).toBe('red');
    await openAt();
    expect(dialog()!.querySelector('.ads-picker-popup.pop .ads-picker-cell.c')).not.toBeNull();
    await view.rerender({ size: 'middle', status: undefined, suffix: null });
    expect(root()).toHaveClass('ads-picker-medium');
    expect(start()).not.toHaveAttribute('aria-invalid');
    expect(root().querySelector('.ads-picker-suffix')).toBeNull();
  });

  it('F8: in a compact block the field is joined and takes its size', () => {
    render(CompactHarness, { props: { range: true } });
    expect(root()).toHaveClass('ads-picker-compact', 'ads-picker-large');
  });

  it('P: showTime and format shape the text: the options, a function, a list', async () => {
    const view = render(DateRangePicker, { props: { value: two, showTime: { format: 'HH:mm' } } });
    expect(start()).toHaveValue('2026-12-10 00:00');
    await view.rerender({ showTime: true, format: 'DD.MM HH[h]' });
    expect(start()).toHaveValue('10.12 00h');
    await openAt();
    expect(screen.queryByRole('listbox', { name: 'Minute' })).toBeNull();
    await view.rerender({ showTime: true, format: ['HH:mm D/M', 'D'] });
    expect(end()).toHaveValue('00:00 20/12');
    await view.rerender({ showTime: false, format: (value: Date) => `day ${value.getDate()}` });
    expect(end()).toHaveValue('day 20');
  });

  it('F5: allowClear takes a name', () => {
    render(DateRangePicker, { props: { value: two, allowClear: { label: 'Wipe' } } });
    expect(button('Wipe')).toBeInTheDocument();
  });

  it('F1: a press on the frame asks the start', async () => {
    const onfocus = vi.fn();
    render(DateRangePicker, { props: { onfocus } });
    await userEvent.setup().click(root().querySelector('.ads-picker-suffix')!);
    expect(start()).toHaveFocus();
    expect(onfocus.mock.calls[0][1]).toEqual({ range: 'start' });
    expect(dialog()).toBeVisible();
  });

  it('F1: a press on a disabled input does nothing', async () => {
    render(DateRangePicker, { props: { disabled: [false, true] } });
    await fireEvent.mouseDown(end());
    expect(start()).toHaveAttribute('aria-expanded', 'false');
  });

  it.each([['picker'], ['size'], ['variant'], ['status'], ['placement'], ['mode']])('%s outside the contract throws', (name) => {
    expect(() => render(DateRangePicker, { props: { [name]: 'nonsense' } as never })).toThrow(new RegExp(`DateRangePicker ${name} must be one of`));
  });
});

describe('DateRangePicker: the panel', () => {
  it('R1, A5: two months side by side; the dialog names the end that is asked; the line under it', async () => {
    render(DateRangePicker, { props: {} });
    const user = await openAt();
    expect(gridNames()).toEqual(['December 2026', 'January 2027']);
    expect(dialog()).toHaveAccessibleName('Choose start date');
    expect(start()).toHaveAttribute('aria-expanded', 'true');
    expect(end()).toHaveAttribute('aria-expanded', 'false');
    expect(start().parentElement).toHaveClass('ads-picker-end-active');
    await user.click(end());
    expect(dialog()).toHaveAccessibleName('Choose end date');
    expect(end()).toHaveAttribute('aria-controls', dialog()!.id);
    expect(end().parentElement).toHaveClass('ads-picker-end-active');
  });

  it('R1: the first calendar moves back, the second forward; each hides the buttons of the other side', async () => {
    const onpanelchange = vi.fn();
    render(DateRangePicker, { props: { onpanelchange } });
    const user = await openAt();
    const headers = () => Array.from(dialog()!.querySelectorAll('.ads-picker-header'));
    expect(headers()[0]).toHaveClass('ads-picker-header-no-next');
    expect(headers()[1]).toHaveClass('ads-picker-header-no-prev');
    await user.click(headers()[1].querySelector<HTMLButtonElement>('.ads-picker-header-next')!);
    expect(gridNames()).toEqual(['January 2027', 'February 2027']);
    await user.click(headers()[0].querySelector<HTMLButtonElement>('.ads-picker-header-prev')!);
    expect(gridNames()).toEqual(['December 2026', 'January 2027']);
    expect(onpanelchange).toHaveBeenCalled();
  });

  it('R1: another panel from either head, and the choice there, are told once, with the period of the first calendar', async () => {
    const onpanelchange = vi.fn();
    render(DateRangePicker, { props: { onpanelchange } });
    const user = await openAt();
    const told = () => onpanelchange.mock.calls.splice(0).map(([value, mode]) => `${day(value).slice(0, 7)} ${mode}`);
    await user.click(screen.getAllByRole('button', { name: /Choose a month/ })[1]);
    expect(told()).toEqual(['2027-01 month']);
    await user.click(cell('Mar 2027'));
    expect(told()).toEqual(['2027-02 date']);
    expect(gridNames()).toEqual(['February 2027', 'March 2027']);
    await user.click(screen.getAllByRole('button', { name: /Choose a month/ })[0]);
    await user.click(cell('May 2027'));
    expect(told()).toEqual(['2027-02 month', '2027-05 date']);
    expect(gridNames()).toEqual(['May 2027', 'June 2027']);
  });

  it('P6: with nothing chosen the calendars open at the limit nearest to today, and a month is off when all its days are', async () => {
    render(DateRangePicker, { props: { minDate: date('2027-06-20'), disabledDate: (value: Date) => value < date('2027-07-15') } });
    const user = await openAt();
    expect(gridNames()).toEqual(['June 2027', 'July 2027']);
    await user.click(screen.getAllByRole('button', { name: /Choose a month/ })[0]);
    expect(cell('Jun 2027')).toHaveAttribute('aria-disabled', 'true');
    expect(cell('Jul 2027')).not.toHaveAttribute('aria-disabled');
  });

  it('F6: the range already held, chosen again, is no change; OK gives what is held', async () => {
    const value: [Date, Date] = [new Date(2026, 11, 8, 9), new Date(2026, 11, 10, 18)];
    const onchange = vi.fn();
    const onok = vi.fn();
    render(DateRangePicker, { props: { value, needConfirm: true, onchange, onok } });
    const user = await openAt();
    await user.click(cell('December 8, 2026'));
    await user.click(screen.getByRole('button', { name: 'OK' }));
    await user.click(cell('December 10, 2026'));
    await user.click(screen.getByRole('button', { name: 'OK' }));
    expect(onchange).not.toHaveBeenCalled();
    expect(onok.mock.calls).toEqual([[value]]);
  });

  it('R1: a month or a year picked from either head shows one panel and lands in that calendar', async () => {
    render(DateRangePicker, { props: {} });
    const user = await openAt();
    const title = (index: number, name: RegExp) => grids().length > index && Array.from(dialog()!.querySelectorAll('.ads-picker-header'))[index].querySelector<HTMLButtonElement>(`[aria-label$="${name.source}"]`)!;
    await user.click(title(1, /Choose a month/) as HTMLButtonElement);
    expect(grids()).toHaveLength(1);
    await user.click(cell('Mar 2027'));
    expect(gridNames()).toEqual(['February 2027', 'March 2027']);
    await user.click(title(0, /Choose a year/) as HTMLButtonElement);
    await user.click(cell('2030'));
    expect(gridNames()).toEqual(['February 2030', 'March 2030']);
  });

  it.each([
    ['month', ['2026', '2027']],
    ['quarter', ['2026', '2027']],
    ['year', ['2020-2029', '2030-2039']]
  ] as const)('picker %s: two panels a period apart', async (picker, names) => {
    render(DateRangePicker, { props: { picker } });
    await userEvent.setup().click(screen.getAllByRole('combobox')[0]);
    expect(gridNames()).toEqual(names);
  });

  it('a panel other than the one of the picker is shown alone, and the footer is told which', async () => {
    const extraFooter = createRawSnippet((mode: () => string) => ({ render: () => `<p>${mode()}</p>` })) as never;
    render(DateRangePicker, { props: { mode: 'decade', extraFooter } });
    await openAt();
    expect(gridNames()).toEqual(['2000-2099']);
    expect(dialog()!.querySelector('.ads-picker-extra p')).toHaveTextContent('decade');
  });

  it('R1: on a narrow screen one calendar, with the buttons of both sides', async () => {
    const listeners: Array<() => void> = [];
    const query = { matches: true, addEventListener: (_: string, listener: () => void) => listeners.push(listener), removeEventListener: vi.fn() };
    vi.stubGlobal('matchMedia', () => query);
    const view = render(DateRangePicker, { props: {} });
    await openAt();
    expect(grids()).toHaveLength(1);
    expect(dialog()!.querySelector('.ads-picker-header')!.className).not.toContain('ads-picker-header-no-');
    query.matches = false;
    listeners[0]();
    await tick();
    expect(grids()).toHaveLength(2);
    view.unmount();
    expect(query.removeEventListener).toHaveBeenCalled();
  });

  it.each([
    ['nothing beside the calendars', {}, '(max-width: 600px)'],
    ['quick choices', { presets: [{ label: 'x', value: [new Date(2026, 0, 1), new Date(2026, 0, 2)] }] }, '(max-width: 720px)'],
    ['a time', { showTime: true }, '(max-width: 768px)'],
    ['both', { showTime: true, presets: [{ label: 'x', value: [new Date(2026, 0, 1), new Date(2026, 0, 2)] }] }, '(max-width: 888px)']
  ])('R1: the width under which one calendar is shown allows for %s', (_, props, wanted) => {
    const asked: string[] = [];
    vi.stubGlobal('matchMedia', (query: string) => {
      asked.push(query);
      return { matches: false };
    });
    render(DateRangePicker, { props: props as never });
    expect(asked).toEqual([wanted]);
  });

  it('R1: opening on the end shows its month second', async () => {
    render(DateRangePicker, { props: { value: [date('2026-10-05'), date('2027-03-08')] } });
    await openAt(end);
    expect(gridNames()).toEqual(['February 2027', 'March 2027']);
    expect(cell('March 8, 2027')).toHaveAttribute('aria-selected', 'true');
  });

  it('going to the other input shows its date when the calendars do not', async () => {
    render(DateRangePicker, { props: { value: [date('2026-10-05'), date('2027-03-08')] } });
    const user = await openAt();
    expect(gridNames()).toEqual(['October 2026', 'November 2026']);
    await user.click(end());
    expect(gridNames()).toEqual(['February 2027', 'March 2027']);
    await user.click(start());
    expect(gridNames()).toEqual(['October 2026', 'November 2026']);
  });

  it('F7: placement and container', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    render(DateRangePicker, { props: { placement: 'bottomRight', container } });
    await openAt();
    expect(container.contains(dialog())).toBe(true);
    container.remove();
  });
});

describe('DateRangePicker: choosing', () => {
  it('R2, R5: the start, then the end; onchange once when the range is complete, oncalendarchange at each end', async () => {
    const onchange = vi.fn();
    const oncalendarchange = vi.fn();
    render(DateRangePicker, { props: { onchange, oncalendarchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    expect(onchange).not.toHaveBeenCalled();
    expect(start()).toHaveValue('2026-12-24');
    expect(end()).toHaveFocus();
    expect(dialog()).toHaveAccessibleName('Choose end date');
    await user.click(cell('January 5, 2027'));
    expect(onchange).toHaveBeenCalledTimes(1);
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-24', '2027-01-05']);
    expect(onchange.mock.calls[0][1]).toEqual(['2026-12-24', '2027-01-05']);
    expect(oncalendarchange.mock.calls.map(([value, , info]) => [days(value), info.range])).toEqual([
      [['2026-12-24', 'null'], 'start'],
      [['2026-12-24', '2027-01-05'], 'end']
    ]);
    expect(start()).toHaveAttribute('aria-expanded', 'false');
  });

  it('R2: beginning with the end asks for the start', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { onchange } });
    const user = await openAt(end);
    await user.click(cell('December 24, 2026'));
    expect(start()).toHaveFocus();
    await user.click(cell('December 8, 2026'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-08', '2026-12-24']);
  });

  it('R2: the ends are marked and the days between them are shaded; under the pointer the range that would result', async () => {
    render(DateRangePicker, { props: { value: two } });
    const user = await openAt(end);
    expect(classed('range-start')).toEqual(['December 10, 2026']);
    expect(classed('range-end')).toEqual(['December 20, 2026']);
    expect(classed('in-range')).toHaveLength(9);
    await fireEvent.pointerEnter(cell('December 24, 2026'));
    // Only the range that a press would give: no band of the old one, and none missing at its end.
    const band = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => `December ${from + index}, 2026`);
    expect(classed('hover-from')).toEqual(['December 10, 2026']);
    expect(classed('in-hover')).toEqual(band(11, 23));
    expect(classed('hover-end')).toEqual(['December 24, 2026']);
    for (const old of ['range-start', 'range-end', 'in-range']) expect(classed(old)).toEqual([]);
    await fireEvent.pointerEnter(cell('December 16, 2026'));
    expect(classed('in-hover')).toEqual(band(11, 15));
    expect(classed('hover-end')).toEqual(['December 16, 2026']);
    expect(classed('in-range')).toEqual([]);
    // Before a start that is kept from before: that start would be dropped, so no range is shown.
    await fireEvent.pointerEnter(cell('December 5, 2026'));
    expect(classed('hover-start')).toEqual([]);
    expect(classed('in-range')).toEqual(band(11, 19));
    await fireEvent.pointerEnter(cell('December 24, 2026'));
    await fireEvent.pointerLeave(grids()[0]);
    expect(classed('hover-start')).toEqual([]);
    expect(classed('hover-end')).toEqual([]);
    expect(classed('in-range')).toEqual(band(11, 19));
    await user.click(start());
    await fireEvent.pointerEnter(cell('December 4, 2026'));
    expect(classed('hover-start')).toEqual(['December 4, 2026']);
    // A start chosen now would swap with an earlier end.
    await user.click(cell('December 12, 2026'));
    await fireEvent.pointerEnter(cell('December 5, 2026'));
    expect(classed('hover-start')).toEqual(['December 5, 2026']);
    expect(classed('in-hover')).toEqual(band(6, 11));
    expect(classed('hover-to')).toEqual(['December 12, 2026']);
  });

  it('R2: the band under the pointer grows from the chosen end, on either side of it', async () => {
    render(DateRangePicker, { props: {} });
    const user = await openAt();
    await user.click(cell('December 12, 2026'));
    await fireEvent.pointerEnter(cell('December 15, 2026'));
    expect(classed('hover-from')).toEqual(['December 12, 2026']);
    expect(classed('hover-end')).toEqual(['December 15, 2026']);
    await fireEvent.pointerEnter(cell('December 9, 2026'));
    expect(classed('hover-to')).toEqual(['December 12, 2026']);
    expect(classed('hover-start')).toEqual(['December 9, 2026']);
    // On the chosen day itself there is no band.
    await fireEvent.pointerEnter(cell('December 12, 2026'));
    expect(classed('hover-from')).toEqual([]);
    expect(classed('hover-to')).toEqual([]);
  });

  it('R2: weeks: the filled rows of the ends carry no band, the weeks between them are shaded whole', async () => {
    render(DateRangePicker, { props: { picker: 'week', value: [date('2026-12-08'), date('2026-12-23')] } });
    await openAt(() => screen.getByRole('combobox', { name: 'End week' }) as HTMLInputElement);
    const week = (from: number) => Array.from({ length: 7 }, (_, index) => `December ${from + index}, 2026`);
    const bands = () => ['range-start', 'range-end', 'in-range', 'hover-from', 'hover-to', 'hover-start', 'hover-end', 'in-hover'].map(classed).flat();
    expect(classed('in-range')).toEqual(week(13));
    expect(bands()).toEqual(week(13));
    // The week under the pointer, before and after the old end.
    await fireEvent.pointerEnter(cell('December 16, 2026'));
    expect(classed('in-hover')).toEqual(week(13));
    expect(bands()).toEqual(week(13));
    await fireEvent.pointerEnter(cell('December 29, 2026'));
    expect(classed('in-hover')).toEqual([...week(13), ...classed('in-hover').slice(7)]);
    expect(classed('in-hover').slice(7)).toContain('December 27, 2026');
    expect(classed('in-hover')).not.toContain('December 20, 2026');
    expect(bands()).toEqual(classed('in-hover'));
  });

  it('R2: one chosen day shades nothing; a range of one day has no band', async () => {
    render(DateRangePicker, { props: { value: [date('2026-12-10'), date('2026-12-10')] } });
    await openAt();
    expect(classed('range-start')).toEqual([]);
    expect(classed('in-range')).toEqual([]);
  });

  it('R2: a disabled cell under the pointer shows nothing', async () => {
    render(DateRangePicker, { props: { value: two, disabledDate: (value: Date) => value.getDate() === 26 } });
    await openAt(end);
    await fireEvent.pointerEnter(cell('December 26, 2026'));
    expect(classed('hover-end')).toEqual([]);
  });

  it('R3: two ends chosen now swap when the second is earlier', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { onchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    await user.click(cell('December 8, 2026'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-08', '2026-12-24']);
  });

  it('R3: an end kept from before that would break the order is dropped and asked again', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: two, onchange } });
    const user = await openAt();
    await user.click(cell('December 28, 2026'));
    expect(end()).toHaveValue('');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(cell('December 30, 2026'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-28', '2026-12-30']);
  });

  it('R3: with order={false} the ends stay as chosen, and the preview of a reversed range is not drawn', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { order: false, onchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    await fireEvent.pointerEnter(cell('December 8, 2026'));
    expect(classed('hover-end')).toEqual([]);
    await user.click(cell('December 8, 2026'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-24', '2026-12-08']);
  });

  it('R3: allowEmpty takes a range with an empty end when the field is left', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { allowEmpty: [false, true], onchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    await user.click(document.body);
    await waitFor(() => expect(onchange).toHaveBeenCalled());
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-24', 'null']);
  });

  it('R4: leaving with one end and no allowEmpty restores the value', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { onchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    await user.keyboard('{Escape}');
    expect(start()).toHaveValue('');
    await openAt(start, user);
    await user.click(cell('December 24, 2026'));
    await user.click(document.body);
    await waitFor(() => expect(start()).toHaveValue(''));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('R4: leaving after one new end of a complete range takes it', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: two, onchange } });
    const user = await openAt();
    await user.click(cell('December 12, 2026'));
    await user.click(document.body);
    await waitFor(() => expect(days(onchange.mock.calls[0]?.[0])).toEqual(['2026-12-12', '2026-12-20']));
  });

  it('R4: disabledDate is told the other end once it is chosen', async () => {
    const disabledDate = vi.fn((value: Date, info: { from?: Date }) => Boolean(info.from && value.getDate() === 28));
    render(DateRangePicker, { props: { value: two, disabledDate } });
    const user = await openAt();
    // The end kept from before is not told: it may be replaced.
    expect(cell('December 28, 2026')).not.toHaveAttribute('aria-disabled');
    await user.click(cell('December 11, 2026'));
    expect(cell('December 28, 2026')).toHaveAttribute('aria-disabled', 'true');
  });

  /** Both ends within seven days of each other, as in the example of the site. */
  const week = (value: Date, { from }: { from?: Date }) => from !== undefined && Math.abs(value.getTime() - from.getTime()) >= 7 * 86_400_000;

  it.each([
    ['end', end, 'December 28, 2026'],
    ['start', start, 'December 1, 2026']
  ])('R4: a new %s too far for disabledDate from the end kept from before: that one is dropped, not taken with it', async (_, input, name) => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: [date('2026-12-10'), date('2026-12-14')], disabledDate: week, onchange } });
    const user = await openAt(input);
    await user.click(cell(name));
    const other = input === end ? start : end;
    expect(other()).toHaveValue('');
    expect(other()).toHaveFocus();
    await user.click(document.body);
    await waitFor(() => expect(other()).toHaveValue(input === end ? '2026-12-10' : '2026-12-14'));
    expect(input()).toHaveValue(input === end ? '2026-12-14' : '2026-12-10');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('R4: a new end near enough keeps the one from before, and leaving takes both', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: [date('2026-12-10'), date('2026-12-14')], disabledDate: week, onchange } });
    const user = await openAt(end);
    await user.click(cell('December 16, 2026'));
    expect(start()).toHaveValue('2026-12-10');
    await user.click(document.body);
    await waitFor(() => expect(days(onchange.mock.calls[0]?.[0])).toEqual(['2026-12-10', '2026-12-16']));
  });

  it('R4: with needConfirm the end kept from before is dropped on OK when it is too far', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: [date('2026-12-10'), date('2026-12-14')], disabledDate: week, needConfirm: true, onchange } });
    const user = await openAt(end);
    await user.click(cell('December 28, 2026'));
    expect(start()).toHaveValue('2026-12-10');
    await user.click(button('OK'));
    expect(start()).toHaveValue('');
    expect(start()).toHaveFocus();
    expect(cell('December 20, 2026')).toHaveAttribute('aria-disabled', 'true');
    await user.click(cell('December 24, 2026'));
    await user.click(button('OK'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-24', '2026-12-28']);
  });

  it('R2: no band is shown to an end from before that would be dropped as too far', async () => {
    render(DateRangePicker, { props: { value: [date('2026-12-10'), date('2026-12-14')], disabledDate: week } });
    await openAt(end);
    await fireEvent.pointerEnter(cell('December 28, 2026'));
    expect(classed('hover-end')).toEqual([]);
    await fireEvent.pointerEnter(cell('December 15, 2026'));
    expect(classed('hover-end')).toEqual(['December 15, 2026']);
  });

  it('R6: a preset whose ends disabledDate refuses together is off', () => {
    const presets = [
      { label: 'Long', value: [date('2026-12-01'), date('2026-12-30')] as [Date, Date] },
      { label: 'Short', value: [date('2026-12-01'), date('2026-12-03')] as [Date, Date] }
    ];
    render(DateRangePicker, { props: { disabledDate: week, presets, open: true } });
    expect(button('Long')).toBeDisabled();
    expect(button('Short')).toBeEnabled();
    expect(button('Short')).toHaveAttribute('title', 'Short');
  });

  it('R6: a preset is judged by its own two dates, not by the end chosen so far', async () => {
    const presets = [{ label: 'Early', value: [date('2026-12-01'), date('2026-12-03')] as [Date, Date] }];
    render(DateRangePicker, { props: { disabledDate: week, presets } });
    const user = await openAt();
    await user.click(cell('December 20, 2026'));
    expect(button('Early')).toBeEnabled();
  });

  it('R6: beside a disabled end that is empty, a preset is judged with no end to go with', () => {
    const presets = [{ label: 'Any', value: [date('2026-12-01'), date('2026-12-30')] as [Date, Date] }];
    render(DateRangePicker, { props: { value: [null, null], disabled: [true, false], disabledDate: week, presets, open: true } });
    expect(button('Any')).toBeEnabled();
  });

  it('a quick choice that a disabled end would put out of order is off, so the other end is never lost', async () => {
    const onchange = vi.fn();
    const presets = [{ label: 'Early', value: [date('2026-12-01'), date('2026-12-05')] as [Date, Date] }];
    render(DateRangePicker, { props: { value: two, disabled: [true, false], presets, onchange } });
    const user = await openAt(end);
    expect(button('Early')).toBeDisabled();
    await user.click(button('Early'));
    expect(onchange).not.toHaveBeenCalled();
    expect([start().value, end().value]).toEqual(['2026-12-10', '2026-12-20']);
  });

  it('R6: a preset with a time that disabledTime refuses is off', () => {
    const presets = [{ label: 'Night', value: [new Date(2026, 11, 1, 3), new Date(2026, 11, 2, 12)] as [Date, Date] }];
    render(DateRangePicker, { props: { showTime: true, presets, disabledTime: () => ({ disabledHours: () => [3] }), open: true } });
    expect(button('Night')).toBeDisabled();
  });

  const hour = (value: number) => screen.getByRole('listbox', { name: 'Hour' }).querySelector(`[data-ads-value="${value}"]`)!;
  const morning = () => ({ disabledHours: () => [0, 1, 2, 3, 4, 5, 6, 7, 8] });

  it('T5: no OK: days whose carried times are refused are not taken, and leaving brings the value back', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { showTime: true, needConfirm: false, disabledTime: morning, onchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    await user.click(end());
    await user.click(cell('December 28, 2026'));
    expect(onchange).not.toHaveBeenCalled();
    await user.click(document.body);
    await waitFor(() => expect(start()).toHaveValue(''));
    expect(end()).toHaveValue('');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('T5: no OK: a time chosen first does not take today when today is refused', async () => {
    const onchange = vi.fn();
    const value: [Date, Date] = [new Date(2026, 11, 10, 9), new Date(2026, 11, 20, 9)];
    const today = (day: Date) => day.getDate() === 1;
    render(DateRangePicker, { props: { showTime: true, needConfirm: false, disabledDate: today, allowEmpty: [true, true], onchange } });
    const user = await openAt();
    await user.click(hour(10));
    await user.click(document.body);
    await waitFor(() => expect(start()).toHaveValue(''));
    expect(onchange).not.toHaveBeenCalled();
    expect(value).toHaveLength(2);
  });

  it('T5: an end chosen and not confirmed with a refused time is asked again on OK of the other', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { showTime: true, disabledTime: morning, onchange } });
    const user = await openAt();
    // The start gets midnight and is not confirmed.
    await user.click(cell('December 24, 2026'));
    await user.click(end());
    await user.click(cell('December 28, 2026'));
    await user.click(hour(10));
    await user.click(button('OK'));
    expect(onchange).not.toHaveBeenCalled();
    expect(start()).toHaveFocus();
    expect(start()).toHaveValue('');
    await user.click(cell('December 25, 2026'));
    await user.click(hour(11));
    await user.click(button('OK'));
    expect(onchange.mock.calls[0][1]).toEqual(['2026-12-25 11:00:00', '2026-12-28 10:00:00']);
  });

  it('T5: the same for an end: chosen with a refused time and not confirmed, it is asked again on OK of the start', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { showTime: true, disabledTime: morning, onchange } });
    const user = await openAt(end);
    await user.click(cell('December 28, 2026'));
    await user.click(start());
    await user.click(cell('December 24, 2026'));
    await user.click(hour(10));
    await user.click(button('OK'));
    expect(onchange).not.toHaveBeenCalled();
    expect(end()).toHaveFocus();
    expect([start().value, end().value]).toEqual(['2026-12-24 10:00:00', '']);
  });

  it('R6, R3: a preset written the other way round is judged and taken in order', async () => {
    const onchange = vi.fn();
    const presets = [{ label: 'Back', value: [date('2026-12-20'), date('2026-12-18')] as [Date, Date] }];
    render(DateRangePicker, { props: { presets, disabledDate: week, onchange } });
    const user = await openAt();
    await user.click(button('Back'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-18', '2026-12-20']);
  });

  it('T5, R3: a swap that puts a time where its end refuses it asks that end again', async () => {
    const onchange = vi.fn();
    // The start is in the morning, the end in the evening.
    const halves = (_: Date | null, which: string) => ({ disabledHours: () => Array.from({ length: 12 }, (_, h) => (which === 'start' ? h + 12 : h)) });
    render(DateRangePicker, { props: { showTime: true, disabledTime: halves, onchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    await user.click(hour(9));
    await user.click(button('OK'));
    // An end on an earlier day, in the evening: swapped, both times would stand at the wrong end.
    await user.click(cell('December 20, 2026'));
    await user.click(hour(18));
    await user.click(button('OK'));
    expect(onchange).not.toHaveBeenCalled();
    expect(start()).toHaveValue('');
    expect(end()).toHaveValue('');
    expect(dialog()).toBeVisible();
  });

  // Two typed moments, key by key: over 2 s with coverage, more than the default 5 s on a busy machine.
  it('R7, T5: Enter on a typed end that swaps into a refused place takes nothing', async () => {
    const onchange = vi.fn();
    const halves = (_: Date | null, which: string) => ({ disabledHours: () => Array.from({ length: 12 }, (_, h) => (which === 'start' ? h + 12 : h)) });
    render(DateRangePicker, { props: { showTime: true, needConfirm: false, disabledTime: halves, onchange } });
    const user = await openAt();
    await user.type(start(), '2026-12-24 09:00:00{Enter}');
    await user.type(end(), '2026-12-20 18:00:00{Enter}');
    expect(onchange).not.toHaveBeenCalled();
    expect(dialog()).toBeVisible();
  }, 30_000);

  it('R4: an end kept from before outside the limits is dropped when the other is chosen', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: [date('2026-12-02'), date('2026-12-20')], minDate: date('2026-12-08'), onchange } });
    const user = await openAt(end);
    await user.click(cell('December 24, 2026'));
    expect(start()).toHaveValue('');
    await user.click(document.body);
    await waitFor(() => expect(start()).toHaveValue('2026-12-02'));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('R4: a limit that looks forward only from the other end holds for an end kept from before too', async () => {
    const onchange = vi.fn();
    const forward = (day: Date, { from }: { from?: Date }) => from !== undefined && day.getTime() - from.getTime() > 6 * 86_400_000;
    render(DateRangePicker, { props: { value: [date('2026-12-10'), date('2026-12-14')], disabledDate: forward, onchange } });
    const user = await openAt(end);
    await user.click(cell('December 28, 2026'));
    expect(start()).toHaveValue('');
    await user.click(document.body);
    await waitFor(() => expect(start()).toHaveValue('2026-12-10'));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('R3: a typed end before a start chosen now: the two swap when the field is left', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { onchange } });
    const user = await openAt();
    await user.type(start(), '2026-12-20');
    await user.click(end());
    await user.type(end(), '2026-12-10');
    await user.click(document.body);
    await waitFor(() => expect(onchange).toHaveBeenCalledTimes(1));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-10', '2026-12-20']);
    expect([start().value, end().value]).toEqual(['2026-12-10', '2026-12-20']);
  });

  it.each([
    ['end', end, '2026-12-05'],
    ['start', start, '2026-12-28']
  ])('R3, R4: a typed %s on the wrong side of the date from before is not kept: leaving brings the range back', async (_, input, text) => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: [date('2026-12-10'), date('2026-12-14')], onchange } });
    const user = await openAt(input);
    await user.clear(input());
    await user.type(input(), text);
    await user.click(document.body);
    await waitFor(() => expect([start().value, end().value]).toEqual(['2026-12-10', '2026-12-14']));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('R3: a disabled end is not asked and fixes the order; the value keeps it', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: two, disabled: [false, true], onchange } });
    expect(end()).toBeDisabled();
    const user = await openAt();
    expect(cell('December 21, 2026')).toHaveAttribute('aria-disabled', 'true');
    expect(cell('December 20, 2026')).not.toHaveAttribute('aria-disabled');
    await user.click(cell('December 5, 2026'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-05', '2026-12-20']);
  });

  it('a disabled start: a press on the frame goes to the end; a press on the disabled input opens nothing', async () => {
    render(DateRangePicker, { props: { value: two, disabled: [true, false] } });
    const user = userEvent.setup();
    await user.click(start());
    expect(start()).toHaveAttribute('aria-expanded', 'false');
    await user.click(root().querySelector('.ads-picker-suffix')!);
    expect(end()).toHaveFocus();
    expect(cell('December 9, 2026')).toHaveAttribute('aria-disabled', 'true');
  });

  it('disabled: both ends, no panel, no clear', async () => {
    render(DateRangePicker, { props: { value: two, disabled: true, open: true } });
    expect(start()).toBeDisabled();
    expect(end()).toBeDisabled();
    expect(root()).toHaveClass('ads-picker-disabled');
    expect(dialog()).toBeNull();
    expect(button('Clear')).toHaveClass('ads-picker-clear-hidden');
    await userEvent.setup().click(root());
    expect(dialog()).toBeNull();
  });

  it('R6: a disabled end keeps its value through a quick choice and the clear button', async () => {
    const onchange = vi.fn();
    const later: [Date, Date] = [date('2026-12-12'), date('2026-12-28')];
    render(DateRangePicker, { props: { value: two, disabled: [false, true], presets: [{ label: 'Later', value: [later[0], two[1]] }], onchange } });
    const user = await openAt();
    await user.click(button('Later'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-12', '2026-12-20']);
    await user.click(button('Clear'));
    expect(days(onchange.mock.calls[1][0])).toEqual(['null', '2026-12-20']);
  });

  it('R6, F5: the clear button empties the ends that can change', async () => {
    const onchange = vi.fn();
    const onclear = vi.fn();
    const view = render(DateRangePicker, { props: { value: two, onchange, onclear } });
    await userEvent.setup().click(button('Clear'));
    expect(onchange.mock.calls).toEqual([[null, ['', '']]]);
    expect(onclear).toHaveBeenCalledTimes(1);
    expect(start()).toHaveValue('');
    expect(start()).toHaveFocus();
    await view.rerender({ value: two, disabled: [true, false] });
    await userEvent.setup().click(button('Clear'));
    expect(days(onchange.mock.calls[1][0])).toEqual(['2026-12-10', 'null']);
    expect(end()).toHaveFocus();
    await view.rerender({ allowClear: false });
    expect(queryButton('Clear')).toBeNull();
  });

  it('the picker of weeks gives the first days of the weeks', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { picker: 'week', onchange } });
    const user = userEvent.setup();
    await user.click(screen.getByRole('combobox', { name: 'Start week' }));
    await user.click(cell('December 9, 2026'));
    await user.click(cell('December 24, 2026'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-06', '2026-12-20']);
  });

  it('F2: a typed date goes into its input; Enter asks the other end, then takes the range', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { onchange } });
    const user = await openAt();
    await user.type(start(), '2027-03-02{Enter}');
    expect(end()).toHaveFocus();
    await user.type(end(), '2027-03-09');
    expect(gridNames()[1]).toBe('March 2027');
    await user.keyboard('{Enter}');
    expect(days(onchange.mock.calls[0][0])).toEqual(['2027-03-02', '2027-03-09']);
  });

  it('F2: typed dates are taken when the field is left; a wrong text is dropped', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: two, onchange } });
    const user = await openAt();
    await user.clear(start());
    await user.type(start(), '2026-12-02');
    await user.click(end());
    expect(start()).toHaveValue('2026-12-02');
    await user.clear(end());
    await user.type(end(), 'soon');
    await user.click(document.body);
    await waitFor(() => expect(days(onchange.mock.calls[0]?.[0])).toEqual(['2026-12-02', '2026-12-20']));
    expect(end()).toHaveValue('2026-12-20');
  });

  it('Tab from the start to the end keeps the panel; Tab past the end closes it and takes what was typed', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: two, onchange } });
    await openAt();
    expect(await fireEvent.keyDown(start(), { key: 'Tab' })).toBe(true);
    expect(dialog()).toBeVisible();
    await fireEvent.focus(end());
    await fireEvent.input(end(), { target: { value: '2026-12-22' } });
    await fireEvent.keyDown(end(), { key: 'Tab' });
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-10', '2026-12-22']);
    expect(end()).toHaveAttribute('aria-expanded', 'false');
  });

  it('Shift+Tab from the start closes; with a disabled end Tab from the start closes too', async () => {
    const view = render(DateRangePicker, { props: { value: two } });
    await openAt();
    await fireEvent.keyDown(end(), { key: 'Tab', shiftKey: true });
    expect(dialog()).toBeVisible();
    await fireEvent.keyDown(start(), { key: 'Tab', shiftKey: true });
    expect(start()).toHaveAttribute('aria-expanded', 'false');
    await view.rerender({ disabled: [false, true] });
    await userEvent.setup().click(start());
    await fireEvent.keyDown(start(), { key: 'Tab' });
    expect(start()).toHaveAttribute('aria-expanded', 'false');
  });

  it('keys of a disabled input, composing keys and handled keys are left alone', async () => {
    render(DateRangePicker, { props: { disabled: [false, true] } });
    await fireEvent.keyDown(end(), { key: 'ArrowDown' });
    await fireEvent.keyDown(start(), { key: 'ArrowDown', isComposing: true });
    expect(start()).toHaveAttribute('aria-expanded', 'false');
  });

  it('Enter in an open panel with nothing typed does nothing; with nothing to confirm it takes nothing', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { needConfirm: true, onchange } });
    const user = await openAt();
    await user.keyboard('{Enter}');
    expect(dialog()).toBeVisible();
    await user.click(cell('December 24, 2026'));
    await user.click(button('OK'));
    await user.keyboard('{Enter}');
    expect(end()).toHaveFocus();
    expect(dialog()).toBeVisible();
    expect(onchange).not.toHaveBeenCalled();
  });

  it('Enter opens a closed field', async () => {
    render(DateRangePicker, { props: {} });
    start().focus();
    await userEvent.setup().keyboard('{Enter}');
    expect(start()).toHaveAttribute('aria-expanded', 'true');
  });

  it('the keyboard: Arrow Down enters the calendar of the cursor, arrows cross between the months, Enter chooses', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: [date('2026-12-30'), null], onchange } });
    start().focus();
    const user = userEvent.setup();
    await user.keyboard('{ArrowDown}');
    const focused = () => (document.activeElement as HTMLElement).getAttribute('aria-label');
    await waitFor(() => expect(focused()).toBe('December 30, 2026'));
    expect(grids().map((grid) => grid.querySelectorAll('[tabindex="0"]').length)).toEqual([1, 0]);
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(focused()).toBe('January 6, 2027'));
    expect(grids()[1].contains(document.activeElement)).toBe(true);
    await user.keyboard('{PageDown}');
    await waitFor(() => expect(focused()).toBe('February 6, 2027'));
    await user.keyboard('{Enter}');
    expect(start()).toHaveValue('2027-02-06');
    expect(end()).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(grids().some((grid) => grid.contains(document.activeElement))).toBe(true));
    await user.keyboard('{ArrowRight}{Enter}');
    expect(days(onchange.mock.calls[0][0])).toEqual(['2027-02-06', '2027-02-07']);
    // The range is complete: the panel closes and the focus is in the input, not lost.
    expect(end()).toHaveAttribute('aria-expanded', 'false');
    expect(end()).toHaveFocus();
  });

  it('a preset pressed from the keyboard returns the focus to the input', async () => {
    const onblur = vi.fn();
    render(DateRangePicker, { props: { presets: [{ label: 'Holidays', value: two }], onblur } });
    const user = await openAt();
    button('Holidays').focus();
    await user.keyboard('{Enter}');
    expect(start()).toHaveFocus();
    expect(start()).toHaveAttribute('aria-expanded', 'false');
    expect(onblur).not.toHaveBeenCalled();
  });

  it('a preset with a disabled start asks no disabled input for the focus', async () => {
    render(DateRangePicker, { props: { value: two, disabled: [true, false], presets: [{ label: 'Later', value: two }], open: true } });
    await userEvent.setup().click(button('Later'));
    expect(end()).toHaveFocus();
  });

  it('R3, T: a day then an hour on the day of the start: the start keeps its time', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { showTime: true, onchange } });
    const user = await openAt();
    const hour = (value: number) => screen.getByRole('listbox', { name: 'Hour' }).querySelector(`[data-ads-value="${value}"]`)!;
    await user.click(cell('December 24, 2026'));
    await user.click(hour(9));
    await user.click(button('OK'));
    // The day alone stands for midnight, before the start.
    await user.click(cell('December 24, 2026'));
    expect(start()).toHaveValue('2026-12-24 09:00:00');
    expect(classed('range-start')).toEqual([]);
    await user.click(hour(18));
    await user.click(button('OK'));
    expect(onchange.mock.calls[0][1]).toEqual(['2026-12-24 09:00:00', '2026-12-24 18:00:00']);
  });

  it('R3, T: a disabled end holds the time of the other: OK is off for a later start on its day', async () => {
    const value: [Date, Date] = [new Date(2026, 11, 20, 9), new Date(2026, 11, 20, 12)];
    render(DateRangePicker, { props: { value, showTime: true, disabled: [false, true] } });
    const user = await openAt();
    await user.click(screen.getByRole('listbox', { name: 'Hour' }).querySelector('[data-ads-value="18"]')!);
    expect(button('OK')).toBeDisabled();
    await user.click(screen.getByRole('listbox', { name: 'Hour' }).querySelector('[data-ads-value="11"]')!);
    expect(button('OK')).toBeEnabled();
  });

  it('R3, T: a disabled start holds the time of the end', async () => {
    const value: [Date, Date] = [new Date(2026, 11, 20, 9), new Date(2026, 11, 20, 12)];
    render(DateRangePicker, { props: { value, showTime: true, disabled: [true, false] } });
    const user = await openAt(end);
    await user.click(screen.getByRole('listbox', { name: 'Hour' }).querySelector('[data-ads-value="3"]')!);
    expect(button('OK')).toBeDisabled();
  });

  it('R7, R3: no OK, a disabled end: a time out of order is dropped when the field is left', async () => {
    const onchange = vi.fn();
    const value: [Date, Date] = [new Date(2026, 11, 20, 9), new Date(2026, 11, 20, 12)];
    render(DateRangePicker, { props: { value, showTime: true, needConfirm: false, disabled: [false, true], onchange } });
    const user = await openAt();
    // The hour cannot be taken: the end cannot move.
    await user.type(start(), '{Control>}a{/Control}2026-12-20 18:00:00');
    await user.click(document.body);
    await waitFor(() => expect(start()).toHaveValue('2026-12-20 09:00:00'));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('R7, R3: no OK: ends chosen out of order are not taken until the field is left, then they swap', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { showTime: true, needConfirm: false, onchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    await user.click(end());
    await user.click(cell('December 8, 2026'));
    expect(onchange).not.toHaveBeenCalled();
    await user.click(document.body);
    await waitFor(() => expect(onchange).toHaveBeenCalledTimes(1));
    expect(onchange.mock.calls[0][1]).toEqual(['2026-12-08 00:00:00', '2026-12-24 00:00:00']);
  });

  it.each([
    ['start', 'December 28, 2026'],
    ['end', 'December 8, 2026']
  ])('R7, R3, R4: no OK: a new %s that passes the other, kept from before, does not take it', async (which, name) => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: two, showTime: true, needConfirm: false, onchange } });
    const user = await openAt(which === 'start' ? start : end);
    await user.click(cell(name));
    await user.click(document.body);
    await waitFor(() => expect(start()).toHaveValue('2026-12-10 00:00:00'));
    expect(end()).toHaveValue('2026-12-20 00:00:00');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('R7: a range with a time and no OK: the panel stays on the end; the range is taken once both ends are chosen', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { showTime: true, needConfirm: false, onchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    expect(dialog()).toHaveAccessibleName('Choose start date');
    await user.click(screen.getByRole('listbox', { name: 'Hour' }).querySelector('[data-ads-value="9"]')!);
    expect(onchange).not.toHaveBeenCalled();
    await user.click(end());
    await user.click(cell('December 30, 2026'));
    expect(onchange).toHaveBeenCalledTimes(1);
    expect(dialog()).toBeVisible();
    await user.click(screen.getByRole('listbox', { name: 'Hour' }).querySelector('[data-ads-value="18"]')!);
    expect(onchange.mock.calls[1][1]).toEqual(['2026-12-24 09:00:00', '2026-12-30 18:00:00']);
  });

  // Two typed moments, key by key: over 2 s with coverage, more than the default 5 s on a busy machine.
  it('R7: Enter on a typed date and time goes to the other end', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { showTime: true, needConfirm: false, onchange } });
    const user = await openAt();
    await user.type(start(), '2027-03-02 08:00:00{Enter}');
    expect(end()).toHaveFocus();
    await user.type(end(), '2027-03-03 09:00:00{Enter}');
    expect(onchange.mock.calls[0][1]).toEqual(['2027-03-02 08:00:00', '2027-03-03 09:00:00']);
    expect(end()).toHaveAttribute('aria-expanded', 'false');
  }, 30_000);

  it('Escape in the calendar returns to the input asked', async () => {
    render(DateRangePicker, { props: { value: two } });
    end().focus();
    const user = userEvent.setup();
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(grids().some((grid) => grid.contains(document.activeElement))).toBe(true));
    await user.keyboard('{Escape}');
    expect(end()).toHaveFocus();
    expect(end()).toHaveAttribute('aria-expanded', 'false');
  });

  it('focus() and blur(); onfocus and onblur once for the whole field, with the end', async () => {
    const onfocus = vi.fn();
    const onblur = vi.fn();
    const view = render(DateRangePicker, { props: { onfocus, onblur, disabled: [true, false] } });
    (view.component as unknown as { focus(): void }).focus();
    expect(end()).toHaveFocus();
    expect(onfocus.mock.calls[0][1]).toEqual({ range: 'end' });
    (view.component as unknown as { blur(): void }).blur();
    await waitFor(() => expect(onblur).toHaveBeenCalledTimes(1));
    expect(onblur.mock.calls[0][1]).toEqual({ range: 'end' });
    await view.rerender({ disabled: false });
    (view.component as unknown as { focus(): void }).focus();
    expect(onfocus).toHaveBeenCalledTimes(2);
  });

  it('open: controlled by the parent, which drops what was chosen when it closes', async () => {
    const onopenchange = vi.fn();
    const view = render(DateRangePicker, { props: { open: true, onopenchange } });
    await userEvent.setup().click(cell('December 24, 2026'));
    await view.rerender({ open: false });
    await waitFor(() => expect(start()).toHaveValue(''));
    expect(onopenchange).not.toHaveBeenCalled();
  });

  it('F5: inputReadOnly: nothing can be typed, the clear button empties the ends that are on', async () => {
    const onchange = vi.fn();
    const view = render(DateRangePicker, { props: { value: two, inputReadOnly: true, onchange } });
    expect(start()).toHaveAttribute('readonly');
    expect(button('Clear')).not.toHaveClass('ads-picker-clear-hidden');
    await userEvent.setup().click(button('Clear'));
    expect(onchange.mock.lastCall![0]).toBeNull();
    expect([start().value, end().value]).toEqual(['', '']);
    await view.rerender({ value: two, disabled: true });
    expect(button('Clear')).toHaveClass('ads-picker-clear-hidden');
  });

  it('R6, P8: a preset gives both ends; with disabled dates it is off; a disabled end keeps its value', async () => {
    const onchange = vi.fn();
    const oncalendarchange = vi.fn();
    const presets = [
      { label: 'Holidays', value: [date('2026-12-24'), date('2026-12-31')] as [Date, Date] },
      { label: 'Past', value: () => [date('2026-11-01'), date('2026-11-05')] as [Date, Date] }
    ];
    const view = render(DateRangePicker, { props: { presets, minDate: date('2026-12-01'), onchange, oncalendarchange } });
    const user = await openAt();
    expect(button('Past')).toBeDisabled();
    await user.click(button('Holidays'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-24', '2026-12-31']);
    expect(oncalendarchange).toHaveBeenCalledTimes(1);
    await view.rerender({ value: two, disabled: [true, false], minDate: undefined });
    await userEvent.setup().click(end());
    await userEvent.setup().click(button('Holidays'));
    expect(days(onchange.mock.calls[1][0])).toEqual(['2026-12-10', '2026-12-31']);
  });

  it('P7: needConfirm: OK takes each end, then the range', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(DateRangePicker, { props: { needConfirm: true, onchange, onok } });
    const user = await openAt();
    expect(button('OK')).toBeDisabled();
    await user.click(cell('December 24, 2026'));
    expect(start()).toHaveFocus();
    await user.click(button('OK'));
    expect(end()).toHaveFocus();
    await user.click(cell('December 30, 2026'));
    expect(onchange).not.toHaveBeenCalled();
    await user.click(button('OK'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-24', '2026-12-30']);
    expect(days(onok.mock.calls[0][0])).toEqual(['2026-12-24', '2026-12-30']);
    expect(end()).toHaveAttribute('aria-expanded', 'false');
  });

  it('P7: needConfirm: an end that may stay empty is confirmed empty', async () => {
    const onok = vi.fn();
    render(DateRangePicker, { props: { needConfirm: true, allowEmpty: [false, true], onok } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    await user.click(button('OK'));
    expect(button('OK')).toBeEnabled();
    await user.click(button('OK'));
    expect(days(onok.mock.calls[0][0])).toEqual(['2026-12-24', 'null']);
  });

  it('P7: needConfirm: leaving drops what was not confirmed; Enter confirms', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { value: two, needConfirm: true, onchange } });
    const user = await openAt();
    await user.click(cell('December 12, 2026'));
    await user.click(document.body);
    await waitFor(() => expect(start()).toHaveValue('2026-12-10'));
    await openAt(start, user);
    await user.click(cell('December 12, 2026'));
    await fireEvent.keyDown(start(), { key: 'Enter' });
    expect(end()).toHaveFocus();
    await user.type(end(), '{Control>}a{/Control}2026-12-22{Enter}');
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-12', '2026-12-22']);
  });

  it('P7: needConfirm with a preset fills both ends, and one OK takes them', async () => {
    const onchange = vi.fn();
    render(DateRangePicker, { props: { needConfirm: true, presets: [{ label: 'Holidays', value: [date('2026-12-24'), date('2026-12-31')] }], onchange } });
    const user = await openAt();
    await user.click(button('Holidays'));
    expect(end()).toHaveValue('2026-12-31');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(button('OK'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-24', '2026-12-31']);
  });

  it('T: a range with times: the time of the end asked, Now, OK for each end; disabledTime is told the end', async () => {
    const onchange = vi.fn();
    const disabledTime = vi.fn(() => ({ disabledHours: () => [3] }));
    render(DateRangePicker, { props: { showTime: true, disabledTime, onchange } });
    const user = await openAt();
    await user.click(cell('December 24, 2026'));
    await user.click(screen.getByRole('listbox', { name: 'Hour' }).querySelector('[data-ads-value="9"]')!);
    expect(start()).toHaveValue('2026-12-24 09:00:00');
    await user.click(button('OK'));
    await user.click(button('Now'));
    expect(end()).toHaveValue('2026-12-01 10:30:15');
    // Nothing moves before OK; then an end before the start chosen now swaps the two.
    expect(start()).toHaveValue('2026-12-24 09:00:00');
    expect(disabledTime).toHaveBeenCalledWith(expect.anything(), 'start');
    expect(disabledTime).toHaveBeenCalledWith(expect.anything(), 'end');
    await user.click(button('OK'));
    expect(onchange.mock.calls[0][0].map((value: Date) => format(value, 'DD HH:mm:ss.SSS'))).toEqual(['01 10:30:15.000', '24 09:00:00.000']);
  });

  it('extraFooter and the cells and icons of the consumer', async () => {
    const cellRender = createRawSnippet((item: () => { text: string }) => ({ render: () => `<em>${item().text}!</em>` })) as never;
    render(DateRangePicker, { props: { extraFooter: 'Note', cellRender, showWeek: true } });
    await openAt();
    expect(dialog()!.querySelector('.ads-picker-extra')).toHaveTextContent('Note');
    expect(cell('December 24, 2026').querySelector('em')).toHaveTextContent('24!');
    expect(grids()[0].querySelectorAll('.ads-picker-week')).not.toHaveLength(0);
  });

  it('a pickerValue of the parent moves both calendars, and the head moves it', async () => {
    const onpanelchange = vi.fn();
    render(DateRangePicker, { props: { pickerValue: date('2030-05-05'), onpanelchange } });
    const user = await openAt();
    expect(gridNames()).toEqual(['May 2030', 'June 2030']);
    await user.click(dialog()!.querySelector<HTMLButtonElement>('.ads-picker-header:not(.ads-picker-header-no-prev) .ads-picker-header-prev')!);
    expect(gridNames()).toEqual(['April 2030', 'May 2030']);
    expect(day(onpanelchange.mock.calls[0][0])).toBe('2030-04-05');
  });

  it.each([
    ['start', 0, '2026-11-05', ['November 2026', 'December 2026'], 'November 5, 2026'],
    ['end', 1, '2027-03-05', ['February 2027', 'March 2027'], 'March 5, 2027']
  ] as const)('F2: a date pasted into the closed %s is shown by the calendars that open, and the arrows start from it', async (_, index, text, shown, focused) => {
    render(DateRangePicker, { props: { value: two } });
    const user = userEvent.setup();
    const input = [start, end][index]();
    input.focus();
    input.select();
    await user.paste(text);
    expect(input).toHaveValue(text);
    expect(gridNames()).toEqual(shown);
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(cell(focused)).toHaveFocus());
  });

  it('F: the arrows start from the end of the range when its input opened the panel', async () => {
    render(DateRangePicker, { props: { value: two } });
    const user = userEvent.setup();
    end().focus();
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(dialog()!.contains(document.activeElement)).toBe(true));
    expect(document.activeElement).toHaveAccessibleName('December 20, 2026');
  });

  it('pickerValue: a variable that starts empty gets the first of the two months the user moves to', async () => {
    const { component } = render(ControlledHost, { props: { of: 'DateRangePicker', prop: 'pickerValue', start: undefined, props: {} } });
    const user = await openAt();
    await user.click(dialog()!.querySelector<HTMLButtonElement>('.ads-picker-header:not(.ads-picker-header-no-next) .ads-picker-header-next')!);
    expect(gridNames()).toEqual(['January 2027', 'February 2027']);
    expect(day(component.held() as Date | undefined)).toBe('2027-01-01');
  });

  it('P: maxDate closes the later cells', async () => {
    render(DateRangePicker, { props: { maxDate: date('2026-12-15') } });
    await openAt();
    expect(cell('December 16, 2026')).toHaveAttribute('aria-disabled', 'true');
    expect(cell('December 15, 2026')).not.toHaveAttribute('aria-disabled');
  });

  it('A6: axe finds nothing in the closed field and the open panel', async () => {
    const { container } = render(DateRangePicker, { props: { value: two, 'aria-label': 'Stay' } });
    const options = { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } };
    expect((await axe.run(container, options)).violations).toEqual([]);
    await openAt();
    expect((await axe.run(document.body, options)).violations).toEqual([]);
  });

  it('A5, A6: a required range in a Form: the group has the label, each input is required and says the error', async () => {
    const check = async () =>
      expect((await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } })).violations).toEqual([]);
    render(FormHarness);
    const group = screen.getByRole('group', { name: 'Stay' });
    // The label leads to the start; the end has an id of its own.
    expect(document.querySelector('label')!.control).toBe(start());
    expect(end().id).not.toBe(start().id);
    expect(end().id).toMatch(/-end$/);
    for (const input of [start(), end()]) {
      expect(input).toBeRequired();
      expect(input).toHaveAccessibleDescription('Nights are counted');
      expect(input).not.toHaveAttribute('aria-invalid', 'true');
    }
    await check();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(start()).toHaveAttribute('aria-invalid', 'true'));
    expect(end()).toHaveAttribute('aria-invalid', 'true');
    for (const name of ['aria-required', 'aria-invalid', 'aria-describedby']) expect(group).not.toHaveAttribute(name);
    await check();
    // Mended: the inputs are valid again, and each says its date with the text of the item.
    await user.click(start());
    await user.click(cell('December 10, 2026'));
    await user.click(cell('December 20, 2026'));
    await waitFor(() => expect(start()).not.toHaveAttribute('aria-invalid', 'true'));
    expect(end()).not.toHaveAttribute('aria-invalid', 'true');
    expect(start().getAttribute('aria-describedby')?.split(' ')).toHaveLength(2);
  });

  it('A5: the error of the status wins over a given aria-invalid', async () => {
    const view = render(DateRangePicker, { props: { 'aria-invalid': 'false', status: 'error' } });
    expect(start()).toHaveAttribute('aria-invalid', 'true');
    await view.rerender({ status: undefined });
    expect(start()).toHaveAttribute('aria-invalid', 'false');
    expect(root()).not.toHaveAttribute('aria-invalid');
  });
});

describe('DateRangePicker: OK takes a typed time (F2, R3)', () => {
  // Two typed moments, key by key: over 2 s with coverage, more than the default 5 s on a busy machine.
  it('OK takes the typed end and asks for the other; the second OK takes the range', async () => {
    const onchange = vi.fn();
    const oncalendarchange = vi.fn();
    render(DateRangePicker, { props: { showTime: true, onchange, oncalendarchange } });
    const user = await openAt();
    await user.type(start(), '2026-12-10 09:00:00');
    expect(button('OK')).toBeEnabled();
    await user.click(button('OK'));
    expect(start()).toHaveValue('2026-12-10 09:00:00');
    expect(document.activeElement).toBe(end());
    expect(onchange).not.toHaveBeenCalled();
    expect(oncalendarchange).toHaveBeenCalledOnce();
    await user.type(end(), '2026-12-12 10:30:00');
    await user.click(button('OK'));
    expect(onchange.mock.lastCall?.[0].map((value: Date) => format(value, 'YYYY-MM-DD HH:mm'))).toEqual(['2026-12-10 09:00', '2026-12-12 10:30']);
  }, 30_000);

  it('OK stays off for a text that does not read', async () => {
    render(DateRangePicker, { props: { showTime: true } });
    const user = await openAt();
    await user.type(start(), '2026-12-10 99:00:00');
    expect(button('OK')).toBeDisabled();
  });
});

describe('wrong values', () => {
  const wrong = new Date(NaN);

  it('pickerValue, defaultOpenValue: an invalid date is none', async () => {
    render(DateRangePicker, { props: { pickerValue: wrong, showTime: { defaultOpenValue: wrong } } });
    await openAt();
    expect(gridNames()[0]).toBe('December 2026');
    await fireEvent.click(cell('December 24, 2026'));
    expect(start().value).toBe('2026-12-24 00:00:00');
  });

  it('presets: a choice with an invalid end is off', async () => {
    render(DateRangePicker, {
      props: { presets: [{ label: 'Both', value: [wrong, wrong] }, { label: 'End', value: [two[0], wrong] }, { label: 'Good', value: two }] }
    });
    await openAt();
    expect(['Both', 'End', 'Good'].map((name) => button(name).disabled)).toEqual([true, true, false]);
  });

  it('format: an empty pattern means the default', () => {
    render(DateRangePicker, { props: { value: two, format: '' } });
    expect([start().value, end().value]).toEqual(['2026-12-10', '2026-12-20']);
  });
});

describe('DateRangePicker: a typed time that is not taken yet', () => {
  it.each([
    ['a day keeps the typed time', () => cell('March 8, 2027'), '2027-03-08 14:30:00'],
    [
      'a minute keeps the typed day',
      () => within(screen.getByRole('listbox', { name: 'Minute' })).getByRole('option', { name: '45' }),
      '2027-03-05 14:45:00'
    ]
  ])('T4: %s', async (_, target, written) => {
    render(DateRangePicker, { props: { value: two, showTime: true } });
    const user = await openAt(end);
    await user.clear(end());
    await user.keyboard('2027-03-05 14:30:00');
    await user.click(target());
    expect(end()).toHaveValue(written);
    expect(start()).toHaveValue('2026-12-10 00:00:00');
  });
});
