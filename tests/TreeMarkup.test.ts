// Nodes written as markup (specs/tree.md, M1 to M6).
import { render } from '@testing-library/svelte';
import { tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import TreeNode from '../src/lib/Tree/TreeNode.svelte';
import TreeMarkupHarness from './fixtures/TreeMarkupHarness.svelte';
import { attr, box, click, focused, focusRow, names, press, row, switcher, title } from './treeHelpers';

const show = async (props: Record<string, unknown> = {}) => {
  const view = render(TreeMarkupHarness, { props });
  await tick();
  const harness = view.component as unknown as { change(patch: Record<string, unknown>): void };
  return {
    ...view,
    async change(patch: Record<string, unknown>) {
      harness.change(patch);
      await tick();
      await new Promise((done) => setTimeout(done, 0));
      await tick();
    }
  };
};

describe('TreeNode markup', () => {
  it('M1: gives the same tree as data: levels, keys, titles, expansion, selection and checks', async () => {
    const onselect = vi.fn();
    const oncheck = vi.fn();
    await show({ checkable: true, onselect, oncheck });
    expect(names()).toEqual(['Alpha', 'b', 'c', 'z title', '---']);
    expect(attr('aria-level')).toEqual(['1', '2', '2', '2', '1']);
    expect(attr('aria-expanded')).toEqual(['true', null, null, null, null]);
    expect(row('Alpha')).toHaveClass('from-markup');
    expect(row('Alpha').style.color).toBe('red');
    await click(title('b'));
    expect(onselect.mock.calls[0][0]).toEqual(['b']);
    await click(box('Alpha'));
    expect(oncheck.mock.calls[0][0]).toEqual(['a', 'b', 'c', 'z']);
    await click(switcher('Alpha'));
    expect(names()).toEqual(['Alpha', '---']);
  });

  it('M1: the keyboard walks them', async () => {
    await show();
    await focusRow('Alpha');
    await press('ArrowRight');
    expect(focused()).toBe('b');
    await press('End');
    expect(focused()).toBe('---');
  });

  it('M2: the order of the markup, also after a reorder and an insertion in the middle', async () => {
    const view = await show();
    await view.change({ order: ['c', 'b'] });
    expect(names()).toEqual(['Alpha', 'c', 'b', 'z title', '---']);
    await view.change({ extra: true });
    expect(names()).toEqual(['Alpha', 'c', 'b', 'middle', 'z title', '---']);
    await view.change({ extra: false, order: ['b'] });
    expect(names()).toEqual(['Alpha', 'b', 'z title', '---']);
  });

  it('M2: a prop of a node that changes is drawn', async () => {
    const view = await show();
    await view.change({ renamed: 'Beta' });
    expect(names()[0]).toBe('Beta');
  });

  it('M3: with a non-empty treeData the markup is ignored, with a warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const view = await show({ treeData: [{ key: 'data', title: 'from data' }] });
    expect(names()).toEqual(['from data']);
    await view.change({ extra: true });
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain('markup is ignored');
    warn.mockRestore();
  });

  it('M3: with an empty treeData the markup is the tree', async () => {
    await show({ treeData: [] });
    expect(names()).toEqual(['Alpha', 'b', 'c', 'z title', '---']);
  });

  it('M5: a TreeNode outside a tree throws while developing', () => {
    expect(() => render(TreeNode, { props: { key: 'lonely' } })).toThrow('TreeNode must be written inside a Tree.');
  });

  it('M5: and is left out in production', () => {
    vi.stubEnv('PROD', true);
    vi.stubEnv('DEV', false);
    vi.stubEnv('NODE_ENV', 'production');
    expect(() => render(TreeNode, { props: { key: 'lonely' } })).not.toThrow();
    vi.unstubAllEnvs();
  });

  it('M6: data of a node holds its props, and fieldNames does not apply', async () => {
    const onselect = vi.fn();
    await show({ onselect, fieldNames: { title: 'name' } });
    await click(title('b'));
    expect(onselect.mock.calls[0][1].selectedNodes[0]).toMatchObject({ key: 'b', title: 'b' });
    expect(onselect.mock.calls[0][1].node.data).toMatchObject({ key: 'b' });
  });

  it('a DirectoryTree takes the markup too', async () => {
    await show({ directory: true });
    expect(names()).toEqual(['Alpha', 'b', 'c', 'z title', '---']);
    expect(row('Alpha').querySelector('.ads-tree-icon svg')).not.toBeNull();
  });
});
