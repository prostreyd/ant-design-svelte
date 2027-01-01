// TimePicker (specs/time-picker.md, F1 to F8, T1 to T10, L1, L2 and the API). The geometry, the real focus and real
// scrolling are in e2e/time-picker.spec.ts; the keyboard and the roles in tests/TimePickerA11y.test.ts.
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ru from '../src/lib/DatePicker/locales/ru';
import zhCn from '../src/lib/DatePicker/locales/zh-cn';
import en from '../src/lib/DatePicker/locales/en';
import TimePicker from '../src/lib/TimePicker/TimePicker.svelte';
import { format as write, parseTime } from '../src/lib/internal/picker-core/adapter';
import { columnPattern, timeOfDay } from '../src/lib/internal/picker-core/time';
import {
  at,
  button,
  column,
  columnNames,
  dialog,
  disabledItems,
  field,
  full,
  option,
  queryButton,
  removePopups,
  selected,
  texts,
  time
} from './timePickerHelpers';
import CompactHarness from './fixtures/TimePickerCompactHarness.svelte';

const named = { 'aria-label': 'Start' };
const NOW = new Date(2026, 11, 15, 10, 30, 45, 500);
const root = () => field().closest('.ads-picker') as HTMLElement;
const ok = () => button('OK');

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(NOW);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  removePopups();
});

async function open(user = userEvent.setup()) {
  await user.click(field());
  return user;
}

