// The keyboard of the Tree (specs/tree.md, K1 to K12 and A8), by the tree view pattern of WAI-ARIA.
import { fireEvent, render } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Tree from '../src/lib/Tree/Tree.svelte';
import { everything, focused, focusRow, food, names, press, row, rows, text } from './treeHelpers';

afterEach(() => {
  vi.useRealTimers();
});

const show = async (props: Record<string, unknown> = {}) => {
  const view = render(Tree, { props: { 'aria-label': 'Food', treeData: food(), ...props } });
  await tick();
  return view;
};

const open = (props: Record<string, unknown> = {}) => show({ expandedKeys: everything, ...props });
const selected = () =>
  rows()
    .filter((item) => item.getAttribute('aria-selected') === 'true')
    .map((item) => item.querySelector('.ads-tree-title')!.textContent!.trim());

describe('moving', () => {
  it('K1: Down and Up go to the next and the previous node, without wrapping', async () => {
    await show();
    await focusRow('fruit');
    expect(await press('ArrowDown')).toBe(true);
    expect(focused()).toBe('grain');
    await press('ArrowDown');
    await press('ArrowDown');
    expect(focused()).toBe('herb');
    await press('ArrowUp');
    await press('ArrowUp');
    await press('ArrowUp');
    expect(focused()).toBe('fruit');
  });

  it('K2: Right opens, then goes to the first child; on a leaf it does nothing', async () => {
    const onexpand = vi.fn();
    await show({ onexpand });
    await focusRow('fruit');
    await press('ArrowRight');
    expect(names()).toContain('apple');
    expect(focused()).toBe('fruit');
    await press('ArrowRight');
    expect(focused()).toBe('apple');
    expect(await press('ArrowRight')).toBe(true);
    expect(focused()).toBe('apple');
    expect(onexpand).toHaveBeenCalledTimes(1);
  });

  it('K2: Right on an open node whose children are not there yet stays', async () => {
    await show({ treeData: [{ key: 'p', title: 'p' }], loadData: () => new Promise(() => {}), expandedKeys: ['p'] });
    await focusRow('p');
    await press('ArrowRight');
    expect(focused()).toBe('p');
  });

  it('K3: Left closes, else goes to the parent; on a closed root nothing', async () => {
    await open();
    await focusRow('lemon');
    await press('ArrowLeft');
    expect(focused()).toBe('citrus');
    await press('ArrowLeft');
    expect(names()).not.toContain('lemon');
    expect(focused()).toBe('citrus');
    await press('ArrowLeft');
    expect(focused()).toBe('fruit');
    await focusRow('herb');
    await press('ArrowLeft');
    expect(focused()).toBe('herb');
  });

  it('K2, K3: right to left, Left opens and Right closes', async () => {
    await show({ styles: { item: { direction: 'rtl' } } });
    await focusRow('fruit');
    await press('ArrowLeft');
    expect(names()).toContain('apple');
    await press('ArrowRight');
    expect(names()).not.toContain('apple');
  });

  it('K4: Home and End', async () => {
    await open();
    await focusRow('citrus');
    await press('End');
    expect(focused()).toBe('herb');
    await press('Home');
    expect(focused()).toBe('fruit');
  });

  it('K5: PageDown and PageUp go ten rows without a height', async () => {
    await show({ treeData: Array.from({ length: 30 }, (_, index) => ({ key: index, title: `n${index}` })) });
    await focusRow('n0');
    await press('PageDown');
    expect(focused()).toBe('n10');
    await press('PageDown');
    await press('PageDown');
    expect(focused()).toBe('n29');
    await press('PageUp');
    expect(focused()).toBe('n19');
  });

  it('K5: and one view of rows with a height', async () => {
    await show({ height: 140, virtual: false, treeData: Array.from({ length: 30 }, (_, index) => ({ key: index, title: `n${index}` })) });
    await focusRow('n0');
    await press('PageDown');
    expect(focused()).toBe('n5');
    await press('PageUp');
    expect(focused()).toBe('n0');
  });

  it('K8: * opens all the siblings, once', async () => {
    const onexpand = vi.fn();
    await show({
      onexpand,
      treeData: [
        { key: 'a', title: 'a', children: [{ key: 'a1', title: 'a1' }] },
        { key: 'b', title: 'b', children: [{ key: 'b1', title: 'b1' }] },
        { key: 'c', title: 'c' }
      ]
    });
    await focusRow('a');
    await press('*');
    expect(names()).toEqual(['a', 'a1', 'b', 'b1', 'c']);
    expect(onexpand).toHaveBeenCalledTimes(1);
    expect(onexpand).toHaveBeenCalledWith(['a', 'b'], expect.objectContaining({ expanded: true }));
    await press('*');
    expect(onexpand).toHaveBeenCalledTimes(1);
    await focusRow('a1');
    await press('*');
    expect(onexpand).toHaveBeenCalledTimes(1);
  });

  it('K9: characters go to the next node whose title starts with them', async () => {
    vi.useFakeTimers();
    await open();
    await focusRow('fruit');
    await press('b');
    expect(focused()).toBe('banana');
    vi.advanceTimersByTime(600);
    await press('h');
    expect(focused()).toBe('herb');
    vi.advanceTimersByTime(600);
    await press('o');
    await press('r');
    expect(focused()).toBe('orange');
    vi.advanceTimersByTime(600);
    await press('z');
    expect(focused()).toBe('orange');
  });

  it('K9: a title that is a number or a snippet is found by what it shows', async () => {
    await show({
      treeData: [
        { key: 'a', title: 'start' },
        { key: 'n', title: 42 },
        { key: 's', title: text(() => 'zebra') }
      ]
    });
    await focusRow('start');
    await press('4');
    expect(focused()).toBe('42');
    await new Promise((done) => setTimeout(done, 520));
    await press('z');
    expect(focused()).toBe('zebra');
  });

  it('K9: a snippet title of a node that is not drawn has no text', async () => {
    const treeData = Array.from({ length: 200 }, (_, index) => ({ key: index, title: index === 150 ? text(() => 'zebra') : `n${index}` }));
    await show({ treeData, height: 200 });
    await focusRow('n0');
    await press('z');
    expect(focused()).toBe('n0');
  });

  it('keys with Ctrl or Cmd are not typed, and a composition is left alone', async () => {
    await open();
    await focusRow('fruit');
    expect(await press('b', { ctrlKey: true })).toBe(false);
    expect(await press('b', { metaKey: true })).toBe(false);
    expect(await press('b', { isComposing: true })).toBe(false);
    expect(await press('F5')).toBe(false);
    expect(focused()).toBe('fruit');
  });

  it('a key already handled elsewhere is left alone', async () => {
    await show();
    await focusRow('fruit');
    const event = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true });
    event.preventDefault();
    await fireEvent(row('fruit'), event);
    await tick();
    expect(focused()).toBe('fruit');
  });

  it('A8: keys pressed in a control inside a title are the control’s', async () => {
    const field = createRawSnippet(() => ({ render: () => '<input aria-label="name" />' }));
    const view = await show({ treeData: [{ key: 'a', title: field }, { key: 'b', title: 'b' }] });
    const input = view.container.querySelector('input')!;
    expect(await fireEvent.keyDown(input, { key: 'ArrowDown' })).toBe(true);
    expect(await fireEvent.keyDown(input, { key: ' ' })).toBe(true);
  });
});

