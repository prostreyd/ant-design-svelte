// Dragging, with the pointer and with keys (specs/tree.md, G1 to G7).
import { render } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Tree from '../src/lib/Tree/Tree.svelte';
import { drag, dragEvent, everything, focused, focusRow, food, mark, names, press, row, rows, stubRowBoxes, title } from './treeHelpers';
import type { TreeDataNode, TreeDropInfo } from '../src/lib/Tree/types';

beforeEach(stubRowBoxes);
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const show = async (props: Record<string, unknown> = {}) => {
  const view = render(Tree, { props: { 'aria-label': 'Food', treeData: food(), draggable: true, expandedKeys: everything, ...props } });
  await tick();
  return view;
};

/** Where the pointer is within a row of 24 px. */
const BEFORE = { clientY: 2 };
const INTO = { clientY: 12 };
const AFTER = { clientY: 22 };

const handles = () => rows().map((item) => Boolean(item.querySelector('.ads-tree-draggable-icon svg, .ads-tree-draggable-icon [data-mark]')));
const places = () => rows().filter((item) => item.getAttribute('draggable') === 'true').map((item) => item.querySelector('.ads-tree-title')!.textContent!.trim());
const dropClass = (name: string) => [...row(name).classList].find((name) => name.startsWith('ads-tree-node-drop'));

describe('which nodes can be dragged', () => {
  it('G1: draggable: every node but the disabled one, each with a handle', async () => {
    await show();
    expect(places()).not.toContain('banana');
    expect(places()).toContain('apple');
    expect(handles().filter(Boolean)).toHaveLength(7);
    expect(row('banana').querySelector('.ads-tree-draggable-icon')).not.toBeNull();
  });

  it('G1: not draggable, or a disabled tree: none, and no handle', async () => {
    const view = await show({ draggable: false });
    expect(places()).toEqual([]);
    expect(view.container.querySelector('.ads-tree-draggable-icon')).toBeNull();
    await view.rerender({ draggable: true, disabled: true });
    expect(places()).toEqual([]);
  });

  it('G1: a function says which', async () => {
    await show({ draggable: (node: TreeDataNode) => node.key === 'herb' });
    expect(places()).toEqual(['herb']);
  });

  it('G1: { nodeDraggable, icon }', async () => {
    const view = await show({ draggable: { nodeDraggable: (node: TreeDataNode) => node.key !== 'herb', icon: mark('grip') } });
    expect(places()).not.toContain('herb');
    expect(row('apple').querySelector('[data-mark="grip"]')).not.toBeNull();
    await view.rerender({ draggable: { icon: false } });
    expect(view.container.querySelector('.ads-tree-draggable-icon')).toBeNull();
    expect(places()).toContain('herb');
  });
});

