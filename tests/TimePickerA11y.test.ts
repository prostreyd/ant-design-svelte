// TimePicker and TimeRangePicker for the keyboard and assistive technology (specs/time-picker.md, the keyboard table and
// A1 to A4). The real focus, Tab through the panel and right-to-left are in e2e/time-picker.spec.ts.
import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import TimePicker from '../src/lib/TimePicker/TimePicker.svelte';
import TimeRangePicker from '../src/lib/TimePicker/TimeRangePicker.svelte';
import TimeRangeForm from './fixtures/TimeRangeFormHarness.svelte';
import { at, button, column, dialog, field, option, removePopups, selected, time } from './timePickerHelpers';

const named = { 'aria-label': 'Start' };
const AXE = { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } };

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 15, 10, 30));
});
afterEach(() => {
  vi.useRealTimers();
  removePopups();
});

/** Opens the panel with Arrow Down and waits for the focus in the first column. */
async function enterColumns(user = userEvent.setup()) {
  field().focus();
  await user.keyboard('{ArrowDown}');
  await waitFor(() => expect(dialog()?.contains(document.activeElement)).toBe(true));
  return user;
}
const focused = () => {
  const item = document.activeElement as HTMLElement;
  return `${item.closest('[role="listbox"]')?.getAttribute('aria-label')} ${item.textContent?.trim()}`;
};

describe('TimePicker: roles and names (A1, A2)', () => {
  it('the input is a combobox that says it opens a dialog, and whether it is open', async () => {
    render(TimePicker, { props: named });
    expect(field()).toHaveAttribute('aria-haspopup', 'dialog');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(field()).not.toHaveAttribute('aria-controls');
    await userEvent.setup().click(field());
    expect(field()).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById(field().getAttribute('aria-controls')!)).toBe(dialog());
    expect(dialog()).toHaveAccessibleName('Choose time');
    expect(dialog()).not.toHaveAttribute('aria-modal');
  });

  it('the columns are named listboxes of options that say what is chosen and what is disabled', async () => {
    render(TimePicker, { props: { ...named, value: at('09:00'), disabledTime: () => ({ disabledHours: () => [1] }) } });
    await userEvent.setup().click(field());
    for (const name of ['Hour', 'Minute', 'Second']) expect(column(name)).toBeInTheDocument();
    expect(option('Hour', '09')).toHaveAttribute('aria-selected', 'true');
    expect(option('Hour', '10')).toHaveAttribute('aria-selected', 'false');
    expect(option('Hour', '01')).toHaveAttribute('aria-disabled', 'true');
    expect(option('Hour', '10')).not.toHaveAttribute('aria-disabled');
  });

  it('each column has one Tab stop: the chosen number, else the number of the start', async () => {
    render(TimePicker, { props: { ...named, value: at('09:20:30') } });
    await userEvent.setup().click(field());
    const stops = Array.from(dialog()!.querySelectorAll('[role="option"][tabindex="0"]')).map((item) => item.textContent?.trim());
    expect(stops).toEqual(['09', '20', '30']);
    expect(column('Hour')).toHaveAttribute('tabindex', '-1');
  });

  it('A2: the clear, Now and OK buttons are named', async () => {
    render(TimePicker, { props: { ...named, value: at('09:00') } });
    await userEvent.setup().click(field());
    for (const name of ['Clear', 'Now', 'OK']) expect(button(name)).toBeInTheDocument();
  });
});

