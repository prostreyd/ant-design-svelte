// The Tree (specs/tree.md): data, expansion, selection, checking, loading, look and the roles.
import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Tree from '../src/lib/Tree/Tree.svelte';
import TreeHarness from './fixtures/TreeHarness.svelte';
import {
  attr,
  box,
  click,
  everything,
  focused,
  focusRow,
  food,
  mark,
  names,
  row,
  rows,
  switcher,
  text,
  title
} from './treeHelpers';
import type { TreeNodeInfo } from '../src/lib/Tree/types';

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const show = async (props: Record<string, unknown> = {}) => {
  const view = render(Tree, { props: { 'aria-label': 'Food', treeData: food(), ...props } });
  await tick();
  return view;
};

const bound = async (props: Record<string, unknown> = {}) => {
  const view = render(TreeHarness, { props: { 'aria-label': 'Food', treeData: food(), ...props } });
  await tick();
  const harness = view.component as unknown as {
    values(): Record<string, unknown>;
    set(patch: Record<string, unknown>): void;
    open(key: string): void;
    instance(): Record<string, (...args: unknown[]) => unknown>;
  };
  return {
    ...view,
    harness,
    async set(patch: Record<string, unknown>) {
      harness.set(patch);
      await tick();
    }
  };
};

const root = (container: HTMLElement) => container.querySelector<HTMLElement>('.ads-tree')!;
/** What assistive technology knows as the tree: the list of the nodes. */
const list = (container: HTMLElement) => container.querySelector<HTMLElement>('.ads-vlist')!;

describe('data', () => {
  it('treeData: the roots are drawn, closed', async () => {
    await show();
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
  });

  it('a node with no title is "---", and with no key is known by its place', async () => {
    const onexpand = vi.fn();
    await show({ treeData: [{ children: [{}] }], onexpand });
    expect(names()).toEqual(['---']);
    await click(switcher('---'));
    expect(onexpand).toHaveBeenCalledWith(['0-0'], expect.anything());
  });

  it('fieldNames: the key, the title and the children under other names', async () => {
    const onselect = vi.fn();
    await show({
      treeData: [{ id: 0, name: 'zero', kids: [{ id: 1, name: 'one' }] }],
      fieldNames: { key: 'id', title: 'name', children: 'kids' },
      defaultExpandAll: true,
      onselect
    });
    expect(names()).toEqual(['zero', 'one']);
    await click(title('one'));
    expect(onselect.mock.calls[0][0]).toEqual([1]);
  });

  it('a key used twice warns once and both nodes are drawn', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const view = await show({ treeData: [{ key: 'x', title: 'one' }, { key: 'x', title: 'two' }] });
    expect(names()).toEqual(['one', 'two']);
    await view.rerender({ treeData: [{ key: 'x', title: 'three' }, { key: 'x', title: 'four' }] });
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('keys must be unique');
  });

  it('in production nothing is checked and nothing is warned', async () => {
    vi.stubEnv('PROD', true);
    vi.stubEnv('DEV', false);
    vi.stubEnv('NODE_ENV', 'production');
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await show({ treeData: [{ key: 'x', title: 'one' }, { key: 'x', title: 'two' }] });
    expect(warn).not.toHaveBeenCalled();
    vi.unstubAllEnvs();
  });

  it('a change of the data is drawn', async () => {
    const view = await show();
    await view.rerender({ treeData: [{ key: 'new', title: 'new' }] });
    expect(names()).toEqual(['new']);
  });

  it('N3: no data draws no node, no role and no name, and takes no Tab stop', async () => {
    const view = await show({ treeData: [], multiple: true, disabled: true, 'aria-labelledby': 'x' });
    const element = root(view.container);
    expect(rows()).toHaveLength(0);
    for (const name of ['role', 'aria-label', 'aria-labelledby', 'aria-multiselectable', 'aria-disabled']) {
      expect(element).not.toHaveAttribute(name);
      expect(list(view.container)).not.toHaveAttribute(name);
    }
    expect(element.querySelector('[tabindex]')).toBeNull();
  });
});