describe('with the pointer', () => {
  it('G2: before, into and after, marked on the row; G5: the data is not moved', async () => {
    const ondrop = vi.fn();
    await show({ ondrop });
    await drag('dragstart', 'herb');
    expect(row('herb')).toHaveClass('ads-tree-node-dragging');
    for (const [place, mark] of [
      [BEFORE, 'ads-tree-node-drop-before'],
      [INTO, 'ads-tree-node-drop-into'],
      [AFTER, 'ads-tree-node-drop-after']
    ] as const) {
      const over = await drag('dragover', 'apple', place);
      expect(over.defaultPrevented).toBe(true);
      expect(dropClass('apple')).toBe(mark);
    }
    await drag('drop', 'apple', AFTER);
    expect(dropClass('apple')).toBeUndefined();
    expect(row('herb')).not.toHaveClass('ads-tree-node-dragging');
    expect(ondrop).toHaveBeenCalledWith({
      node: expect.objectContaining({ key: 'apple' }),
      dragNode: expect.objectContaining({ key: 'herb' }),
      dragNodesKeys: ['herb'],
      dropPosition: 1,
      dropToGap: true,
      event: expect.any(MouseEvent)
    });
    expect(names().at(-1)).toBe('herb');
  });

  it('G2: into a node: dropToGap false and dropPosition its place', async () => {
    const ondrop = vi.fn();
    await show({ ondrop });
    await drag('dragstart', 'fruit');
    await drag('dragover', 'herb', INTO);
    await drag('drop', 'herb', INTO);
    expect(ondrop.mock.calls[0][0]).toMatchObject({
      dropPosition: 2,
      dropToGap: false,
      dragNodesKeys: ['fruit', 'apple', 'banana', 'citrus', 'lemon', 'orange']
    });
  });

  it('G2: after an open node with children is into it', async () => {
    await show();
    await drag('dragstart', 'herb');
    await drag('dragover', 'citrus', AFTER);
    expect(dropClass('citrus')).toBe('ads-tree-node-drop-into');
  });

  it('G2: allowDrop can refuse a place', async () => {
    const ondrop = vi.fn();
    const allowDrop = vi.fn(({ dropPosition }: { dropPosition: number }) => dropPosition !== 0);
    await show({ ondrop, allowDrop });
    await drag('dragstart', 'herb');
    await drag('dragover', 'apple', BEFORE);
    const refused = await drag('dragover', 'apple', INTO);
    expect(refused.defaultPrevented).toBe(false);
    expect(dropClass('apple')).toBeUndefined();
    await drag('drop', 'apple', INTO);
    expect(ondrop).not.toHaveBeenCalled();
    expect(allowDrop).toHaveBeenCalledWith({
      dragNode: expect.objectContaining({ key: 'herb' }),
      dropNode: expect.objectContaining({ key: 'apple' }),
      dropPosition: 0
    });
  });

  it('G5: a node dropped into a leaf or a closed node stays in sight: the receiver opens', async () => {
    const onexpand = vi.fn();
    const data: TreeDataNode[] = [
      { key: 'box', title: 'box' },
      { key: 'shut', title: 'shut', children: [{ key: 'old', title: 'old' }] },
      { key: 'pen', title: 'pen' },
      { key: 'ink', title: 'ink' }
    ];
    const [box, shut, pen, ink] = data;
    // No `expandedKeys` here: a `rerender` of the testing library sets a passed prop back to its first value.
    const view = await show({ treeData: data, expandedKeys: undefined, onexpand });
    await drag('dragstart', 'pen');
    await drag('dragover', 'box', INTO);
    await drag('drop', 'box', INTO);
    await view.rerender({ treeData: [{ ...box, children: [pen] }, shut, ink] });
    expect(names()).toEqual(['box', 'pen', 'shut', 'ink']);
    expect(onexpand).toHaveBeenLastCalledWith(['box'], expect.objectContaining({ expanded: true, node: expect.objectContaining({ key: 'box' }) }));
    await drag('dragstart', 'ink');
    await drag('dragover', 'shut', INTO);
    await drag('drop', 'shut', INTO);
    await view.rerender({ treeData: [{ ...box, children: [pen] }, { ...shut, children: [ink, ...shut.children!] }] });
    expect(names()).toEqual(['box', 'pen', 'shut', 'ink', 'old']);
    expect(onexpand).toHaveBeenCalledTimes(2);
  });

  it('G5: an open receiver, one that is never a parent and a drop beside a node open nothing', async () => {
    const onexpand = vi.fn();
    await show({
      treeData: [
        { key: 'a', title: 'a', children: [{ key: 'a1', title: 'a1' }] },
        { key: 'never', title: 'never', isLeaf: true },
        { key: 'b', title: 'b' }
      ],
      expandedKeys: ['a'],
      onexpand
    });
    for (const [name, place] of [['a', INTO], ['never', INTO], ['a1', BEFORE]] as const) {
      await drag('dragstart', 'b');
      await drag('dragover', name, place);
      await drag('drop', name, place);
    }
    expect(onexpand).not.toHaveBeenCalled();
  });

  it('G2: dragenter is cancelled over a node that may take the dragged one, and only there', async () => {
    await show();
    await drag('dragstart', 'citrus');
    expect((await drag('dragenter', 'herb')).defaultPrevented).toBe(true);
    expect((await drag('dragenter', 'lemon')).defaultPrevented).toBe(false);
  });

  it('G2: a drop that lands beside the row, on what holds it, still drops where the mark was', async () => {
    const ondrop = vi.fn();
    const view = await show({ ondrop });
    await drag('dragstart', 'herb');
    await drag('dragover', 'apple', BEFORE);
    // Firefox may send the drop to the wrapper of the row.
    const event = dragEvent('drop');
    view.container.querySelector('.ads-vlist-row')!.dispatchEvent(event);
    await tick();
    expect(event.defaultPrevented).toBe(true);
    expect(ondrop).toHaveBeenCalledWith(expect.objectContaining({ node: expect.objectContaining({ key: 'apple' }), dropPosition: -1 }));
  });

  it('G3: not on itself or inside its own subtree', async () => {
    const ondrop = vi.fn();
    await show({ ondrop });
    await drag('dragstart', 'fruit');
    for (const name of ['fruit', 'lemon']) {
      const over = await drag('dragover', name, INTO);
      expect(over.defaultPrevented).toBe(false);
      await drag('drop', name, INTO);
    }
    expect(ondrop).not.toHaveBeenCalled();
  });

  it('G4: a closed node under the pointer opens after 800 ms', async () => {
    vi.useFakeTimers();
    const onexpand = vi.fn();
    await show({ expandedKeys: [], onexpand });
    await drag('dragstart', 'herb');
    await drag('dragenter', 'fruit');
    vi.advanceTimersByTime(799);
    expect(onexpand).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    await tick();
    expect(names()).toContain('apple');
    expect(onexpand).toHaveBeenCalledTimes(1);
  });

  it('G4: not a leaf, an open node or the dragged one, and not after the drag ends', async () => {
    vi.useFakeTimers();
    const onexpand = vi.fn();
    await show({ expandedKeys: ['fruit'], onexpand });
    await drag('dragstart', 'citrus');
    await drag('dragenter', 'apple');
    await drag('dragenter', 'fruit');
    await drag('dragenter', 'citrus');
    vi.advanceTimersByTime(900);
    expect(onexpand).not.toHaveBeenCalled();
    await drag('dragend', 'citrus');
    await drag('dragstart', 'herb');
    await drag('dragenter', 'citrus');
    await drag('dragend', 'herb');
    vi.advanceTimersByTime(900);
    expect(onexpand).not.toHaveBeenCalled();
  });

  it('G4: a node opened meanwhile is not closed again', async () => {
    vi.useFakeTimers();
    const onexpand = vi.fn();
    const view = await show({ expandedKeys: [], onexpand });
    await drag('dragstart', 'herb');
    await drag('dragenter', 'fruit');
    await view.rerender({ expandedKeys: ['fruit'] });
    vi.advanceTimersByTime(900);
    expect(onexpand).not.toHaveBeenCalled();
    expect(names()).toContain('apple');
  });

  it('the drag callbacks, with the node and the event', async () => {
    const calls: string[] = [];
    const log = (name: string) => (info: { node: { key: unknown }; expandedKeys?: unknown[] }) =>
      calls.push(`${name} ${String(info.node.key)}${info.expandedKeys ? ` ${info.expandedKeys.join()}` : ''}`);
    const view = await show({
      ondragstart: log('start'),
      ondragenter: log('enter'),
      ondragover: log('over'),
      ondragleave: log('leave'),
      ondragend: log('end')
    });
    const start = await drag('dragstart', 'herb');
    expect((start as unknown as { dataTransfer: { setData: ReturnType<typeof vi.fn> } }).dataTransfer.setData).toHaveBeenCalledWith('text/plain', '');
    await drag('dragenter', 'apple');
    await drag('dragover', 'apple', INTO);
    // Moving between the parts of one row is neither entering nor leaving it.
    const inside = dragEvent('dragenter', { relatedTarget: title('apple') });
    row('apple').dispatchEvent(inside);
    row('apple').dispatchEvent(dragEvent('dragleave', { relatedTarget: title('apple') }));
    await tick();
    await drag('dragleave', 'apple');
    expect(dropClass('apple')).toBeUndefined();
    await drag('dragend', 'herb');
    expect(calls).toEqual(['start herb', 'enter apple fruit,citrus', 'over apple', 'leave apple', 'end herb']);
    expect(view.container.querySelector('.ads-tree-node-dragging')).toBeNull();
  });

  it('leaving another row keeps the mark where the pointer is', async () => {
    await show();
    await drag('dragstart', 'herb');
    await drag('dragover', 'apple', INTO);
    await drag('dragleave', 'grain');
    expect(dropClass('apple')).toBe('ads-tree-node-drop-into');
  });

  it('what is dragged from elsewhere is not taken', async () => {
    const ondrop = vi.fn();
    const ondragenter = vi.fn();
    await show({ ondrop, ondragenter, ondragleave: ondragenter });
    await drag('dragenter', 'apple');
    const over = await drag('dragover', 'apple', INTO);
    await drag('dragleave', 'apple');
    const drop = await drag('drop', 'apple', INTO);
    expect(over.defaultPrevented).toBe(false);
    expect(drop.defaultPrevented).toBe(false);
    expect(ondrop).not.toHaveBeenCalled();
    expect(ondragenter).not.toHaveBeenCalled();
  });

  it('events with no data transfer (a synthetic drag) work', async () => {
    const ondrop = vi.fn();
    await show({ ondrop });
    const send = async (type: string, name: string) => {
      title(name).dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientY: 12 }));
      await tick();
    };
    await send('dragstart', 'herb');
    await send('dragover', 'apple');
    await send('dragover', 'apple');
    await send('drop', 'apple');
    expect(ondrop).toHaveBeenCalledTimes(1);
  });

  it('a dragged node stays in the page of a virtual tree', async () => {
    const view = await show({ treeData: Array.from({ length: 500 }, (_, index) => ({ key: index, title: `n${index}` })), height: 200 });
    await drag('dragstart', 'n2');
    const area = view.container.querySelector<HTMLElement>('.ads-vlist')!;
    Object.defineProperty(area, 'scrollTop', { configurable: true, get: () => 7000 });
    area.dispatchEvent(new Event('scroll'));
    await tick();
    expect(names()).toContain('n2');
    expect(names()).toContain('n250');
  });
});

