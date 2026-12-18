import { getContext, setContext } from 'svelte';

/** A cell that stands right in the body of a card says so: the body then has no padding. Returns the function for its leave. */
export type EnterCell = (cell: HTMLElement) => (() => void) | undefined;

const KEY = Symbol('ads-card');

export function setCardCells(enter: EnterCell): void {
  setContext(KEY, enter);
}

export function getCardCells(): EnterCell | undefined {
  return getContext(KEY);
}

/** There is something to show. `0` is, an empty string is not. */
export const filled = <T>(value: T): value is Exclude<T, undefined | null | false | ''> =>
  value !== undefined && value !== null && value !== false && value !== '';
