// A value the app gives in an object (`rowSelection.selectedRowKeys`, `column.sortOrder`): it is the starting one, the user
// changes it here, and when the app gives another one the table takes it (specs/table.md, "Values and their default* twins").
import { untrack } from 'svelte';

interface Override<V> {
  /** The value the app gave when the user changed it. */
  from: unknown;
  value: V;
  /** The app has given another value since: the change is over, also when the app comes back to the value of `from`. */
  over: boolean;
}

/**
 * Values by name, each one either given by the app (followed), or changed by the user since the app last gave one, or the
 * starting value (`default*`, read once, the first time the name is asked for).
 */
export class FollowedValues<V> {
  // Raw: a deep state would wrap the array the app gave in a proxy, and it would never be the same value again.
  #overrides: Record<string, Override<V>> = $state.raw({});
  // Read once per name: a `default*` is never followed. Not reactive on purpose.
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- read once per name, never followed
  #starts = new Map<string, V>();

  /**
   * The value of `name`: the user's one while the app keeps giving what it gave then; else the app's (when it is not
   * `undefined`); else the starting one.
   */
  get(name: string, given: V | undefined, start: () => V): V {
    const override = this.#overrides[name];
    if (override && !override.over) {
      if (Object.is(override.from, given)) return override.value;
      // A note on the change itself, not a state: whoever reads the value depends on `given` already.
      override.over = true;
    }
    if (given !== undefined) return given;
    if (!this.#starts.has(name)) this.#starts.set(name, untrack(start));
    return this.#starts.get(name)!;
  }

  /** Forgets the names that are not in `names` (a column that is gone, T12). */
  retain(names: ReadonlySet<string>): void {
    const kept = Object.entries(this.#overrides).filter(([name]) => names.has(name));
    if (kept.length !== Object.keys(this.#overrides).length) this.#overrides = Object.fromEntries(kept);
    for (const name of [...this.#starts.keys()]) if (!names.has(name)) this.#starts.delete(name);
  }

  /** The user's change of `name`, made while the app gives `given`. */
  set(name: string, given: V | undefined, value: V): void {
    this.#overrides = { ...this.#overrides, [name]: { from: given, value, over: false } };
  }
}

/** One followed value. */
export class FollowedValue<V> {
  #values = new FollowedValues<V>();
  readonly #given: () => V | undefined;
  readonly #start: () => V;

  constructor(given: () => V | undefined, start: () => V) {
    this.#given = given;
    this.#start = start;
  }

  get current(): V {
    return this.#values.get('', this.#given(), this.#start);
  }

  set current(value: V) {
    this.#values.set('', untrack(this.#given), value);
  }
}
