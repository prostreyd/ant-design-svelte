import { untrack } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';
import { mergeMessages } from './messages.js';
import { afterPress, pressTarget } from '../internal/press.js';
import { clone, dataKeys, deleteIn, fillMissing, getIn, isEqual, isPrefix, leafPaths, mergeDeep, pathKey, setIn, toPath } from './path.js';
import type {
  FormDeepPartial,
  FormFieldData,
  FormFieldError,
  FormFinishFailedInfo,
  FormNamePath,
  FormNamePathPart,
  FormRuleConfig,
  FormScrollOptions,
  FormValidateConfig,
  FormValidateMessages,
  FormValidateTrigger
} from './types.js';
import { runRules } from './validate.js';

/** What the store keeps of one field besides its value. */
interface FieldMeta {
  touched: boolean;
  validating: boolean;
  /** A validation has finished for the field (the base of the `success` status). */
  validated: boolean;
  errors: string[];
  warnings: string[];
}

const EMPTY: FieldMeta = { touched: false, validating: false, validated: false, errors: [], warnings: [] };

/** What an item tells the store about its field. Every member reads the current state of the item, so a prop can change. */
export interface FieldEntry {
  readonly id: symbol;
  path(): FormNamePathPart[];
  /** The rules, with the functions already called. */
  rules(): FormRuleConfig[];
  triggers(): FormValidateTrigger[];
  validateFirst(): boolean | 'parallel';
  debounce(): number | undefined;
  dependencies(): FormNamePathPart[][];
  /** The variables of the message templates; `name` is the label of the item. */
  variables(): Record<string, string>;
  preserve(): boolean;
  /** An IME composition is open in the control. */
  composing(): boolean;
  /** The `id` of the control. */
  controlId(): string;
  /** The box that holds the control. */
  container(): HTMLElement | null;
  /** The item has `hidden`. Not given: it is shown. */
  hidden?(): boolean;
}

/** What the `Form` that owns the store gives it. */
export interface FormHooks {
  submit?: () => void;
  onvalueschange?: (changed: object, all: object) => void;
  onfieldschange?: (changed: FormFieldData[], all: FormFieldData[]) => void;
  /** The `validateMessages` of the form. */
  messages?: () => FormValidateMessages | undefined;
}

/** Tells which fields `getFieldsValue` keeps. */
type FieldsFilter = (meta: { touched: boolean; validating: boolean }) => boolean;
type GetFieldsOptions = { filter?: FieldsFilter };

interface Validation {
  errors: string[];
  warnings: string[];
}

const FOCUSABLE =
  'input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable]:not([contenteditable="false"])';

/** How many times a validation follows values that change under it. A rule that writes a new value on every run has no end. */
const MAX_ROUNDS = 10;

const asList = <T>(value: T | readonly T[] | undefined): T[] =>
  value === undefined ? [] : Array.isArray(value) ? [...(value as readonly T[])] : [value as T];

/** Whether a write to one of the paths reaches the other: they are equal, or one is inside the other. */
const isNear = (a: readonly FormNamePathPart[], b: readonly FormNamePathPart[]): boolean => isPrefix(a, b) || isPrefix(b, a);

/** The element that takes focus for a control: itself when it can, else the first focusable inside. */
function focusTarget(element: HTMLElement): HTMLElement | null {
  if (element.matches(FOCUSABLE)) return element;
  return element.querySelector<HTMLElement>(FOCUSABLE);
}

/**
 * The values and the state of the fields of one form. Make one with `createForm()`, pass it to a `Form`, and read or
 * change it from anywhere. Reading a value, an error or a flag inside markup, `$derived` or `$effect` is tracked.
 */