describe('TimePicker: the field', () => {
  it('a text field with the placeholder, the clock and no panel', () => {
    render(TimePicker, { props: named });
    expect(field()).toHaveAttribute('placeholder', 'Select time');
    expect(field()).toHaveAttribute('type', 'text');
    expect(field()).toHaveAttribute('autocomplete', 'off');
    expect(root()).toHaveClass('ads-picker', 'ads-time-picker', 'ads-picker-medium', 'ads-picker-outlined');
    expect(root().querySelector('.ads-picker-suffix svg')).not.toBeNull();
    expect(dialog()).toBeNull();
  });

  it('writes the value as HH:mm:ss by default, also a value from the parent later (F6)', async () => {
    const onchange = vi.fn();
    const view = render(TimePicker, { props: { ...named, value: at('13:05:09'), onchange } });
    expect(field()).toHaveValue('13:05:09');
    await view.rerender({ ...named, value: at('01:00:00'), onchange });
    expect(field()).toHaveValue('01:00:00');
    await view.rerender({ ...named, value: null, onchange });
    expect(field()).toHaveValue('');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('with use12Hours the default pattern is h:mm:ss a', () => {
    render(TimePicker, { props: { ...named, value: at('13:05:09'), use12Hours: true } });
    expect(field()).toHaveValue('1:05:09 pm');
  });

  it('a value that is not a date is none', () => {
    render(TimePicker, { props: { ...named, value: new Date('nonsense') } });
    expect(field()).toHaveValue('');
    expect(queryButton('Clear')).toHaveClass('ads-picker-clear-hidden');
  });

  it('format: a pattern, a list (the first writes, each reads) or a function', async () => {
    const onchange = vi.fn();
    const view = render(TimePicker, { props: { ...named, value: at('09:05'), format: 'H.mm' } });
    expect(field()).toHaveValue('9.05');
    await view.rerender({ ...named, value: at('09:05'), format: ['HH:mm', 'H.mm'], needConfirm: false, onchange });
    expect(field()).toHaveValue('09:05');
    const user = userEvent.setup();
    await user.clear(field());
    await user.type(field(), '7.15{Enter}');
    expect(time(onchange.mock.lastCall?.[0])).toBe('07:15:00');
    expect(onchange.mock.lastCall?.[1]).toBe('07:15');
    await view.rerender({ ...named, value: at('09:05'), format: (date: Date) => `${date.getHours()} o'clock` });
    expect(field()).toHaveValue("9 o'clock");
  });

  it('a function as the format reads nothing: a typed text is thrown away', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, format: () => 'x', needConfirm: false, onchange } });
    const user = userEvent.setup();
    await user.type(field(), '10:00:00{Enter}');
    await user.click(document.body);
    expect(onchange).not.toHaveBeenCalled();
    await waitFor(() => expect(field()).toHaveValue(''));
    await open(user);
    expect(columnNames()).toEqual(['Hour', 'Minute', 'Second']);
  });

  it('F1: a press opens the panel and leaves the focus in the input; the focus alone does not', async () => {
    const onopenchange = vi.fn();
    render(TimePicker, { props: { ...named, onopenchange } });
    field().focus();
    expect(dialog()).toBeNull();
    await open();
    expect(dialog()).not.toBeNull();
    expect(document.activeElement).toBe(field());
    expect(onopenchange).toHaveBeenCalledExactlyOnceWith(true);
  });

  it('F1: a press on the frame of the field focuses the input and opens', async () => {
    render(TimePicker, { props: named });
    await userEvent.setup().click(root().querySelector('.ads-picker-suffix') as HTMLElement);
    expect(dialog()).not.toBeNull();
    expect(document.activeElement).toBe(field());
  });

  it('F2: a typed time marks its numbers before it is taken', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, onchange } });
    const user = await open();
    await user.type(field(), '14:25:36');
    expect(selected('Hour')).toEqual(['14']);
    expect(selected('Minute')).toEqual(['25']);
    expect(selected('Second')).toEqual(['36']);
    expect(onchange).not.toHaveBeenCalled();
  });

  it('F2, F3: Enter takes the typed time, calls onok and closes', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(TimePicker, { props: { ...named, onchange, onok } });
    const user = userEvent.setup();
    await user.type(field(), '14:25:36{Enter}');
    expect(full(onchange.mock.lastCall?.[0])).toBe('2026-12-15 14:25:36.000');
    expect(onchange.mock.lastCall?.[1]).toBe('14:25:36');
    expect(onok).toHaveBeenCalledOnce();
    expect(field()).toHaveValue('14:25:36');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('F2: leaving with a typed time takes it when no OK is asked', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, needConfirm: false, onchange } });
    const user = userEvent.setup();
    await user.type(field(), '08:00:00');
    await user.tab();
    expect(time(onchange.mock.lastCall?.[0])).toBe('08:00:00');
    expect(onchange).toHaveBeenCalledOnce();
  });

  it('F2, F3: leaving with a typed time that waits for OK drops it', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, value: at('09:00'), onchange } });
    const user = userEvent.setup();
    await user.clear(field());
    await user.type(field(), '08:00:00');
    await user.click(document.body);
    await waitFor(() => expect(field()).toHaveValue('09:00:00'));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('F2, F3: OK is on for a typed time that reads and is allowed; it takes it, calls onok and closes', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(TimePicker, { props: { ...named, onchange, onok } });
    const user = userEvent.setup();
    await user.type(field(), '14:25:36');
    expect(ok()).toBeEnabled();
    await user.click(ok());
    expect(full(onchange.mock.lastCall?.[0])).toBe('2026-12-15 14:25:36.000');
    expect(onok).toHaveBeenCalledOnce();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(field());
  });

  it('F3: OK stays off for a text that does not read and for a time that is refused', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, onchange, disabledTime: () => ({ disabledHours: () => [14] }) } });
    const user = userEvent.setup();
    await user.type(field(), '14:25:36');
    expect(ok()).toBeDisabled();
    await user.clear(field());
    await user.type(field(), '9:5');
    expect(ok()).toBeDisabled();
    expect(onchange).not.toHaveBeenCalled();
  });

  it('F3: a typed time wins over what waited, and over a refused moment', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, onchange, disabledTime: () => ({ disabledMinutes: (hour: number) => (hour === 9 ? [0] : []) }) } });
    const user = await open();
    // 09:00 is refused: it is shown and waits, and OK is off for it.
    await user.click(option('Hour', '09'));
    expect(ok()).toBeDisabled();
    await user.clear(field());
    await user.type(field(), '14:25:36');
    expect(ok()).toBeEnabled();
    await user.click(ok());
    expect(time(onchange.mock.lastCall?.[0])).toBe('14:25:36');
  });

  it.each([['25:00:00'], ['9:5'], ['noon']])('F2: a text that does not read (%s) is thrown away', async (typed) => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, needConfirm: false, onchange } });
    const user = userEvent.setup();
    await user.type(field(), typed);
    await user.click(document.body);
    await waitFor(() => expect(field()).toHaveValue(''));
    expect(onchange).not.toHaveBeenCalled();
  });

  it.each([['1:05:09 PM'], ['1:05:09 pm'], ['1:05:09 Pm']])('F2: AM and PM are read in any letter case (%s)', async (typed) => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, use12Hours: true, onchange } });
    await userEvent.setup().type(field(), `${typed}{Enter}`);
    expect(time(onchange.mock.lastCall?.[0])).toBe('13:05:09');
  });

  it('F3: a choice waits for OK, which takes it, closes and returns the focus', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(TimePicker, { props: { ...named, onchange, onok } });
    const user = await open();
    expect(ok()).toBeDisabled();
    await user.click(option('Hour', '14'));
    await user.click(option('Minute', '30'));
    expect(field()).toHaveValue('14:30:00');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(ok());
    expect(onchange).toHaveBeenCalledOnce();
    expect(full(onchange.mock.lastCall?.[0])).toBe('2026-12-15 14:30:00.000');
    expect(onok).toHaveBeenCalledOnce();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(field());
  });

  it('F3: leaving without OK changes nothing', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, value: at('09:00'), onchange } });
    const user = await open();
    await user.click(option('Hour', '14'));
    await user.click(document.body);
    await waitFor(() => expect(field()).toHaveValue('09:00:00'));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('F3: with needConfirm={false} every choice is taken and the panel stays', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, needConfirm: false, onchange } });
    const user = await open();
    expect(queryButton('OK')).toBeNull();
    await user.click(option('Hour', '14'));
    await user.click(option('Minute', '30'));
    expect(onchange.mock.calls.map(([value]) => time(value))).toEqual(['14:00:00', '14:30:00']);
    expect(field()).toHaveAttribute('aria-expanded', 'true');
  });

  it('F3: the same time chosen again calls nothing', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, value: at('14:00'), needConfirm: false, onchange } });
    const user = await open();
    await user.click(option('Hour', '14'));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('F4: Escape closes the panel and drops what was not taken', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, value: at('09:00'), onchange } });
    const user = await open();
    await user.click(option('Hour', '14'));
    field().focus();
    await user.keyboard('{Escape}');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(field()).toHaveValue('09:00:00');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('F5: the clear button empties the value, says so and does not open the panel', async () => {
    const onchange = vi.fn();
    const onclear = vi.fn();
    render(TimePicker, { props: { ...named, value: at('09:00'), onchange, onclear } });
    await userEvent.setup().click(button('Clear'));
    expect(field()).toHaveValue('');
    expect(onclear).toHaveBeenCalledOnce();
    expect(onchange).toHaveBeenCalledExactlyOnceWith(null, '');
    expect(dialog()).toBeNull();
    // Its place is kept.
    expect(button('Clear')).toHaveClass('ads-picker-clear-hidden');
  });

  it('F6: a value from the parent moves the marks of an open panel and calls nothing', async () => {
    const onchange = vi.fn();
    const view = render(TimePicker, { props: { ...named, value: at('09:00'), onchange } });
    await open();
    await view.rerender({ ...named, value: at('17:45:12'), onchange });
    expect([selected('Hour'), selected('Minute'), selected('Second')]).toEqual([['17'], ['45'], ['12']]);
    expect(onchange).not.toHaveBeenCalled();
  });

  it('open: the parent opens and closes the panel; a closed one drops what waited', async () => {
    const onopenchange = vi.fn();
    const view = render(TimePicker, { props: { ...named, open: true, onopenchange } });
    await waitFor(() => expect(dialog()).not.toBeNull());
    await userEvent.setup().click(option('Hour', '14'));
    expect(field()).toHaveValue('14:00:00');
    await view.rerender({ ...named, open: false, onopenchange });
    await waitFor(() => expect(field()).toHaveValue(''));
    expect(onopenchange).not.toHaveBeenCalled();
  });

  it('disabled: no panel, no clear button, and a disabled input', async () => {
    const view = render(TimePicker, { props: { ...named, value: at('09:00'), disabled: true } });
    expect(field()).toBeDisabled();
    expect(root()).toHaveClass('ads-picker-disabled');
    expect(button('Clear')).toHaveClass('ads-picker-clear-hidden');
    await userEvent.setup().click(root());
    expect(dialog()).toBeNull();
    await view.rerender({ ...named, value: at('09:00'), disabled: true, open: true });
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('F5: inputReadOnly: nothing can be typed, the panel chooses and the clear button empties', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, value: at('09:00'), inputReadOnly: true, needConfirm: false, onchange } });
    expect(field()).toHaveAttribute('readonly');
    const user = await open();
    await user.click(option('Hour', '10'));
    expect(onchange).toHaveBeenCalledOnce();
    expect(button('Clear')).not.toHaveClass('ads-picker-clear-hidden');
    await user.click(button('Clear'));
    expect(field()).toHaveValue('');
    expect(onchange.mock.lastCall![0]).toBeNull();
  });

  it('allowClear: false takes the button away; an object names it, gives it an icon and a tabindex', () => {
    const view = render(TimePicker, { props: { ...named, value: at('09:00'), allowClear: false } });
    expect(queryButton('Clear')).toBeNull();
    view.unmount();
    render(TimePicker, { props: { ...named, value: at('09:00'), allowClear: { label: 'Empty', clearIcon: 'x', tabIndex: -1 } } });
    expect(button('Empty')).toHaveTextContent('x');
    expect(button('Empty')).toHaveAttribute('tabindex', '-1');
  });

  it('placeholder, prefix and suffix; suffix={null} hides the clock', () => {
    const view = render(TimePicker, { props: { ...named, placeholder: 'When?', prefix: 'At', suffix: 'h' } });
    expect(field()).toHaveAttribute('placeholder', 'When?');
    expect(root().querySelector('.ads-picker-prefix')).toHaveTextContent('At');
    expect(root().querySelector('.ads-picker-suffix')).toHaveTextContent('h');
    view.unmount();
    render(TimePicker, { props: { ...named, suffix: null } });
    expect(root().querySelector('.ads-picker-suffix')).toBeNull();
  });

  it('prefix and suffix can be snippets', () => {
    const snippet = (text: string) => createRawSnippet(() => ({ render: () => `<b>${text}</b>` }));
    render(TimePicker, { props: { ...named, prefix: snippet('before'), suffix: snippet('after') } });
    expect(root().querySelector('.ads-picker-prefix b')).toHaveTextContent('before');
    expect(root().querySelector('.ads-picker-suffix b')).toHaveTextContent('after');
  });

  it.each([
    [{ size: 'large' }, 'ads-picker-large'],
    [{ size: 'middle' }, 'ads-picker-medium'],
    [{ size: 'default' }, 'ads-picker-medium'],
    [{ size: 'small' }, 'ads-picker-small'],
    [{ variant: 'filled' }, 'ads-picker-filled'],
    [{ variant: 'borderless' }, 'ads-picker-borderless'],
    [{ variant: 'underlined' }, 'ads-picker-underlined'],
    [{ status: 'warning' }, 'ads-picker-status-warning']
  ] as const)('F8: %o gives the class %s', (props, name) => {
    render(TimePicker, { props: { ...named, ...props } });
    expect(root()).toHaveClass(name);
  });

  it('F8: an error status marks the input invalid; aria-invalid of the consumer stays without it', () => {
    const view = render(TimePicker, { props: { ...named, status: 'error' } });
    expect(field()).toHaveAttribute('aria-invalid', 'true');
    view.unmount();
    render(TimePicker, { props: { ...named, 'aria-invalid': 'true' } });
    expect(field()).toHaveAttribute('aria-invalid', 'true');
  });

  it.each([['size'], ['variant'], ['status'], ['placement']])('%s outside the contract throws while developing', (name) => {
    expect(() => render(TimePicker, { props: { ...named, [name]: 'wrong' } as never })).toThrow(`TimePicker ${name} must be one of`);
  });

  it('F8: in a SpaceCompact the field is joined and takes its size', () => {
    render(CompactHarness);
    expect(root()).toHaveClass('ads-picker-compact', 'ads-picker-small');
  });

  it('class, style and the parts of classNames and styles', async () => {
    const parts = ['root', 'input', 'prefix', 'suffix', 'popup', 'body', 'cell', 'footer'] as const;
    const classNames = Object.fromEntries(parts.map((part) => [part, `my-${part}`]));
    const styles = Object.fromEntries(parts.map((part) => [part, { color: 'red' }]));
    render(TimePicker, { props: { ...named, prefix: 'At', class: 'mine', style: 'width: 99px', classNames, styles } });
    await open();
    expect(root()).toHaveClass('mine', 'my-root');
    expect(root().getAttribute('style')).toContain('width: 99px');
    for (const part of parts) {
      const found = document.querySelector(`.my-${part}`) as HTMLElement;
      expect(found, part).not.toBeNull();
      expect(found.getAttribute('style'), part).toContain('color: red');
    }
    expect(document.querySelectorAll('.my-cell').length).toBeGreaterThan(100);
  });

  it('the native attributes go to the input; the id is made without one', () => {
    const view = render(TimePicker, { props: { ...named, name: 'start', 'data-kind': 'time', 'aria-describedby': 'hint' } });
    expect(field()).toHaveAttribute('name', 'start');
    expect(field()).toHaveAttribute('data-kind', 'time');
    expect(field()).toHaveAttribute('aria-describedby', 'hint');
    expect(field().id).toMatch(/-input$/);
    view.unmount();
    render(TimePicker, { props: { ...named, id: 'begin' } });
    expect(field()).toHaveAttribute('id', 'begin');
  });

  it('onkeydown and oninput of the consumer are called first; a prevented key does nothing', async () => {
    const onkeydown = vi.fn((event: KeyboardEvent) => event.preventDefault());
    const oninput = vi.fn();
    render(TimePicker, { props: { ...named, onkeydown, oninput } });
    field().focus();
    await userEvent.setup().keyboard('{ArrowDown}');
    expect(onkeydown).toHaveBeenCalled();
    expect(dialog()).toBeNull();
    await fireEvent.input(field(), { target: { value: '1' } });
    expect(oninput).toHaveBeenCalledOnce();
  });

  it('a composing key belongs to the input method: its Enter takes nothing', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, onchange } });
    await userEvent.setup().type(field(), '10:00:00');
    await fireEvent.keyDown(field(), { key: 'Enter', isComposing: true });
    expect(onchange).not.toHaveBeenCalled();
  });

  it('Safari: the Enter that ends a composition is not marked as composing (keyCode 229) and takes nothing', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, onchange } });
    await userEvent.setup().type(field(), '10:00:00');
    await fireEvent.keyDown(field(), { key: 'Enter', keyCode: 229, isComposing: false });
    expect(onchange).not.toHaveBeenCalled();
    expect(field()).toHaveAttribute('aria-expanded', 'true');
    await fireEvent.keyDown(field(), { key: 'Enter', keyCode: 13 });
    expect(time(onchange.mock.lastCall?.[0])).toBe('10:00:00');
  });

  it('focus() and blur(); onfocus and onblur once for the field and its panel', async () => {
    const onfocus = vi.fn();
    const onblur = vi.fn();
    const view = render(TimePicker, { props: { ...named, onfocus, onblur } });
    const methods = view.component as unknown as { focus: () => void; blur: () => void };
    methods.focus();
    expect(document.activeElement).toBe(field());
    const user = await open();
    await user.click(option('Hour', '10'));
    await user.click(ok());
    expect(onfocus).toHaveBeenCalledOnce();
    expect(onblur).not.toHaveBeenCalled();
    methods.blur();
    await waitFor(() => expect(onblur).toHaveBeenCalledOnce());
  });
});

