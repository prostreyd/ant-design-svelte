// What a `Space` tells its items (specs/space.md, SP6, SP7, SP9).
import { getContext, setContext, type Snippet } from 'svelte';
import type { SpaceClassNames, SpaceStyles } from './types.js';

export interface SpaceContext {
  readonly separator: string | Snippet | undefined;
  /** A vertical row without an `align`: an item fills the width. */
  readonly stretch: boolean;
  readonly classNames: SpaceClassNames | undefined;
  readonly styles: SpaceStyles | undefined;
  /** An item says that it is there. */
  register(): void;
}

const KEY = Symbol('ads-space');

export const getSpace = (): SpaceContext | undefined => getContext(KEY);

export const setSpace = (space: SpaceContext): void => {
  setContext(KEY, space);
};
