// What the four pickers share in how they stand with their owner (specs/time-picker.md and specs/date-picker.md, F2, F6, T7):
// a value given while a choice waits, the Enter of a form around, the parts of "Now" that are not shown, and `null` in a prop.
import { fireEvent, render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import type { Component } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DatePicker from '../src/lib/DatePicker/DatePicker.svelte';
import DateRangePicker from '../src/lib/DatePicker/DateRangePicker.svelte';
import TimePicker from '../src/lib/TimePicker/TimePicker.svelte';
import TimeRangePicker from '../src/lib/TimePicker/TimeRangePicker.svelte';
import PickerOwner from './fixtures/PickerOwner.svelte';
import { button, full, option, removePopups } from './timePickerHelpers';

type Any = Component<Record<string, unknown>>;
const pickers = { TimePicker, TimeRangePicker, DatePicker, DateRangePicker } as unknown as Record<string, Any>;
const all = Object.keys(pickers);

/** A moment of January 2020: a day that is not the day of the test. */
const past = (day: number, hour: number, minute = 0) => new Date(2020, 0, day, hour, minute);
const inputs = () => screen.getAllByRole('combobox') as HTMLInputElement[];
const shown = () => inputs().map((input) => input.value);
const told = (spy: ReturnType<typeof vi.fn>) => [spy.mock.lastCall?.[0]].flat().map((value) => full(value).slice(0, 19));
type User = ReturnType<typeof userEvent.setup>;
/** Chooses numbers of the columns and confirms them. */
async function choose(user: User, hour: string, minute?: string) {
  await user.click(option('Hour', hour));
  if (minute) await user.click(option('Minute', minute));
  await user.click(button('OK'));
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 15, 10, 30, 45, 500));
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  removePopups();
});