describe('TimePicker: the columns', () => {
  it('T1: hours, minutes and seconds by default, without a head over them', async () => {
    render(TimePicker, { props: named });
    await open();
    expect(columnNames()).toEqual(['Hour', 'Minute', 'Second']);
    expect(texts('Hour')).toHaveLength(24);
    expect(texts('Minute')).toHaveLength(60);
    expect(dialog()!.querySelector('.ads-picker-time-title')).toBeNull();
    expect(dialog()!.querySelector('.ads-picker-time')).toHaveClass('ads-picker-time-alone');
  });

  it.each([
    [{ format: 'HH:mm' }, ['Hour', 'Minute']],
    [{ format: 'mm:ss' }, ['Minute', 'Second']],
    [{ format: 'HH' }, ['Hour']],
    [{ format: 'h:mm A' }, ['Hour', 'Minute', 'AM or PM']],
    [{ use12Hours: true }, ['Hour', 'Minute', 'Second', 'AM or PM']]
  ])('T1: %o gives the columns %o', async (props, names) => {
    render(TimePicker, { props: { ...named, ...props } });
    await open();
    expect(columnNames()).toEqual(names);
  });

  it('T1: 12 hours without a value show 12 to 11 and both halves of the day', async () => {
    render(TimePicker, { props: { ...named, format: 'h:mm A' } });
    await open();
    expect(texts('Hour')?.slice(0, 3)).toEqual(['12', '01', '02']);
    expect(texts('AM or PM')).toEqual(['AM', 'PM']);
    expect(selected('AM or PM')).toEqual([]);
  });

  it('T1: a pattern that names no hour, minute or second warns once and gives the default columns', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const view = render(TimePicker, { props: { ...named, format: 'YYYY' } });
    await open();
    expect(columnNames()).toEqual(['Hour', 'Minute', 'Second']);
    await view.rerender({ ...named, format: ['YYYY'] });
    expect(warn).toHaveBeenCalledOnce();
    expect(warn.mock.calls[0][0]).toContain('TimePicker format "YYYY" names no hour, minute or second');
    expect(columnPattern('TimePicker', ['a'], { use12Hours: true })).toBe('h:mm:ss a');
  });

  it('T4: a chosen time keeps the date of the value and has no milliseconds', async () => {
    const onchange = vi.fn();
    const value = new Date(2020, 4, 6, 7, 8, 9, 123);
    render(TimePicker, { props: { ...named, value, needConfirm: false, onchange } });
    const user = await open();
    await user.click(option('Hour', '11'));
    expect(full(onchange.mock.lastCall?.[0])).toBe('2020-05-06 11:08:09.000');
    expect(full(value)).toBe('2020-05-06 07:08:09.123');
  });

  it('T4: without a value the date and the other parts are those of defaultOpenValue', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, defaultOpenValue: new Date(2020, 4, 6, 7, 8, 9), needConfirm: false, onchange } });
    const user = await open();
    expect(selected('Hour')).toEqual([]);
    await user.click(option('Minute', '30'));
    expect(full(onchange.mock.lastCall?.[0])).toBe('2020-05-06 07:30:09.000');
  });

  it('T4: else today at the start of the day, also for a typed time', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, needConfirm: false, onchange } });
    const user = await open();
    await user.click(option('Minute', '30'));
    expect(full(onchange.mock.lastCall?.[0])).toBe('2026-12-15 00:30:00.000');
  });

  it('T4: a typed time keeps the date of the value', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, value: at('09:00'), onchange } });
    const user = userEvent.setup();
    await user.clear(field());
    await user.type(field(), '23:59:59{Enter}');
    expect(full(onchange.mock.lastCall?.[0])).toBe('2026-03-10 23:59:59.000');
  });

  it('T5: the steps give the numbers', async () => {
    render(TimePicker, { props: { ...named, hourStep: 6, minuteStep: 15, secondStep: 30 } });
    await open();
    expect(texts('Hour')).toEqual(['00', '06', '12', '18']);
    expect(texts('Minute')).toEqual(['00', '15', '30', '45']);
    expect(texts('Second')).toEqual(['00', '30']);
  });

  it('T5: a time between two steps is kept and shown; its column marks nothing', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, minuteStep: 15, onchange } });
    const user = userEvent.setup();
    await user.type(field(), '10:07:00');
    expect(selected('Hour')).toEqual(['10']);
    expect(selected('Minute')).toEqual([]);
    await user.keyboard('{Enter}');
    expect(time(onchange.mock.lastCall?.[0])).toBe('10:07:00');
    expect(field()).toHaveValue('10:07:00');
  });

  const disabledTime = () => ({
    disabledHours: () => [0, 1, 2],
    disabledMinutes: (hour: number) => (hour === 10 ? [0] : []),
    disabledSeconds: (hour: number, minute: number) => (hour === 10 && minute === 1 ? [0] : [])
  });

  it('T5: disabled numbers are marked and take no press', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, disabledTime, needConfirm: false, onchange } });
    const user = await open();
    expect(disabledItems('Hour')).toEqual(['00', '01', '02']);
    await user.click(option('Hour', '01'));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('T5: hideDisabledOptions takes them away', async () => {
    render(TimePicker, { props: { ...named, disabledTime, hideDisabledOptions: true } });
    await open();
    expect(texts('Hour')?.[0]).toBe('03');
    expect(texts('Hour')).toHaveLength(21);
  });

  it('T5: a half of the day without an allowed hour is disabled', async () => {
    const morning = () => ({ disabledHours: () => Array.from({ length: 12 }, (_, hour) => hour) });
    render(TimePicker, { props: { ...named, use12Hours: true, disabledTime: morning } });
    await open();
    expect(disabledItems('AM or PM')).toEqual(['AM']);
  });

  it('T6: disabledTime is told the time shown as chosen, null before one is', async () => {
    const told = vi.fn(() => ({}));
    render(TimePicker, { props: { ...named, disabledTime: told } });
    const user = await open();
    expect(told).toHaveBeenCalledWith(null);
    told.mockClear();
    await user.click(option('Hour', '10'));
    expect(told.mock.calls.some((call) => time((call as unknown as [Date])[0]) === '10:00:00')).toBe(true);
  });

  it('T6: a refused moment reached through the columns is shown, not taken, and OK is disabled for it', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, disabledTime, value: at('09:00'), needConfirm: false, onchange } });
    const user = await open();
    // 10:00 is refused (minute 0 of hour 10): the hour alone reaches it.
    await user.click(option('Hour', '10'));
    expect(field()).toHaveValue('10:00:00');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(option('Minute', '05'));
    expect(time(onchange.mock.lastCall?.[0])).toBe('10:05:00');
  });

  it('T6: OK and Enter take no refused time', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, disabledTime, value: at('09:00'), onchange } });
    const user = await open();
    await user.click(option('Hour', '10'));
    expect(ok()).toBeDisabled();
    field().focus();
    await user.keyboard('{Enter}');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(document.body);
    await waitFor(() => expect(field()).toHaveValue('09:00:00'));
  });

  it.each([[true], [false]])('T6: a typed disabled time is not taken (needConfirm=%s)', async (needConfirm) => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, disabledTime, needConfirm, onchange } });
    const user = userEvent.setup();
    await user.type(field(), '01:00:00{Enter}');
    expect(selected('Hour')).toEqual([]);
    await user.click(document.body);
    await waitFor(() => expect(field()).toHaveValue(''));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('T7: Now fills the present moment and waits for OK', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, value: at('09:00'), onchange } });
    const user = await open();
    await user.click(button('Now'));
    expect(field()).toHaveValue('10:30:45');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(ok());
    expect(full(onchange.mock.lastCall?.[0])).toBe('2026-12-15 10:30:45.000');
  });

  it('T7: with needConfirm={false} Now is taken at once', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, needConfirm: false, onchange } });
    const user = await open();
    await user.click(button('Now'));
    expect(time(onchange.mock.lastCall?.[0])).toBe('10:30:45');
  });

  it('T6, T7: Now is disabled when the present moment is; showNow={false} takes it away', async () => {
    const view = render(TimePicker, { props: { ...named, disabledTime: () => ({ disabledHours: () => [10] }) } });
    await open();
    expect(button('Now')).toBeDisabled();
    view.unmount();
    removePopups();
    render(TimePicker, { props: { ...named, showNow: false, needConfirm: false } });
    await open();
    expect(queryButton('Now')).toBeNull();
    expect(dialog()!.querySelector('.ads-picker-footer')).toBeNull();
  });

  it('T7: showNow={false} leaves OK alone in the foot', async () => {
    render(TimePicker, { props: { ...named, showNow: false } });
    await open();
    expect(queryButton('Now')).toBeNull();
    expect(ok()).toBeDisabled();
  });

  it('extraFooter: a text or a snippet under the columns', async () => {
    const view = render(TimePicker, { props: { ...named, extraFooter: 'Local time' } });
    await open();
    expect(dialog()!.querySelector('.ads-picker-extra')).toHaveTextContent('Local time');
    view.unmount();
    removePopups();
    render(TimePicker, { props: { ...named, extraFooter: createRawSnippet(() => ({ render: () => '<b>zone</b>' })) } });
    await open();
    expect(dialog()!.querySelector('.ads-picker-extra b')).toHaveTextContent('zone');
  });

  it('T8: cellRender draws the content of a number, whose name stays its text', async () => {
    const cells: unknown[] = [];
    const cellRender = createRawSnippet((cell: () => { text: string; column: string }) => {
      cells.push(cell());
      return { render: () => `<b>${cell().column}:${cell().text}</b>` };
    });
    render(TimePicker, { props: { ...named, value: at('09:00'), cellRender, disabledTime: () => ({ disabledHours: () => [1] }) } });
    await open();
    const nine = screen.getAllByRole('option', { name: '09' })[0];
    expect(nine.textContent).toBe('hour:09');
    expect(cells).toContainEqual({ column: 'hour', value: 9, text: '09', selected: true, disabled: false, range: undefined });
    expect(cells).toContainEqual({ column: 'hour', value: 1, text: '01', selected: false, disabled: true, range: undefined });
  });
});

