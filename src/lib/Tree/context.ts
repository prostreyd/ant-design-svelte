import { getContext, setContext } from 'svelte';
import type { MarkupEntry, MarkupRegistry } from '../internal/markup/registry.svelte.js';
import type { TreeNodeProps } from './types.js';

/** What a `TreeNode` tells its tree. `props` are getters over the props of the component. */
export interface TreeNodeEntry extends MarkupEntry {
  /** The `TreeNode` it is written inside. */
  parent: TreeNodeEntry | undefined;
  props: () => TreeNodeProps;
}

const REGISTRY_KEY = Symbol('ads-tree-registry');
const PARENT_KEY = Symbol('ads-tree-parent');

export function setTreeRegistry(registry: MarkupRegistry<TreeNodeEntry>): void {
  setContext(REGISTRY_KEY, registry);
  // A tree written inside a node of another tree starts over.
  setContext(PARENT_KEY, undefined);
}

export function getTreeRegistry(): MarkupRegistry<TreeNodeEntry> | undefined {
  return getContext(REGISTRY_KEY);
}

export function setParentNode(entry: TreeNodeEntry): void {
  setContext(PARENT_KEY, entry);
}

export function getParentNode(): TreeNodeEntry | undefined {
  return getContext(PARENT_KEY);
}