describe('expansion', () => {
  it('E1: a click on the switcher opens and closes, and onexpand is told', async () => {
    const onexpand = vi.fn();
    await show({ onexpand });
    await click(switcher('fruit'));
    expect(names()).toEqual(['fruit', 'apple', 'banana', 'citrus', 'grain', 'herb']);
    expect(onexpand).toHaveBeenLastCalledWith(['fruit'], {
      expanded: true,
      node: expect.objectContaining({ key: 'fruit', expanded: true, level: 0, pos: '0-0', isLeaf: false })
    });
    await click(switcher('fruit'));
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
    expect(onexpand).toHaveBeenLastCalledWith([], { expanded: false, node: expect.objectContaining({ expanded: false }) });
    expect(onexpand).toHaveBeenCalledTimes(2);
  });

  it('E1: a leaf has no switcher to click', async () => {
    const onexpand = vi.fn();
    await show({ onexpand });
    await click(switcher('herb'));
    expect(onexpand).not.toHaveBeenCalled();
    expect(switcher('herb')).toHaveClass('ads-tree-switcher-leaf');
    expect(switcher('herb').childElementCount).toBe(0);
  });

  it('E2: bind:expandedKeys follows the tree and the tree follows it; unknown keys are kept', async () => {
    const view = await bound({ expandedKeys: ['gone'] });
    await click(switcher('fruit'));
    expect(view.harness.values().expandedKeys).toEqual(['gone', 'fruit']);
    await view.set({ expandedKeys: [] });
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
    await view.set({ expandedKeys: ['fruit'] });
    expect(names()).toContain('apple');
    view.harness.open('citrus');
    await tick();
    expect(names()).toContain('lemon');
  });

  it('E2: a plain value is the initial one', async () => {
    await show({ expandedKeys: ['fruit'] });
    expect(names()).toContain('apple');
    await click(switcher('fruit'));
    expect(names()).not.toContain('apple');
  });

  it('a change the application refuses is not drawn', async () => {
    await bound({ refuse: true, expandedKeys: [] });
    await click(switcher('fruit'));
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
  });

  it('E3: defaultExpandAll opens everything once, and not when expandedKeys is set', async () => {
    const view = await show({ defaultExpandAll: true });
    expect(names()).toEqual(['fruit', 'apple', 'banana', 'citrus', 'lemon', 'orange', 'grain', 'herb']);
    await click(switcher('citrus'));
    await view.rerender({ treeData: [...food(), { key: 'new', title: 'new', children: [{ key: 'inner', title: 'inner' }] }] });
    expect(names()).not.toContain('lemon');
    expect(names()).not.toContain('inner');
    view.unmount();
    await show({ defaultExpandAll: true, expandedKeys: [] });
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
  });

  it('E3: defaultExpandParent opens the parents of the open keys at mount', async () => {
    const view = await show({ expandedKeys: ['citrus'] });
    expect(names()).toContain('lemon');
    view.unmount();
    await show({ expandedKeys: ['citrus'], defaultExpandParent: false });
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
  });

  it('E3: autoExpandParent opens the parents of keys set from outside', async () => {
    const view = await bound({ autoExpandParent: true });
    await view.set({ expandedKeys: ['citrus'] });
    expect(names()).toContain('lemon');
    view.unmount();
    const plain = await bound();
    await plain.set({ expandedKeys: ['citrus'] });
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
    await plain.set({ expandedKeys: undefined });
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
  });

  it('isLeaf: true has no children to open, even with some; false can be opened without any', async () => {
    const onexpand = vi.fn();
    await show({
      treeData: [
        { key: 'l', title: 'leaf', isLeaf: true, children: [{ key: 'i', title: 'inner' }] },
        { key: 'p', title: 'parent', isLeaf: false }
      ],
      expandedKeys: ['l'],
      onexpand
    });
    expect(names()).toEqual(['leaf', 'parent']);
    expect(row('leaf')).not.toHaveAttribute('aria-expanded');
    expect(row('parent')).toHaveAttribute('aria-expanded', 'false');
    await click(switcher('parent'));
    expect(row('parent')).toHaveAttribute('aria-expanded', 'true');
  });

  it('E4: only the branch the user opens or closes moves, and not for who prefers no motion', async () => {
    const animate = vi.fn(() => ({ cancel: vi.fn(), finished: Promise.resolve(), onfinish: null, currentTime: 0 }));
    Object.defineProperty(Element.prototype, 'animate', { configurable: true, value: animate });
    try {
      const view = await show({ defaultExpandAll: true });
      expect(animate).not.toHaveBeenCalled();
      await click(switcher('citrus'));
      expect(animate).toHaveBeenCalled();
      animate.mockClear();
      await view.rerender({ treeData: [{ key: 'other', title: 'other' }] });
      expect(animate).not.toHaveBeenCalled();
    } finally {
      delete (Element.prototype as unknown as Record<string, unknown>).animate;
    }
  });
});