describe('selecting and checking by keys', () => {
  it('K6: Enter selects and deselects', async () => {
    const onselect = vi.fn();
    await show({ onselect });
    await focusRow('herb');
    await press('Enter');
    expect(selected()).toEqual(['herb']);
    await press('Enter');
    expect(selected()).toEqual([]);
    expect(onselect).toHaveBeenCalledTimes(2);
  });

  it('K6: on a node that cannot be selected, or is disabled, Enter opens and closes', async () => {
    const onselect = vi.fn();
    await show({ onselect, selectable: false });
    await focusRow('fruit');
    await press('Enter');
    expect(names()).toContain('apple');
    await press('Enter');
    expect(names()).not.toContain('apple');
    expect(onselect).not.toHaveBeenCalled();
  });

  it('K6: also for a disabled node that has children', async () => {
    const onselect = vi.fn();
    await show({ onselect, treeData: [{ key: 'a', title: 'a', disabled: true, children: [{ key: 'b', title: 'b' }] }] });
    await focusRow('a');
    await press('Enter');
    expect(names()).toEqual(['a', 'b']);
    expect(onselect).not.toHaveBeenCalled();
  });

  it('K7: Space checks a checkable node, and selects one that has no box', async () => {
    const oncheck = vi.fn();
    const onselect = vi.fn();
    const view = await show({ checkable: true, oncheck, onselect });
    await focusRow('herb');
    expect(await press(' ')).toBe(true);
    expect(row('herb')).toHaveAttribute('aria-checked', 'true');
    expect(oncheck.mock.calls[0][1].event).toBeInstanceOf(KeyboardEvent);
    expect(onselect).not.toHaveBeenCalled();
    await view.rerender({ checkable: false });
    await press(' ');
    expect(selected()).toEqual(['herb']);
  });

  it('a disabled node and a disabled tree can be focused and opened, not changed', async () => {
    const onselect = vi.fn();
    const oncheck = vi.fn();
    await show({ disabled: true, checkable: true, onselect, oncheck });
    await focusRow('fruit');
    await press(' ');
    await press('ArrowRight');
    expect(names()).toContain('apple');
    await press('ArrowDown');
    expect(focused()).toBe('apple');
    await press('Enter');
    await press(' ');
    expect(onselect).not.toHaveBeenCalled();
    expect(oncheck).not.toHaveBeenCalled();
  });

  it('K10: with multiple, Shift+Down and Shift+Up move and toggle', async () => {
    await open({ multiple: true });
    await focusRow('apple');
    await press('ArrowDown', { shiftKey: true });
    expect(focused()).toBe('banana');
    // A disabled node is not selected.
    expect(selected()).toEqual([]);
    await press('ArrowDown', { shiftKey: true });
    expect(selected()).toEqual(['citrus']);
    await press('ArrowUp', { shiftKey: true });
    await press('ArrowUp', { shiftKey: true });
    expect(selected()).toEqual(['apple', 'citrus']);
  });

  it('K10: a node that cannot be selected is passed, and without multiple Shift only moves', async () => {
    await show({ multiple: true });
    await focusRow('fruit');
    await press('ArrowDown', { shiftKey: true });
    expect(selected()).toEqual([]);
  });

  it('K11: Shift+Space selects from the last selected node to this one', async () => {
    await open({ multiple: true });
    await focusRow('apple');
    await press('Enter');
    await focusRow('lemon');
    await press(' ', { shiftKey: true });
    expect(selected()).toEqual(['apple', 'citrus', 'lemon']);
    // A disabled node starts no range.
    await focusRow('banana');
    await press(' ', { shiftKey: true });
    expect(selected()).toEqual(['apple', 'citrus', 'lemon']);
  });

  it('K11: with nothing selected before, the range is the node; a disabled one does nothing', async () => {
    const onselect = vi.fn();
    await open({ multiple: true, onselect });
    await focusRow('herb');
    await press(' ', { shiftKey: true });
    expect(selected()).toEqual(['herb']);
    await focusRow('banana');
    await press(' ', { shiftKey: true });
    await focusRow('grain');
    await press(' ', { shiftKey: true });
    expect(onselect).toHaveBeenCalledTimes(1);
  });

  it('K12: Ctrl+A or Cmd+A selects all visible selectable nodes, or none', async () => {
    await show({ multiple: true, expandedKeys: ['fruit'] });
    await focusRow('herb');
    expect(await press('a', { ctrlKey: true })).toBe(true);
    expect(selected()).toEqual(['fruit', 'apple', 'citrus', 'herb']);
    await press('A', { metaKey: true });
    expect(selected()).toEqual([]);
  });

  it('K12: nothing to select, nothing told', async () => {
    const onselect = vi.fn();
    await show({ multiple: true, selectable: false, onselect });
    await focusRow('fruit');
    await press('a', { ctrlKey: true });
    expect(onselect).not.toHaveBeenCalled();
  });
});
