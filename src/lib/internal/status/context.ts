// The status of a form item for the fields inside it (specs/form.md, Revision S): `FormItem` says it, a field with no status of
// its own takes it. What an item opens (a popup, a modal, a drawer) and a form inside it are cut off with
// `setFieldStatus(undefined)`; a field that a component of the library draws for itself gets `status=""`.
import { getContext, setContext } from 'svelte';

export type FieldStatus = 'error' | 'warning';

export interface FieldStatusReader {
  /** The status now; `undefined` while there is nothing to show. Reading is reactive. */
  readonly current: FieldStatus | undefined;
}

const KEY = Symbol('ads-field-status');

/** Says the status of everything inside, or cuts it off. Call while a component is created. */
export const setFieldStatus = (status: FieldStatusReader | undefined): void => {
  setContext(KEY, status);
};

/** What the nearest item says; `undefined` outside an item, and inside what an item opens. Call while a component is created. */
export const getFieldStatus = (): FieldStatusReader | undefined => getContext(KEY);

/**
 * The status a field has to show: its own, else the one of the item. `null` is not given, as `undefined`; an empty string
 * means no status, whatever the item says. A wrong value goes through, for the field to refuse.
 */
export function pickStatus<T>(own: T, item: FieldStatusReader | undefined): Exclude<T, '' | null> | FieldStatus | undefined {
  if (own === '') return undefined;
  return (own ?? item?.current) as Exclude<T, '' | null> | FieldStatus | undefined;
}