describe('where a column starts (T2)', () => {
  /** jsdom lays nothing out: the numbers get the places they would have in a column of 28px numbers. */
  async function withPlaces<T>(run: () => Promise<T>): Promise<T> {
    const own = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetTop');
    Object.defineProperty(HTMLElement.prototype, 'offsetTop', {
      configurable: true,
      get(this: HTMLElement) {
        return this.getAttribute('role') === 'option' ? Array.from(this.parentElement!.children).indexOf(this) * 28 : 0;
      }
    });
    try {
      return await run();
    } finally {
      if (own) Object.defineProperty(HTMLElement.prototype, 'offsetTop', own);
    }
  }
  const openingHours = () => ({ disabledHours: () => [0, 1, 2, 3, 4, 5, 6, 7, 8, 19, 20, 21, 22, 23] });

  it('with nothing chosen a column starts at its first number that can be chosen; the ones before it are above', async () => {
    await withPlaces(async () => {
      render(TimePicker, { props: { ...named, disabledTime: openingHours } });
      await open();
      await waitFor(() => expect(column('Hour').scrollTop).toBe(9 * 28));
      expect(selected('Hour')).toEqual([]);
      // The numbers before it are there to be seen by a scroll up.
      expect(disabledItems('Hour').slice(0, 9)).toEqual(['00', '01', '02', '03', '04', '05', '06', '07', '08']);
      // The keyboard starts there too.
      expect(option('Hour', '09')).toHaveAttribute('tabindex', '0');
      expect(option('Hour', '00')).toHaveAttribute('tabindex', '-1');
    });
  });

  it('the time of defaultOpenValue is the start when it can be chosen, else the first number that can', async () => {
    await withPlaces(async () => {
      const view = render(TimePicker, { props: { ...named, disabledTime: openingHours, defaultOpenValue: at('14:00') } });
      await open();
      await waitFor(() => expect(column('Hour').scrollTop).toBe(14 * 28));
      await view.rerender({ ...named, disabledTime: openingHours, defaultOpenValue: at('03:00') });
      await waitFor(() => expect(column('Hour').scrollTop).toBe(9 * 28));
    });
  });

  it('a chosen time stands at the top of its column as before, also a refused one', async () => {
    await withPlaces(async () => {
      render(TimePicker, { props: { ...named, disabledTime: openingHours, value: at('15:00') } });
      await open();
      await waitFor(() => expect(column('Hour').scrollTop).toBe(15 * 28));
    });
  });

  it('the keyboard enters at the first number that can be chosen', async () => {
    render(TimePicker, { props: { ...named, disabledTime: openingHours } });
    field().focus();
    await userEvent.setup().keyboard('{ArrowDown}');
    await waitFor(() => expect((document.activeElement as HTMLElement).textContent?.trim()).toBe('09'));
  });
});

