// TimeRangePicker (specs/time-picker.md, R1 to R7, A3). The geometry and the real focus are in e2e/time-picker.spec.ts.
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ru from '../src/lib/DatePicker/locales/ru';
import TimeRangePicker from '../src/lib/TimePicker/TimeRangePicker.svelte';
import { at, button, columnNames, dialog, disabledItems, full, option, queryButton, removePopups, selected, time } from './timePickerHelpers';
import CompactHarness from './fixtures/TimePickerCompactHarness.svelte';

const start = () => screen.getByRole('combobox', { name: 'Start time' }) as HTMLInputElement;
const end = () => screen.getByRole('combobox', { name: 'End time' }) as HTMLInputElement;
const root = () => document.querySelector('.ads-picker-range') as HTMLElement;
const texts = () => [start().value, end().value];
const times = (range: Array<Date | null> | null | undefined) => (range ? range.map((value) => time(value)) : range);
const two: [Date, Date] = [at('09:00'), at('17:00')];
const NOW = new Date(2026, 11, 1, 10, 30, 15, 200);

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(NOW);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  removePopups();
});

async function openAt(input: () => HTMLInputElement = start, user = userEvent.setup()) {
  await user.click(input());
  return user;
}
type User = ReturnType<typeof userEvent.setup>;
/** Chooses an hour for the end asked and confirms it. */
async function hour(user: User, text: string, confirm = true) {
  await user.click(option('Hour', text));
  if (confirm) await user.click(button('OK'));
}

