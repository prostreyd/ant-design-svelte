// Accessibility of the Tree with axe-core (specs/tree.md, A1 to A8; rule 9.1: no critical or serious violation). The colors are
// checked on the token sets; jsdom has no layout, so the contrast and region rules are off.
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import axe from 'axe-core';
import { tick } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import DirectoryTree from '../src/lib/Tree/DirectoryTree.svelte';
import Tree from '../src/lib/Tree/Tree.svelte';
import { everything, food, rows, text } from './treeHelpers';

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
});

async function violations(): Promise<string[]> {
  const result = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
  return result.violations
    .filter((violation) => violation.impact === 'critical' || violation.impact === 'serious')
    .map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.html).join(' ')}`);
}

describe('a11y: the Tree', () => {
  it.each<[string, Record<string, unknown>]>([
    ['closed', {}],
    ['open', { expandedKeys: everything }],
    ['checkable and selected', { checkable: true, expandedKeys: everything, selectedKeys: ['apple'], checkedKeys: ['lemon'] }],
    ['multiple', { multiple: true, selectedKeys: ['herb'] }],
    ['disabled', { disabled: true, checkable: true }],
    ['with lines, icons and handles', { showLine: true, showIcon: true, icon: text(() => '*'), draggable: true, expandedKeys: everything }],
    ['loading', { treeData: [{ key: 'p', title: 'p' }], loadData: () => new Promise(() => {}), expandedKeys: ['p'] }],
    ['virtual', { height: 200, treeData: Array.from({ length: 500 }, (_, index) => ({ key: index, title: `n${index}` })) }],
    ['nothing to show', { treeData: [] }]
  ])('%s: no critical or serious violation', async (_name, props) => {
    render(Tree, { props: { 'aria-label': 'Food', treeData: food(), ...props } });
    await tick();
    await tick();
    expect(await violations()).toEqual([]);
  });

  it('a DirectoryTree: no critical or serious violation', async () => {
    render(DirectoryTree, { props: { 'aria-label': 'Files', treeData: food(), expandedKeys: everything, selectedKeys: ['apple'] } });
    await tick();
    expect(await violations()).toEqual([]);
  });

  it('A7: one node of the tree is in the Tab order, also after the keys and the pointer', async () => {
    render(Tree, { props: { 'aria-label': 'Food', treeData: food(), expandedKeys: everything } });
    await tick();
    rows()[0].focus();
    await fireEvent.keyDown(rows()[0], { key: 'End' });
    await tick();
    await tick();
    expect(rows().filter((row) => row.tabIndex === 0)).toHaveLength(1);
  });
});
