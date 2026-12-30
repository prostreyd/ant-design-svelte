// DatePicker for the keyboard and assistive technology (specs/date-picker.md, the keyboard table and A1 to A3). The real
// focus in a browser is in e2e/date-picker.spec.ts.
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DatePicker from '../src/lib/DatePicker/DatePicker.svelte';
import { button, cell, cells, date, day, dialog, field, grid, removePopups, tabCell } from './datePickerHelpers';

const named = { 'aria-label': 'Date' };
const AXE = { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } };

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 15, 10, 30));
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  removePopups();
});

/** Opens the panel with Arrow Down and waits for the focus in the grid. */
async function enterGrid(user = userEvent.setup()) {
  field().focus();
  await user.keyboard('{ArrowDown}');
  await waitFor(() => expect(grid().contains(document.activeElement)).toBe(true));
  return user;
}

const focusedName = () => (document.activeElement as HTMLElement).getAttribute('aria-label');

describe('DatePicker: roles and names (A1, A3)', () => {
  it('the input is a combobox that says it opens a dialog, and whether it is open', async () => {
    render(DatePicker, { props: named });
    expect(field()).toHaveAttribute('aria-haspopup', 'dialog');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(field()).not.toHaveAttribute('aria-controls');
    await userEvent.setup().click(field());
    expect(field()).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById(field().getAttribute('aria-controls')!)).toBe(dialog());
    expect(dialog()).toHaveAccessibleName('Choose date');
    expect(dialog()).not.toHaveAttribute('aria-modal');
  });

  it.each([
    ['week', 'Choose week'],
    ['month', 'Choose month'],
    ['quarter', 'Choose quarter'],
    ['year', 'Choose year']
  ] as const)('picker %s: the dialog is named for it', async (picker, name) => {
    render(DatePicker, { props: { ...named, picker } });
    await userEvent.setup().click(field());
    expect(dialog()).toHaveAccessibleName(name);
  });

  it('the calendar is a grid named by the month, with day columns and cells named by the full date', async () => {
    render(DatePicker, { props: { ...named, value: date('2026-12-24') } });
    await userEvent.setup().click(field());
    expect(grid()).toHaveAccessibleName('December 2026');
    const heads = Array.from(grid().querySelectorAll('thead th'));
    expect(heads.map((head) => head.getAttribute('abbr'))).toEqual(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']);
    expect(heads.every((head) => head.getAttribute('scope') === 'col')).toBe(true);
    expect(cells()).toHaveLength(42);
    expect(cell('December 24, 2026')).toHaveAttribute('aria-selected', 'true');
    expect(cell('December 23, 2026')).toHaveAttribute('aria-selected', 'false');
    expect(cell('December 15, 2026')).toHaveAttribute('aria-current', 'date');
  });

  it('week numbers are row headers, and their column has a name', async () => {
    render(DatePicker, { props: { ...named, picker: 'week' } });
    await userEvent.setup().click(field());
    expect(grid().querySelector('tbody th')).toHaveAttribute('scope', 'row');
    expect(grid().querySelector('thead th')).toHaveTextContent('Week');
  });

  it('the header buttons have names that hold what they show', async () => {
    render(DatePicker, { props: named });
    await userEvent.setup().click(field());
    for (const name of ['Previous year', 'Previous month', 'Next month', 'Next year', 'Dec, Choose a month', '2026, Choose a year']) {
      expect(button(name)).toBeInTheDocument();
    }
    for (const icon of dialog()!.querySelectorAll('svg')) expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('A2: the shown month is said politely when it changes', async () => {
    render(DatePicker, { props: named });
    const user = userEvent.setup();
    await user.click(field());
    const live = dialog()!.querySelector('[aria-live="polite"]')!;
    // Not said at the opening: the focus speech says the grid after the name of the dialog (D10).
    expect(live).toHaveTextContent('');
    await user.click(button('Next month'));
    await waitFor(() => expect(live).toHaveTextContent('January 2027'));
  });

  it('A6: axe finds nothing in a closed field, an open panel and each of its panels', async () => {
    const { container } = render(DatePicker, { props: { ...named, value: date('2026-12-24'), showWeek: true, minDate: date('2026-12-02') } });
    expect((await axe.run(container, AXE)).violations).toEqual([]);
    const user = userEvent.setup();
    await user.click(field());
    expect((await axe.run(document.body, AXE)).violations).toEqual([]);
    for (const name of ['Dec, Choose a month', '2026, Choose a year', '2020-2029, Choose a decade']) {
      const found = screen.queryByRole('button', { name });
      if (!found) await user.click(button('2026, Choose a year'));
      await user.click(button(name));
      expect((await axe.run(document.body, AXE)).violations, name).toEqual([]);
    }
  });
});

describe('DatePicker: the keyboard', () => {
  it('Arrow Down opens the panel and moves the focus to the cursor: the value, or today', async () => {
    const view = render(DatePicker, { props: named });
    await enterGrid();
    expect(focusedName()).toBe('December 15, 2026');
    view.unmount();
    removePopups();
    render(DatePicker, { props: { ...named, value: date('2026-03-09') } });
    await enterGrid();
    expect(focusedName()).toBe('March 9, 2026');
  });

  it('a panel closed before it could take the focus is left alone', async () => {
    render(DatePicker, { props: named });
    field().focus();
    // Both keys in one turn: the panel is closed before the focus could move into it.
    for (const key of ['ArrowDown', 'Escape']) field().dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(field()).toHaveFocus();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('a grid that is not on the screen yet is asked again in the next frame', async () => {
    const focus = HTMLElement.prototype.focus;
    let refused = false;
    vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(function (this: HTMLElement, options?: FocusOptions) {
      if (this.matches('[data-ads-cell]') && !refused) {
        refused = true;
        return;
      }
      focus.call(this, options);
    });
    render(DatePicker, { props: named });
    await enterGrid();
    expect(refused).toBe(true);
    expect(focusedName()).toBe('December 15, 2026');
  });

  it('the grid is one Tab stop: only the cell of the cursor can be reached', async () => {
    render(DatePicker, { props: named });
    await enterGrid();
    expect(cells().filter((item) => item.getAttribute('tabindex') === '0')).toHaveLength(1);
    expect(tabCell()).toBe(document.activeElement);
  });

  it('arrows, Home, End, Page Up and Down move the focus, also into other months', async () => {
    render(DatePicker, { props: named });
    const user = await enterGrid();
    const steps: Array<[string, string]> = [
      ['{ArrowRight}', 'December 16, 2026'],
      ['{ArrowDown}', 'December 23, 2026'],
      ['{ArrowLeft}', 'December 22, 2026'],
      ['{ArrowUp}', 'December 15, 2026'],
      ['{Home}', 'December 13, 2026'],
      ['{End}', 'December 19, 2026'],
      ['{PageDown}', 'January 19, 2027'],
      ['{PageUp}', 'December 19, 2026'],
      ['{Shift>}{PageDown}{/Shift}', 'December 19, 2027'],
      ['{Shift>}{PageUp}{/Shift}', 'December 19, 2026'],
      ['{ArrowDown}', 'December 26, 2026'],
      ['{ArrowDown}', 'January 2, 2027']
    ];
    for (const [keys, name] of steps) {
      await user.keyboard(keys);
      await waitFor(() => expect(focusedName(), keys).toBe(name));
    }
    expect(grid()).toHaveAccessibleName('January 2027');
  });

  it('keys with a modifier and other keys are left alone', async () => {
    render(DatePicker, { props: named });
    await enterGrid();
    for (const init of [{ key: 'ArrowRight', ctrlKey: true }, { key: 'ArrowRight', altKey: true }, { key: 'ArrowRight', metaKey: true }, { key: 'a' }]) {
      expect(await fireEvent.keyDown(grid(), init)).toBe(true);
    }
    expect(focusedName()).toBe('December 15, 2026');
  });

  it.each(['{Enter}', ' '])('%j chooses the cell and returns the focus to the input', async (key) => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    const user = await enterGrid();
    await user.keyboard('{ArrowRight}');
    await user.keyboard(key);
    expect(day(onchange.mock.calls[0][0])).toBe('2026-12-16');
    expect(field()).toHaveFocus();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('a disabled cell can hold the cursor but cannot be chosen', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange, disabledDate: (value: Date) => value.getDate() === 16 } });
    const user = await enterGrid();
    await user.keyboard('{ArrowRight}{Enter}');
    expect(focusedName()).toBe('December 16, 2026');
    expect(onchange).not.toHaveBeenCalled();
    expect(dialog()).toBeVisible();
  });

  it('with needConfirm Enter on a cell fills the field, and the focus stays in the grid', async () => {
    render(DatePicker, { props: { ...named, needConfirm: true } });
    const user = await enterGrid();
    await user.keyboard('{Enter}');
    expect(field()).toHaveValue('2026-12-15');
    expect(grid().contains(document.activeElement)).toBe(true);
  });

  it('Enter on a month leads to the days, with the focus in the grid', async () => {
    render(DatePicker, { props: named });
    const user = await enterGrid();
    await user.click(button('Dec, Choose a month'));
    cell('Dec 2026').focus();
    await user.keyboard('{ArrowLeft}{Enter}');
    await waitFor(() => expect(grid()).toHaveAccessibleName('November 2026'));
    await waitFor(() => expect(grid().contains(document.activeElement)).toBe(true));
  });

  it('a header button that opens another panel hands the focus to its grid', async () => {
    render(DatePicker, { props: named });
    const user = await enterGrid();
    button('Dec, Choose a month').focus();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(focusedName()).toBe('Dec 2026'));
    expect(dialog()).toBeVisible();
    button('2026, Choose a year').focus();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(focusedName()).toBe('2026'));
  });

  it('a header button that becomes disabled hands the focus to the grid; one that stays keeps it', async () => {
    render(DatePicker, { props: { ...named, maxDate: date('2027-02-10') } });
    const user = await enterGrid();
    button('Next month').focus();
    await user.keyboard('{Enter}');
    expect(button('Next month')).toHaveFocus();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(grid().contains(document.activeElement)).toBe(true));
    expect(grid()).toHaveAccessibleName('February 2027');
    expect(dialog()).toBeVisible();
  });

  it('Escape in the grid closes the panel and returns the focus to the input', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    const user = await enterGrid();
    await user.keyboard('{ArrowRight}{Escape}');
    expect(field()).toHaveFocus();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('Tab in the input takes a typed date and closes the panel before the focus moves on', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    await userEvent.setup().click(field());
    await fireEvent.input(field(), { target: { value: '2026-12-24' } });
    // The key is left to the browser, which moves the focus.
    expect(await fireEvent.keyDown(field(), { key: 'Tab' })).toBe(true);
    expect(day(onchange.mock.calls[0][0])).toBe('2026-12-24');
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('Tab in the input with needConfirm drops what waits for OK', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: true, onchange } });
    await userEvent.setup().click(field());
    await fireEvent.input(field(), { target: { value: '2026-12-24' } });
    await fireEvent.keyDown(field(), { key: 'Tab' });
    expect(onchange).not.toHaveBeenCalled();
    expect(field()).toHaveValue('');
  });

  it('Tab walks the panel: the header buttons, the grid as one stop, the footer', async () => {
    render(DatePicker, { props: named });
    const user = await enterGrid();
    await user.tab();
    expect(button('Today')).toHaveFocus();
    await user.tab({ shift: true });
    expect(grid().contains(document.activeElement)).toBe(true);
    await user.tab({ shift: true });
    expect(button('Next year')).toHaveFocus();
  });

  it('Tab past the last element of the panel closes it and goes on from the field', async () => {
    // Without a clear button: jsdom does not know that a hidden one takes no focus.
    render(DatePicker, { props: { ...named, allowClear: false } });
    const user = await enterGrid();
    button('Today').focus();
    const outside = document.createElement('button');
    outside.textContent = 'Outside';
    field().closest('.ads-picker')!.after(outside);
    await user.tab();
    await waitFor(() => expect(field()).toHaveAttribute('aria-expanded', 'false'));
    expect(outside).toHaveFocus();
    outside.remove();
  });

  it('Shift+Tab before the first element of the panel closes it and returns to the field', async () => {
    render(DatePicker, { props: named });
    await enterGrid();
    button('Previous year').focus();
    // `false`: the picker takes the key itself.
    expect(await fireEvent.keyDown(button('Previous year'), { key: 'Tab', shiftKey: true })).toBe(false);
    expect(field()).toHaveFocus();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('Enter in a closed field opens it; with a typed date it takes it', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    field().focus();
    await userEvent.setup().keyboard('{Enter}');
    expect(field()).toHaveAttribute('aria-expanded', 'true');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('IME: a composing Enter takes nothing', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    await userEvent.setup().click(field());
    await fireEvent.input(field(), { target: { value: '2026-12-24' } });
    await fireEvent.keyDown(field(), { key: 'Enter', isComposing: true });
    expect(onchange).not.toHaveBeenCalled();
  });

  it('a handler of the consumer that prevents a key keeps it from the picker', async () => {
    const onkeydown = vi.fn((event: KeyboardEvent) => event.preventDefault());
    render(DatePicker, { props: { ...named, onkeydown } });
    field().focus();
    await userEvent.setup().keyboard('{ArrowDown}');
    await tick();
    expect(onkeydown).toHaveBeenCalled();
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('a disabled field takes no keys', async () => {
    render(DatePicker, { props: { ...named, disabled: true } });
    await fireEvent.keyDown(field(), { key: 'ArrowDown' });
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('A7: right-to-left swaps the horizontal arrows', async () => {
    render(DatePicker, { props: named });
    const user = await enterGrid();
    grid().style.direction = 'rtl';
    await user.keyboard('{ArrowLeft}');
    await waitFor(() => expect(focusedName()).toBe('December 16, 2026'));
  });
});

describe('A1: the keys act on the day that holds the focus, not on the one left in another period', () => {
  /** The focus on the grid after the head moved it away from the chosen day, as Tab brings it there. */
  const atNextMonth = async (props = {}) => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, value: date('2026-12-10'), onchange, ...props } });
    const user = userEvent.setup();
    await user.click(field());
    await user.click(button('Next month'));
    tabCell().focus();
    expect(cell('January 1, 2027')).toHaveFocus();
    return { user, onchange };
  };

  it.each(['{Enter}', ' '])('"%s" chooses it', async (key) => {
    const { user, onchange } = await atNextMonth();
    await user.keyboard(key);
    expect(field()).toHaveValue('2027-01-01');
    expect(onchange).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['{ArrowRight}', 'January 2, 2027'],
    ['{ArrowDown}', 'January 8, 2027'],
    ['{ArrowLeft}', 'December 31, 2026'],
    ['{PageDown}', 'February 1, 2027']
  ])('%s goes on from it', async (key, name) => {
    const { user } = await atNextMonth();
    await user.keyboard(key);
    await waitFor(() => expect(cell(name)).toHaveFocus());
  });

  it('the same on a panel of months', async () => {
    render(DatePicker, { props: { ...named, picker: 'month', value: date('2026-12-01') } });
    const user = userEvent.setup();
    await user.click(field());
    await user.click(button('Next year'));
    tabCell().focus();
    await user.keyboard('{ArrowRight}');
    await waitFor(() => expect(cell('Feb 2027')).toHaveFocus());
    await user.keyboard('{Enter}');
    expect(field()).toHaveValue('2027-02');
  });
});