describe('selection', () => {
  it('S1: a click on a title selects, a click on a selected one deselects', async () => {
    const onselect = vi.fn();
    await show({ onselect });
    await click(title('herb'));
    expect(row('herb')).toHaveAttribute('aria-selected', 'true');
    expect(row('herb')).toHaveClass('ads-tree-node-selected');
    expect(onselect).toHaveBeenLastCalledWith(['herb'], {
      selected: true,
      node: expect.objectContaining({ key: 'herb', selected: true }),
      selectedNodes: [expect.objectContaining({ key: 'herb' })],
      event: expect.any(MouseEvent)
    });
    await click(title('fruit'));
    expect(attr('aria-selected')).toEqual(['true', null, 'false']);
    await click(title('fruit'));
    expect(onselect).toHaveBeenLastCalledWith([], expect.objectContaining({ selected: false, selectedNodes: [] }));
    expect(onselect).toHaveBeenCalledTimes(3);
  });

  it('S2: with multiple a click adds or removes', async () => {
    const view = await bound({ multiple: true });
    await click(title('herb'));
    await click(title('fruit'));
    expect(view.harness.values().selectedKeys).toEqual(['herb', 'fruit']);
    await click(title('herb'));
    expect(view.harness.values().selectedKeys).toEqual(['fruit']);
    // Only a DirectoryTree knows ranges by the pointer.
    await click(title('herb'), { shiftKey: true });
    expect(view.harness.values().selectedKeys).toEqual(['fruit', 'herb']);
  });

  it('S3: a node or a tree that cannot be selected is not', async () => {
    const onselect = vi.fn();
    const view = await show({ onselect });
    await click(title('grain'));
    expect(row('grain')).not.toHaveAttribute('aria-selected');
    expect(row('grain')).toHaveClass('ads-tree-node-unselectable');
    await view.rerender({ selectable: false });
    await click(title('herb'));
    expect(onselect).not.toHaveBeenCalled();
    expect(attr('aria-selected')).toEqual([null, null, null]);
  });

  it('S3: in a checkable tree a click on a title that cannot be selected checks', async () => {
    const view = await bound({ checkable: true, selectable: false });
    await click(title('herb'));
    expect(view.harness.values().checkedKeys).toEqual(['herb']);
    expect(row('herb')).not.toHaveClass('ads-tree-node-unselectable');
  });

  it('S4: a disabled node and a disabled tree do nothing on a click', async () => {
    const onselect = vi.fn();
    const view = await show({ defaultExpandAll: true, onselect });
    await click(title('banana'));
    expect(onselect).not.toHaveBeenCalled();
    await view.rerender({ disabled: true });
    await click(title('apple'));
    expect(onselect).not.toHaveBeenCalled();
    expect(list(view.container)).toHaveAttribute('aria-disabled', 'true');
    expect(root(view.container)).toHaveClass('ads-tree-disabled');
  });

  it('a click beside the title and the marks does nothing', async () => {
    const onselect = vi.fn();
    await show({ onselect });
    await click(row('herb'));
    expect(onselect).not.toHaveBeenCalled();
  });

  it('selectedKeys given by the application are shown', async () => {
    await show({ selectedKeys: ['herb'] });
    expect(row('herb')).toHaveAttribute('aria-selected', 'true');
  });
});