describe('the AM and PM column (T2)', () => {
  it('does not scroll: both halves of the day stay in view, while the other columns put the chosen number at their tops', async () => {
    // jsdom lays nothing out: the numbers get the places they would have in a column of 28px numbers.
    const own = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetTop');
    Object.defineProperty(HTMLElement.prototype, 'offsetTop', {
      configurable: true,
      get(this: HTMLElement) {
        return this.getAttribute('role') === 'option' ? Array.from(this.parentElement!.children).indexOf(this) * 28 : 0;
      }
    });
    try {
      render(TimePicker, { props: { ...named, use12Hours: true, value: at('14:30:45') } });
      await open();
      await waitFor(() => expect(column('Hour').scrollTop).toBe(2 * 28));
      expect(selected('AM or PM')).toEqual(['PM']);
      expect(column('AM or PM').scrollTop).toBe(0);
    } finally {
      if (own) Object.defineProperty(HTMLElement.prototype, 'offsetTop', own);
    }
  });
});

describe('TimePicker: changeOnScroll (T10)', () => {
  const HEIGHT = 28;
  /** jsdom lays nothing out: the numbers get their places by hand, and the column is scrolled to one of them. */
  function layOut(name: string): HTMLElement {
    const list = column(name);
    list.querySelectorAll('[role="option"]').forEach((item, index) => Object.defineProperty(item, 'offsetTop', { value: index * HEIGHT, configurable: true }));
    return list;
  }
  async function scroll(name: string, top: number, start: (list: HTMLElement) => unknown = (list) => fireEvent.wheel(list)): Promise<HTMLElement> {
    const list = layOut(name);
    await start(list);
    list.scrollTop = top;
    await fireEvent.scroll(list);
    return list;
  }
  const rest = () => vi.advanceTimersByTimeAsync(200);

  beforeEach(() => {
    vi.useRealTimers();
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(NOW);
  });

  async function opened(props: Record<string, unknown> = {}) {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, changeOnScroll: true, needConfirm: false, onchange, ...props } });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.click(field());
    // The panel is measured in the next frame: let that pass before scrolling by hand.
    await vi.advanceTimersByTimeAsync(50);
    return { onchange, user };
  }

  it('a column that comes to rest chooses the number at its top', async () => {
    const { onchange } = await opened();
    await scroll('Hour', 5 * HEIGHT + 6);
    expect(onchange).not.toHaveBeenCalled();
    await rest();
    expect(time(onchange.mock.lastCall?.[0])).toBe('05:00:00');
    expect(onchange).toHaveBeenCalledOnce();
  });

  it('a scroll that comes after the wait (a busy browser applies the wheel late) still chooses', async () => {
    const { onchange } = await opened();
    const list = layOut('Hour');
    await fireEvent.wheel(list);
    // The wait ends before the column has moved: WebKit on a loaded machine applied the wheel later than that (CI, 2026-12-19).
    await rest();
    expect(onchange).not.toHaveBeenCalled();
    list.scrollTop = 5 * HEIGHT;
    await fireEvent.scroll(list);
    await rest();
    expect(time(onchange.mock.lastCall?.[0])).toBe('05:00:00');
    expect(onchange).toHaveBeenCalledOnce();
  });

  it('a wheel that moved nothing does not make a much later scroll a choice', async () => {
    const { onchange } = await opened();
    const list = layOut('Hour');
    await fireEvent.wheel(list);
    await vi.advanceTimersByTimeAsync(2000);
    list.scrollTop = 5 * HEIGHT;
    await fireEvent.scroll(list);
    await rest();
    expect(onchange).not.toHaveBeenCalled();
  });

  it('the wait starts again while the column moves', async () => {
    const { onchange } = await opened();
    const list = await scroll('Hour', 2 * HEIGHT);
    await vi.advanceTimersByTimeAsync(100);
    list.scrollTop = 7 * HEIGHT;
    await fireEvent.scroll(list);
    await vi.advanceTimersByTimeAsync(100);
    expect(onchange).not.toHaveBeenCalled();
    await rest();
    expect(time(onchange.mock.lastCall?.[0])).toBe('07:00:00');
    expect(onchange).toHaveBeenCalledOnce();
  });

  it('a second turn of the wheel goes on from where the column started', async () => {
    const { onchange } = await opened();
    const list = await scroll('Hour', 4 * HEIGHT);
    await fireEvent.wheel(list);
    list.scrollTop = 0;
    await fireEvent.scroll(list);
    await rest();
    // It came back to where it started: nothing is chosen.
    expect(onchange).not.toHaveBeenCalled();
  });

  it('a column scrolled while another comes to rest is left where the user holds it, and chooses too', async () => {
    const { onchange } = await opened();
    await scroll('Hour', 5 * HEIGHT);
    await vi.advanceTimersByTimeAsync(100);
    const minutes = await scroll('Minute', 20 * HEIGHT);
    // The hour rests first: the minutes are not put back on the minute of the value.
    await vi.advanceTimersByTimeAsync(60);
    expect(time(onchange.mock.lastCall?.[0])).toBe('05:00:00');
    expect(minutes.scrollTop).toBe(20 * HEIGHT);
    await rest();
    expect(time(onchange.mock.lastCall?.[0])).toBe('05:20:00');
  });

  it('a number pressed while its column still waits for rest wins over the scroll', async () => {
    const { onchange, user } = await opened();
    await scroll('Hour', 5 * HEIGHT);
    await user.click(option('Hour', '09'));
    await rest();
    expect(onchange.mock.calls.map(([value]) => time(value))).toEqual(['09:00:00']);
  });

  it('a disabled number is skipped for the nearest one', async () => {
    const { onchange } = await opened({ disabledTime: () => ({ disabledHours: () => [4, 5, 6] }) });
    await scroll('Hour', 6 * HEIGHT);
    await rest();
    expect(time(onchange.mock.lastCall?.[0])).toBe('07:00:00');
  });

  it('with every number disabled nothing is chosen', async () => {
    const { onchange } = await opened({ disabledTime: () => ({ disabledHours: () => Array.from({ length: 24 }, (_, hour) => hour) }) });
    await scroll('Hour', 6 * HEIGHT);
    await rest();
    expect(onchange).not.toHaveBeenCalled();
  });

  it('with needConfirm the scrolled time waits for OK', async () => {
    const { onchange, user } = await opened({ needConfirm: true });
    await scroll('Minute', 15 * HEIGHT);
    await rest();
    expect(field()).toHaveValue('00:15:00');
    expect(onchange).not.toHaveBeenCalled();
    await user.click(ok());
    expect(time(onchange.mock.lastCall?.[0])).toBe('00:15:00');
  });

  it('a held finger holds the column: it chooses after the release', async () => {
    const { onchange } = await opened();
    await scroll('Hour', 3 * HEIGHT, (list) => fireEvent.touchStart(list));
    await rest();
    expect(onchange).not.toHaveBeenCalled();
    await fireEvent.touchEnd(window);
    await rest();
    expect(time(onchange.mock.lastCall?.[0])).toBe('03:00:00');
  });

  it('a held scrollbar holds the column too; a press on a number does not', async () => {
    const { onchange } = await opened();
    await scroll('Hour', 3 * HEIGHT, (list) => fireEvent.pointerDown(list));
    await rest();
    expect(onchange).not.toHaveBeenCalled();
    await fireEvent.pointerUp(window);
    await rest();
    expect(time(onchange.mock.lastCall?.[0])).toBe('03:00:00');
    onchange.mockClear();
    await scroll('Minute', 9 * HEIGHT, (list) => fireEvent.pointerDown(list.firstElementChild as Element));
    await rest();
    expect(onchange).not.toHaveBeenCalled();
  });

  it('Page Down in a column is a scroll of the user', async () => {
    const { onchange } = await opened();
    await scroll('Hour', 8 * HEIGHT, (list) => fireEvent.keyDown(list.firstElementChild as Element, { key: 'PageDown' }));
    await rest();
    expect(time(onchange.mock.lastCall?.[0])).toBe('08:00:00');
  });

  it('what scrolls the column otherwise chooses nothing', async () => {
    const { onchange } = await opened();
    await scroll('Hour', 6 * HEIGHT, () => {});
    await rest();
    expect(onchange).not.toHaveBeenCalled();
  });

  it('a wheel that moves nothing chooses nothing', async () => {
    const { onchange } = await opened();
    await fireEvent.wheel(layOut('Hour'));
    await rest();
    expect(onchange).not.toHaveBeenCalled();
  });

  it('without changeOnScroll a scroll chooses nothing, by wheel or by finger', async () => {
    const { onchange } = await opened({ changeOnScroll: false });
    await scroll('Hour', 6 * HEIGHT, (list) => fireEvent.touchStart(list));
    await rest();
    await scroll('Hour', 6 * HEIGHT);
    await rest();
    expect(onchange).not.toHaveBeenCalled();
  });

  it('a panel closed while a column moves chooses nothing afterwards', async () => {
    const { onchange, user } = await opened();
    await scroll('Hour', 6 * HEIGHT);
    field().focus();
    await user.keyboard('{Escape}');
    await vi.advanceTimersByTimeAsync(1000);
    expect(onchange).not.toHaveBeenCalled();
  });
});

