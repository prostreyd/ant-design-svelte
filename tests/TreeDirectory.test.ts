// DirectoryTree (specs/tree.md, D1 to D4), and the double click and the right click of both trees.
import { fireEvent, render } from '@testing-library/svelte';
import { tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import DirectoryTree from '../src/lib/Tree/DirectoryTree.svelte';
import Tree from '../src/lib/Tree/Tree.svelte';
import { click, everything, focusRow, food, names, press, row, rows, switcher, text, title } from './treeHelpers';
import type { TreeNodeInfo } from '../src/lib/Tree/types';

const show = async (props: Record<string, unknown> = {}) => {
  const view = render(DirectoryTree, { props: { 'aria-label': 'Files', treeData: food(), ...props } });
  await tick();
  return view;
};

const selected = () =>
  rows()
    .filter((item) => item.getAttribute('aria-selected') === 'true')
    .map((item) => item.querySelector('.ads-tree-title')!.textContent!.trim());

const iconOf = (name: string) => row(name).querySelector('.ads-tree-icon [data-icon], .ads-tree-icon svg');
const iconName = (name: string) => row(name).querySelector('.ads-tree-icon [aria-label], .ads-tree-icon .anticon, .ads-tree-icon span')?.className ?? '';

describe('DirectoryTree', () => {
  it('D1: folder, open folder and file icons; the icon of a node replaces them', async () => {
    const view = await show();
    expect(iconOf('fruit')).not.toBeNull();
    const closed = row('fruit').querySelector('.ads-tree-icon')!.innerHTML;
    const file = row('herb').querySelector('.ads-tree-icon')!.innerHTML;
    expect(closed).not.toBe(file);
    await click(switcher('fruit'));
    expect(row('fruit').querySelector('.ads-tree-icon')!.innerHTML).not.toBe(closed);
    await view.rerender({ treeData: [{ key: 'a', title: 'a', icon: text(() => 'own') }] });
    expect(row('a').querySelector('.ads-tree-icon')).toHaveTextContent('own');
    expect(iconName('a')).not.toContain('anticon');
  });

  it('D1: an icon of the whole tree replaces them too', async () => {
    await show({ icon: text((node: TreeNodeInfo) => `mine ${node.key}`) });
    expect(row('herb').querySelector('.ads-tree-icon')).toHaveTextContent('mine herb');
  });

  it('D2: the directory look and a title that fills the row', async () => {
    const view = await show();
    expect(view.container.querySelector('.ads-tree')).toHaveClass('ads-tree-directory', 'ads-tree-block');
  });

  it('D3: by default a click on a folder selects it and opens or closes it', async () => {
    const onexpand = vi.fn();
    await show({ onexpand });
    await click(title('fruit'));
    expect(selected()).toEqual(['fruit']);
    expect(names()).toContain('apple');
    await click(title('fruit'));
    expect(selected()).toEqual([]);
    expect(names()).not.toContain('apple');
    await click(title('herb'));
    expect(onexpand).toHaveBeenCalledTimes(2);
  });

  it('D3: expandAction "doubleClick"', async () => {
    const ondoubleclick = vi.fn();
    await show({ expandAction: 'doubleClick', ondoubleclick });
    await click(title('fruit'));
    expect(names()).not.toContain('apple');
    await fireEvent.dblClick(title('fruit'));
    await tick();
    expect(names()).toContain('apple');
    expect(ondoubleclick).toHaveBeenCalledWith({ node: expect.objectContaining({ key: 'fruit' }), event: expect.any(MouseEvent) });
    await fireEvent.dblClick(switcher('fruit'));
    expect(ondoubleclick).toHaveBeenCalledTimes(1);
  });

  it('D3: expandAction false: only the switcher opens', async () => {
    await show({ expandAction: false });
    await click(title('fruit'));
    await fireEvent.dblClick(title('fruit'));
    expect(names()).not.toContain('apple');
    await click(switcher('fruit'));
    expect(names()).toContain('apple');
  });

  it('D3: a disabled folder is not opened by a click', async () => {
    await show({ treeData: [{ key: 'a', title: 'a', disabled: true, children: [{ key: 'b', title: 'b' }] }] });
    await click(title('a'));
    await fireEvent.dblClick(title('a'));
    expect(names()).toEqual(['a']);
    await show({ expandAction: 'doubleClick', treeData: [{ key: 'c', title: 'c', disabled: true, children: [{ key: 'd', title: 'd' }] }] });
    await fireEvent.dblClick(title('c'));
    expect(names()).not.toContain('d');
  });

  it('D4: with multiple, a click selects one, Ctrl or Cmd adds or removes', async () => {
    await show({ multiple: true, expandedKeys: everything, expandAction: false });
    await click(title('apple'));
    await click(title('lemon'));
    expect(selected()).toEqual(['lemon']);
    await click(title('lemon'));
    expect(selected()).toEqual(['lemon']);
    await click(title('apple'), { ctrlKey: true });
    await click(title('herb'), { metaKey: true });
    expect(selected()).toEqual(['apple', 'lemon', 'herb']);
    await click(title('apple'), { ctrlKey: true });
    expect(selected()).toEqual(['lemon', 'herb']);
  });

  it('D4: Shift selects the range of visible nodes from the last one clicked without it', async () => {
    const onexpand = vi.fn();
    await show({ multiple: true, expandedKeys: everything, onexpand });
    await click(title('apple'));
    await click(title('orange'), { shiftKey: true });
    // banana is disabled.
    expect(selected()).toEqual(['apple', 'citrus', 'lemon', 'orange']);
    await click(title('grain'), { shiftKey: true });
    // grain cannot be selected: nothing happens on it.
    expect(selected()).toEqual(['apple', 'citrus', 'lemon', 'orange']);
    await click(title('citrus'), { shiftKey: true });
    expect(selected()).toEqual(['apple', 'citrus']);
    // A modified click opens and closes nothing.
    expect(onexpand).not.toHaveBeenCalled();
  });

  it('K6: Enter does what a click does', async () => {
    await show();
    await focusRow('fruit');
    await press('Enter');
    expect(selected()).toEqual(['fruit']);
    expect(names()).toContain('apple');
  });

  it('keeps the selection, the checks, the loaded and open keys bound, and its methods', async () => {
    const view = await show({ checkable: true, loadedKeys: [], selectedKeys: ['herb'] });
    const tree = view.component as unknown as {
      scrollTo(options: Record<string, unknown>): void;
      getPath(key: string): TreeNodeInfo[];
      focus(): void;
      blur(): void;
    };
    expect(tree.getPath('lemon').map((node) => node.key)).toEqual(['fruit', 'citrus', 'lemon']);
    tree.scrollTo({ key: 'lemon', autoExpand: true });
    await tick();
    expect(names()).toContain('lemon');
    tree.focus();
    await tick();
    await tick();
    expect(document.activeElement).toBe(row('herb'));
    tree.blur();
    expect(document.activeElement).toBe(document.body);
  });
});

describe('double click and right click', () => {
  it('ondoubleclick and onrightclick are told about the node, on the title only', async () => {
    const ondoubleclick = vi.fn();
    const onrightclick = vi.fn((info: { event: MouseEvent }) => info.event.preventDefault());
    render(Tree, { props: { 'aria-label': 'Food', treeData: food(), ondoubleclick, onrightclick } });
    await fireEvent.dblClick(title('herb'));
    expect(ondoubleclick).toHaveBeenCalledTimes(1);
    expect(await fireEvent.contextMenu(title('herb'))).toBe(false);
    expect(onrightclick).toHaveBeenCalledWith({ node: expect.objectContaining({ key: 'herb' }), event: expect.any(MouseEvent) });
    expect(await fireEvent.contextMenu(row('herb'))).toBe(true);
    expect(onrightclick).toHaveBeenCalledTimes(1);
    expect(names()).toContain('herb');
  });

  it('with no onrightclick the menu of the browser is not stopped', async () => {
    render(Tree, { props: { 'aria-label': 'Food', treeData: food() } });
    expect(await fireEvent.contextMenu(title('herb'))).toBe(true);
    await fireEvent.dblClick(title('herb'));
  });
});