describe('checking', () => {
  const checks = () => Object.fromEntries(rows().map((item) => [item.querySelector('.ads-tree-title')!.textContent!.trim(), item.getAttribute('aria-checked')]));

  it('C1, C2: a check goes down to those that take part and up to the parents', async () => {
    const oncheck = vi.fn();
    const view = await bound({ checkable: true, defaultExpandAll: true, oncheck });
    await click(box('lemon'));
    expect(checks()).toMatchObject({ lemon: 'true', citrus: 'mixed', fruit: 'mixed', orange: 'false' });
    expect(box('citrus').querySelector('.ads-checkbox-icon')).toHaveClass('ads-checkbox-icon-indeterminate');
    await click(box('fruit'));
    expect(checks()).toMatchObject({ fruit: 'true', apple: 'true', banana: 'false', citrus: 'true', orange: 'true' });
    expect(view.harness.values().checkedKeys).toEqual(['fruit', 'apple', 'citrus', 'lemon', 'orange']);
    await click(box('fruit'));
    expect(view.harness.values().checkedKeys).toEqual([]);
    expect(oncheck).toHaveBeenCalledTimes(3);
  });

  it('oncheck: the keys, and what changed', async () => {
    const oncheck = vi.fn();
    await show({ checkable: true, defaultExpandAll: true, oncheck });
    await click(box('apple'));
    expect(oncheck).toHaveBeenLastCalledWith(['apple'], {
      checked: true,
      node: expect.objectContaining({ key: 'apple', checked: true }),
      checkedNodes: [expect.objectContaining({ key: 'apple' })],
      halfCheckedKeys: ['fruit'],
      event: expect.any(MouseEvent)
    });
  });

  it('a click on a title selects and does not check', async () => {
    const oncheck = vi.fn();
    await show({ checkable: true, oncheck });
    await click(title('herb'));
    expect(row('herb')).toHaveAttribute('aria-selected', 'true');
    expect(row('herb')).toHaveAttribute('aria-checked', 'false');
    expect(oncheck).not.toHaveBeenCalled();
  });

  it('a disabled node, disableCheckbox and a disabled tree keep their state; checkable: false has no box', async () => {
    const oncheck = vi.fn();
    const view = await show({
      checkable: true,
      oncheck,
      treeData: [
        { key: 'a', title: 'a', disabled: true },
        { key: 'b', title: 'b', disableCheckbox: true },
        { key: 'c', title: 'c', checkable: false },
        { key: 'd', title: 'd' }
      ]
    });
    await click(box('a'));
    await click(box('b'));
    expect(row('c')).not.toHaveAttribute('aria-checked');
    expect(row('c').querySelector('.ads-tree-checkbox')).toBeNull();
    expect(box('b').querySelector('.ads-checkbox-icon')).toHaveClass('ads-checkbox-icon-disabled');
    await view.rerender({ disabled: true });
    await click(box('d'));
    expect(oncheck).not.toHaveBeenCalled();
  });

  it('C3: checkStrictly passes nothing up or down, and the value is an object', async () => {
    const oncheck = vi.fn();
    const view = await bound({ checkable: true, checkStrictly: true, defaultExpandAll: true, oncheck });
    await click(box('fruit'));
    expect(view.harness.values().checkedKeys).toEqual({ checked: ['fruit'], halfChecked: [] });
    expect(checks()).toMatchObject({ fruit: 'true', apple: 'false' });
    await view.set({ checkedKeys: { checked: ['fruit', 'apple'], halfChecked: ['citrus'] } });
    expect(checks()).toMatchObject({ citrus: 'mixed' });
    await click(box('fruit'));
    expect(view.harness.values().checkedKeys).toEqual({ checked: ['apple'], halfChecked: ['citrus'] });
    expect(oncheck).toHaveBeenLastCalledWith(expect.anything(), expect.objectContaining({ checked: false, halfCheckedKeys: ['citrus'] }));
    await view.set({ checkedKeys: { checked: ['apple'] } as never });
    expect(checks()).toMatchObject({ citrus: 'false' });
  });

  it('checkStrictly takes a list too', async () => {
    const view = await bound({ checkable: true, checkStrictly: true, checkedKeys: ['herb'] });
    expect(checks()).toMatchObject({ herb: 'true' });
    await click(box('fruit'));
    expect(view.harness.values().checkedKeys).toEqual({ checked: ['herb', 'fruit'], halfChecked: [] });
  });

  it('a tree with no strict check takes the object form of the value', async () => {
    const view = await bound({ checkable: true, checkedKeys: { checked: ['herb'], halfChecked: [] } });
    expect(checks()).toMatchObject({ herb: 'true' });
    await click(box('fruit'));
    expect(view.harness.values().checkedKeys).toEqual(['fruit', 'apple', 'citrus', 'lemon', 'orange', 'herb']);
  });

  it('C4: given keys are completed for the display, also for children that come later', async () => {
    const view = await show({ checkable: true, checkedKeys: ['fruit'], expandedKeys: everything, treeData: [{ key: 'fruit', title: 'fruit' }] });
    await view.rerender({ treeData: food() });
    expect(checks()).toMatchObject({ apple: 'true', lemon: 'true', banana: 'false' });
  });

  it('C5, C6: keys with no node yet are kept, after the others, in the order of the tree', async () => {
    const view = await bound({ checkable: true, checkedKeys: ['zz', 'herb'] });
    await click(box('grain'));
    expect(view.harness.values().checkedKeys).toEqual(['grain', 'herb', 'zz']);
  });
});

