// A Drawer written inside the markup of another one tells it that it is open, so the parent can move aside (specs/drawer.md, R7).
// The nested Drawer is found through the tree of components, not through the DOM: the portal moves it out of its parent.
import { getContext, setContext } from 'svelte';
import type { DrawerPlacement } from './types.js';

export interface DrawerParent {
  /** A nested Drawer is open. Returns the function that says it is not any more. */
  register(placement: DrawerPlacement): () => void;
}

const KEY = Symbol('ads-drawer');

/** The Drawer this one is written in, or `undefined`. */
export const getDrawerParent = (): DrawerParent | undefined => getContext(KEY);

export const setDrawerParent = (parent: DrawerParent): void => {
  setContext(KEY, parent);
};