describe('G7: with keys', () => {
  const moved = async (name: string, key: string, props: Record<string, unknown> = {}) => {
    const ondrop = vi.fn<(info: TreeDropInfo) => void>();
    const view = await show({ ondrop, ...props });
    await focusRow(name);
    const prevented = await press(key, { altKey: true });
    const info = ondrop.mock.calls[0]?.[0];
    view.unmount();
    return { prevented, info: info && [info.node.key, info.dropPosition, info.dropToGap], event: info?.event };
  };

  it('Alt+Up and Alt+Down among the siblings, Alt+Right into the one above, Alt+Left out', async () => {
    expect((await moved('citrus', 'ArrowUp')).info).toEqual(['banana', 0, true]);
    expect((await moved('apple', 'ArrowDown')).info).toEqual(['banana', 2, true]);
    expect((await moved('citrus', 'ArrowRight')).info).toEqual(['banana', 1, false]);
    const out = await moved('lemon', 'ArrowLeft');
    expect(out.info).toEqual(['citrus', 3, true]);
    expect(out.event).toBeInstanceOf(KeyboardEvent);
  });

  it('nowhere to go: nothing happens, and Alt+Left of the browser is still stopped', async () => {
    const result = await moved('herb', 'ArrowDown');
    expect(result.info).toBeUndefined();
    expect(result.prevented).toBe(true);
    expect((await moved('fruit', 'ArrowLeft')).prevented).toBe(true);
  });

  it('allowDrop is asked as with the pointer', async () => {
    const allowDrop = vi.fn(() => false);
    expect((await moved('citrus', 'ArrowUp', { allowDrop })).info).toBeUndefined();
    expect(allowDrop).toHaveBeenCalledWith(expect.objectContaining({ dropPosition: -1 }));
  });

  it('a node that cannot be dragged, another key with Alt, and Ctrl+Alt are left to the browser', async () => {
    expect((await moved('citrus', 'ArrowUp', { draggable: false })).prevented).toBe(false);
    expect((await moved('citrus', 'Enter')).prevented).toBe(false);
    const ondrop = vi.fn();
    await show({ ondrop });
    await focusRow('citrus');
    expect(await press('ArrowUp', { altKey: true, ctrlKey: true })).toBe(false);
    expect(ondrop).not.toHaveBeenCalled();
  });

  it('right to left, Alt+Left goes into and Alt+Right out', async () => {
    const result = await moved('citrus', 'ArrowLeft', { styles: { item: { direction: 'rtl' } } });
    expect(result.info).toEqual(['banana', 1, false]);
    expect((await moved('lemon', 'ArrowRight', { styles: { item: { direction: 'rtl' } } })).info).toEqual(['citrus', 3, true]);
  });

  it('a node moved into a closed one stays in sight, and keeps the focus where the application put it', async () => {
    const onexpand = vi.fn();
    const treeData = [
      { key: 'box', title: 'box', children: [{ key: 'old', title: 'old' }] },
      { key: 'pen', title: 'pen' }
    ];
    const view = render(Tree, {
      props: {
        'aria-label': 'Desk',
        treeData,
        draggable: true,
        onexpand,
        ondrop: () => {
          void view.rerender({ treeData: [{ key: 'box', title: 'box', children: [treeData[0].children![0], treeData[1]] }] });
        }
      }
    });
    await focusRow('pen');
    await press('ArrowRight', { altKey: true });
    await tick();
    await tick();
    expect(onexpand).toHaveBeenCalledWith(['box'], expect.objectContaining({ expanded: true }));
    expect(names()).toEqual(['box', 'old', 'pen']);
    expect(focused()).toBe('pen');
  });

  it('a node the application takes out of sight takes no focus', async () => {
    const view = render(Tree, {
      props: {
        'aria-label': 'Food',
        treeData: food(),
        draggable: true,
        ondrop: () => {
          void view.rerender({ treeData: [food()[1]] });
        }
      }
    });
    await focusRow('herb');
    await press('ArrowUp', { altKey: true });
    await tick();
    expect(names()).toEqual(['grain']);
  });
});