describe('loading', () => {
  const lazy = () => [
    { key: 'p', title: 'parent' },
    { key: 'q', title: 'quiet', isLeaf: true }
  ];

  /** A loader the test finishes by hand. */
  function loader() {
    const calls: Array<{ node: TreeNodeInfo; resolve(): void; reject(error: Error): void }> = [];
    const loadData = vi.fn(
      (node: TreeNodeInfo) => new Promise<void>((resolve, reject) => calls.push({ node, resolve: () => resolve(), reject }))
    );
    return { loadData, calls };
  }

  const settled = async () => {
    for (let step = 0; step < 4; step++) await tick();
    await new Promise((done) => setTimeout(done, 0));
    await tick();
  };

  it('L1: a node with no children can be opened, unless isLeaf says not', async () => {
    const { loadData } = loader();
    await show({ treeData: lazy(), loadData });
    expect(row('parent')).toHaveAttribute('aria-expanded', 'false');
    expect(row('quiet')).not.toHaveAttribute('aria-expanded');
  });

  it('L2: opening loads once, shows a spinner, then loadedKeys and onload', async () => {
    const { loadData, calls } = loader();
    const onload = vi.fn();
    const view = await bound({ treeData: lazy(), loadData, onload });
    await click(switcher('parent'));
    await settled();
    expect(loadData).toHaveBeenCalledTimes(1);
    expect(calls[0].node.key).toBe('p');
    expect(row('parent')).toHaveAttribute('aria-busy', 'true');
    expect(switcher('parent').querySelector('[class*="anticon-spin"], [class*="spin"]')).not.toBeNull();
    await view.set({ treeData: [{ key: 'p', title: 'parent', children: [{ key: 'c', title: 'child', isLeaf: true }] }] });
    expect(loadData).toHaveBeenCalledTimes(1);
    calls[0].resolve();
    await settled();
    expect(names()).toEqual(['parent', 'child']);
    expect(row('parent')).not.toHaveAttribute('aria-busy');
    expect(view.harness.values().loadedKeys).toEqual(['p']);
    expect(onload).toHaveBeenCalledWith(['p'], { node: expect.objectContaining({ key: 'p', loaded: true }) });
  });

  it('L2: a node that is open at mount loads at mount; one that loads no children becomes a leaf', async () => {
    const { loadData, calls } = loader();
    await show({ treeData: lazy(), loadData, expandedKeys: ['p'] });
    await settled();
    expect(loadData).toHaveBeenCalledTimes(1);
    calls[0].resolve();
    await settled();
    expect(row('parent')).not.toHaveAttribute('aria-expanded');
  });

  it('L2: the node is known to onload even when it left the data meanwhile', async () => {
    const { loadData, calls } = loader();
    const onload = vi.fn();
    const view = await show({ treeData: lazy(), loadData, expandedKeys: ['p'], onload });
    await settled();
    await view.rerender({ treeData: [] });
    calls[0].resolve();
    await settled();
    expect(onload).toHaveBeenCalledWith(['p'], { node: expect.objectContaining({ key: 'p' }) });
  });

  it('L3: a rejected load closes the node, and the next opening tries again', async () => {
    const { loadData, calls } = loader();
    const view = await bound({ treeData: lazy(), loadData });
    await click(switcher('parent'));
    await settled();
    calls[0].reject(new Error('no'));
    await settled();
    expect(row('parent')).toHaveAttribute('aria-expanded', 'false');
    expect(view.harness.values()).toMatchObject({ expandedKeys: [], loadedKeys: [] });
    await click(switcher('parent'));
    await settled();
    expect(loadData).toHaveBeenCalledTimes(2);
  });

  it('L3: a loader that throws at once is a rejected one', async () => {
    const loadData = vi.fn(() => {
      throw new Error('no');
    });
    await show({ treeData: lazy(), loadData });
    await click(switcher('parent'));
    await settled();
    expect(row('parent')).toHaveAttribute('aria-expanded', 'false');
    expect(loadData).toHaveBeenCalledTimes(1);
  });

  it('L3: a key in loadedKeys is not loaded', async () => {
    const { loadData } = loader();
    await show({ treeData: lazy(), loadData, loadedKeys: ['p'], expandedKeys: ['p'] });
    await settled();
    expect(loadData).not.toHaveBeenCalled();
    expect(row('parent')).not.toHaveAttribute('aria-expanded');
  });

  it.each(['resolve', 'reject'] as const)('a tree that is gone ignores a load that ends later (%s)', async (end) => {
    const { loadData, calls } = loader();
    const onload = vi.fn();
    const onexpand = vi.fn();
    const view = await show({ treeData: lazy(), loadData, expandedKeys: ['p'], onload, onexpand });
    await settled();
    view.unmount();
    calls[0][end](new Error('late'));
    await settled();
    expect(onload).not.toHaveBeenCalled();
  });
});

