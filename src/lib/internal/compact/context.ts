// The compact mode of `SpaceCompact` (specs/space.md, C7, C9, C14): a control inside a block learns that it is joined, in
// which direction, and the size of the block. Its corners come from the custom properties the block sets on its children.
// What a control opens (a popup, a modal, the parts beside a field) is cut off from it with `setCompact(undefined)`.
import { getContext, setContext } from 'svelte';

export interface CompactContext {
  /** The size of the block, for a control that names none of its own. */
  readonly size: 'large' | 'medium' | 'small' | undefined;
  readonly vertical: boolean;
  /**
   * A date or time field says that it is joined to the block: on a screen narrower than 400 px such a block of three
   * controls or more takes a column (specs/space.md, C17). Returns the way to take it back.
   */
  addPicker(): () => void;
}

const KEY = Symbol('ads-compact');

/** What the nearest block says; `undefined` outside a block, and inside what a control of a block opens. */
export const getCompact = (): CompactContext | undefined => getContext(KEY);

export const setCompact = (compact: CompactContext | undefined): void => {
  setContext(KEY, compact);
};
