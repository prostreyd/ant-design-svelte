import { fireEvent, render } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import CheckableTag from '../src/lib/Tag/CheckableTag.svelte';
import CheckableTagGroup from '../src/lib/Tag/CheckableTagGroup.svelte';
import { CheckableTag as ExportedTag, CheckableTagGroup as ExportedGroup } from '../src/lib/index';
import CheckableTagHarness from './fixtures/CheckableTagHarness.svelte';

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const text = (value: string) => raw(`<span>${value}</span>`);
const buttons = () => [...document.querySelectorAll('button')] as HTMLButtonElement[];
const pressed = () => buttons().map((button) => button.getAttribute('aria-pressed'));

const AXE_OPTIONS = {
  runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
  rules: { 'color-contrast': { enabled: false } }
};

describe('CheckableTag: C1 a toggle button', () => {
  it('C1: a button of type button, not pressed by default', () => {
    render(CheckableTag, { props: { children: text('Movies') } });
    const [button] = buttons();
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveAccessibleName('Movies');
    expect(button).toHaveClass('ads-tag-checkable');
    expect(button).not.toHaveClass('ads-tag-checkable-checked');
  });

  it('C1: it is exported from the library', () => {
    expect(ExportedTag).toBe(CheckableTag);
    expect(ExportedGroup).toBe(CheckableTagGroup);
  });

  it('C1: checked shows as pressed and with the checked class', () => {
    render(CheckableTag, { props: { checked: true, children: text('Movies') } });
    expect(buttons()[0]).toHaveAttribute('aria-pressed', 'true');
    expect(buttons()[0]).toHaveClass('ads-tag-checkable-checked');
  });

  it('C1: a press toggles it and calls onchange once with the new state', async () => {
    const onchange = vi.fn();
    render(CheckableTag, { props: { onchange, children: text('Movies') } });
    await userEvent.click(buttons()[0]);
    expect(onchange).toHaveBeenLastCalledWith(true);
    expect(buttons()[0]).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(buttons()[0]);
    expect(onchange).toHaveBeenLastCalledWith(false);
    expect(onchange).toHaveBeenCalledTimes(2);
  });

  it('C1: Tab reaches it, Enter and Space toggle', async () => {
    const onchange = vi.fn();
    render(CheckableTag, { props: { onchange, children: text('Movies') } });
    await userEvent.tab();
    expect(buttons()[0]).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onchange.mock.calls).toEqual([[true], [false]]);
  });

  it('C1: bind:checked follows both ways', async () => {
    render(CheckableTagHarness, { props: { mode: 'single' } });
    const [tag, outside] = buttons();
    await userEvent.click(tag);
    expect(document.querySelector('output')).toHaveTextContent('true');
    await userEvent.click(outside);
    expect(tag).toHaveAttribute('aria-pressed', 'false');
  });

  it('C1: an onclick that calls preventDefault keeps the state', async () => {
    const onchange = vi.fn();
    render(CheckableTag, { props: { onchange, onclick: (event: MouseEvent) => event.preventDefault(), children: text('x') } });
    await userEvent.click(buttons()[0]);
    expect(onchange).not.toHaveBeenCalled();
    expect(buttons()[0]).toHaveAttribute('aria-pressed', 'false');
  });

  it('C1: class, style and other attributes reach the button', () => {
    render(CheckableTag, { props: { class: 'mine', style: 'margin: 1px', title: 'hint', children: text('x') } });
    expect(buttons()[0]).toHaveClass('ads-tag-checkable', 'mine');
    expect(buttons()[0].style.margin).toBe('1px');
    expect(buttons()[0]).toHaveAttribute('title', 'hint');
  });
});

describe('CheckableTag: C2 disabled and icon', () => {
  it('C2: disabled does not toggle', async () => {
    const onchange = vi.fn();
    render(CheckableTag, { props: { disabled: true, onchange, children: text('x') } });
    expect(buttons()[0]).toBeDisabled();
    await userEvent.click(buttons()[0]);
    expect(onchange).not.toHaveBeenCalled();
  });

  it('C2: the icon comes before the text', () => {
    render(CheckableTag, { props: { icon: raw('<svg data-icon></svg>'), children: text('Twitter') } });
    const children = [...buttons()[0].children].map((child) => child.className.split(' ')[0]);
    expect(children).toEqual(['ads-tag-checkable-icon', 'ads-tag-checkable-content']);
  });
});