describe('look', () => {
  it('blockNode, class, style, classNames, styles and other attributes', async () => {
    const view = await show({
      blockNode: true,
      class: 'mine',
      style: 'color: red',
      classNames: { root: 'r', item: 'i', itemSwitcher: 's', itemIcon: 'ic', itemTitle: 't' },
      styles: { root: { margin: '1px' }, item: { margin: '2px' }, itemSwitcher: { margin: '3px' }, itemIcon: { margin: '4px' }, itemTitle: { margin: '5px' } },
      showIcon: true,
      icon: text(() => '*'),
      'data-testid': 'tree'
    });
    const element = screen.getByTestId('tree');
    expect(element).toBe(root(view.container));
    expect(element).toHaveClass('ads-tree', 'ads-tree-block', 'mine', 'r');
    expect(element.style.cssText).toBe('color: red; margin: 1px;');
    expect(row('herb')).toHaveClass('i');
    expect(row('herb').style.margin).toBe('2px');
    expect(switcher('herb')).toHaveClass('s');
    expect(switcher('herb').style.margin).toBe('3px');
    expect(row('herb').querySelector<HTMLElement>('.ads-tree-icon')!.className).toContain('ic');
    expect(row('herb').querySelector<HTMLElement>('.ads-tree-icon')!.style.margin).toBe('4px');
    expect(row('herb').querySelector('.ads-tree-title')).toHaveClass('t');
    expect(row('herb').querySelector<HTMLElement>('.ads-tree-title')!.style.margin).toBe('5px');
  });

  it('class and style of a node', async () => {
    await show({ treeData: [{ key: 'a', title: 'a', class: 'special', style: 'color: blue' }] });
    expect(row('a')).toHaveClass('special');
    expect(row('a').style.color).toBe('blue');
  });

  it('showIcon draws the icon of the node, or the one of the tree', async () => {
    const treeData = [
      { key: 'a', title: 'a', icon: text(() => 'own') },
      { key: 'b', title: 'b' }
    ];
    const view = await show({ treeData, icon: text((node) => `tree ${node.key}`) });
    expect(row('a').querySelector('.ads-tree-icon')).toBeNull();
    await view.rerender({ showIcon: true });
    expect(row('a').querySelector('.ads-tree-icon')).toHaveTextContent('own');
    expect(row('b').querySelector('.ads-tree-icon')).toHaveTextContent('tree b');
    expect(row('b').querySelector('.ads-tree-icon')).toHaveAttribute('aria-hidden', 'true');
    await view.rerender({ icon: undefined });
    expect(row('b').querySelector('.ads-tree-icon')).toBeNull();
  });

  it('switcherIcon of the tree and of a node, switcherLoadingIcon', async () => {
    const view = await show({
      treeData: [
        { key: 'a', title: 'a', children: [{ key: 'x', title: 'x' }] },
        { key: 'b', title: 'b', children: [{ key: 'y', title: 'y' }], switcherIcon: text(() => 'own') }
      ],
      switcherIcon: text(() => 'tree')
    });
    expect(switcher('a')).toHaveTextContent('tree');
    expect(switcher('b')).toHaveTextContent('own');
    expect(switcher('a').querySelector('.ads-tree-switcher-icon')).toHaveClass('ads-tree-switcher-turns');
    await view.rerender({ showLine: true });
    expect(switcher('a').querySelector('.ads-tree-switcher-icon')).not.toHaveClass('ads-tree-switcher-turns');
    view.unmount();
    await show({ treeData: [{ key: 'p', title: 'p' }], loadData: () => new Promise(() => {}), expandedKeys: ['p'], switcherLoadingIcon: mark('wait') });
    await tick();
    await tick();
    expect(switcher('p').querySelector('[data-mark="wait"]')).not.toBeNull();
  });

  it('titleRender, and a title that is a snippet', async () => {
    const treeData = [{ key: 'a', title: text((node) => `snippet ${node.key}`, 'b') }, { key: 'c', title: 'c' }];
    const view = await show({ treeData });
    expect(names()).toEqual(['snippet a', 'c']);
    await view.rerender({ titleRender: text((node) => `render ${node.key}`) });
    expect(names()).toEqual(['render a', 'render c']);
  });

  it('N1: filterTreeNode highlights and opens and hides nothing', async () => {
    await show({ filterTreeNode: (node: TreeNodeInfo) => node.key === 'herb' || node.key === 'apple' });
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
    expect(row('herb')).toHaveClass('ads-tree-node-filtered');
    expect(row('fruit')).not.toHaveClass('ads-tree-node-filtered');
  });

  it('N2: showLine draws plus and minus squares and a short line for a leaf', async () => {
    const view = await show({ showLine: true, expandedKeys: ['fruit'] });
    expect(root(view.container)).toHaveClass('ads-tree-show-line');
    expect(switcher('fruit').querySelector('[aria-label], .anticon-minus-square, svg')).not.toBeNull();
    expect(switcher('citrus').querySelector('.ads-tree-caret')).toBeNull();
    expect(switcher('apple').querySelector('.ads-tree-leaf-line')).not.toHaveClass('ads-tree-leaf-line-end');
    expect(switcher('citrus').querySelector('.ads-tree-leaf-line')).toBeNull();
    expect(switcher('herb').querySelector('.ads-tree-leaf-line')).toHaveClass('ads-tree-leaf-line-end');
    // One column for the root over these rows, with a line while the root has a sibling below.
    expect(row('apple').querySelectorAll('.ads-tree-indent-unit')).toHaveLength(1);
    expect(row('apple').querySelector('.ads-tree-indent-unit')).toHaveClass('ads-tree-line');
  });

  it('N2: a column under the last sibling has no line', async () => {
    await show({ showLine: true, defaultExpandAll: true });
    const columns = Array.from(row('lemon').querySelectorAll('.ads-tree-indent-unit'), (unit) => unit.classList.contains('ads-tree-line'));
    // fruit has siblings below, citrus is the last child of fruit.
    expect(columns).toEqual([true, false]);
  });

  it('showLine: { showLeafIcon } draws a file or your own icon for a leaf', async () => {
    const view = await show({ showLine: { showLeafIcon: true } });
    expect(switcher('herb').querySelector('svg')).not.toBeNull();
    expect(switcher('herb').querySelector('.ads-tree-leaf-line')).toBeNull();
    await view.rerender({ showLine: { showLeafIcon: text((node) => `leaf ${node.key}`) } });
    expect(switcher('herb')).toHaveTextContent('leaf herb');
    await view.rerender({ showLine: {} });
    expect(switcher('herb').querySelector('.ads-tree-leaf-line')).not.toBeNull();
  });
});

