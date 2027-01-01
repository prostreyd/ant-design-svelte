// Several dates (specs/date-picker.md, M1 to M5). The row of tags is the one of Select (specs/selection-tags.md).
import { fireEvent, render, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DatePicker from '../src/lib/DatePicker/DatePicker.svelte';
import { button, cell, date, day, dialog, field, queryButton, removePopups, root } from './datePickerHelpers';
import DatePickerTagsHarness from './fixtures/DatePickerTagsHarness.svelte';

const named = { 'aria-label': 'Days', multiple: true as const };
const dates = (...texts: string[]) => texts.map(date);
const tags = () => Array.from(root().querySelectorAll<HTMLElement>('.ads-picker-tag:not([data-ads-rest]) .ads-picker-tag-text')).map((tag) => tag.textContent?.trim());
const days = (values: Date[]) => values.map(day);

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 1, 10));
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  removePopups();
});

const open = async () => {
  const user = userEvent.setup();
  await user.click(field());
  return user;
};

describe('DatePicker with several dates', () => {
  it('M1, M4: each value is a tag; the input is empty and the field says the dates as its description', () => {
    render(DatePicker, { props: { ...named, value: dates('2026-12-24', '2026-12-31') } });
    expect(tags()).toEqual(['2026-12-24', '2026-12-31']);
    expect(field()).toHaveValue('');
    expect(field()).not.toHaveAttribute('placeholder');
    expect(field()).toHaveAccessibleDescription('2026-12-24, 2026-12-31');
    expect(root()).toHaveClass('ads-picker-multiple');
    expect(button('Remove 2026-12-24')).toHaveAttribute('tabindex', '-1');
  });

  it('without values: no tag, the placeholder, no description of its own; a given description stays', () => {
    const view = render(DatePicker, { props: { ...named, 'aria-describedby': 'hint' } });
    expect(tags()).toEqual([]);
    expect(field()).toHaveAttribute('placeholder', 'Select date');
    expect(field()).toHaveAttribute('aria-describedby', 'hint');
    view.unmount();
    render(DatePicker, { props: { ...named, 'aria-describedby': 'hint', value: dates('2026-12-02') } });
    expect(field().getAttribute('aria-describedby')).toMatch(/^hint \S+-values$/);
  });

  it('a value that is no date among the values is left out', () => {
    render(DatePicker, { props: { ...named, value: [date('2026-12-02'), new Date('nonsense')] } });
    expect(tags()).toEqual(['2026-12-02']);
  });

  it('M1: choosing keeps the panel open; a chosen date chosen again is removed; the dates are marked', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, onchange } });
    const user = await open();
    await user.click(cell('December 24, 2026'));
    await user.click(cell('December 8, 2026'));
    expect(dialog()).toBeVisible();
    expect(tags()).toEqual(['2026-12-08', '2026-12-24']);
    expect(cell('December 8, 2026')).toHaveAttribute('aria-selected', 'true');
    expect(cell('December 24, 2026')).toHaveAttribute('aria-selected', 'true');
    await user.click(cell('December 8, 2026'));
    expect(tags()).toEqual(['2026-12-24']);
    expect(onchange).toHaveBeenCalledTimes(3);
    expect(days(onchange.mock.calls[1][0])).toEqual(['2026-12-08', '2026-12-24']);
    expect(onchange.mock.calls[1][1]).toEqual(['2026-12-08', '2026-12-24']);
  });

  it('M4: a typed date and the one pressed in the calendar are both taken, in one change, and both are said', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, value: dates('2026-12-03'), onchange } });
    const user = await open();
    await user.type(field(), '2026-12-20');
    await user.click(cell('December 10, 2026'));
    expect(tags()).toEqual(['2026-12-03', '2026-12-10', '2026-12-20']);
    expect(field()).toHaveValue('');
    expect(onchange.mock.calls.map(([next]) => days(next))).toEqual([['2026-12-03', '2026-12-10', '2026-12-20']]);
    expect(root().querySelector('[aria-live]')).toHaveTextContent('2026-12-20 selected, 2026-12-10 selected');
  });

  it.each([
    ['the typed date itself is pressed: it is one choice', '2026-12-20', 'December 20, 2026', ['2026-12-03', '2026-12-20']],
    ['a chosen date is pressed: it goes, the typed one stays', '2026-12-20', 'December 3, 2026', ['2026-12-20']],
    ['the typed date was chosen before: a press removes it', '2026-12-03', 'December 3, 2026', []],
    ['the text is no date: only the press counts', '2026-12-', 'December 10, 2026', ['2026-12-03', '2026-12-10']]
  ])('M4: %s', async (_, text, pressed, expected) => {
    render(DatePicker, { props: { ...named, value: dates('2026-12-03') } });
    const user = await open();
    await user.type(field(), text);
    await user.click(cell(pressed));
    expect(tags()).toEqual(expected);
  });

  it('M4: with needConfirm the typed and the pressed date wait together for OK', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: true, onchange } });
    const user = await open();
    await user.type(field(), '2026-12-20');
    await user.click(cell('December 10, 2026'));
    expect(onchange).not.toHaveBeenCalled();
    await user.click(button('OK'));
    expect(onchange.mock.calls.map(([next]) => days(next))).toEqual([['2026-12-10', '2026-12-20']]);
  });

  it('M4: the removal of a tag leaves the text that is being typed', async () => {
    render(DatePicker, { props: { ...named, value: dates('2026-12-03', '2026-12-04') } });
    const user = await open();
    await user.type(field(), '2026-12-20');
    await user.click(button('Remove 2026-12-03'));
    expect(field()).toHaveValue('2026-12-20');
    await user.keyboard('{Enter}');
    expect(tags()).toEqual(['2026-12-04', '2026-12-20']);
  });

  it('M5: with order={false} the dates keep the order they were chosen in', async () => {
    render(DatePicker, { props: { ...named, order: false } });
    const user = await open();
    await user.click(cell('December 24, 2026'));
    await user.click(cell('December 8, 2026'));
    expect(tags()).toEqual(['2026-12-24', '2026-12-08']);
  });

  it('M1: other pickers hold several periods too', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, picker: 'month', onchange } });
    const user = await open();
    await user.click(cell('Mar 2026'));
    await user.click(cell('Jan 2026'));
    expect(tags()).toEqual(['2026-01', '2026-03']);
  });

  it('M2: the remove button of a tag and Backspace in the empty field remove a value; the panel stays as it was', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, value: dates('2026-12-02', '2026-12-03', '2026-12-04'), onchange } });
    const user = userEvent.setup();
    await user.click(button('Remove 2026-12-03'));
    expect(tags()).toEqual(['2026-12-02', '2026-12-04']);
    expect(field()).toHaveAttribute('aria-expanded', 'false');
    field().focus();
    await user.keyboard('{Backspace}');
    expect(tags()).toEqual(['2026-12-02']);
    expect(onchange).toHaveBeenCalledTimes(2);
  });

  it('M2: a press on a remove button keeps the focus in the input', async () => {
    render(DatePicker, { props: { ...named, value: dates('2026-12-02', '2026-12-03') } });
    const user = await open();
    await user.click(button('Remove 2026-12-02'));
    expect(field()).toHaveFocus();
    expect(dialog()).toBeVisible();
  });

  it('M2: Backspace with typed text edits the text; with nothing chosen it does nothing; read-only keeps the values', async () => {
    const onchange = vi.fn();
    const view = render(DatePicker, { props: { ...named, value: dates('2026-12-02'), onchange } });
    const user = await open();
    await user.type(field(), '20');
    await user.keyboard('{Backspace}');
    expect(field()).toHaveValue('2');
    expect(tags()).toEqual(['2026-12-02']);
    await view.rerender({ value: [] });
    await user.clear(field());
    await user.keyboard('{Backspace}');
    expect(onchange).not.toHaveBeenCalled();
    await view.rerender({ value: dates('2026-12-02'), inputReadOnly: true });
    await fireEvent.keyDown(field(), { key: 'Backspace' });
    expect(tags()).toEqual(['2026-12-02']);
  });

  it('M2: with inputReadOnly the remove button of a tag and the clear button work', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, value: dates('2026-12-02', '2026-12-04', '2026-12-08'), inputReadOnly: true, onchange } });
    const user = userEvent.setup();
    await user.click(button('Remove 2026-12-04'));
    expect(tags()).toEqual(['2026-12-02', '2026-12-08']);
    await user.click(button('Clear'));
    expect(tags()).toEqual([]);
    expect(onchange.mock.lastCall![0]).toEqual([]);
  });

  it('M1: a disabled field has no remove buttons', () => {
    render(DatePicker, { props: { ...named, value: dates('2026-12-02'), disabled: true } });
    expect(queryButton('Remove 2026-12-02')).toBeNull();
  });

  it('M4: Enter adds a typed date and keeps the panel open; a date already there is kept once', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, value: dates('2026-12-24'), onchange } });
    const user = await open();
    await user.type(field(), '2026-12-02{Enter}');
    expect(tags()).toEqual(['2026-12-02', '2026-12-24']);
    expect(field()).toHaveValue('');
    expect(dialog()).toBeVisible();
    await user.type(field(), '2026-12-24{Enter}');
    expect(tags()).toEqual(['2026-12-02', '2026-12-24']);
    expect(onchange).toHaveBeenCalledTimes(1);
  });

  it('M4: Tab and leaving the field add a typed date', async () => {
    render(DatePicker, { props: { ...named, value: dates('2026-12-24') } });
    await open();
    await fireEvent.input(field(), { target: { value: '2026-12-02' } });
    await fireEvent.keyDown(field(), { key: 'Tab' });
    expect(tags()).toEqual(['2026-12-02', '2026-12-24']);
    await fireEvent.input(field(), { target: { value: '2026-12-03' } });
    field().blur();
    await waitFor(() => expect(tags()).toEqual(['2026-12-02', '2026-12-03', '2026-12-24']));
  });

  it('M3: needConfirm: the tags show what waits, the remove button takes it back, OK takes all', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: true, onchange, onok } });
    const user = await open();
    await user.click(cell('December 24, 2026'));
    await user.click(cell('December 8, 2026'));
    await user.click(button('Remove 2026-12-24'));
    expect(tags()).toEqual(['2026-12-08']);
    expect(onchange).not.toHaveBeenCalled();
    await user.click(button('OK'));
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-08']);
    expect(days(onok.mock.calls[0][0])).toEqual(['2026-12-08']);
    expect(field()).toHaveAttribute('aria-expanded', 'false');
  });

  it('M3: needConfirm: OK is off before a change and on after the last tag was removed', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: true, value: dates('2026-12-02'), onchange } });
    const user = await open();
    expect(button('OK')).toBeDisabled();
    await user.click(cell('December 2, 2026'));
    expect(tags()).toEqual([]);
    expect(button('OK')).toBeEnabled();
    await user.click(button('OK'));
    expect(onchange.mock.calls[0][0]).toEqual([]);
  });

  it('M3: needConfirm: Enter adds a typed date and confirms', async () => {
    const onok = vi.fn();
    render(DatePicker, { props: { ...named, needConfirm: true, value: dates('2026-12-24'), onok } });
    const user = await open();
    await user.type(field(), '2026-12-02{Enter}');
    expect(days(onok.mock.calls[0][0])).toEqual(['2026-12-02', '2026-12-24']);
  });

  it('F5: the clear button empties the values', async () => {
    const onchange = vi.fn();
    render(DatePicker, { props: { ...named, value: dates('2026-12-02', '2026-12-03'), onchange } });
    await userEvent.setup().click(button('Clear'));
    expect(tags()).toEqual([]);
    expect(onchange.mock.calls).toEqual([[[], []]]);
  });

  it('Today and a preset add a date and leave the panel open', async () => {
    render(DatePicker, { props: { ...named, value: dates('2026-12-24'), presets: [{ label: 'New Year', value: date('2027-01-01') }] } });
    const user = await open();
    await user.click(button('Today'));
    await user.click(button('Today'));
    await user.click(button('New Year'));
    expect(tags()).toEqual(['2026-12-01', '2026-12-24', '2027-01-01']);
    expect(dialog()).toBeVisible();
    expect(dialog()!.querySelector('.ads-picker-grid')).toHaveAccessibleName('January 2027');
  });

  it('M4: showTime is ignored', async () => {
    render(DatePicker, { props: { ...named, showTime: true, value: dates('2026-12-24') } });
    await open();
    expect(dialog()!.querySelector('.ads-picker-time')).toBeNull();
    expect(tags()).toEqual(['2026-12-24']);
  });

  it('M2: maxTagCount as a number collapses the rest', () => {
    render(DatePicker, { props: { ...named, maxTagCount: 1, value: dates('2026-12-02', '2026-12-03', '2026-12-04') } });
    expect(tags()).toEqual(['2026-12-02']);
    expect(root().querySelector('[data-ads-rest]')).toHaveTextContent('+ 2 ...');
  });

  it('M2: maxTagPlaceholder as a text; responsive makes one row', () => {
    const view = render(DatePicker, { props: { ...named, maxTagCount: 1, maxTagPlaceholder: 'more', value: dates('2026-12-02', '2026-12-03') } });
    expect(root().querySelector('[data-ads-rest]')).toHaveTextContent('more');
    view.unmount();
    render(DatePicker, { props: { ...named, maxTagCount: 'responsive', value: dates('2026-12-02') } });
    expect(root().querySelector('.ads-picker-values')).toHaveClass('ads-picker-values-responsive');
  });

  it('tagRender draws a tag and removes it; maxTagPlaceholder gets the omitted dates', async () => {
    const onchange = vi.fn();
    const { container } = render(DatePickerTagsHarness, { props: { value: dates('2026-12-02', '2026-12-03', '2026-12-04'), onchange } });
    const own = () => Array.from(container.querySelectorAll<HTMLButtonElement>('button.own'));
    expect(own().map((item) => item.textContent?.trim())).toEqual(['2026-12-02 2026', '2026-12-03 2026']);
    expect(container.querySelector('[data-ads-rest] b')).toHaveTextContent('4');
    await userEvent.setup().click(own()[0]);
    await tick();
    expect(days(onchange.mock.calls[0][0])).toEqual(['2026-12-03', '2026-12-04']);
  });

  it.each([['large'], ['small']] as const)('the field, which gives the tags their height, has size %s', (size) => {
    render(DatePicker, { props: { ...named, size } });
    expect(root()).toHaveClass(`ads-picker-${size}`, 'ads-picker-multiple');
  });

  it('A6: axe finds nothing in a field with tags, closed and open', async () => {
    const { container } = render(DatePicker, { props: { ...named, value: dates('2026-12-02', '2026-12-03') } });
    const options = { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } };
    expect((await axe.run(container, options)).violations).toEqual([]);
    await open();
    expect((await axe.run(document.body, options)).violations).toEqual([]);
  });
});

describe('OK takes a typed date (specs/date-picker.md, F2, M3)', () => {
  it('with needConfirm a typed date can be confirmed with OK', async () => {
    const onchange = vi.fn();
    const onok = vi.fn();
    render(DatePicker, { props: { ...named, value: dates('2026-12-02'), needConfirm: true, onchange, onok } });
    const user = await open();
    await user.type(field(), '2026-12-20');
    expect(button('OK')).toBeEnabled();
    await user.click(button('OK'));
    expect(days(onchange.mock.lastCall?.[0])).toEqual(['2026-12-02', '2026-12-20']);
    expect(days(onok.mock.lastCall?.[0])).toEqual(['2026-12-02', '2026-12-20']);
  });

  it('OK stays off for a text that is not a date', async () => {
    render(DatePicker, { props: { ...named, needConfirm: true } });
    const user = await open();
    await user.type(field(), '2026-12');
    expect(button('OK')).toBeDisabled();
  });
});