describe('TimeRangePicker: the field', () => {
  it('Safari: the Enter that ends a composition is not marked as composing (keyCode 229) and takes nothing', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { onchange } });
    await userEvent.setup().type(start(), '10:00:00');
    await fireEvent.keyDown(start(), { key: 'Enter', keyCode: 229, isComposing: false });
    expect(document.activeElement).toBe(start());
    expect(dialog()).toHaveAccessibleName('Choose start time');
    await fireEvent.keyDown(start(), { key: 'Enter', keyCode: 13 });
    expect(document.activeElement).toBe(end());
    expect(texts()).toEqual(['10:00:00', '']);
  });

  it.each(['10:3', '10:30:00'])('R4: another tab or window keeps "%s" as it was typed, with the panel open', async (text) => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { onchange } });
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
    expect(document.activeElement).toBe(text === '10:30:00' ? end() : start());
    expect([start().value, end().value]).toEqual([text, '']);
  });

  it('R1: two inputs with names from the locale, an arrow between them, a group with the given name', () => {
    render(TimeRangePicker, { props: { value: two, 'aria-label': 'Shift' } });
    expect(screen.getByRole('group', { name: 'Shift' })).toBe(root());
    expect(texts()).toEqual(['09:00:00', '17:00:00']);
    expect(start()).toHaveAttribute('placeholder', 'Start time');
    expect(end()).toHaveAttribute('placeholder', 'End time');
    expect(root().querySelector('.ads-picker-separator svg')).not.toBeNull();
    expect(root()).toHaveClass('ads-picker', 'ads-picker-range', 'ads-time-picker');
    expect(dialog()).toBeNull();
  });

  it('inputLabels, placeholder, separator, ids, prefix, suffix and the locale', () => {
    const view = render(TimeRangePicker, {
      props: { inputLabels: ['From', 'Until'], placeholder: ['a', 'b'], separator: '—', id: { start: 'from', end: 'until' }, prefix: 'At', suffix: null }
    });
    const from = screen.getByRole('combobox', { name: 'From' });
    expect(from).toHaveAttribute('id', 'from');
    expect(from).toHaveAttribute('placeholder', 'a');
    expect(screen.getByRole('combobox', { name: 'Until' })).toHaveAttribute('id', 'until');
    expect(root().querySelector('.ads-picker-separator')).toHaveTextContent('—');
    expect(root().querySelector('.ads-picker-prefix')).toHaveTextContent('At');
    expect(root().querySelector('.ads-picker-suffix')).toBeNull();
    view.unmount();
    render(TimeRangePicker, { props: { locale: ru, separator: createRawSnippet(() => ({ render: () => '<i>до</i>' })) } });
    expect(screen.getByRole('combobox', { name: 'Время начала' })).toHaveAttribute('placeholder', 'Время начала');
    expect(root().querySelector('.ads-picker-separator i')).toHaveTextContent('до');
  });

  it('autofocus: the start input takes the focus', async () => {
    render(TimeRangePicker, { props: { autofocus: true } });
    await waitFor(() => expect(document.activeElement).toBe(start()));
  });

  it('R1: the end asked has the line, and one set of columns shows its time', async () => {
    render(TimeRangePicker, { props: { value: two } });
    const user = await openAt();
    expect(columnNames()).toEqual(['Hour', 'Minute', 'Second']);
    expect(selected('Hour')).toEqual(['09']);
    expect(start().parentElement).toHaveClass('ads-picker-end-active');
    expect(dialog()).toHaveAccessibleName('Choose start time');
    expect(start()).toHaveAttribute('aria-expanded', 'true');
    expect(end()).toHaveAttribute('aria-expanded', 'false');
    await user.click(end());
    expect(selected('Hour')).toEqual(['17']);
    expect(end().parentElement).toHaveClass('ads-picker-end-active');
    expect(start().parentElement).not.toHaveClass('ads-picker-end-active');
    expect(dialog()).toHaveAccessibleName('Choose end time');
  });

  it('sizes, variants, status, class and style; a wrong value throws', () => {
    const view = render(TimeRangePicker, { props: { size: 'large', variant: 'filled', status: 'error', class: 'mine', style: 'width: 99px' } });
    expect(root()).toHaveClass('ads-picker-large', 'ads-picker-filled', 'ads-picker-status-error', 'mine');
    expect(root().getAttribute('style')).toContain('width: 99px');
    expect(start()).toHaveAttribute('aria-invalid', 'true');
    view.unmount();
    expect(() => render(TimeRangePicker, { props: { size: 'huge' as never } })).toThrow('TimeRangePicker size must be one of');
  });

  it('in a SpaceCompact the field is joined', () => {
    render(CompactHarness, { props: { range: true } });
    expect(root()).toHaveClass('ads-picker-compact', 'ads-picker-small');
  });

  it('the format writes both ends, with 12 hours as asked', async () => {
    const view = render(TimeRangePicker, { props: { value: two, use12Hours: true } });
    expect(texts()).toEqual(['9:00:00 am', '5:00:00 pm']);
    await view.rerender({ value: two, format: 'H.mm' });
    expect(texts()).toEqual(['9.00', '17.00']);
    await view.rerender({ value: two, format: (date: Date) => `${date.getHours()}h` });
    expect(texts()).toEqual(['9h', '17h']);
  });

  it('allowClear as an object names the clear button', () => {
    render(TimeRangePicker, { props: { value: two, allowClear: { label: 'Empty' } } });
    expect(button('Empty')).toBeInTheDocument();
  });

  it('L1: a locale without the texts of a time falls back to English', () => {
    const texts = { ...ru.texts };
    delete texts.time;
    render(TimeRangePicker, { props: { locale: { ...ru, texts } } });
    expect(start()).toHaveAttribute('placeholder', 'Start time');
  });

  it('with neither Now nor OK the panel has no foot', async () => {
    render(TimeRangePicker, { props: { showNow: false, needConfirm: false } });
    await openAt();
    expect(dialog()!.querySelector('.ads-picker-footer')).toBeNull();
  });

  it('classNames and styles reach the columns and their numbers', async () => {
    render(TimeRangePicker, { props: { classNames: { body: 'my-body', cell: 'my-cell', popup: 'my-popup' }, styles: { cell: { color: 'red' } } } });
    await openAt();
    expect(document.querySelector('.my-body')).toHaveClass('ads-picker-time');
    expect(document.querySelector('.my-popup')).not.toBeNull();
    expect(document.querySelector('.my-cell')?.getAttribute('style')).toContain('color: red');
  });
});

