// What the tests of the trees share: the data, the rows by name and the pointer of a drag, which jsdom does not have.
import { fireEvent, screen } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { vi } from 'vitest';
import type { TreeDataNode, TreeNodeInfo } from '../src/lib/Tree/types';

/**
 *   fruit
 *   ├─ apple
 *   ├─ banana (disabled)
 *   └─ citrus
 *      ├─ lemon
 *      └─ orange
 *   grain (not selectable)
 *   herb
 */
export const food = (): TreeDataNode[] => [
  {
    key: 'fruit',
    title: 'fruit',
    children: [
      { key: 'apple', title: 'apple' },
      { key: 'banana', title: 'banana', disabled: true },
      { key: 'citrus', title: 'citrus', children: [{ key: 'lemon', title: 'lemon' }, { key: 'orange', title: 'orange' }] }
    ]
  },
  { key: 'grain', title: 'grain', selectable: false },
  { key: 'herb', title: 'herb' }
];

export const everything = ['fruit', 'citrus'];

export const rows = () => screen.queryAllByRole('treeitem');
export const names = () => rows().map((row) => row.querySelector('.ads-tree-title')!.textContent!.trim());
export const row = (name: string) => {
  const found = rows().find((item) => item.querySelector('.ads-tree-title')!.textContent!.trim() === name);
  if (!found) throw new Error(`no node "${name}" among ${names().join(', ')}`);
  return found;
};
export const title = (name: string) => row(name).querySelector<HTMLElement>('.ads-tree-content')!;
export const switcher = (name: string) => row(name).querySelector<HTMLElement>('.ads-tree-switcher')!;
export const box = (name: string) => row(name).querySelector<HTMLElement>('.ads-tree-checkbox')!;
export const attr = (name: string) => rows().map((item) => item.getAttribute(name));

export const click = async (element: Element, init?: MouseEventInit) => {
  await fireEvent.click(element, init);
  await tick();
};

/** A key on the focused node (or the one named). */
export async function press(key: string, init: KeyboardEventInit = {}, name?: string): Promise<boolean> {
  const target = name ? row(name) : (document.activeElement as Element);
  const notPrevented = await fireEvent.keyDown(target, { key, ...init });
  await tick();
  await tick();
  return !notPrevented;
}

export async function focusRow(name: string): Promise<void> {
  row(name).focus();
  await tick();
}

export const focused = () => document.activeElement?.querySelector('.ads-tree-title')?.textContent?.trim();

/** A snippet that writes a text made from what it is told. */
export const text = (make: (node: TreeNodeInfo) => string, tag = 'span') =>
  createRawSnippet<[TreeNodeInfo]>((node) => ({ render: () => `<${tag} data-made>${make(node())}</${tag}>` }));

export const mark = (name: string) => createRawSnippet(() => ({ render: () => `<i data-mark="${name}"></i>` }));

/** Every row is 24 px high and starts at 0, so the place of the pointer says before (2), into (12) or after (22). */
export function stubRowBoxes(): void {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 24));
}

export function dragEvent(type: string, init: MouseEventInit = {}, data = { setData: vi.fn(), dropEffect: 'none' }) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, ...init });
  Object.defineProperty(event, 'dataTransfer', { value: data });
  return event;
}

export async function drag(type: string, name: string, init: MouseEventInit = {}) {
  const event = dragEvent(type, init);
  await fireEvent(title(name), event);
  await tick();
  return event;
}