export class FormStore<Values extends object = Record<string, unknown>> {
  #values: Record<string, unknown> = $state({});
  /** The consumer's own object that holds the values (the `model` of the `Form`), when there is one. */
  #model = $state.raw<Record<string, unknown> | undefined>(undefined);
  /** The last value of each registered field that the store knows (a snapshot): what a change from outside is compared with. */
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- bookkeeping of the store, read by no template: it must not be reactive
  #seen = new Map<string, unknown>();
  #meta = new SvelteMap<string, FieldMeta>();
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- bookkeeping of the store, read by no template: it must not be reactive
  #entries = new Map<symbol, FieldEntry>();
  /** Changes when an item registers or leaves, so `getFieldsValue()` follows the set of fields. */
  #version = $state(0);
  #initial: Record<string, unknown> = {};
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- bookkeeping of the store, read by no template: it must not be reactive
  #itemInitials = new Map<string, { path: FormNamePathPart[]; value: unknown }>();
  #hooks: FormHooks = {};
  /**
   * The id of the latest validation of each field: a result of an older one is dropped. `checking`: it raised the `validating`
   * flag and has not finished.
   */
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- bookkeeping of the store, read by no template: it must not be reactive
  #runs = new Map<string, { id: number; checking: boolean }>();
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- bookkeeping of the store, read by no template: it must not be reactive
  #waits = new Map<symbol, () => void>();
  /** Fields whose `change` validation waits for the end of an IME composition. */
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- bookkeeping of the store, read by no template: it must not be reactive
  #pending = new Set<symbol>();
  /**
   * The names whose items left with `preserve` off, until the end of the turn. The rows of a list that move leave their names
   * and take new ones in one turn, and while an effect is torn down Svelte reads the values from before the change, so only
   * then it is known which names nobody took and what stands there.
   */
  #left: { key: string; path: FormNamePathPart[]; model: Record<string, unknown> | undefined }[] = [];
  /** The items that registered in this turn. The rows of a list that move take the name of a neighbor before it leaves it. */
  #arrived: symbol[] = [];
  #validateRun = 0;

  // ---- the owner (Form) and the items ---------------------------------------------------------------------------