describe('TimePicker: the language (L1, L2)', () => {
  it('the locales of DatePicker serve: the placeholder, the dialog, the buttons and the columns', async () => {
    render(TimePicker, { props: { ...named, locale: ru } });
    expect(field()).toHaveAttribute('placeholder', 'Выберите время');
    await open();
    expect(dialog()).toHaveAccessibleName('Выбор времени');
    expect(columnNames()).toEqual(['Часы', 'Минуты', 'Секунды']);
    expect(button('Сейчас')).toBeInTheDocument();
    expect(button('ОК')).toBeInTheDocument();
    expect(zhCn.texts.time?.placeholder).toBe('请选择时间');
  });

  it('L1: a locale without the texts of a time falls back to English for them', async () => {
    const texts = { ...ru.texts };
    delete texts.time;
    render(TimePicker, { props: { ...named, locale: { ...ru, texts } } });
    expect(field()).toHaveAttribute('placeholder', 'Select time');
    await open();
    expect(dialog()).toHaveAccessibleName('Choose time');
    expect(columnNames()).toEqual(['Часы', 'Минуты', 'Секунды']);
    expect(en.texts.time?.placeholder).toBe('Select time');
  });

  it('L2: AM and PM are written as the language writes the hour shown', async () => {
    const view = render(TimePicker, { props: { ...named, locale: ru, format: 'h:mm A', value: at('09:00') } });
    expect(field()).toHaveValue('9:00 утра');
    await open();
    expect(texts('Половина дня')).toEqual(['утра', 'вечера']);
    await view.rerender({ ...named, locale: ru, format: 'h:mm A', value: at('15:00') });
    await tick();
    expect(texts('Половина дня')).toEqual(['ночи', 'дня']);
  });

  it('a typed time in the words of the language is read', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, locale: zhCn, format: 'Ah:mm', onchange } });
    await userEvent.setup().type(field(), '下午1:05{Enter}');
    expect(time(onchange.mock.lastCall?.[0])).toBe('13:05:00');
  });
});