describe('roles and names', () => {
  it('A1: a tree named by the application, multiselectable when it is', async () => {
    const view = await show({ multiple: true });
    const tree = screen.getByRole('tree', { name: 'Food' });
    expect(tree).toBe(list(view.container));
    expect(root(view.container)).not.toHaveAttribute('role');
    expect(tree).toHaveAttribute('aria-multiselectable', 'true');
    expect(tree).not.toHaveAttribute('aria-disabled');
  });

  it('A2: every node says its level, the number of its siblings and its place', async () => {
    await show({ defaultExpandAll: true });
    expect(attr('aria-level')).toEqual(['1', '2', '2', '2', '3', '3', '1', '1']);
    expect(attr('aria-setsize')).toEqual(['3', '3', '3', '3', '2', '2', '3', '3']);
    expect(attr('aria-posinset')).toEqual(['1', '1', '2', '3', '1', '2', '2', '3']);
  });

  it('A3: aria-expanded only on nodes that can open', async () => {
    await show();
    expect(attr('aria-expanded')).toEqual(['false', null, null]);
  });

  it('A4: aria-selected on selectable nodes, aria-checked on checkable ones', async () => {
    await show({ checkable: true });
    expect(attr('aria-selected')).toEqual(['false', null, 'false']);
    expect(attr('aria-checked')).toEqual(['false', 'false', 'false']);
  });

  it('A5: aria-disabled on a disabled node', async () => {
    await show({ defaultExpandAll: true });
    expect(row('banana')).toHaveAttribute('aria-disabled', 'true');
    expect(row('apple')).not.toHaveAttribute('aria-disabled');
  });

  it('A6: the name of a node is its title: the marks, the box and the icon are hidden', async () => {
    await show({ checkable: true, showIcon: true, icon: text(() => 'icon'), draggable: true, showLine: true });
    expect(screen.getByRole('treeitem', { name: 'fruit' })).toBe(row('fruit'));
    for (const selector of ['.ads-tree-indent', '.ads-tree-draggable-icon', '.ads-tree-switcher', '.ads-tree-checkbox', '.ads-tree-icon']) {
      expect(row('fruit').querySelector(selector), selector).toHaveAttribute('aria-hidden', 'true');
    }
    expect(screen.queryByRole('checkbox')).toBeNull();
  });
});

describe('focus', () => {
  const stops = () => rows().map((item) => item.getAttribute('tabindex'));

  it('A7: one Tab stop: the first node', async () => {
    await show();
    expect(stops()).toEqual(['0', '-1', '-1']);
  });

  it('A7: the first selected node, and then the one focused last', async () => {
    await show({ selectedKeys: ['herb'] });
    expect(stops()).toEqual(['-1', '-1', '0']);
    await focusRow('grain');
    expect(stops()).toEqual(['-1', '0', '-1']);
  });

  it('A7: a click moves the stop to the clicked node', async () => {
    await show();
    await fireEvent.focusIn(title('herb'));
    expect(stops()).toEqual(['-1', '-1', '0']);
  });

  it('the stop does not stay on a node that goes out of sight', async () => {
    await show({ expandedKeys: ['fruit'] });
    await focusRow('apple');
    await click(switcher('fruit'));
    expect(row('fruit')).toHaveAttribute('tabindex', '0');
    await click(switcher('fruit'));
    await focusRow('herb');
    await click(switcher('fruit'));
    expect(row('herb')).toHaveAttribute('tabindex', '0');
  });

  it('focus() and blur(); focus() on an empty tree does nothing', async () => {
    const view = await show({ selectedKeys: ['herb'] });
    const tree = view.component as unknown as { focus(options?: FocusOptions): void; blur(): void };
    tree.focus({ preventScroll: true });
    await tick();
    await tick();
    expect(focused()).toBe('herb');
    tree.blur();
    expect(document.activeElement).toBe(document.body);
    tree.blur();
    await view.rerender({ treeData: [] });
    tree.focus();
    await tick();
    expect(document.activeElement).toBe(document.body);
  });

  it('a tree that is removed while it is asked to focus does nothing', async () => {
    const view = await show();
    (view.component as unknown as { focus(): void }).focus();
    view.unmount();
    await tick();
    await tick();
    expect(document.activeElement).toBe(document.body);
  });

  it('blur() leaves the focus of others alone', async () => {
    const view = await show();
    const outside = document.body.appendChild(document.createElement('button'));
    outside.focus();
    (view.component as unknown as { blur(): void }).blur();
    expect(document.activeElement).toBe(outside);
    outside.remove();
  });

  it('a node that the new data puts elsewhere keeps the focus', async () => {
    const view = await show();
    await focusRow('fruit');
    const [fruit, grain, herb] = food();
    await view.rerender({ treeData: [grain, herb, fruit] });
    await tick();
    expect(focused()).toBe('fruit');
  });

  it('a node that leaves the data does not take the focus anywhere', async () => {
    const view = await show();
    await focusRow('herb');
    await view.rerender({ treeData: [food()[0]] });
    await tick();
    expect(document.activeElement).toBe(document.body);
  });
});