describe('TimePicker: the keyboard', () => {
  it('Arrow Down opens and moves the focus to the first column', async () => {
    render(TimePicker, { props: { ...named, value: at('09:00') } });
    await enterColumns();
    expect(focused()).toBe('Hour 09');
  });

  it('Up and Down walk a column and stop at its ends; Home and End go to them', async () => {
    render(TimePicker, { props: named });
    const user = await enterColumns();
    await user.keyboard('{ArrowUp}');
    expect(focused()).toBe('Hour 00');
    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(focused()).toBe('Hour 02');
    await user.keyboard('{End}');
    expect(focused()).toBe('Hour 23');
    await user.keyboard('{ArrowDown}');
    expect(focused()).toBe('Hour 23');
    await user.keyboard('{Home}');
    expect(focused()).toBe('Hour 00');
  });

  it('Left and Right go to the column beside', async () => {
    render(TimePicker, { props: { ...named, value: at('09:20:30') } });
    const user = await enterColumns();
    await user.keyboard('{ArrowRight}');
    expect(focused()).toBe('Minute 20');
    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(focused()).toBe('Second 30');
    await user.keyboard('{ArrowLeft}');
    expect(focused()).toBe('Minute 20');
  });

  it('Enter chooses a number, and Enter on the chosen one confirms', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, onchange } });
    const user = await enterColumns();
    await user.keyboard('{ArrowDown}{Enter}');
    expect(selected('Hour')).toEqual(['01']);
    expect(onchange).not.toHaveBeenCalled();
    await user.keyboard('{Enter}');
    expect(time(onchange.mock.lastCall?.[0])).toBe('01:00:00');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(field());
  });

  it('Enter, Enter on the value already chosen closes the panel', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, value: at('09:00'), onchange } });
    const user = await enterColumns();
    await user.keyboard('{Enter}{Enter}');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('Enter on the number of a typed time takes the typed time', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, onchange } });
    const user = userEvent.setup();
    await user.type(field(), '14:25:36');
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(dialog()?.contains(document.activeElement)).toBe(true));
    expect(focused()).toBe('Hour 14');
    await user.keyboard('{Enter}');
    expect(time(onchange.mock.lastCall?.[0])).toBe('14:25:36');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('Space chooses and never confirms', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, onchange } });
    const user = await enterColumns();
    await user.keyboard(' ');
    await user.keyboard(' ');
    expect(selected('Hour')).toEqual(['00']);
    expect(onchange).not.toHaveBeenCalled();
    expect(field()).toHaveAttribute('aria-expanded', 'true');
  });

  it('with needConfirm={false} Enter takes the number and the panel stays', async () => {
    const onchange = vi.fn();
    render(TimePicker, { props: { ...named, needConfirm: false, onchange } });
    const user = await enterColumns();
    await user.keyboard('{ArrowDown}{Enter}{Enter}');
    expect(onchange).toHaveBeenCalledOnce();
    expect(field()).toHaveAttribute('aria-expanded', 'true');
  });

  it('a disabled number is reached but not chosen', async () => {
    render(TimePicker, { props: { ...named, disabledTime: () => ({ disabledHours: () => [1] }) } });
    const user = await enterColumns();
    await user.keyboard('{ArrowDown}{Enter}');
    expect(focused()).toBe('Hour 01');
    expect(selected('Hour')).toEqual([]);
  });

  it('a key with a modifier is left alone', async () => {
    render(TimePicker, { props: named });
    const user = await enterColumns();
    await user.keyboard('{Control>}{ArrowDown}{/Control}');
    expect(focused()).toBe('Hour 00');
  });

  it('Escape in the panel closes it and returns the focus to the input', async () => {
    render(TimePicker, { props: named });
    const user = await enterColumns();
    await user.keyboard('{Escape}');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(field());
  });

  it('a panel opened again starts from the time, not from where the arrows were', async () => {
    render(TimePicker, { props: { ...named, value: at('09:20:30') } });
    const user = await enterColumns();
    await user.keyboard('{ArrowDown}{ArrowDown}{Escape}');
    await enterColumns(user);
    expect(focused()).toBe('Hour 09');
  });

  it('Enter in a closed field opens the panel; Tab from the input closes it', async () => {
    render(TimePicker, { props: named });
    field().focus();
    const user = userEvent.setup();
    await user.keyboard('{Enter}');
    expect(field()).toHaveAttribute('aria-expanded', 'true');
    await user.tab();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('TimeRangePicker for assistive technology (A3)', () => {
  const start = () => screen.getByRole('combobox', { name: 'Start time' });
  const end = () => screen.getByRole('combobox', { name: 'End time' });

  it('a group with two named comboboxes, and a dialog that says which end is asked', async () => {
    render(TimeRangePicker, { props: { 'aria-label': 'Shift' } });
    expect(screen.getByRole('group', { name: 'Shift' })).toBeInTheDocument();
    const user = userEvent.setup();
    await user.click(start());
    expect(dialog()).toHaveAccessibleName('Choose start time');
    expect(start().getAttribute('aria-controls')).toBe(dialog()!.id);
    expect(end()).not.toHaveAttribute('aria-controls');
    await user.click(end());
    expect(dialog()).toHaveAccessibleName('Choose end time');
  });

  it('the keyboard takes both ends: Arrow Down, a choice and Enter twice for each', async () => {
    const onchange = vi.fn();
    render(TimeRangePicker, { props: { onchange } });
    start().focus();
    const user = userEvent.setup();
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(dialog()?.contains(document.activeElement)).toBe(true));
    await user.keyboard('{ArrowDown}{Enter}{Enter}');
    expect(document.activeElement).toBe(end());
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(dialog()?.contains(document.activeElement)).toBe(true));
    await user.keyboard('{End}{Enter}{Enter}');
    expect(onchange.mock.lastCall?.[0].map(time)).toEqual(['01:00:00', '23:00:00']);
  });
});

describe('axe (A4)', () => {
  const check = async () => expect((await axe.run(document.body, AXE)).violations).toEqual([]);

  it('A3, A4: a required range in a Form: the group has the label, each input is required and says the error', async () => {
    render(TimeRangeForm);
    const group = screen.getByRole('group', { name: 'Shift' });
    const inputs = screen.getAllByRole('combobox');
    expect(inputs).toHaveLength(2);
    expect(document.querySelector('label')!.control).toBe(inputs[0]);
    expect(inputs[1].id).toMatch(/-end$/);
    for (const input of inputs) {
      expect(input).toBeRequired();
      expect(input).toHaveAccessibleDescription('Local time');
      expect(input).not.toHaveAttribute('aria-invalid', 'true');
    }
    await check();
    await userEvent.setup().click(button('Send'));
    await waitFor(() => expect(inputs[0]).toHaveAttribute('aria-invalid', 'true'));
    expect(inputs[1]).toHaveAttribute('aria-invalid', 'true');
    for (const input of inputs) expect(input.getAttribute('aria-describedby')).toBeTruthy();
    for (const name of ['aria-required', 'aria-invalid', 'aria-describedby']) expect(group).not.toHaveAttribute(name);
    await check();
  });

  it.each([
    ['closed', {}],
    ['with a value', { value: at('09:00') }],
    ['disabled', { disabled: true }],
    ['with an error', { status: 'error' as const }]
  ])('finds nothing in the field %s', async (_, props) => {
    render(TimePicker, { props: { ...named, ...props } });
    await check();
  });

  it('finds nothing in the open panel, with disabled and hidden numbers and 12 hours', async () => {
    render(TimePicker, { props: { ...named, use12Hours: true, disabledTime: () => ({ disabledHours: () => [1, 2] }), extraFooter: 'x' } });
    await userEvent.setup().click(field());
    await check();
  });

  it('finds nothing in a range, closed and open', async () => {
    render(TimeRangePicker, { props: { 'aria-label': 'Shift', presets: [{ label: 'Day', value: [at('09:00'), at('17:00')] }] } });
    await check();
    await userEvent.setup().click(screen.getByRole('combobox', { name: 'Start time' }));
    await check();
  });
});