describe('the width of the field (F8)', () => {
  it.each([
    [{}, 10],
    [{ use12Hours: true }, 11],
    [{ use12Hours: true, locale: ru }, 15],
    [{ use12Hours: true, locale: zhCn }, 13],
    [{ format: 'HH:mm' }, 10],
    [{ format: ['h:mm:ss A', 'HH:mm'] }, 11],
    // What a function writes is not known.
    [{ format: () => 'a quarter past nine' }, 10]
  ] as const)('%o: room for %d characters, the longest time of the day', (props, size) => {
    render(TimePicker, { props: { ...named, ...props } as never });
    expect(field()).toHaveAttribute('size', String(size));
  });
});

describe('a press on a number', () => {
  it('the second click of a double click that lands on another number chooses nothing; on the same one it stays chosen', async () => {
    render(TimePicker, { props: named });
    await userEvent.setup().click(field());
    await fireEvent.click(option('Hour', '05'), { detail: 1 });
    await fireEvent.click(option('Hour', '08'), { detail: 2 });
    expect(selected('Hour')).toEqual(['05']);
    await fireEvent.click(option('Minute', '05'), { detail: 2 });
    expect(selected('Minute')).toEqual(['00']);
    await fireEvent.click(option('Hour', '05'), { detail: 3 });
    expect(selected('Hour')).toEqual(['05']);
    await fireEvent.click(option('Hour', '08'), { detail: 1 });
    expect(selected('Hour')).toEqual(['08']);
  });
});