describe('F6: a value the owner gives while a choice waits for OK', () => {
  const owner = (picker: unknown, props: Record<string, unknown>) => render(PickerOwner, { props: { picker: picker as Any, ...props } as never });

  it.each([
    ['TimePicker', {}, '15:00:00'],
    ['DatePicker', { showTime: true }, '2020-01-20 15:00:00']
  ])('%s: it is shown at once, and the choice goes on from it', async (name, props, text) => {
    const onchange = vi.fn();
    owner(pickers[name], { ...props, value: past(10, 9), given: past(20, 15), onchange });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(option('Hour', '11'));
    await user.click(button('Set'));
    expect(shown()).toEqual([text]);
    expect(button('OK')).toBeDisabled();
    expect(onchange).not.toHaveBeenCalled();
    await user.click(option('Minute', '05'));
    await user.click(button('OK'));
    expect(told(onchange)).toEqual(['2020-01-20 15:05:00']);
  });

  it.each([
    ['TimeRangePicker', {}, ['08:00:00', '16:00:00']],
    ['DateRangePicker', { showTime: true }, ['2020-01-20 08:00:00', '2020-01-20 16:00:00']]
  ])('%s: both ends are the new ones, and both are asked again', async (name, props, texts) => {
    const onchange = vi.fn();
    owner(pickers[name], { ...props, value: [past(10, 9), past(10, 17)], given: [past(20, 8), past(20, 16)], onchange });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await choose(user, '11');
    await user.click(button('Set'));
    expect(shown()).toEqual(texts);
    await choose(user, '18');
    expect(onchange).not.toHaveBeenCalled();
    await choose(user, '10');
    expect(told(onchange)).toEqual(['2020-01-20 10:00:00', '2020-01-20 18:00:00']);
  });

  it.each([
    ['TimePicker', past(10, 9), past(20, 15), ['15:00:00']],
    ['TimeRangePicker', [past(10, 9), past(10, 17)], [past(20, 8), past(20, 16)], ['08:00:00', '16:00:00']]
  ])('%s: a text that is being typed stays, and Escape shows the new value', async (name, value, given, texts) => {
    owner(pickers[name], { value, given });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(option('Hour', '11'));
    await fireEvent.input(inputs()[0], { target: { value: '10:3' } });
    await user.click(button('Set'));
    expect(inputs()[0]).toHaveValue('10:3');
    await user.keyboard('{Escape}');
    expect(shown()).toEqual(texts);
  });

  it.each([
    ['TimePicker', {}, past(10, 9), '14:20:00', '2020-01-10 14:20:00'],
    ['TimeRangePicker', {}, [past(10, 9), past(10, 17)], '14:20:00', '2020-01-10 14:20:00'],
    ['DatePicker', { showTime: true }, past(10, 9), '2020-01-15 14:20:00', '2020-01-15 14:20:00'],
    ['DateRangePicker', { showTime: true }, [past(10, 9), past(20, 17)], '2020-01-15 14:20:00', '2020-01-15 14:20:00']
  ])('%s: a value given when the panel opens does not cut the text whose first key opened it', async (name, props, given, text, moment) => {
    const oncalendarchange = vi.fn();
    const onchange = vi.fn();
    const view = render(pickers[name], {
      props: { ...props, oncalendarchange, onchange, onopenchange: (open: boolean) => open && void view.rerender({ value: given }) }
    });
    const user = userEvent.setup();
    inputs()[0].focus();
    await user.keyboard(text);
    expect(inputs()[0]).toHaveValue(text);
    await user.keyboard('{Enter}');
    expect(told(name.includes('Range') ? oncalendarchange : onchange)[0]).toBe(moment);
  });

  it.each([
    ['TimePicker', past(10, 9), () => past(10, 9), ['11:00:00']],
    ['TimeRangePicker', [past(10, 9), past(10, 17)], () => [past(10, 9), past(10, 17)], ['11:00:00', '17:00:00']]
  ])('%s: the same moment in another object is not another value', async (name, value, again, texts) => {
    const view = render(pickers[name], { props: { value } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(option('Hour', '11'));
    await view.rerender({ value: again() });
    expect(shown()).toEqual(texts);
    expect(button('OK')).toBeEnabled();
  });

  it.each([
    ['TimePicker', {}, past(10, 9), new Date(+past(10, 9) + 7)],
    ['DatePicker', { needConfirm: true }, past(10, 0), past(10, 12)]
  ])('%s: a value that differs only in what the picker does not hold is the same', async (name, props, value, given) => {
    const view = render(pickers[name], { props: { ...props, value } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(name === 'TimePicker' ? option('Hour', '11') : screen.getAllByRole('gridcell')[20]);
    const chosen = shown();
    await view.rerender({ value: given });
    expect(shown()).toEqual(chosen);
    expect(button('OK')).toBeEnabled();
  });

  it.each([
    ['TimePicker', past(10, 9), past(10, 11), ['11:00:00']],
    ['TimeRangePicker', [past(10, 9), past(10, 17)], [past(10, 11), past(10, 17)], ['11:00:00', '17:00:00']]
  ])('%s: a value that is what is chosen already leaves the choice', async (name, value, given, texts) => {
    owner(pickers[name], { value, given });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(option('Hour', '11'));
    await user.click(button('Set'));
    expect(shown()).toEqual(texts);
    expect(button('OK')).toBeEnabled();
  });

  it.each([
    ['the ends as they are', (range: unknown) => range],
    ['nothing until there are two', (range: unknown) => ((range as unknown[]).every(Boolean) ? range : null)]
  ])('a range: what the owner writes in oncalendarchange is no other value: %s', async (_, answer) => {
    const onok = vi.fn();
    owner(TimeRangePicker, { value: [past(10, 9), past(10, 17)], name: 'oncalendarchange', answer, onok });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    // Past the old end: the order drops it, and one end is empty for a while.
    await choose(user, '18');
    expect(shown()).toEqual(['18:00:00', '']);
    await choose(user, '20');
    expect(told(onok)).toEqual(['2020-01-10 18:00:00', '2020-01-10 20:00:00']);
  });

  it.each(['TimeRangePicker', 'DateRangePicker'])('%s: other times written in oncalendarchange do not end the choice, of a number or a preset', async (name) => {
    const onok = vi.fn();
    const half = (range: unknown) => (range as Array<Date | null>).map((date) => date && new Date(2020, 0, 10, date.getHours(), 30));
    const presets = [{ label: 'Shift', value: [past(10, 6), past(10, 14)] }];
    owner(pickers[name], { value: [past(10, 9), past(10, 17)], showTime: true, name: 'oncalendarchange', answer: half, presets, onok });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await choose(user, '10');
    await choose(user, '18');
    expect(told(onok)).toEqual(['2020-01-10 10:00:00', '2020-01-10 18:00:00']);
    await user.click(inputs()[0]);
    await user.click(button('Shift'));
    await user.click(button('OK'));
    expect(told(onok)).toEqual(['2020-01-10 06:00:00', '2020-01-10 14:00:00']);
  });

  it('a range without OK: what the owner writes in onchange does not end the choice', async () => {
    const onchange = vi.fn();
    const later = (range: unknown) => (range as Date[]).map((date) => new Date(date.getTime() + 60_000));
    owner(TimeRangePicker, { value: [past(10, 9), past(10, 17)], needConfirm: false, answer: later, onchange });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(option('Hour', '10'));
    await user.click(inputs()[1]);
    await user.click(option('Hour', '18'));
    expect(shown()).toEqual(['10:01:00', '18:01:00']);
    await user.click(option('Minute', '30'));
    expect(told(onchange)).toEqual(['2020-01-10 10:01:00', '2020-01-10 18:30:00']);
  });

  it('a range without OK: a value the owner gives later does not end the choice', async () => {
    const onchange = vi.fn();
    const view = render(TimeRangePicker, { props: { value: [past(10, 9), past(10, 17)], needConfirm: false, onchange } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(option('Hour', '10'));
    await user.click(inputs()[1]);
    await user.click(option('Hour', '18'));
    await view.rerender({ value: [past(10, 10, 5), past(10, 18, 5)] });
    await user.click(option('Minute', '30'));
    expect(told(onchange)).toEqual(['2020-01-10 10:05:00', '2020-01-10 18:30:00']);
  });
});

describe('F3: a text that is not a value, typed over a choice that waits for OK', () => {
  const values = (name: string) => (name.includes('Range') ? [past(10, 9), past(10, 17)] : past(10, 9));

  it.each(all.flatMap((name) => ['99', ''].map((text) => [name, text])))('%s, "%s": neither OK nor Enter takes the choice under it', async (name, text) => {
    const onchange = vi.fn();
    render(pickers[name], { props: { value: values(name), showTime: true, onchange } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(option('Hour', '11'));
    expect(button('OK')).toBeEnabled();
    await fireEvent.input(inputs()[0], { target: { value: text } });
    expect(button('OK')).toBeDisabled();
    await fireEvent.keyDown(inputs()[0], { key: 'Enter' });
    expect(inputs()[0]).toHaveValue(text);
    expect(inputs()[0]).toHaveFocus();
    expect(onchange).not.toHaveBeenCalled();
    // A number chosen after it takes the place of the text.
    await user.click(option('Hour', '12'));
    expect(button('OK')).toBeEnabled();
  });

  it('TimePicker: a refused time is not taken, nor is the choice under it', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { value: past(10, 9), disabledTime: () => ({ disabledHours: () => [3] }), onchange } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(option('Hour', '11'));
    await fireEvent.input(inputs()[0], { target: { value: '03:00:00' } });
    expect(button('OK')).toBeDisabled();
    await fireEvent.keyDown(inputs()[0], { key: 'Enter' });
    expect(onchange).not.toHaveBeenCalled();
  });

  it('TimeRangePicker: an end that may stay empty is confirmed empty, also when its text was deleted', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { allowEmpty: [false, true], onchange } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await choose(user, '09');
    await user.type(inputs()[1], '1');
    expect(button('OK')).toBeDisabled();
    await user.clear(inputs()[1]);
    await user.click(button('OK'));
    expect(told(onchange)).toEqual(['2026-12-15 09:00:00', 'null']);
  });

  it('DatePicker, several dates: the empty input beside the tags does not stop OK', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { multiple: true, needConfirm: true, value: [past(10, 0)], onchange } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(screen.getAllByRole('gridcell')[20]);
    await user.type(inputs()[0], '9');
    expect(button('OK')).toBeDisabled();
    await user.clear(inputs()[0]);
    await user.click(button('OK'));
    expect(onchange.mock.lastCall?.[0]).toHaveLength(2);
  });
});

describe('F2: the Enter of a field in a form', () => {
  // `fireEvent` gives `false` when the default action of the key, the sending of the form, is prevented.
  const enter = () => fireEvent.keyDown(inputs()[0], { key: 'Enter' });

  it.each(all)('%s: it opens the panel and does not send the form, nor does the next one', async (name) => {
    render(pickers[name], {});
    expect(await enter()).toBe(false);
    expect(inputs()[0]).toHaveAttribute('aria-expanded', 'true');
    expect(await enter()).toBe(false);
    expect(inputs()[0]).toHaveAttribute('aria-expanded', 'true');
  });

  it.each(all)('%s: a text that cannot be read is not sent and stays', async (name) => {
    render(pickers[name], {});
    await fireEvent.input(inputs()[0], { target: { value: '99' } });
    expect(await enter()).toBe(false);
    expect(inputs()[0]).toHaveValue('99');
  });
});

describe('T7: "Now" has no part smaller than the columns', () => {
  it.each(all)('%s: it is judged as it would be taken, without the seconds that are not shown', async (name) => {
    const format = name.startsWith('Time') ? 'HH:mm' : undefined;
    const disabledTime = () => ({ disabledSeconds: () => [45] });
    render(pickers[name], { props: { format, showTime: { format: 'HH:mm' }, disabledTime } });
    await userEvent.setup().click(inputs()[0]);
    expect(button('Now')).toBeEnabled();
  });

  it.each([
    ['HH:mm', '10:30:00'],
    ['HH', '10:00:00'],
    ['h:mm a', '10:30:00'],
    ['HH:mm:ss', '10:30:45']
  ])('TimePicker, %s: the same moment as the text typed', async (format, time) => {
    const onchange = vi.fn();
    render(TimePicker, { props: { format, onchange } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(button('Now'));
    const text = inputs()[0].value;
    await user.click(button('OK'));
    expect(told(onchange)).toEqual([`2026-12-15 ${time}`]);
    await user.clear(inputs()[0]);
    await user.type(inputs()[0], `${text}{Enter}`);
    // The typed moment is the one that is held already.
    expect(onchange).toHaveBeenCalledOnce();
  });

  it.each([
    ['mm:ss', '10:30:45'],
    ['ss', '10:30:45']
  ])('TimePicker, %s: a hidden part that is larger stays', async (format, time) => {
    const onchange = vi.fn();
    render(TimePicker, { props: { format, onchange } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(button('Now'));
    await user.click(button('OK'));
    expect(told(onchange)).toEqual([`2026-12-15 ${time}`]);
  });

  it('TimeRangePicker: "Now" and the same minute typed stay where they are', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(TimeRangePicker, { props: { format: 'HH:mm', onchange, onok } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(button('Now'));
    await user.click(button('OK'));
    await user.type(inputs()[1], '10:30{Enter}');
    expect(told(onok)).toEqual(['2026-12-15 10:30:00', '2026-12-15 10:30:00']);
  });

  it.each([
    ['DatePicker', { showTime: { format: 'HH:mm' } }, '10:30:00'],
    ['DateRangePicker', { showTime: { format: 'HH:mm' } }, '10:30:00'],
    ['DatePicker', { showTime: { showSecond: false } }, '10:30:00'],
    // No column of a time at all: the moment stays whole.
    ['DatePicker', { showTime: true, format: 'YYYY-MM-DD' }, '10:30:45']
  ])('%s, %o', async (name, props, time) => {
    const onchange = vi.fn();
    render(pickers[name], { props: { ...props, onchange } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await user.click(button('Now'));
    await user.click(button('OK'));
    if (name === 'DateRangePicker') {
      await user.click(button('Now'));
      await user.click(button('OK'));
    }
    expect(told(onchange)[0]).toBe(`2026-12-15 ${time}`);
  });
});

describe('T11: the arrows and the Tab key start from the time of the end that is asked', () => {
  it.each(['TimeRangePicker', 'DateRangePicker'])('%s: not from the number chosen for the other end', async (name) => {
    render(pickers[name], { props: { value: [past(10, 9), past(10, 17)], showTime: true } });
    const user = userEvent.setup();
    const stop = () => screen.getByRole('listbox', { name: 'Hour' }).querySelector('[tabindex="0"]')?.textContent?.trim();
    await user.click(inputs()[0]);
    await user.click(option('Hour', '10'));
    expect(stop()).toBe('10');
    await user.click(button('OK'));
    expect(inputs()[1]).toHaveFocus();
    expect(stop()).toBe('17');
  });
});

describe('F2: Tab past the end of the panel', () => {
  it.each(all)('%s: without OK the typed time is taken', async (name) => {
    const onchange = vi.fn();
    const value = name.includes('Range') ? [past(10, 9), past(10, 17)] : past(10, 9);
    render(pickers[name], { props: { value, showTime: true, needConfirm: false, onchange } });
    await userEvent.setup().click(inputs()[0]);
    await fireEvent.input(inputs()[0], { target: { value: inputs()[0].value.replace('09:', '10:') } });
    button('Now').focus();
    await fireEvent.keyDown(button('Now'), { key: 'Tab' });
    expect(told(onchange)[0]).toBe('2020-01-10 10:00:00');
    expect(onchange).toHaveBeenCalledOnce();
    expect(inputs()[0]).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('T9: a column the user scrolled stays where it is', () => {
  it.each(all)('%s: when the owner gives other disabled times', async (name) => {
    const value = name.includes('Range') ? [past(10, 9), past(10, 17)] : past(10, 9);
    const props = (hour: number) => ({ value, showTime: true, disabledTime: () => ({ disabledHours: () => [hour] }) });
    const view = render(pickers[name], { props: props(1) });
    await userEvent.setup().click(inputs()[0]);
    const list = screen.getByRole('listbox', { name: 'Hour' });
    list.querySelectorAll('[role="option"]').forEach((item, index) => Object.defineProperty(item, 'offsetTop', { value: index * 28 }));
    const frames = () => new Promise((resolve) => setTimeout(resolve, 50));
    await frames();
    list.scrollTop = 28 * 3;
    await view.rerender(props(2));
    await frames();
    expect(option('Hour', '02')).toHaveAttribute('aria-disabled', 'true');
    expect(list.scrollTop).toBe(28 * 3);
    // Another number still goes to the top.
    await userEvent.setup().click(option('Hour', '12'));
    await frames();
    expect(list.scrollTop).toBe(28 * 12);
  });
});

describe('null in a prop that is filled later is as not given', () => {
  it('DateRangePicker: presets, where the width of the window is asked', () => {
    // jsdom has no `matchMedia`, so without it the width is never counted.
    const matchMedia = vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
    vi.stubGlobal('matchMedia', matchMedia);
    try {
      render(DateRangePicker, { props: { presets: null, open: true } as never });
      expect(inputs()).toHaveLength(2);
      expect(matchMedia).toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  const ranges = ['TimeRangePicker', 'DateRangePicker'];
  const dates = ['DatePicker', 'DateRangePicker'];
  it.each([
    ...all.flatMap((name) => [
      [name, 'prefix', null],
      [name, 'extraFooter', null],
      [name, 'format', null],
      [name, 'allowClear', { clearIcon: null }]
    ]),
    ...[...ranges, 'DatePicker'].map((name) => [name, 'presets', null]),
    ...ranges.flatMap((name) => [
      [name, 'separator', null],
      [name, 'allowEmpty', null]
    ]),
    ...dates.map((name) => [name, 'showTime', null]),
    ...dates.map((name) => [name, 'showTime', { format: null }])
  ] as Array<[string, string, unknown]>)('%s: %s', async (name, prop, value) => {
    const range = ranges.includes(name);
    const given = range ? [past(10, 9), past(12, 17)] : past(10, 9);
    /** What is drawn, without the numbers of the ids. */
    const drawn = (props: Record<string, unknown>) => {
      const view = render(pickers[name], { props: { value: given, open: true, ...props } });
      const html = document.body.innerHTML.replace(/\bc?\d+-|s\d+-/g, '');
      view.unmount();
      document.body.innerHTML = '';
      return html;
    };
    expect(drawn({ [prop]: value })).toBe(drawn(prop === 'showTime' && value ? { showTime: true } : {}));
  });

  it.each(ranges)('%s, allowEmpty: both ends are asked', async (name) => {
    const onchange = vi.fn();
    render(pickers[name], { props: { allowEmpty: null, showTime: true, onchange } });
    const user = userEvent.setup();
    await user.click(inputs()[0]);
    await choose(user, '09');
    expect(document.activeElement).toBe(inputs()[1]);
    expect(onchange).not.toHaveBeenCalled();
  });
});