describe('CheckableTagGroup: G1', () => {
  it('G1: a group with one toggle button per option; a string or a number is value and label', () => {
    render(CheckableTagGroup, { props: { options: ['Movies', 2, { value: 'm', label: 'Music' }], 'aria-label': 'Categories' } as never });
    const group = document.querySelector('[role="group"]')!;
    expect(group).toHaveAccessibleName('Categories');
    expect(buttons().map((button) => button.textContent!.trim())).toEqual(['Movies', '2', 'Music']);
    expect(pressed()).toEqual(['false', 'false', 'false']);
  });

  it('G1: a snippet label is drawn', () => {
    render(CheckableTagGroup, { props: { options: [{ value: 'a', label: raw('<b>Bold</b>') }] } });
    expect(buttons()[0].querySelector('b')).toHaveTextContent('Bold');
  });

  it('G1: one value: a press checks one and unchecks the other; a second press gives null', async () => {
    const onchange = vi.fn();
    render(CheckableTagGroup, { props: { options: ['a', 'b'], value: 'a', onchange } });
    expect(pressed()).toEqual(['true', 'false']);
    await userEvent.click(buttons()[1]);
    expect(onchange).toHaveBeenLastCalledWith('b');
    expect(pressed()).toEqual(['false', 'true']);
    await userEvent.click(buttons()[1]);
    expect(onchange).toHaveBeenLastCalledWith(null);
    expect(pressed()).toEqual(['false', 'false']);
  });

  it('G1: multiple: an array in the order of the options, whatever the order of the presses', async () => {
    const onchange = vi.fn();
    render(CheckableTagGroup, { props: { options: ['a', 'b', 'c'], multiple: true, value: [], onchange } });
    await userEvent.click(buttons()[2]);
    await userEvent.click(buttons()[0]);
    expect(onchange).toHaveBeenLastCalledWith(['a', 'c']);
    await userEvent.click(buttons()[2]);
    expect(onchange).toHaveBeenLastCalledWith(['a']);
    expect(onchange).toHaveBeenCalledTimes(3);
  });

  it('G1: a single value given to a multiple group counts as checked', () => {
    render(CheckableTagGroup, { props: { options: ['a', 'b'], multiple: true, value: 'b' } });
    expect(pressed()).toEqual(['false', 'true']);
  });

  it('G1: bind:value follows both ways, single and multiple', async () => {
    render(CheckableTagHarness, { props: { mode: 'group' } });
    const tags = buttons().filter((button) => button.classList.contains('ads-tag-checkable'));
    await userEvent.click(tags[1]);
    expect(document.querySelector('output')).toHaveTextContent('["b"]');
    await userEvent.click(document.querySelector('[data-reset]')!);
    expect(tags.map((button) => button.getAttribute('aria-pressed'))).toEqual(['false', 'false']);
  });

  // The app does not take the change, or puts the old value back in `onchange`: the group draws what the app holds.
  for (const mode of ['refuse', 'restore'] as const) {
    const held = () => JSON.parse(document.querySelector('output')!.textContent!);
    const shown = () => buttons().filter((button) => button.getAttribute('aria-pressed') === 'true').map((button) => button.textContent!.trim());
    const drawn = () => [...document.querySelectorAll('.ads-tag-checkable-checked')].map((button) => button.textContent!.trim());

    it(`G1: one value, at least one choice (${mode}): the refused press leaves the checked tag checked`, async () => {
      render(CheckableTagHarness, { props: { mode, start: 'a', accepts: (next: unknown) => next !== null } });
      for (let i = 0; i < 2; i++) {
        await userEvent.click(buttons()[0]);
        expect([held(), shown(), drawn()]).toEqual(['a', ['a'], ['a']]);
      }
      if (mode === 'restore') return;
      // The next press that the app takes still works, and so does the refusal after it.
      await userEvent.click(buttons()[1]);
      expect([held(), shown(), drawn()]).toEqual(['b', ['b'], ['b']]);
      await userEvent.click(buttons()[1]);
      expect([held(), shown(), drawn()]).toEqual(['b', ['b'], ['b']]);
    });

    it(`G1: multiple, two at most (${mode}): the refused third tag stays unchecked`, async () => {
      render(CheckableTagHarness, {
        props: { mode, multiple: true, start: ['a', 'b'], accepts: (next: unknown) => (next as string[]).length <= 2 }
      });
      for (let i = 0; i < 2; i++) {
        await userEvent.click(buttons()[2]);
        expect([held(), shown(), drawn()]).toEqual([['a', 'b'], ['a', 'b'], ['a', 'b']]);
      }
      await userEvent.click(buttons()[0]);
      expect([held(), shown(), drawn()]).toEqual([['b'], ['b'], ['b']]);
      await userEvent.click(buttons()[2]);
      expect([held(), shown(), drawn()]).toEqual([['b', 'c'], ['b', 'c'], ['b', 'c']]);
    });
  }

  it('G1: a repeated option is drawn twice, and its value is in the value once', async () => {
    const onchange = vi.fn();
    render(CheckableTagGroup, { props: { options: ['a', 'b', 'a', 'a', 1, '1', 1, '1'], multiple: true, value: [], onchange } });
    expect(buttons().map((button) => button.textContent!.trim())).toEqual(['a', 'b', 'a', 'a', '1', '1', '1', '1']);
    await userEvent.click(buttons()[2]);
    expect(onchange).toHaveBeenLastCalledWith(['a']);
    expect(pressed()).toEqual(['true', 'false', 'true', 'true', 'false', 'false', 'false', 'false']);
    await userEvent.click(buttons()[1]);
    expect(onchange).toHaveBeenLastCalledWith(['a', 'b']);
    await userEvent.click(buttons()[0]);
    expect(onchange).toHaveBeenLastCalledWith(['b']);
    expect(pressed()).toEqual(['false', 'true', 'false', 'false', 'false', 'false', 'false', 'false']);
  });

  it('G1: new options keep the tags of the values that stay, with the focus, also beside a repeated one', async () => {
    const { rerender } = render(CheckableTagGroup, { props: { options: ['a', 'b', 'c'] } });
    const c = buttons()[2];
    c.focus();
    await rerender({ options: ['b', 'b', 'c'] });
    expect(buttons().map((button) => button.textContent!.trim())).toEqual(['b', 'b', 'c']);
    expect(buttons()[2]).toBe(c);
    expect(c).toHaveFocus();
  });

  it('G1: multiple keeps a checked value that the options do not show now, after the known ones, once', async () => {
    const onchange = vi.fn();
    const options = ['news', 'sport', 'music'];
    // The search of the app leaves one option; the app holds `news`, checked before.
    const { rerender } = render(CheckableTagGroup, { props: { options: ['sport'], multiple: true, value: ['news'], onchange } });
    await userEvent.click(buttons()[0]);
    expect(onchange).toHaveBeenLastCalledWith(['sport', 'news']);
    await userEvent.click(buttons()[0]);
    expect(onchange).toHaveBeenLastCalledWith(['news']);
    // The search is cleared.
    await rerender({ options, value: ['sport', 'news'] });
    expect(pressed()).toEqual(['true', 'true', 'false']);
    await userEvent.click(buttons()[2]);
    expect(onchange).toHaveBeenLastCalledWith(['news', 'sport', 'music']);
    // Two unknown values, one of them twice: the order they had, each once.
    await rerender({ value: ['z', 'music', 'y', 'z'] });
    await userEvent.click(buttons()[0]);
    expect(onchange).toHaveBeenLastCalledWith(['news', 'music', 'z', 'y']);
  });

  it('G1: one value: a press replaces a value that the options do not show', async () => {
    const onchange = vi.fn();
    render(CheckableTagGroup, { props: { options: ['a', 'b'], value: 'gone', onchange } });
    expect(pressed()).toEqual(['false', 'false']);
    await userEvent.click(buttons()[1]);
    expect(onchange).toHaveBeenLastCalledWith('b');
  });

  it('G1: disabled on the group or on an item stops the presses', async () => {
    const onchange = vi.fn();
    render(CheckableTagGroup, { props: { options: ['a', { value: 'b', disabled: true }], onchange } });
    expect(buttons()[1]).toBeDisabled();
    await fireEvent.click(buttons()[1]);
    expect(onchange).not.toHaveBeenCalled();
    document.body.innerHTML = '';
    render(CheckableTagGroup, { props: { options: ['a', 'b'], disabled: true } });
    expect(buttons().every((button) => button.disabled)).toBe(true);
  });

  it('G1: classNames, styles and the class and style of an item', () => {
    render(CheckableTagGroup, {
      props: {
        options: [{ value: 'a', class: 'one', style: 'color: red' }],
        class: 'mine',
        classNames: { root: 'r', item: 'i' },
        styles: { root: { padding: '2px' }, item: { margin: '1px' } }
      }
    });
    const group = document.querySelector('[role="group"]') as HTMLElement;
    expect(group).toHaveClass('ads-tag-checkable-group', 'mine', 'r');
    expect(group.style.padding).toBe('2px');
    expect(buttons()[0]).toHaveClass('ads-tag-checkable-group-item', 'i', 'one');
    expect(buttons()[0].style.margin).toBe('1px');
    expect(buttons()[0].style.color).toBe('red');
  });
});