describe('reading a time (the adapter)', () => {
  it('reads by the first pattern that fits, strictly', () => {
    expect(time(parseTime(' 13:05 ', ['HH:mm']))).toBe('13:05:00');
    expect(time(parseTime('7.15', ['HH:mm', 'H.mm']))).toBe('07:15:00');
    expect(parseTime('', ['HH:mm'])).toBeNull();
    expect(parseTime('7:15', ['HH:mm'])).toBeNull();
    expect(parseTime('24:00', ['HH:mm'])).toBeNull();
  });

  // Some languages have more than two words for the half of the day, and one word may belong to hours of both halves.
  it.each([['en', en], ['ru', ru], ['zh-cn', zhCn]] as const)('F2, L2: every hour written in %s is read back', (_, locale) => {
    for (const pattern of ['h:mm:ss a', 'h:mm A', 'Ah:mm', 'hh:mm A']) {
      for (let hour = 0; hour < 24; hour++) {
        const text = write(new Date(2026, 0, 1, hour, 5), pattern, locale.calendar);
        expect(time(parseTime(text, [pattern], locale.calendar)), `${pattern}: ${text}`).toBe(`${String(hour).padStart(2, '0')}:05:00`);
        expect(time(parseTime(text.toUpperCase(), [pattern], locale.calendar)), text).toBe(`${String(hour).padStart(2, '0')}:05:00`);
      }
    }
    expect(parseTime('13:05 дня', ['h:mm a'], locale.calendar)).toBeNull();
  });

  it('F2, L2: a half of the day that does not go with the hour is refused', () => {
    expect(parseTime('1:05 вечера', ['h:mm a'], ru.calendar)).toBeNull();
    expect(parseTime('9:05 дня', ['h:mm a'], ru.calendar)).toBeNull();
  });

  it('a pattern that names a date reads it; text in brackets is no token', () => {
    expect(full(parseTime('2020-05-06 07:08', ['YYYY-MM-DD HH:mm']))).toBe('2020-05-06 07:08:00.000');
    expect(time(parseTime('Day 07:08', ['[Day] HH:mm']))).toBe('07:08:00');
  });

  it('a time on its own is read on a day without a change of the clock', () => {
    expect(full(parseTime('02:30', ['HH:mm']))).toBe('2001-01-15 02:30:00.000');
  });

  it('times of different days compare by the time of day', () => {
    expect(timeOfDay(new Date(2026, 0, 1, 1, 1, 1))).toBe(3661);
    expect(timeOfDay(new Date(2000, 5, 5, 0, 0, 0))).toBe(0);
  });
});

describe('wrong values', () => {
  it('format: an empty pattern or list means the default, without a warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const view = render(TimePicker, { props: { ...named, value: at('09:05'), format: '' } });
    expect(field()).toHaveValue('09:05:00');
    await open();
    expect(columnNames()).toEqual(['Hour', 'Minute', 'Second']);
    await view.rerender({ format: [] });
    expect(field()).toHaveValue('09:05:00');
    await view.rerender({ format: ['', 'H.mm'] });
    expect(field()).toHaveValue('9.05');
    expect(warn).not.toHaveBeenCalled();
  });

  it('defaultOpenValue: an invalid date is none', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, defaultOpenValue: new Date(NaN), needConfirm: false, onchange } });
    await open();
    await fireEvent.click(option('Hour', '07'));
    expect(time(onchange.mock.lastCall?.[0])).toBe('07:00:00');
  });
});