describe('methods', () => {
  it('getPath: the nodes from a root to the key, or none', async () => {
    const view = await show();
    const tree = view.component as unknown as { getPath(key: string): TreeNodeInfo[] };
    expect(tree.getPath('lemon').map((node) => node.key)).toEqual(['fruit', 'citrus', 'lemon']);
    expect(tree.getPath('gone')).toEqual([]);
  });

  it('scrollTo with autoExpand opens the parents; without it the tree stays as it is', async () => {
    const view = await bound();
    view.harness.instance().scrollTo({ key: 'lemon' });
    await tick();
    expect(names()).toEqual(['fruit', 'grain', 'herb']);
    view.harness.instance().scrollTo({ key: 'lemon', autoExpand: true });
    await tick();
    expect(names()).toContain('lemon');
    expect(view.harness.values().expandedKeys).toEqual(['fruit', 'citrus']);
    view.harness.instance().scrollTo({ key: 'lemon', autoExpand: true });
    await tick();
    expect(view.harness.values().expandedKeys).toEqual(['fruit', 'citrus']);
  });
});

describe('virtual scrolling', () => {
  const many = () => Array.from({ length: 1000 }, (_, index) => ({ key: index, title: `node ${index}` }));

  it('V1: with a height only the rows near the view are drawn, in a scroll area of that height', async () => {
    const view = await show({ treeData: many(), height: 200, scrollWidth: 500 });
    expect(rows().length).toBeLessThan(50);
    expect(view.container.querySelector<HTMLElement>('.ads-vlist')!.style.maxHeight).toBe('200px');
    expect(view.container.querySelector<HTMLElement>('.ads-vlist-content')!.style.minWidth).toBe('500px');
    expect(row('node 0')).toHaveAttribute('aria-setsize', '1000');
  });

  it('V1: the scroll area is not a Tab stop of its own', async () => {
    const view = await show({ treeData: many(), height: 200 });
    expect(view.container.querySelector('.ads-vlist')).toHaveAttribute('tabindex', '-1');
    await view.rerender({ height: undefined });
    expect(view.container.querySelector('.ads-vlist')).not.toHaveAttribute('tabindex');
  });

  it('E4: a branch of a virtual tree does not move', async () => {
    const animate = vi.fn(() => ({ cancel: vi.fn(), finished: Promise.resolve(), onfinish: null, currentTime: 0 }));
    Object.defineProperty(Element.prototype, 'animate', { configurable: true, value: animate });
    try {
      await show({ height: 200, defaultExpandAll: true });
      await click(switcher('citrus'));
      await click(switcher('citrus'));
      expect(animate).not.toHaveBeenCalled();
    } finally {
      delete (Element.prototype as unknown as Record<string, unknown>).animate;
    }
  });

  it('V2: the focused node stays in the page when the view leaves it', async () => {
    const view = await show({ treeData: many(), height: 200 });
    await focusRow('node 3');
    const area = view.container.querySelector<HTMLElement>('.ads-vlist')!;
    Object.defineProperty(area, 'scrollTop', { configurable: true, get: () => 14_000 });
    await fireEvent.scroll(area);
    expect(names()).toContain('node 3');
    expect(names()).toContain('node 500');
    expect(names()).not.toContain('node 0');
    expect(focused()).toBe('node 3');
  });

  it('V3: virtual={false} draws every row in the same scroll area; no height, no area', async () => {
    const view = await show({ treeData: many().slice(0, 60), height: 200, virtual: false });
    expect(rows()).toHaveLength(60);
    expect(view.container.querySelector<HTMLElement>('.ads-vlist')!.style.maxHeight).toBe('200px');
    await view.rerender({ height: undefined });
    expect(view.container.querySelector<HTMLElement>('.ads-vlist')!.style.maxHeight).toBe('');
  });

  it('a title that is a snippet and a tree inside a title keep to themselves', async () => {
    const onselect = vi.fn();
    const inner = createRawSnippet(() => ({ render: () => `<span class="ads-tree"><span role="treeitem" data-pos="0-0">inner</span></span>` }));
    const view = await show({ treeData: [{ key: 'a', title: inner }], onselect });
    // A row of a tree inside a title handles its own click.
    await click(view.container.querySelector('[role="treeitem"] [role="treeitem"]')!);
    expect(onselect).not.toHaveBeenCalled();
    (view.component as unknown as { focus(): void }).focus();
    await tick();
    await tick();
    expect(document.activeElement).toBe(rows()[0]);
  });
});