describe('CheckableTag: accessibility', () => {
  it('G1: a required group says so in its description, since ARIA has no required group', async () => {
    const options = ['a', 'b'];
    const { container, rerender } = render(CheckableTagGroup, { props: { options, 'aria-label': 'Topics', 'aria-required': 'true' } });
    const group = container.querySelector('[role="group"]')!;
    expect(group).toHaveAccessibleName('Topics');
    expect(group).not.toHaveAttribute('aria-required');
    expect(group).toHaveAccessibleDescription('required');
    expect((await axe.run(container, AXE_OPTIONS)).violations).toEqual([]);

    const hint = document.createElement('p');
    hint.id = 'hint';
    hint.textContent = 'Pick one.';
    container.append(hint);
    await rerender({ 'aria-required': true, 'aria-describedby': 'hint' });
    expect(group).toHaveAccessibleDescription('required Pick one.');
    await rerender({ 'aria-required': 'false' });
    expect(group).toHaveAccessibleDescription('Pick one.');
    await rerender({ 'aria-required': undefined, 'aria-describedby': undefined });
    expect(group).not.toHaveAttribute('aria-describedby');
  });

  it('A1: axe finds nothing in a tag, a checked tag, a disabled one and a group', async () => {
    const view = render(CheckableTagHarness, { props: { mode: 'all' } });
    const result = await axe.run(view.container, AXE_OPTIONS);
    expect(result.violations).toEqual([]);
  });
});