  /**
   * Called by the `Form`: the values the fields start with, and the consumer's `model` when it has one. Without a model,
   * values that are already set are kept. With one, the model's own values win: what was set on the instance before and then
   * `initialValues` only fill what it lacks, and the model as it is now is what `resetFields()` returns to.
   */
  init(initialValues?: Record<string, unknown>, model?: Record<string, unknown>): void {
    const preset = clone(this.#values);
    if (model) {
      fillMissing(model, preset);
      fillMissing(model, initialValues ?? {});
      this.#initial = clone(model);
      this.#values = {};
      this.#model = model;
      this.#settle();
      return;
    }
    this.#model = undefined;
    this.#initial = clone(initialValues ?? {});
    const base = clone(this.#initial);
    mergeDeep(base, preset);
    this.#values = base;
  }

  /**
   * Called by the `Form` when its `model` is replaced (or removed): the values are read from the new object, no change is
   * reported, and the snapshot for `resetFields()` stays. A removed model leaves its values in the store.
   */
  attachModel(model: Record<string, unknown> | undefined): void {
    const current = untrack(() => this.#model);
    if (current === model) return;
    if (!model && current) this.#values = clone(current);
    this.#model = model;
    this.#settle();
  }

  /** Called by the `Form`: what it wants to hear and the submit it runs. */
  bind(hooks: FormHooks): void {
    this.#hooks = hooks;
  }

  /** Called by an item: the value it starts with when the form has none. */
  setItemInitial(path: readonly FormNamePathPart[], value: unknown): void {
    this.#itemInitials.set(pathKey(path), { path: [...path], value });
    const data = this.#current();
    if (value !== undefined && getIn(data, path) === undefined) setIn(data, path, clone(value));
    this.#settle(path);
  }

  /**
   * Called by an item when it mounts. Returns what to call when it leaves. `rendered`: the value the item was first rendered
   * with; with a model, another one now was put there by a control that binds the model, while it mounted.
   */
  register(entry: FieldEntry, rendered?: { value: unknown }): () => void {
    untrack(() => {
      if (!rendered || !this.#model || this.#has(pathKey(entry.path()))) return;
      const current = this.valueAt(entry.path());
      if (!isEqual(rendered.value, current)) this.#changedEarly(entry, current);
    });
    this.#entries.set(entry.id, entry);
    if (this.#arrived.length === 0) queueMicrotask(() => (this.#arrived = []));
    this.#arrived.push(entry.id);
    this.#remember(entry.path());
    this.#bump();
    return () => {
      this.#entries.delete(entry.id);
      this.#bump();
      this.#stopWaiting(entry);
      const path = entry.path();
      const key = pathKey(path);
      const owners = [...this.#entries.values()].filter((other) => pathKey(other.path()) === key);
      if (owners.some((owner) => !this.#arrived.includes(owner.id))) return;
      // The messages are about the value of the item that leaves, not of the one that has just come.
      this.#cancel(key);
      this.#meta.delete(key);
      if (owners.length > 0) return;
      this.#seen.delete(key);
      if (entry.preserve()) return;
      if (this.#left.length === 0) queueMicrotask(() => this.#sweep());
      this.#left = [...this.#left.filter((left) => left.key !== key), { key, path, model: untrack(() => this.#model) }];
    };
  }

  /** The state of a field, reactive. */
  fieldMeta(path: readonly FormNamePathPart[]): Readonly<FieldMeta> {
    return this.#meta.get(pathKey(path)) ?? EMPTY;
  }

  /** The live value of a field (not a copy), reactive. */
  valueAt(path: readonly FormNamePathPart[]): unknown {
    return getIn(this.#data(), path);
  }

  // ---- reading --------------------------------------------------------------------------------------------------

  /** The value of a field. It is the live value: copy it before changing it. */
  getFieldValue<K extends keyof Values>(name: K): Values[K];
  getFieldValue(name: readonly FormNamePathPart[]): unknown;
  getFieldValue(name: FormNamePath): unknown {
    return this.valueAt(toPath(name));
  }

  /**
   * The values of the fields, as a nested object. No argument: the fields that have an item. `true`: every value in
   * the store. A list of names: those. `{ filter }` (alone or as the second argument) keeps the fields it returns `true` for.
   * Only `true` returns the whole `Values`; the other forms return the fields that are there, so their type is a partial.
   */
  getFieldsValue(names: true): Values;
  getFieldsValue(names?: readonly FormNamePath[] | GetFieldsOptions, options?: GetFieldsOptions): FormDeepPartial<Values>;
  getFieldsValue(names?: true | readonly FormNamePath[] | GetFieldsOptions, options?: GetFieldsOptions): unknown {
    return this.#collect(names, options);
  }

  /** The body of `getFieldsValue`. The callbacks that promise `Values` (`validateFields`, `onvalueschange`) read it as `Values`. */
  #collect(names?: true | readonly FormNamePath[] | GetFieldsOptions, options?: GetFieldsOptions): Values {
    void this.#version;
    const isList = Array.isArray(names);
    const filter = options?.filter ?? (names && names !== true && !isList ? (names as GetFieldsOptions).filter : undefined);
    const data = this.#data();
    if (names === true) return clone(data) as Values;
    const paths = isList ? (names as readonly FormNamePath[]).map(toPath) : this.#registeredPaths();
    const result: Record<string, unknown> = {};
    for (const path of paths) {
      if (filter) {
        const meta = this.fieldMeta(path);
        if (!filter({ touched: meta.touched, validating: meta.validating })) continue;
      }
      setIn(result, path, clone(getIn(data, path)));
    }
    return result as Values;
  }

  getFieldError(name: FormNamePath): string[] {
    return [...this.fieldMeta(toPath(name)).errors];
  }

  getFieldWarning(name: FormNamePath): string[] {
    return [...this.fieldMeta(toPath(name)).warnings];
  }

  getFieldsError(names?: readonly FormNamePath[]): FormFieldError[] {
    void this.#version;
    const paths = names ? names.map(toPath) : this.#registeredPaths();
    return paths.map((path) => {
      const meta = this.fieldMeta(path);
      return { name: path, errors: [...meta.errors], warnings: [...meta.warnings] };
    });
  }

  isFieldTouched(name: FormNamePath): boolean {
    return this.fieldMeta(toPath(name)).touched;
  }

  /** Whether any (or, with `allTouched`, every) listed field was touched; no list: every field that has an item. */
  isFieldsTouched(names?: readonly FormNamePath[], allTouched = false): boolean {
    void this.#version;
    const paths = names ? names.map(toPath) : this.#registeredPaths();
    if (paths.length === 0) return false;
    const touched = (path: FormNamePathPart[]) => this.fieldMeta(path).touched;
    return allTouched ? paths.every(touched) : paths.some(touched);
  }

  isFieldValidating(name: FormNamePath): boolean {
    return this.fieldMeta(toPath(name)).validating;
  }

  // ---- writing --------------------------------------------------------------------------------------------------

  /** Sets a value and clears the messages of the fields it reaches. It is not a user change: no callback, no validation. */
  setFieldValue<K extends keyof Values>(name: K, value: Values[K]): void;
  setFieldValue(name: readonly FormNamePathPart[], value: unknown): void;
  setFieldValue(name: FormNamePath, value: unknown): void {
    const path = toPath(name);
    setIn(this.#data(), path, value);
    this.#settle(path);
    this.#clearReached([path]);
  }

  /** Merges values into the store and clears the messages of the fields they reach. No callback, no validation. */
  setFieldsValue(values: FormDeepPartial<Values>): void {
    mergeDeep(this.#data(), values as Record<string, unknown>);
    const written = leafPaths(values);
    this.#settle(undefined, written);
    this.#clearReached(written);
  }

  /** Sets the state of fields: any of the value, `touched`, `validating`, `errors`, `warnings`. */
  setFields(fields: readonly FormFieldData[]): void {
    for (const field of fields) {
      const key = pathKey(field.name);
      if ('value' in field) {
        setIn(this.#data(), field.name, field.value);
        this.#settle(field.name);
      }
      const patch: Partial<FieldMeta> = {};
      if (field.touched !== undefined) patch.touched = field.touched;
      if (field.validating !== undefined) patch.validating = field.validating;
      if (field.errors !== undefined) patch.errors = [...field.errors];
      if (field.warnings !== undefined) patch.warnings = [...field.warnings];
      if (field.errors !== undefined || field.warnings !== undefined) patch.validated = true;
      // The state of a check given from code ends the check of the store; a `touched` flag alone leaves it running.
      if (patch.validated || patch.validating !== undefined) {
        this.#stopWaitingFor(key);
        this.#patch(key, { ...this.#cancel(key), ...patch });
      } else if (patch.touched !== undefined) this.#patch(key, patch);
    }
  }

  /** Back to the initial values (all fields, or the listed ones), with no touched flags and no messages. */
  resetFields(names?: readonly FormNamePath[]): void {
    if (!names) {
      this.#replaceData(this.#startValues());
      this.#settle();
      for (const key of [...this.#meta.keys()]) this.#clearKey(key, true);
      for (const entry of this.#entries.values()) this.#clearKey(pathKey(entry.path()), true);
      return;
    }
    const data = this.#data();
    const base = this.#startValues();
    for (const name of names) {
      const path = toPath(name);
      const initial = getIn(base, path);
      if (initial === undefined) deleteIn(data, path);
      else setIn(data, path, clone(initial));
      this.#settle(path);
      this.#clearKey(pathKey(path), true);
      // A reset of `user` is a reset of `user.name` too.
      for (const inner of this.#registeredPaths()) if (isPrefix(path, inner)) this.#clearKey(pathKey(inner), true);
    }
  }

  /** What the fields start with: the values of the form, and the `initialValue` of the items where it has none. */
  #startValues(): Record<string, unknown> {
    const base = clone(this.#initial);
    for (const { path, value } of this.#itemInitials.values()) {
      if (getIn(base, path) === undefined && value !== undefined) setIn(base, path, clone(value));
    }
    return base;
  }

  // ---- validation -----------------------------------------------------------------------------------------------

  /**
   * Validates the fields that have an item (or the listed ones) and resolves with their values. A failure rejects with
   * `{ values, errorFields, outOfDate }`. A field with only warnings does not fail. A value that changed while the rules ran
   * is one they have not seen: the rules of that field and of those that depend on it run again, silently for a field that
   * was reset meanwhile.
   */
  async validateFields(
    names?: readonly FormNamePath[],
    config: FormValidateConfig = {}
  ): Promise<Values> {
    const run = ++this.#validateRun;
    const errorFields: FormFieldError[] = [];
    // Without tracking: an effect that starts a validation does not depend on the values.
    const snapshot = () =>
      untrack(() => this.#collect([...this.#entries.values()].flatMap((entry) => [entry.path(), ...entry.dependencies()])));
    let before = snapshot();
    let targets = this.#select(names, config);
    const seen: FieldEntry[] = [];
    const silent = config.validateOnly === true;
    // A check that shows its state writes the state of the field at once; only a reset (or leaving) takes it away.
    const wasReset = (name: FormNamePathPart[]) => !silent && !this.#meta.has(pathKey(name));
    for (let round = 0; targets.length > 0 && errorFields.length === 0 && round < MAX_ROUNDS; round++) {
      const runs = targets.map((entry) => this.#validate(entry, null, silent || (seen.includes(entry) && wasReset(entry.path()))));
      seen.push(...targets);
      const results = await Promise.all(runs);
      targets.forEach((entry, index) => {
        const result = results[index];
        if (result && result.errors.length > 0) {
          errorFields.push({ name: entry.path(), errors: result.errors, warnings: result.warnings });
        }
      });
      const checked = before;
      const now = (before = snapshot());
      const again = snapshot();
      // A getter that makes a new object on every read gives nothing to compare.
      const moved = (path: readonly FormNamePathPart[]) =>
        !isEqual(getIn(checked, path), getIn(now, path)) && isEqual(getIn(now, path), getIn(again, path));
      targets = this.#select(names, config).filter(
        (entry) => !seen.includes(entry) || moved(entry.path()) || entry.dependencies().some(moved)
      );
    }
    const values = untrack(() => this.#collect(names));
    errorFields.sort((a, b) => this.#documentOrder(a.name, b.name));
    if (errorFields.length > 0) {
      const outOfDate = run !== this.#validateRun || errorFields.every(({ name }) => wasReset(name));
      const info: FormFinishFailedInfo<Values> = { values, errorFields, outOfDate };
      throw info;
    }
    return values;
  }

  /** Does what a submit button does: validate, then `onfinish` or `onfinishfailed`. Needs a mounted `Form`. */
  submit(): void {
    this.#hooks.submit?.();
  }

  /** The name of the first of these fields that can be seen; the first of all when none can. */
  firstShown(fields: readonly FormFieldError[]): FormNamePathPart[] {
    const shown = fields.find((field) => {
      const entry = this.#entryOf(field.name);
      // `checkVisibility` also knows an item inside something hidden (a closed tab); older browsers lack it.
      return entry !== undefined && !entry.hidden?.() && entry.container()?.checkVisibility?.() !== false;
    });
    return (shown ?? fields[0]).name;
  }

  #entryOf(name: FormNamePath): FieldEntry | undefined {
    const key = pathKey(toPath(name));
    return [...this.#entries.values()].find((candidate) => pathKey(candidate.path()) === key);
  }

  /** Scrolls a field into view, its label and message included, and focuses its control with `{ focus: true }`. */
  scrollToField(name: FormNamePath, options: FormScrollOptions = {}): void {
    const entry = this.#entryOf(name);
    if (!entry || typeof document === 'undefined') return;
    const { focus, ...scroll } = options;
    const element = document.getElementById(entry.controlId()) ?? entry.container();
    if (!element) return;
    const target = focusTarget(element) ?? element;
    // An item higher than the screen cannot be shown whole: its control is what has to be seen.
    const item = target.closest<HTMLElement>('.ads-form-item');
    const shown = item && item.offsetHeight <= window.innerHeight ? item : target;
    // `scrollIntoView` is missing in some test environments; focusing still works there.
    if (typeof shown.scrollIntoView === 'function') shown.scrollIntoView({ block: 'nearest', ...scroll });
    if (focus) target.focus({ preventScroll: true });
  }

  // ---- called by the items --------------------------------------------------------------------------------------

  /** The user changed the field: store it, mark it touched, tell the form, validate, and re-validate its dependents. */
  userChange(entry: FieldEntry, value: unknown): void {
    const path = entry.path();
    setIn(this.#current(), path, value);
    // The value is written by the store itself, so the watcher of the model must not report it a second time.
    this.#settle(path);
    if (this.#entries.has(entry.id)) this.#changed(entry, value);
    else this.#changedEarly(entry, value);
  }

  /**
   * Called by an item inside an effect. With a model, a value that differs from what the store last knew was changed from
   * outside (a control that binds the model, or code that assigns to it): it is a user change (Q5 A).
   */
  observe(entry: FieldEntry): void {
    const model = this.#model;
    if (!model) return;
    const path = entry.path();
    // The deep copy reads every part of the value, so the effect runs again when any part of it changes.
    const current = clone(getIn(model, path));
    untrack(() => {
      if (isEqual(this.#seen.get(pathKey(path)), current)) return;
      this.#remember(path);
      this.#changed(entry, current);
    });
  }

  /**
   * A change that came before its item registered (a text typed into the server HTML, which a control passes on when it
   * mounts) waits until all the items have registered: `all` then has every field. Nothing is sent when the item is gone by
   * then, or when code has set another value.
   */
  #changedEarly(entry: FieldEntry, value: unknown): void {
    const typed = clone(value);
    queueMicrotask(() => {
      if (this.#entries.has(entry.id) && isEqual(this.valueAt(entry.path()), typed)) this.#changed(entry, typed);
    });
  }

  /** What follows a change by the user, however it came: touched, the callbacks, validation, the dependents. */
  #changed(entry: FieldEntry, value: unknown): void {
    const path = entry.path();
    const key = pathKey(path);
    this.#patch(key, { ...this.#cancel(key), touched: true });
    if (this.#hooks.onvalueschange) {
      const changed: Record<string, unknown> = {};
      setIn(changed, path, clone(value));
      this.#hooks.onvalueschange(changed, this.#collect());
    }
    this.#emit([path]);
    if (entry.triggers().includes('change')) {
      if (entry.composing()) this.#pending.add(entry.id);
      else this.#schedule(entry, 'change');
    }
    this.#revalidateDependents(entry);
  }

  /** The control of a field lost focus. */
  blur(entry: FieldEntry): void {
    if (!entry.triggers().includes('blur')) return;
    this.#patch(pathKey(entry.path()), { touched: true });
    this.#schedule(entry, 'blur');
  }

  /** An IME composition in the control ended: a held-back `change` validation runs now. */
  compositionEnd(entry: FieldEntry): void {
    if (this.#pending.delete(entry.id)) this.#schedule(entry, 'change');
  }

  // ---- inside ---------------------------------------------------------------------------------------------------

  /** Takes the values of the items that left out of the data, unless another item has the name by now. */
  #sweep(): void {
    const left = this.#left;
    this.#left = [];
    for (const { key, path, model } of left) {
      if (this.#has(key)) continue;
      deleteIn(model ?? this.#values, path);
      this.#settle(path);
    }
  }

  #has(key: string): boolean {
    return [...this.#entries.values()].some((entry) => pathKey(entry.path()) === key);
  }

  /** Tells the readers of `getFieldsValue()` that the set of fields changed. It reads nothing, so an effect may call it. */
  #bump(): void {
    const current = untrack(() => this.#version);
    this.#version = current + 1;
  }

  /** The object that holds the values: the consumer's model, or the store's own. A read here is tracked. */
  #data(): Record<string, unknown> {
    return this.#model ?? this.#values;
  }

  /** The same, read without tracking, for what runs inside an effect or an event. */
  #current(): Record<string, unknown> {
    return untrack(() => this.#model ?? this.#values);
  }

  /** Writes a whole set of values in place (the model keeps its identity); the store's own values are replaced. */
  #replaceData(base: Record<string, unknown>): void {
    const model = untrack(() => this.#model);
    if (!model) {
      this.#values = base;
      return;
    }
    const keys = dataKeys(base);
    for (const key of dataKeys(model)) if (!keys.includes(key)) delete model[key];
    for (const key of keys) setIn(model, [key], base[key]);
  }

  /** Remembers the value a registered field has now, as the one the store knows. Reads without tracking: it runs in effects. */
  #remember(path: readonly FormNamePathPart[]): void {
    this.#seen.set(
      pathKey(path),
      untrack(() => clone(getIn(this.#model ?? this.#values, path)))
    );
  }

  /**
   * After a write by the store: remember the values of the fields it may have touched (all, or those around `path`). A name
   * whose item has just left keeps what is written to it (`written`: the paths of the write, all when not given).
   */
  #settle(path?: readonly FormNamePathPart[], written = path && [path]): void {
    for (const entry of this.#entries.values()) if (!path || isNear(path, entry.path())) this.#remember(entry.path());
    this.#left = this.#left.filter((left) => written && !written.some((one) => isNear(one, left.path)));
  }

  #registeredPaths(): FormNamePathPart[][] {
    const seen: Record<string, true> = Object.create(null);
    const paths: FormNamePathPart[][] = [];
    for (const entry of this.#entries.values()) {
      const path = entry.path();
      const key = pathKey(path);
      if (seen[key]) continue;
      seen[key] = true;
      paths.push(path);
    }
    return paths;
  }

  #patch(key: string, patch: Partial<FieldMeta>): void {
    this.#meta.set(key, { ...(this.#meta.get(key) ?? EMPTY), ...patch });
  }

  /** Drops the messages of the fields a write reaches: those named, those inside them and those around them. */
  #clearReached(paths: readonly FormNamePathPart[][]): void {
    const reached: Record<string, true> = Object.create(null);
    for (const path of paths) reached[pathKey(path)] = true;
    for (const mine of this.#registeredPaths()) {
      if (paths.some((path) => isNear(path, mine))) reached[pathKey(mine)] = true;
    }
    for (const key of Object.keys(reached)) this.#clearKey(key);
  }

  /** The running check of a field comes too late: its result is dropped. Gives what to write to end its `validating` flag. */
  #cancel(key: string): Partial<FieldMeta> {
    const last = this.#runs.get(key) ?? { id: 0, checking: false };
    this.#runs.set(key, { id: last.id + 1, checking: false });
    return last.checking ? { validating: false } : {};
  }

  /** Drops the check of an item that has not started: it waits for the debounce or for the end of an IME composition. */
  #stopWaiting(entry: FieldEntry): void {
    this.#stopWait(entry);
    this.#pending.delete(entry.id);
  }

  #stopWait(entry: FieldEntry): void {
    this.#waits.get(entry.id)?.();
    this.#waits.delete(entry.id);
  }

  #stopWaitingFor(key: string): void {
    for (const entry of this.#entries.values()) if (pathKey(entry.path()) === key) this.#stopWaiting(entry);
  }

  /** Drops the messages of a field and cancels what is running or waiting for it; `all` drops the touched flag too. */
  #clearKey(key: string, all = false): void {
    this.#cancel(key);
    this.#stopWaitingFor(key);
    const current = this.#meta.get(key);
    if (!current) return;
    if (all) this.#meta.delete(key);
    else this.#meta.set(key, { ...current, validating: false, validated: false, errors: [], warnings: [] });
  }

  #fieldData(path: FormNamePathPart[]): FormFieldData {
    const meta = this.fieldMeta(path);
    return {
      name: path,
      value: clone(getIn(this.#current(), path)),
      touched: meta.touched,
      validating: meta.validating,
      errors: [...meta.errors],
      warnings: [...meta.warnings]
    };
  }

  #emit(paths: FormNamePathPart[][]): void {
    const hook = this.#hooks.onfieldschange;
    if (!hook) return;
    hook(
      paths.map((path) => this.#fieldData(path)),
      this.#registeredPaths().map((path) => this.#fieldData(path))
    );
  }

  /** The items a validation addresses. */
  #select(names: readonly FormNamePath[] | undefined, config: FormValidateConfig): FieldEntry[] {
    let entries = [...this.#entries.values()];
    if (names) {
      const wanted = names.map(toPath);
      entries = entries.filter((entry) => {
        const path = entry.path();
        return wanted.some((name) => pathKey(name) === pathKey(path) || (config.recursive === true && isPrefix(name, path)));
      });
    }
    if (config.dirty) {
      entries = entries.filter((entry) => {
        const meta = this.fieldMeta(entry.path());
        return meta.touched || meta.validated;
      });
    }
    return entries;
  }

  #documentOrder(a: FormNamePathPart[], b: FormNamePathPart[]): number {
    const container = (path: FormNamePathPart[]) =>
      [...this.#entries.values()].find((entry) => pathKey(entry.path()) === pathKey(path))?.container() ?? null;
    const first = container(a);
    const second = container(b);
    if (!first || !second || first === second) return 0;
    return first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  }

  /** The rules that run on a trigger (`null`: all of them). */
  #rulesFor(entry: FieldEntry, trigger: FormValidateTrigger | null): FormRuleConfig[] {
    const itemTriggers = entry.triggers();
    return entry.rules().filter((rule) => {
      if (trigger === null) return true;
      const own = asList(rule.validateTrigger);
      return (own.length > 0 ? own : itemTriggers).includes(trigger);
    });
  }

  /**
   * Runs the rules of a field. `silent` computes the result and touches nothing (`validateOnly`). Resolves `null` when
   * no rule is bound to the trigger, so the status stays as it was.
   */
  async #validate(entry: FieldEntry, trigger: FormValidateTrigger | null, silent = false): Promise<Validation | null> {
    const path = entry.path();
    const key = pathKey(path);
    const rules = this.#rulesFor(entry, trigger);
    if (rules.length === 0 && trigger !== null) return null;
    // A silent run has no number, so it is never the latest one.
    let run = 0;
    if (!silent) {
      // A run of all the rules has seen what a waiting check would see.
      if (trigger === null) this.#stopWait(entry);
      this.#cancel(key);
      run = this.#runs.get(key)!.id;
      this.#runs.set(key, { id: run, checking: true });
      this.#patch(key, { validating: true });
      this.#emit([path]);
    }
    let result: Validation;
    try {
      result = await runRules({
        value: clone(getIn(this.#current(), path)),
        rules,
        first: entry.validateFirst(),
        messages: mergeMessages(this.#hooks.messages?.()),
        variables: entry.variables()
      });
    } catch (error) {
      if (this.#runs.get(key)?.id === run) this.#patch(key, this.#cancel(key));
      throw error;
    }
    if (this.#runs.get(key)?.id === run) {
      this.#patch(key, { ...this.#cancel(key), validated: true, errors: result.errors, warnings: result.warnings });
      this.#emit([path]);
    }
    return result;
  }

  /**
   * Starts a validation after the item's debounce. A newer change replaces a waiting one. While the mouse is pressed on
   * something else, the start waits for its click: a message that comes or goes could move the button from under it.
   * `source` is the item that the user changes, when it is another one.
   */
  #schedule(entry: FieldEntry, trigger: FormValidateTrigger | null, source = entry): void {
    this.#stopWait(entry);
    const run = () => {
      this.#waits.delete(entry.id);
      this.#validate(entry, trigger).catch((error) => {
        console.error('Form: a validation failed with an error.', error);
      });
    };
    const start = () => {
      const pressed = pressTarget();
      if (pressed && (trigger === 'blur' || !source.container()?.contains(pressed))) this.#waits.set(entry.id, afterPress(run));
      else run();
    };
    const delay = entry.debounce();
    if (delay !== undefined && delay > 0) {
      const timer = setTimeout(start, delay);
      this.#waits.set(entry.id, () => clearTimeout(timer));
    } else start();
  }

  /** The items that list the changed field as a dependency are validated again if they were touched or validated. */
  #revalidateDependents(source: FieldEntry): void {
    const changed = source.path();
    for (const entry of this.#entries.values()) {
      const related = entry.dependencies().some((dependency) => isNear(dependency, changed));
      if (!related) continue;
      const meta = this.fieldMeta(entry.path());
      if (meta.touched || meta.validated || meta.errors.length > 0 || meta.warnings.length > 0) this.#schedule(entry, null, source);
    }
  }
}

/** Makes the store of a form: pass it to `<Form {form}>` and call its methods. */
export function createForm<Values extends object = Record<string, unknown>>(): FormStore<Values> {
  return new FormStore<Values>();
}
