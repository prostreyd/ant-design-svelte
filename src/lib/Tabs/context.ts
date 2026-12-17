import { getContext, setContext } from 'svelte';
import type { MarkupEntry, MarkupRegistry } from '../internal/markup/registry.svelte.js';
import type { TabItem } from './types.js';

/** What a `TabPane` tells its Tabs. `item` reads the props of the component. */
export interface TabPaneEntry extends MarkupEntry {
  item: () => TabItem;
}

const KEY = Symbol('ads-tabs-registry');

export function setTabsRegistry(registry: MarkupRegistry<TabPaneEntry> | undefined): void {
  setContext(KEY, registry);
}

export function getTabsRegistry(): MarkupRegistry<TabPaneEntry> | undefined {
  return getContext(KEY);
}