describe('TimeRangePicker: choosing', () => {
  it('R3, R4: OK takes the start and asks for the end; the value changes once, when both are done', async () => {
    const onchange = vi.fn();
    const oncalendarchange = vi.fn();
    const onok = vi.fn();
    render(TimeRangePicker, { props: { onchange, oncalendarchange, onok } });
    const user = await openAt();
    await hour(user, '09');
    expect(onchange).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(end());
    expect(dialog()).toHaveAccessibleName('Choose end time');
    await hour(user, '17');
    expect(onchange).toHaveBeenCalledOnce();
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['09:00:00', '17:00:00']);
    expect(onchange.mock.lastCall?.[1]).toEqual(['09:00:00', '17:00:00']);
    expect(onok).toHaveBeenCalledOnce();
    expect(oncalendarchange.mock.calls.map((call) => call[2])).toEqual([{ range: 'start' }, { range: 'end' }]);
    expect(start()).toHaveAttribute('aria-expanded', 'false');
    expect(end()).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(end());
  });

  it('R2: two ends chosen now swap when they are the wrong way round', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { onchange } });
    const user = await openAt();
    await hour(user, '17');
    await hour(user, '09');
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['09:00:00', '17:00:00']);
  });

  it('R2: an end kept from before that is now on the wrong side is dropped and asked again', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { value: two, onchange } });
    const user = await openAt();
    await hour(user, '20');
    expect(texts()).toEqual(['20:00:00', '']);
    expect(document.activeElement).toBe(end());
    expect(onchange).not.toHaveBeenCalled();
    await hour(user, '22');
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['20:00:00', '22:00:00']);
  });

  it('R2: ends are compared by the time of day, whatever their days', async () => {
    const onchange = vi.fn();
    const value: [Date, Date] = [new Date(2026, 0, 1, 9), new Date(2025, 0, 1, 17)];
    render(TimeRangePicker, { props: { value, onchange } });
    const user = await openAt();
    await hour(user, '10');
    await hour(user, '18');
    // The end stands on an earlier day than the start and is still after it.
    expect(onchange.mock.lastCall?.[0].map(full)).toEqual(['2026-01-01 10:00:00.000', '2025-01-01 18:00:00.000']);
  });

  it('R2: with order={false} the end may be before the start', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { order: false, onchange } });
    const user = await openAt();
    await hour(user, '22');
    await hour(user, '02');
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['22:00:00', '02:00:00']);
  });

  it('R2: a disabled end never moves; a time that would need it cannot be taken', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { value: two, disabled: [true, false], onchange } });
    expect(start()).toBeDisabled();
    const user = await openAt(end);
    await user.click(option('Hour', '08'));
    expect(button('OK')).toBeDisabled();
    await user.click(option('Hour', '12'));
    await user.click(button('OK'));
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['09:00:00', '12:00:00']);
  });

  it('R3: a disabled end is not asked; both disabled open nothing', async () => {
    const view = render(TimeRangePicker, { props: { value: two, disabled: [false, true] } });
    const user = await openAt();
    await hour(user, '10');
    expect(start()).toHaveAttribute('aria-expanded', 'false');
    view.unmount();
    removePopups();
    render(TimeRangePicker, { props: { disabled: true } });
    await userEvent.setup().click(root());
    expect(dialog()).toBeNull();
    expect(root()).toHaveClass('ads-picker-disabled');
  });

  it('R3: allowEmpty lets an end be confirmed empty with OK', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { allowEmpty: [false, true], onchange } });
    const user = await openAt();
    await hour(user, '09');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(button('OK'));
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['09:00:00', 'null']);
    expect(end()).toHaveAttribute('aria-expanded', 'false');
  });

  it('R3: allowEmpty with needConfirm={false} takes one end when the field is left', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { allowEmpty: [false, true], needConfirm: false, onchange } });
    const user = await openAt();
    await hour(user, '09', false);
    expect(onchange).not.toHaveBeenCalled();
    await user.click(document.body);
    await waitFor(() => expect(onchange).toHaveBeenCalledOnce());
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['09:00:00', 'null']);
  });

  it('with needConfirm={false} the range is taken once both ends are chosen and in order', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { needConfirm: false, onchange } });
    const user = await openAt();
    expect(queryButton('OK')).toBeNull();
    await hour(user, '09', false);
    expect(onchange).not.toHaveBeenCalled();
    await user.click(end());
    await hour(user, '17', false);
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['09:00:00', '17:00:00']);
    expect(end()).toHaveAttribute('aria-expanded', 'true');
  });

  it('R5: leaving without OK brings the value back', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { value: two, onchange } });
    const user = await openAt();
    await hour(user, '11', false);
    expect(start()).toHaveValue('11:00:00');
    await user.click(document.body);
    await waitFor(() => expect(texts()).toEqual(['09:00:00', '17:00:00']));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('R5: Escape drops what was chosen', async () => {
    render(TimeRangePicker, { props: { value: two } });
    const user = await openAt();
    await hour(user, '11', false);
    start().focus();
    await user.keyboard('{Escape}');
    expect(texts()).toEqual(['09:00:00', '17:00:00']);
    expect(start()).toHaveAttribute('aria-expanded', 'false');
  });

  it('typing an end and Enter takes it and asks for the other', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { onchange } });
    const user = await openAt();
    await user.type(start(), '08:15:00');
    expect(selected('Minute')).toEqual(['15']);
    await user.keyboard('{Enter}');
    expect(document.activeElement).toBe(end());
    await user.type(end(), '09:45:00{Enter}');
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['08:15:00', '09:45:00']);
  });

  it('F2: a typed time is kept when the focus goes to the columns, and a choice goes on from it', async () => {
    render(TimeRangePicker, {});
    const user = await openAt();
    await user.type(start(), '08:15:00');
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(dialog()!.contains(document.activeElement)).toBe(true));
    expect(start()).toHaveValue('08:15:00');
    await user.click(option('Minute', '30'));
    expect(start()).toHaveValue('08:30:00');
  });

  it('OK takes a typed end, also when the focus went to the columns; the other end is asked next', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { onchange } });
    const user = await openAt();
    await user.type(start(), '08:15:00');
    expect(button('OK')).toBeEnabled();
    await user.click(button('OK'));
    expect(start()).toHaveValue('08:15:00');
    expect(document.activeElement).toBe(end());
    expect(onchange).not.toHaveBeenCalled();
    await user.type(end(), '09:45:00');
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(dialog()!.contains(document.activeElement)).toBe(true));
    await user.click(button('OK'));
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['08:15:00', '09:45:00']);
  });

  it('OK stays off for a typed text that does not read', async () => {
    render(TimeRangePicker, {});
    const user = await openAt();
    await user.type(start(), '9:5');
    expect(button('OK')).toBeDisabled();
  });

  it('typed ends are taken when the field is left, without an OK asked', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { needConfirm: false, onchange } });
    const user = userEvent.setup();
    await user.type(start(), '08:00:00');
    await user.tab();
    expect(document.activeElement).toBe(end());
    await user.keyboard('09:00:00');
    await user.tab();
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['08:00:00', '09:00:00']);
  });

  it('R6: a preset gives both ends; with a disabled time it is off', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, {
      props: {
        needConfirm: false,
        onchange,
        disabledTime: () => ({ disabledHours: () => [23] }),
        presets: [
          { label: 'Morning', value: () => [at('08:00'), at('12:00')] },
          { label: 'Late', value: [at('20:00'), at('23:00')] }
        ]
      }
    });
    const user = await openAt();
    expect(button('Late')).toBeDisabled();
    expect(button('Late')).toHaveAttribute('title', 'Late');
    await user.click(button('Morning'));
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['08:00:00', '12:00:00']);
  });

  it.each([
    ['start', [true, false], [at('12:00'), at('17:00')], 'Early', 'Late'],
    ['end', [false, true], [at('09:00'), at('12:00')], 'Late', 'Early']
  ] as const)('R6: a preset that a disabled %s would put out of order is off', async (_, disabled, value, wrong, right) => {
    const onchange = vi.fn();
    render(TimeRangePicker, {
      props: {
        needConfirm: false,
        value: [...value],
        disabled: [...disabled],
        onchange,
        presets: [
          { label: 'Early', value: [at('08:00'), at('11:00')] },
          { label: 'Late', value: [at('13:00'), at('18:00')] }
        ]
      }
    });
    const user = await openAt(disabled[0] ? end : start);
    expect(button(wrong)).toBeDisabled();
    await user.click(button(wrong));
    expect(onchange).not.toHaveBeenCalled();
    expect(texts()).toEqual(value.map((date) => time(date)));
    await user.click(button(right));
    expect(times(onchange.mock.lastCall?.[0])).toEqual(disabled[0] ? ['12:00:00', '18:00:00'] : ['08:00:00', '12:00:00']);
  });

  it('R6: with order={false} the same preset can be chosen', async () => {
    render(TimeRangePicker, {
      props: { order: false, value: [at('12:00'), at('17:00')], disabled: [true, false], presets: [{ label: 'Early', value: [at('08:00'), at('11:00')] }] }
    });
    await openAt(end);
    expect(button('Early')).toBeEnabled();
  });

  it('R6: with OK asked a preset fills both ends and one OK takes them', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { onchange, presets: [{ label: 'Day', value: [at('09:00'), at('17:00')] }] } });
    const user = await openAt();
    await user.click(button('Day'));
    expect(texts()).toEqual(['09:00:00', '17:00:00']);
    expect(onchange).not.toHaveBeenCalled();
    await user.click(button('OK'));
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['09:00:00', '17:00:00']);
  });

  it('R7: the clear button empties the ends that are not disabled and says so', async () => {
    const onchange = vi.fn();
    const onclear = vi.fn();
    const view = render(TimeRangePicker, { props: { value: two, onchange, onclear } });
    await userEvent.setup().click(button('Clear'));
    expect(texts()).toEqual(['', '']);
    expect(onchange).toHaveBeenCalledExactlyOnceWith(null, ['', '']);
    expect(onclear).toHaveBeenCalledOnce();
    expect(dialog()).toBeNull();
    view.unmount();
    onchange.mockClear();
    render(TimeRangePicker, { props: { value: two, disabled: [true, false], onchange } });
    await userEvent.setup().click(button('Clear'));
    expect(texts()).toEqual(['09:00:00', '']);
    expect(times(onchange.mock.lastCall?.[0])).toEqual(['09:00:00', 'null']);
  });

  it('F5: allowClear={false} has no clear button, inputReadOnly keeps it', async () => {
    const view = render(TimeRangePicker, { props: { value: two, allowClear: false } });
    expect(queryButton('Clear')).toBeNull();
    view.unmount();
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { value: two, inputReadOnly: true, onchange } });
    expect(start()).toHaveAttribute('readonly');
    expect(button('Clear')).not.toHaveClass('ads-picker-clear-hidden');
    await userEvent.setup().click(button('Clear'));
    expect(onchange.mock.lastCall![0]).toBeNull();
    expect([start().value, end().value]).toEqual(['', '']);
  });

  it('disabledTime is told the end', async () => {
    const disabledTime = vi.fn((_: Date | null, range: 'start' | 'end') => ({ disabledHours: () => (range === 'start' ? [1] : [2]) }));
    render(TimeRangePicker, { props: { disabledTime } });
    const user = await openAt();
    expect(disabledItems('Hour')).toEqual(['01']);
    await user.click(end());
    expect(disabledItems('Hour')).toEqual(['02']);
  });

  it('cellRender is told the end its numbers are shown for', async () => {
    const seen = new Set<string>();
    const cellRender = createRawSnippet((cell: () => { text: string; range?: string }) => ({
      render: () => `<b>${cell().text}</b>`,
      setup: () => {
        seen.add(cell().range as string);
      }
    }));
    render(TimeRangePicker, { props: { cellRender } });
    const user = await openAt();
    expect([...seen]).toEqual(['start']);
    await user.click(end());
    await tick();
    expect(dialog()!.querySelector('[role="option"]')).toHaveAttribute('aria-label', '00');
  });

  it('Now fills the end asked with the present moment; showNow={false} takes it away', async () => {
    const view = render(TimeRangePicker, {});
    const user = await openAt();
    await user.click(button('Now'));
    expect(start()).toHaveValue('10:30:15');
    view.unmount();
    removePopups();
    render(TimeRangePicker, { props: { showNow: false } });
    await openAt();
    expect(queryButton('Now')).toBeNull();
  });

  it.each([
    ['of its own day', [new Date(2020, 0, 10, 9), new Date(2020, 0, 11, 17)], 0, undefined, ['2020-01-10 10:30:15.000', '2020-01-11 17:00:00.000']],
    ['of its own day, the end', [new Date(2020, 0, 10, 9), new Date(2020, 0, 11, 17)], 1, undefined, ['2020-01-10 09:00:00.000', '2020-01-11 10:30:15.000']],
    ['of today, whatever defaultOpenValue is', null, 0, new Date(2020, 0, 2), ['2026-12-01 10:30:15.000', 'null']],
    ['of today, at the end of a shift that began before', [new Date(2026, 10, 30, 9), null], 1, undefined, ['2026-11-30 09:00:00.000', '2026-12-01 10:30:15.000']],
    ['of today, at the start of one that ends later', [null, new Date(2026, 11, 2, 17)], 0, undefined, ['2026-12-01 10:30:15.000', '2026-12-02 17:00:00.000']],
    ['of the day of an end long ago', [null, new Date(2020, 0, 10, 17)], 0, undefined, ['2020-01-10 10:30:15.000', '2020-01-10 17:00:00.000']],
    ['of the day of a start in the future', [new Date(2030, 0, 10, 9), null], 1, undefined, ['2030-01-10 09:00:00.000', '2030-01-10 10:30:15.000']]
  ] as Array<[string, never, number, Date | undefined, string[]]>)('T7: Now is the time %s', async (_, value, asked, defaultOpenValue, ends) => {
    const oncalendarchange = vi.fn();
    render(TimeRangePicker, { props: { value, defaultOpenValue, oncalendarchange } });
    const user = await openAt(asked ? end : start);
    await user.click(button('Now'));
    expect(oncalendarchange.mock.lastCall?.[0].map(full)).toEqual(ends);
  });

  it('T6, T7: Now is judged on the day it would have', async () => {
    const disabledTime = (date: Date | null) => (date?.getFullYear() === 2020 ? { disabledHours: () => [10] } : {});
    render(TimeRangePicker, { props: { value: [new Date(2020, 0, 10, 9), new Date(2020, 0, 10, 17)], disabledTime } });
    await openAt();
    expect(button('Now')).toBeDisabled();
  });

  it('T4: an end keeps its date; an empty end takes the date of defaultOpenValue', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { defaultOpenValue: new Date(2020, 0, 2, 3), onchange } });
    const user = await openAt();
    await hour(user, '09');
    await hour(user, '17');
    expect(onchange.mock.lastCall?.[0].map(full)).toEqual(['2020-01-02 09:00:00.000', '2020-01-02 17:00:00.000']);
  });

  // A day that is not the day of the test: an end that was dropped has to come back to it.
  const past = (hour: number, day = 10) => new Date(2020, 0, day, hour);
  it.each([
    ['the start goes past the old end', start, ['14', '16'], ['2020-01-10 14:00:00.000', '2020-01-10 16:00:00.000']],
    ['the end goes before the old start', end, ['08', '07'], ['2020-01-10 07:00:00.000', '2020-01-10 08:00:00.000']]
  ])('T4, R2: an end dropped by the order keeps its date, chosen and typed: %s', async (_, first, hours, told) => {
    const onchange = vi.fn();
    const view = render(TimeRangePicker, { props: { value: [past(10), past(12)], onchange } });
    const user = await openAt(first);
    for (const text of hours) await hour(user, text);
    expect(onchange.mock.lastCall?.[0].map(full)).toEqual(told);
    view.unmount();
    removePopups();
    onchange.mockClear();
    render(TimeRangePicker, { props: { value: [past(10), past(12)], onchange } });
    const other = first === start ? end : start;
    for (const [input, text] of [[first, hours[0]], [other, hours[1]]] as const) {
      await user.clear(input());
      await user.type(input(), `${text}:00:00{Enter}`);
    }
    expect(onchange.mock.lastCall?.[0].map(full)).toEqual(told);
  });

  it('T4: a dropped end comes back to its own day, not to the day of the other end', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { value: [past(10), past(12, 11)], onchange } });
    const user = await openAt();
    await hour(user, '14');
    await hour(user, '16');
    expect(onchange.mock.lastCall?.[0].map(full)).toEqual(['2020-01-10 14:00:00.000', '2020-01-11 16:00:00.000']);
  });

  it('R2: two ends that swap change their times and keep their own days', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { value: [past(9), past(17, 11)], onchange } });
    const user = await openAt();
    await hour(user, '11');
    await hour(user, '10');
    expect(texts()).toEqual(['10:00:00', '11:00:00']);
    expect(onchange).toHaveBeenCalledOnce();
    expect(onchange.mock.lastCall?.[0].map(full)).toEqual(['2020-01-10 10:00:00.000', '2020-01-11 11:00:00.000']);
  });

  it('R2, R6: a preset out of order is put in order by its times, each on its own day', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { needConfirm: false, onchange, presets: [{ label: 'Night', value: [past(22), past(6, 11)] }] } });
    const user = await openAt();
    await user.click(button('Night'));
    expect(onchange.mock.lastCall?.[0].map(full)).toEqual(['2020-01-10 06:00:00.000', '2020-01-11 22:00:00.000']);
  });

  it('T4: an end that was empty takes the date of the other end and the time of defaultOpenValue', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, {
      props: { value: [past(10), null], allowEmpty: [false, true], defaultOpenValue: new Date(2026, 5, 1, 18, 30), onchange }
    });
    const user = await openAt(end);
    await user.click(option('Hour', '19'));
    expect(end()).toHaveValue('19:30:00');
    await user.click(button('OK'));
    await user.click(button('OK'));
    expect(onchange.mock.lastCall?.[0].map(full)).toEqual(['2020-01-10 10:00:00.000', '2020-01-10 19:30:00.000']);
  });

  it('a value from the parent is shown at once and calls nothing; invalid ends are empty', async () => {
    const onchange = vi.fn();
    const view = render(TimeRangePicker, { props: { value: two, onchange } });
    await view.rerender({ value: [new Date('x'), at('18:00')], onchange });
    expect(texts()).toEqual(['', '18:00:00']);
    expect(onchange).not.toHaveBeenCalled();
  });

  it('open and onopenchange; a panel closed by the parent drops what was chosen', async () => {
    const onopenchange = vi.fn();
    const view = render(TimeRangePicker, { props: { onopenchange } });
    const user = await openAt();
    expect(onopenchange).toHaveBeenCalledExactlyOnceWith(true);
    await hour(user, '09', false);
    await view.rerender({ open: false, onopenchange });
    await waitFor(() => expect(texts()).toEqual(['', '']));
  });

  it('extraFooter under the columns', async () => {
    render(TimeRangePicker, { props: { extraFooter: 'Local time' } });
    await openAt();
    expect(dialog()!.querySelector('.ads-picker-extra')).toHaveTextContent('Local time');
  });

  it('focus() and blur(); onfocus and onblur once for the whole field, with the end', async () => {
    const onfocus = vi.fn();
    const onblur = vi.fn();
    const view = render(TimeRangePicker, { props: { onfocus, onblur, disabled: [true, false] } });
    const methods = view.component as unknown as { focus: () => void; blur: () => void };
    methods.focus();
    expect(document.activeElement).toBe(end());
    expect(onfocus).toHaveBeenCalledExactlyOnceWith(expect.anything(), { range: 'end' });
    methods.blur();
    await waitFor(() => expect(onblur).toHaveBeenCalledOnce());
    expect(onblur.mock.lastCall?.[1]).toEqual({ range: 'end' });
    await view.rerender({ onfocus, onblur, disabled: false });
    start().focus();
    expect(onfocus.mock.lastCall?.[1]).toEqual({ range: 'start' });
  });

  it('changeOnScroll reaches the columns of a range', async () => {
    render(TimeRangePicker, { props: { changeOnScroll: true } });
    await openAt();
    const list = screen.getByRole('listbox', { name: 'Hour' });
    list.querySelectorAll('[role="option"]').forEach((item, index) => Object.defineProperty(item, 'offsetTop', { value: index * 28 }));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await fireEvent.wheel(list);
    list.scrollTop = 28 * 6;
    await fireEvent.scroll(list);
    await waitFor(() => expect(start()).toHaveValue('06:00:00'));
  });

  it('T10: a column still moving when the other end is asked chooses nothing for it', async () => {
    render(TimeRangePicker, { props: { value: two, changeOnScroll: true } });
    const user = await openAt();
    const list = screen.getByRole('listbox', { name: 'Hour' });
    list.querySelectorAll('[role="option"]').forEach((item, index) => Object.defineProperty(item, 'offsetTop', { value: index * 28 }));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await fireEvent.wheel(list);
    list.scrollTop = 28 * 6;
    await fireEvent.scroll(list);
    await user.click(end());
    await new Promise((resolve) => setTimeout(resolve, 400));
    expect(texts()).toEqual(['09:00:00', '17:00:00']);
  });
});

describe('TimeRangePicker: wrong values', () => {
  it('format: an empty pattern means the default', () => {
    render(TimeRangePicker, { props: { value: two, format: '' } });
    expect(texts()).toEqual(['09:00:00', '17:00:00']);
  });

  it('defaultOpenValue: an invalid date is none', async () => {
    render(TimeRangePicker, { props: { defaultOpenValue: new Date(NaN) } });
    const user = await openAt();
    await hour(user, '07', false);
    expect(start()).toHaveValue('07:00:00');
  });
});
