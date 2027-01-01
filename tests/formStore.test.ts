import { flushSync } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { pathText, toPath } from '../src/lib/Form/path.js';
import { createForm, type FieldEntry, type FormStore } from '../src/lib/Form/store.svelte.js';
import type { FormFinishFailedInfo, FormNamePath, FormRuleConfig, FormValidateTrigger } from '../src/lib/Form/types.js';
import { watchPress } from '../src/lib/internal/press.js';
import { track } from './helpers/track.svelte.js';

interface EntryOptions {
  rules?: FormRuleConfig[];
  triggers?: FormValidateTrigger[];
  first?: boolean | 'parallel';
  debounce?: number;
  deps?: FormNamePath[];
  preserve?: boolean;
  container?: HTMLElement | null;
  controlId?: string;
}

/** What an item would tell the store, as a plain object, so the store can be tested without a component. */
function entry(name: FormNamePath, options: EntryOptions = {}) {
  const path = toPath(name);
  const state = { composing: false };
  const item: FieldEntry = {
    id: Symbol(pathText(path)),
    path: () => path,
    rules: () => options.rules ?? [],
    triggers: () => options.triggers ?? ['change'],
    validateFirst: () => options.first ?? false,
    debounce: () => options.debounce,
    dependencies: () => (options.deps ?? []).map(toPath),
    variables: () => ({ name: pathText(path) }),
    preserve: () => options.preserve ?? true,
    composing: () => state.composing,
    controlId: () => options.controlId ?? `id-${pathText(path)}`,
    container: () => options.container ?? null
  };
  return { item, state };
}

const required: FormRuleConfig = { required: true, message: 'needed' };

function mounted(names: Record<string, EntryOptions> = {}, initial: Record<string, unknown> = {}) {
  const form = createForm();
  form.init(initial);
  // A key with commas is a path: 'user,age' is ['user', 'age'].
  const items = Object.fromEntries(
    Object.entries(names).map(([name, options]) => [name, entry(name.includes(',') ? name.split(',') : name, options)])
  );
  for (const { item } of Object.values(items)) form.register(item);
  return { form, items };
}

/** Lets the promises of a validation run: with fake timers by advancing them, otherwise by waiting a moment. */
const settle = async () => {
  if (vi.isFakeTimers()) await vi.advanceTimersByTimeAsync(0);
  else await new Promise((resolve) => setTimeout(resolve, 5));
  await Promise.resolve();
};

afterEach(() => {
  vi.useRealTimers();
});

/** Reads what the store says about a field after the asynchronous validation has settled. */
const failure = async (form: FormStore, names?: FormNamePath[]): Promise<FormFinishFailedInfo> => {
  try {
    await form.validateFields(names);
  } catch (info) {
    return info as FormFinishFailedInfo;
  }
  throw new Error('the validation passed');
};

describe('STORE-1: reactive reads', () => {
  it('a read in an effect runs again when the value changes, and only then', () => {
    const { form } = mounted({ a: {}, b: {} }, { a: 1, b: 1 });
    const reads = track(() => form.getFieldValue('a'));
    expect(reads.values).toEqual([1]);
    form.setFieldValue('b', 2);
    flushSync();
    expect(reads.values).toEqual([1]);
    form.setFieldValue('a', 5);
    flushSync();
    expect(reads.values).toEqual([1, 5]);
    reads.stop();
  });

  it('a nested value is reactive by its path', () => {
    const { form } = mounted({}, { user: { name: 'a', age: 1 } });
    const name = track(() => form.getFieldValue(['user', 'name']));
    form.setFieldValue(['user', 'age'], 2);
    flushSync();
    expect(name.values).toEqual(['a']);
    form.setFieldValue(['user', 'name'], 'b');
    flushSync();
    expect(name.values).toEqual(['a', 'b']);
    name.stop();
  });

  it('the messages and the flags are reactive', async () => {
    const { form } = mounted({ a: { rules: [required] } }, { a: '' });
    const errors = track(() => form.getFieldError('a').join('|'));
    await failure(form);
    flushSync();
    expect(errors.values.at(-1)).toBe('needed');
    errors.stop();
  });

  it('getFieldsValue() follows the set of items that are mounted', () => {
    const form = createForm();
    form.init({ a: 1, b: 2 });
    const all = track(() => Object.keys(form.getFieldsValue()).join(','));
    expect(all.values).toEqual(['']);
    const a = entry('a');
    const unregister = form.register(a.item);
    flushSync();
    expect(all.values.at(-1)).toBe('a');
    unregister();
    flushSync();
    expect(all.values.at(-1)).toBe('');
    all.stop();
  });
});

describe('STORE-3: initial values and reset', () => {
  it('init gives the values, and a value that is already set is kept', () => {
    const form = createForm();
    form.setFieldValue('a', 'mine');
    form.init({ a: 'initial', b: 'initial' });
    expect(form.getFieldValue('a')).toBe('mine');
    expect(form.getFieldValue('b')).toBe('initial');
  });

  it('the initial values are copied, so a later change of the object does not reach the store', () => {
    const initial = { user: { name: 'a' } };
    const form = createForm();
    form.init(initial);
    initial.user.name = 'changed';
    expect(form.getFieldValue(['user', 'name'])).toBe('a');
  });

  it('an item initialValue is used when the form has none, and the form wins when it has one', () => {
    const form = createForm();
    form.init({ b: 'form' });
    form.setItemInitial(['a'], 'item');
    form.setItemInitial(['b'], 'item');
    expect(form.getFieldValue('a')).toBe('item');
    expect(form.getFieldValue('b')).toBe('form');
  });

  it('resetFields() returns every value to its initial one and clears touched, errors and warnings', async () => {
    const { form, items } = mounted({ a: { rules: [required] }, b: {} }, { a: 'x', b: 'y' });
    form.setItemInitial(['c'], 'item-c');
    form.userChange(items.a.item, '');
    form.userChange(items.b.item, 'changed');
    await failure(form);
    form.setFieldValue('c', 'other');
    form.resetFields();
    expect(form.getFieldsValue(true)).toEqual({ a: 'x', b: 'y', c: 'item-c' });
    expect(form.isFieldTouched('a')).toBe(false);
    expect(form.getFieldError('a')).toEqual([]);
  });

  it('resetFields(names) resets those fields only, and removes a field that has no initial value', () => {
    const { form, items } = mounted({ a: {}, b: {}, extra: {} }, { a: 'x', b: 'y' });
    form.userChange(items.a.item, 'changed-a');
    form.userChange(items.b.item, 'changed-b');
    form.userChange(items.extra.item, 'new');
    form.resetFields(['a', 'extra']);
    expect(form.getFieldValue('a')).toBe('x');
    expect(form.getFieldValue('b')).toBe('changed-b');
    expect(form.getFieldValue('extra')).toBeUndefined();
    expect(form.isFieldTouched('a')).toBe(false);
    expect(form.isFieldTouched('b')).toBe(true);
  });

  it('resetFields(names) gives exactly what resetFields() gives', () => {
    const start = () => {
      const { form } = mounted({ empty: {}, 'user,name': {}, 'user,city': {} }, { empty: null, user: { name: 'Ann' } });
      form.setItemInitial(['empty'], 'item');
      form.setItemInitial(['user', 'city'], 'Oslo');
      form.setFieldsValue({ empty: 'x', user: { name: 'Bob', city: 'Riga' } });
      return form;
    };
    const all = start();
    all.resetFields();
    expect(all.getFieldsValue()).toEqual({ empty: null, user: { name: 'Ann', city: 'Oslo' } });
    const byName = start();
    byName.resetFields(['empty', 'user']);
    expect(byName.getFieldsValue()).toEqual(all.getFieldsValue());
  });

  it('resetFields(names) clears the state of the fields inside a name', async () => {
    const { form, items } = mounted({ 'user,name': { rules: [required] }, other: { rules: [required] } }, { user: { name: '' }, other: '' });
    form.userChange(items['user,name'].item, '');
    await failure(form);
    form.resetFields(['user']);
    expect(form.getFieldError(['user', 'name'])).toEqual([]);
    expect(form.isFieldTouched(['user', 'name'])).toBe(false);
    expect(form.getFieldError('other')).toEqual(['needed']);
  });
});

describe('STORE-4: setting values from code', () => {
  it('setFieldValue clears the messages of the field, runs no validation and calls no callback', async () => {
    const { form, items } = mounted({ a: { rules: [required] } }, { a: '' });
    const onvalueschange = vi.fn();
    form.bind({ onvalueschange });
    await failure(form);
    expect(form.getFieldError('a')).toEqual(['needed']);
    const validator = vi.fn();
    const watcher = entry('w', { rules: [{ validator }] });
    form.register(watcher.item);
    form.setFieldValue('a', 'filled');
    expect(form.getFieldError('a')).toEqual([]);
    expect(form.getFieldValue('a')).toBe('filled');
    expect(onvalueschange).not.toHaveBeenCalled();
    expect(validator).not.toHaveBeenCalled();
    void items;
  });

  it('setFieldsValue merges deeply, keeps the other fields, and clears the messages of the fields it reaches', async () => {
    const { form } = mounted(
      { name: { rules: [required] }, 'user,age': {} },
      { name: '', user: { age: 1, city: 'Oslo' }, other: 1 }
    );
    await failure(form);
    expect(form.getFieldError('name')).toEqual(['needed']);
    form.setFieldsValue({ user: { age: 2 } });
    expect(form.getFieldsValue(true)).toEqual({ name: '', user: { age: 2, city: 'Oslo' }, other: 1 });
    expect(form.getFieldError('name')).toEqual(['needed']);
    form.setFieldsValue({ name: 'filled' });
    expect(form.getFieldError('name')).toEqual([]);
  });

  it('setFieldValue also cancels a validation that is still running', async () => {
    vi.useFakeTimers();
    const slow = { validator: () => new Promise<void>((_, reject) => setTimeout(() => reject('late'), 50)) };
    const { form, items } = mounted({ a: { rules: [slow] } }, { a: 'x' });
    form.userChange(items.a.item, 'y');
    await settle();
    expect(form.isFieldValidating('a')).toBe(true);
    form.setFieldValue('a', 'z');
    await vi.advanceTimersByTimeAsync(100);
    expect(form.getFieldError('a')).toEqual([]);
  });

  it('setFieldValue clears the messages of every field it reaches, inside the name and around it', async () => {
    const names = { user: { rules: [{ validator: () => 'x' in {} }] }, 'user,name': { rules: [required] }, 'user,address,city': { rules: [required] }, other: { rules: [required] } };
    const { form } = mounted(names, { user: { name: '', address: { city: '' } }, other: '' });
    await failure(form);
    form.setFieldValue('user', { name: 'Ann', address: { city: 'Oslo' } });
    expect(form.getFieldsError().map(({ errors }) => errors.length)).toEqual([0, 0, 0, 1]);
    await failure(form);
    expect(form.getFieldError('user')).toHaveLength(1);
    form.setFieldValue(['user', 'name'], 'Bob');
    expect(form.getFieldError('user')).toEqual([]);
  });

  it('a value of a class, a Map, a Set or a file goes in and out as the same object', async () => {
    class Money {
      constructor(public amount: number) {}
      double() {
        return this.amount * 2;
      }
      toJSON() {
        return String(this.amount);
      }
    }
    const values = { price: new Money(2), site: new URL('https://a.b/'), map: new Map([['a', 1]]), set: new Set([1]), file: new File(['x'], 'x.txt') };
    const validator = vi.fn();
    const onvalueschange = vi.fn();
    const onfieldschange = vi.fn();
    const { form, items } = mounted({ price: { rules: [{ validator }] }, site: {}, map: {}, set: {}, file: {} }, values);
    form.bind({ onvalueschange, onfieldschange });
    const finished = (await form.validateFields()) as typeof values;
    for (const key of Object.keys(values) as (keyof typeof values)[]) expect(finished[key]).toBe(values[key]);
    expect(finished.price.double()).toBe(4);
    expect((form.getFieldsValue(true) as typeof values).price).toBe(values.price);
    expect(validator.mock.calls[0][1]).toBe(values.price);
    const next = new Money(3);
    form.userChange(items.price.item, next);
    expect(onvalueschange.mock.calls[0][0].price).toBe(next);
    expect(onfieldschange.mock.lastCall![0][0].value).toBe(next);
    // A second `init` (the same store in a new Form) keeps what is set.
    form.init({});
    expect(form.getFieldValue('price')).toBe(next);
  });
});

describe('STORE-5: getFieldsValue', () => {
  const build = () => mounted({ a: {}, 'b,c': {} }, { a: 1, b: { c: 2, d: 3 }, loose: 4 });

  it('with no argument it gives the registered fields as a nested object', () => {
    const { form } = build();
    // `b.c` has an item, `b.d` and `loose` do not.
    expect(form.getFieldsValue()).toEqual({ a: 1, b: { c: 2 } });
  });

  it('true gives every value in the store, a list gives the paths in it, and the result is a copy', () => {
    const { form } = build();
    expect(form.getFieldsValue(true)).toEqual({ a: 1, b: { c: 2, d: 3 }, loose: 4 });
    expect(form.getFieldsValue(['a', ['b', 'd']])).toEqual({ a: 1, b: { d: 3 } });
    const copy = form.getFieldsValue(true) as { b: { c: number } };
    copy.b.c = 99;
    expect(form.getFieldValue(['b', 'c'])).toBe(2);
  });

  it('a filter keeps the fields it accepts, given alone or as the second argument', () => {
    const { form, items } = mounted({ a: {}, b: {} }, { a: 1, b: 2 });
    form.userChange(items.a.item, 10);
    expect(form.getFieldsValue({ filter: (meta) => meta.touched })).toEqual({ a: 10 });
    expect(form.getFieldsValue(undefined, { filter: (meta) => !meta.touched })).toEqual({ b: 2 });
  });
});

describe('STORE-6: the flags and the messages of a field', () => {
  it('touched after a user change, and not after a value set from code', () => {
    const { form, items } = mounted({ a: {}, b: {} }, { a: '', b: '' });
    form.userChange(items.a.item, 'x');
    form.setFieldValue('b', 'y');
    expect(form.isFieldTouched('a')).toBe(true);
    expect(form.isFieldTouched('b')).toBe(false);
  });

  it('isFieldsTouched: any, all, and none for an empty list of fields', () => {
    const { form, items } = mounted({ a: {}, b: {} }, { a: '', b: '' });
    expect(form.isFieldsTouched()).toBe(false);
    form.userChange(items.a.item, 'x');
    expect(form.isFieldsTouched()).toBe(true);
    expect(form.isFieldsTouched(['a', 'b'], true)).toBe(false);
    form.userChange(items.b.item, 'x');
    expect(form.isFieldsTouched(['a', 'b'], true)).toBe(true);
    expect(createForm().isFieldsTouched()).toBe(false);
  });

  it('getFieldsError lists every field with its errors and warnings', async () => {
    const { form } = mounted(
      { a: { rules: [required, { required: true, message: 'soft', warningOnly: true }] }, b: {} },
      { a: '', b: 'ok' }
    );
    await failure(form);
    expect(form.getFieldsError()).toEqual([
      { name: ['a'], errors: ['needed'], warnings: ['soft'] },
      { name: ['b'], errors: [], warnings: [] }
    ]);
    expect(form.getFieldWarning('a')).toEqual(['soft']);
    expect(form.getFieldsError(['b'])).toEqual([{ name: ['b'], errors: [], warnings: [] }]);
  });

  it('isFieldValidating is true while a rule runs', async () => {
    vi.useFakeTimers();
    const slow = { validator: () => new Promise<void>((resolve) => setTimeout(resolve, 50)) };
    const { form } = mounted({ a: { rules: [slow] } }, { a: 'x' });
    const pending = form.validateFields();
    await settle();
    expect(form.isFieldValidating('a')).toBe(true);
    await vi.advanceTimersByTimeAsync(60);
    await pending;
    expect(form.isFieldValidating('a')).toBe(false);
  });

  it('setFields sets the value and the state of fields', () => {
    const { form } = mounted({ a: {} }, { a: '' });
    form.setFields([{ name: ['a'], value: 'v', touched: true, errors: ['e'], warnings: ['w'] }]);
    expect(form.getFieldValue('a')).toBe('v');
    expect(form.isFieldTouched('a')).toBe(true);
    expect(form.getFieldError('a')).toEqual(['e']);
    expect(form.getFieldWarning('a')).toEqual(['w']);
    form.setFields([{ name: ['a'], errors: [] }]);
    expect(form.getFieldError('a')).toEqual([]);
    expect(form.getFieldValue('a')).toBe('v');
  });

  /** A field with a check that takes 50 ms, started and not finished. */
  const checking = async (options: EntryOptions = {}) => {
    vi.useFakeTimers();
    const slow: FormRuleConfig = { validator: () => new Promise<void>((_, reject) => setTimeout(() => reject('Taken'), 50)) };
    const { form, items } = mounted({ a: { rules: [slow], ...options } }, { a: 'x' });
    form.validateFields().catch(() => {});
    await settle();
    expect(form.isFieldValidating('a')).toBe(true);
    return { form, item: items.a.item };
  };

  it('typing during a check ends its validating flag when no new check starts', async () => {
    const { form, item } = await checking({ triggers: ['blur'] });
    const onfieldschange = vi.fn();
    form.bind({ onfieldschange });
    form.userChange(item, 'y');
    expect(form.isFieldValidating('a')).toBe(false);
    expect(onfieldschange.mock.lastCall![0][0].validating).toBe(false);
    await vi.advanceTimersByTimeAsync(100);
    expect(form.getFieldError('a')).toEqual([]);
    expect(form.isFieldValidating('a')).toBe(false);
  });

  it('validateOnly during a check leaves that check alone', async () => {
    const { form } = await checking();
    form.validateFields(['a'], { validateOnly: true }).catch(() => {});
    await vi.advanceTimersByTimeAsync(100);
    expect(form.isFieldValidating('a')).toBe(false);
    expect(form.getFieldError('a')).toEqual(['Taken']);
  });

  it('setFields during a check: touched lets it finish, messages of the application end it', async () => {
    const first = await checking();
    first.form.setFields([{ name: ['a'], touched: true }]);
    expect(first.form.isFieldValidating('a')).toBe(true);
    await vi.advanceTimersByTimeAsync(100);
    expect(first.form.isFieldValidating('a')).toBe(false);
    expect(first.form.getFieldError('a')).toEqual(['Taken']);

    const second = await checking();
    second.form.setFields([{ name: ['a'], errors: ['Mine'] }]);
    expect(second.form.isFieldValidating('a')).toBe(false);
    await vi.advanceTimersByTimeAsync(100);
    expect(second.form.getFieldError('a')).toEqual(['Mine']);
  });

  it('a validating flag that the application set stays until the application ends it', async () => {
    const { form, item } = await checking({ triggers: ['blur'] });
    form.setFields([{ name: ['a'], validating: true }]);
    form.userChange(item, 'y');
    await vi.advanceTimersByTimeAsync(100);
    expect(form.isFieldValidating('a')).toBe(true);
    form.setFields([{ name: ['a'], validating: false }]);
    expect(form.isFieldValidating('a')).toBe(false);
  });
});

describe('STORE-2: a field named as something every object inherits', () => {
  it.each(['constructor', 'toString', 'valueOf'])('%s: is written, read, collected, reported and reset as any other', async (name) => {
    const { form, items } = mounted({ [name]: { rules: [required] }, b: {} }, { b: 1 });
    const { values, stop } = track(() => form.getFieldValue(name));
    expect((await failure(form)).errorFields.map((f) => f.name)).toEqual([[name]]);
    form.userChange(items[name].item, 'Lotus');
    flushSync();
    expect(values).toEqual([undefined, 'Lotus']);
    stop();
    await expect(form.validateFields()).resolves.toEqual({ [name]: 'Lotus', b: 1 });
    expect(form.getFieldsValue(true)).toEqual({ [name]: 'Lotus', b: 1 });
    form.setFieldsValue({ [name]: 'Ford' });
    expect(form.getFieldValue(name)).toBe('Ford');
    form.resetFields();
    expect(form.getFieldValue(name)).toBeUndefined();
    expect(form.isFieldTouched(name)).toBe(false);
  });

  it('a model loses on reset what it did not have at mount', () => {
    const model: Record<string, unknown> = { a: 1 };
    const { form } = mounted({ a: {}, constructor: {} });
    form.init(undefined, model);
    form.setFieldValue('constructor', 'Lotus');
    expect(Object.entries(model)).toEqual([['a', 1], ['constructor', 'Lotus']]);
    form.resetFields();
    expect(Object.entries(model)).toEqual([['a', 1]]);
  });
});

describe('STORE-7: validateFields', () => {
  it('resolves with the values of the registered fields', async () => {
    const { form } = mounted({ a: { rules: [required] }, b: {} }, { a: 'x', b: 'y', loose: 1 });
    await expect(form.validateFields()).resolves.toEqual({ a: 'x', b: 'y' });
  });

  it('rejects with the values, the failing fields and outOfDate', async () => {
    const { form } = mounted({ a: { rules: [required] }, b: { rules: [required] }, c: {} }, { a: '', b: 'ok', c: '' });
    const info = await failure(form);
    expect(info.errorFields).toEqual([{ name: ['a'], errors: ['needed'], warnings: [] }]);
    expect(info.values).toEqual({ a: '', b: 'ok', c: '' });
    expect(info.outOfDate).toBe(false);
  });

  it('a field with only warnings does not fail the validation', async () => {
    const { form } = mounted({ a: { rules: [{ required: true, message: 'soft', warningOnly: true }] } }, { a: '' });
    await expect(form.validateFields()).resolves.toEqual({ a: '' });
    expect(form.getFieldWarning('a')).toEqual(['soft']);
  });

  it('a list of names validates those fields, and recursive also the fields below a path', async () => {
    const { form } = mounted(
      { a: { rules: [required] }, 'u,name': { rules: [required] }, 'u,age': { rules: [required] } },
      { a: '', u: { name: '', age: '' } }
    );
    expect((await failure(form, ['a'])).errorFields.map((f) => f.name)).toEqual([['a']]);
    expect(await form.validateFields(['u']).then(() => 'ok')).toBe('ok');
    const config = { recursive: true };
    await expect(form.validateFields(['u'], config)).rejects.toMatchObject({
      errorFields: [{ name: ['u', 'name'] }, { name: ['u', 'age'] }]
    });
  });

  it('dirty validates only the fields that were touched or validated', async () => {
    const { form, items } = mounted({ a: { rules: [required] }, b: { rules: [required] } }, { a: '', b: '' });
    form.userChange(items.a.item, '');
    await settle();
    await expect(form.validateFields(undefined, { dirty: true })).rejects.toMatchObject({
      errorFields: [{ name: ['a'] }]
    });
  });

  it('validateOnly computes the result and shows nothing', async () => {
    const { form } = mounted({ a: { rules: [required] } }, { a: '' });
    await expect(form.validateFields(undefined, { validateOnly: true })).rejects.toMatchObject({
      errorFields: [{ name: ['a'], errors: ['needed'] }]
    });
    expect(form.getFieldError('a')).toEqual([]);
    expect(form.isFieldValidating('a')).toBe(false);
  });

  it('a validation that a newer one superseded says outOfDate', async () => {
    vi.useFakeTimers();
    const slow = { validator: () => new Promise<void>((_, reject) => setTimeout(() => reject('slow'), 50)) };
    const { form } = mounted({ a: { rules: [slow] } }, { a: 'x' });
    const first = form.validateFields().catch((info: FormFinishFailedInfo) => info);
    const second = form.validateFields().catch((info: FormFinishFailedInfo) => info);
    await vi.advanceTimersByTimeAsync(100);
    expect((await first).outOfDate).toBe(true);
    expect((await second).outOfDate).toBe(false);
  });

  it('an empty list of names checks no field', async () => {
    const { form } = mounted({ a: { rules: [required] } }, { a: '' });
    await expect(form.validateFields([])).resolves.toEqual({});
    await expect(form.validateFields([], { recursive: true })).resolves.toEqual({});
    expect(form.getFieldError('a')).toEqual([]);
    expect((await failure(form)).errorFields.map((f) => f.name)).toEqual([['a']]);
  });

  /** A rule that takes 50 ms and passes; `seen` lists the values it was given. */
  const slowRule = (seen: unknown[] = [], write?: () => void): FormRuleConfig => ({
    validator: async (_, value) => {
      seen.push(value);
      write?.();
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  });

  it('a value that changed while the rules ran is checked before it is resolved', async () => {
    vi.useFakeTimers();
    const { form, items } = mounted({ name: { rules: [required] }, login: { rules: [slowRule()] } }, { name: 'Ann', login: 'ann' });
    const emptied = failure(form);
    await vi.advanceTimersByTimeAsync(20);
    form.userChange(items.name.item, '');
    await vi.advanceTimersByTimeAsync(200);
    expect(await emptied).toEqual({
      values: { name: '', login: 'ann' },
      errorFields: [{ name: ['name'], errors: ['needed'], warnings: [] }],
      outOfDate: false
    });

    form.userChange(items.name.item, 'Ann');
    const renamed = form.validateFields();
    await vi.advanceTimersByTimeAsync(20);
    form.userChange(items.name.item, 'Bob');
    await vi.advanceTimersByTimeAsync(200);
    await expect(renamed).resolves.toEqual({ name: 'Bob', login: 'ann' });
  });

  it('a validation runs once when nothing changed, and does not wait for a field that is not in its list', async () => {
    vi.useFakeTimers();
    const seen: unknown[] = [];
    const { form, items } = mounted({ a: { rules: [slowRule(seen)] }, b: { rules: [required] } }, { a: { list: [1] }, b: 'x' });
    const only = form.validateFields(['a']);
    await vi.advanceTimersByTimeAsync(20);
    form.userChange(items.b.item, '');
    await vi.advanceTimersByTimeAsync(200);
    await expect(only).resolves.toEqual({ a: { list: [1] } });
    expect(seen).toEqual([{ list: [1] }]);
  });

  it.each([['the form', undefined], ['the field', ['name']]])('a reset of %s while the rules run stays clean, and the failure is out of date', async (_, names) => {
    vi.useFakeTimers();
    const { form, items } = mounted({ name: { rules: [required] }, login: { rules: [slowRule()] } }, { name: '', login: 'ann' });
    form.userChange(items.name.item, 'Ann');
    const failed = failure(form);
    await vi.advanceTimersByTimeAsync(20);
    form.resetFields(names);
    await vi.advanceTimersByTimeAsync(200);
    expect(await failed).toEqual({
      values: { name: '', login: 'ann' },
      errorFields: [{ name: ['name'], errors: ['needed'], warnings: [] }],
      outOfDate: true
    });
    expect(form.getFieldError('name')).toEqual([]);
    expect(form.isFieldTouched('name')).toBe(false);
  });

  it('a silent run that fails is not out of date: it leaves no messages of its own', async () => {
    const { form } = mounted({ a: { rules: [required] } }, { a: '' });
    const info = await form.validateFields(undefined, { validateOnly: true }).then(null, (error: FormFinishFailedInfo) => error);
    expect(info?.outOfDate).toBe(false);
  });

  it('a field that failed is reported at once: a correction made meanwhile does not send the form', async () => {
    vi.useFakeTimers();
    const { form, items } = mounted({ name: { rules: [required] }, login: { rules: [slowRule()] } }, { name: '', login: 'ann' });
    const failed = failure(form);
    await vi.advanceTimersByTimeAsync(20);
    form.userChange(items.name.item, 'A');
    await vi.advanceTimersByTimeAsync(40);
    expect((await failed).errorFields.map((f) => f.name)).toEqual([['name']]);
  });

  it('what a rule writes itself is resolved, and a rule that never stops writing does not hang the form', async () => {
    vi.useFakeTimers();
    const seen: unknown[] = [];
    const tidy: ReturnType<typeof mounted> = mounted(
      { phone: { rules: [slowRule(seen, () => tidy.form.setFieldValue('phone', '555'))] } },
      { phone: '5 5 5' }
    );
    const values = tidy.form.validateFields();
    await vi.advanceTimersByTimeAsync(200);
    await expect(values).resolves.toEqual({ phone: '555' });
    expect(seen).toEqual(['5 5 5', '555']);

    let count = 0;
    const endless: ReturnType<typeof mounted> = mounted({ a: { rules: [slowRule([], () => endless.form.setFieldValue('a', ++count))] } }, { a: 0 });
    const last = endless.form.validateFields();
    await vi.advanceTimersByTimeAsync(5000);
    await expect(last).resolves.toEqual({ a: 10 });
  });

  it('an effect that validates what was touched does not run again when the value of an untouched field changes', async () => {
    const { form } = mounted({ a: {} }, { a: 'x' });
    const { values, stop } = track(() => void form.validateFields(undefined, { dirty: true }));
    form.setFieldValue('a', 'y');
    flushSync();
    expect(values).toHaveLength(1);
    stop();
  });

  it('only what changed is checked again: the field, those that depend on it and those that came meanwhile', async () => {
    vi.useFakeTimers();
    const calls: string[] = [];
    const rule = (name: string) => ({ rules: [{ validator: () => void calls.push(name) }] });
    const { form } = mounted(
      { code: rule('code'), note: rule('note'), copy: { ...rule('copy'), deps: ['note'] }, wait: { rules: [slowRule()] } },
      { code: '1', note: '', copy: '', wait: '' }
    );
    const values = form.validateFields();
    await vi.advanceTimersByTimeAsync(20);
    form.setFieldValue('note', 'x');
    form.register(entry('late', rule('late')).item);
    await vi.advanceTimersByTimeAsync(200);
    await expect(values).resolves.toEqual({ code: '1', note: 'x', copy: '', wait: '', late: undefined });
    expect(calls).toEqual(['code', 'note', 'copy', 'note', 'copy', 'late']);

    // The changed field is not among the names, the one that depends on it is.
    calls.length = 0;
    const some = form.validateFields(['copy', 'wait']);
    await vi.advanceTimersByTimeAsync(20);
    form.setFieldValue('note', 'y');
    await vi.advanceTimersByTimeAsync(200);
    await some;
    expect(calls).toEqual(['copy', 'copy']);
  });

  it('a change in a model of a class is seen, and a getter that makes a new object on every read is no change', async () => {
    vi.useFakeTimers();
    class Point {}
    class Model {
      name = 'Ann';
      get point() {
        return new Point();
      }
    }
    const model = new Model();
    const seen: unknown[] = [];
    const pointRule = vi.fn();
    const form = createForm();
    form.init({}, model as unknown as Record<string, unknown>);
    form.register(entry('name', { rules: [slowRule(seen)] }).item);
    form.register(entry('point', { rules: [{ validator: pointRule }] }).item);
    const values = form.validateFields(['name', 'point']);
    await vi.advanceTimersByTimeAsync(20);
    model.name = 'Bob';
    await vi.advanceTimersByTimeAsync(400);
    await expect(values).resolves.toMatchObject({ name: 'Bob' });
    expect(seen).toEqual(['Ann', 'Bob']);
    expect(pointRule).toHaveBeenCalledTimes(1);
  });

  it('a field in a list of names that has no item is skipped', async () => {
    const { form } = mounted({ a: {} }, { a: 1 });
    await expect(form.validateFields(['nothing'])).resolves.toEqual({ nothing: undefined });
  });
});

describe('VAL-1: triggers', () => {
  it('a user change validates on change, and marks the field validated with its messages', async () => {
    const { form, items } = mounted({ a: { rules: [required] } }, { a: 'x' });
    form.userChange(items.a.item, '');
    await vi.waitFor(() => expect(form.getFieldError('a')).toEqual(['needed']));
    form.userChange(items.a.item, 'filled');
    await vi.waitFor(() => expect(form.getFieldError('a')).toEqual([]));
  });

  it('a field whose triggers do not include change is not validated by a change, and is by a blur', async () => {
    const { form, items } = mounted({ a: { rules: [required], triggers: ['blur'] } }, { a: 'x' });
    form.userChange(items.a.item, '');
    await settle();
    expect(form.getFieldError('a')).toEqual([]);
    form.blur(items.a.item);
    await vi.waitFor(() => expect(form.getFieldError('a')).toEqual(['needed']));
    expect(form.isFieldTouched('a')).toBe(true);
  });

  it('a blur does nothing for a field that validates on change only', async () => {
    const { form, items } = mounted({ a: { rules: [required] } }, { a: '' });
    form.blur(items.a.item);
    await settle();
    expect(form.getFieldError('a')).toEqual([]);
    expect(form.isFieldTouched('a')).toBe(false);
  });

  it('a rule with its own trigger runs on that trigger only', async () => {
    const onBlur: FormRuleConfig = { required: true, message: 'on blur', validateTrigger: 'blur' };
    const onChange: FormRuleConfig = { min: 3, message: 'on change', validateTrigger: 'change' };
    const { form, items } = mounted({ a: { rules: [onBlur, onChange], triggers: ['change', 'blur'] } }, { a: 'x' });
    form.userChange(items.a.item, '');
    await settle();
    expect(form.getFieldError('a')).toEqual([]);
    form.userChange(items.a.item, 'ab');
    await vi.waitFor(() => expect(form.getFieldError('a')).toEqual(['on change']));
    form.userChange(items.a.item, '');
    form.blur(items.a.item);
    await vi.waitFor(() => expect(form.getFieldError('a')).toEqual(['on blur']));
  });

  it('a submit-style validation runs every rule whatever its trigger', async () => {
    const { form } = mounted({ a: { rules: [{ required: true, message: 'x', validateTrigger: 'blur' }] } }, { a: '' });
    expect((await failure(form)).errorFields).toHaveLength(1);
  });
});

describe('VAL-1: a check during a press of the mouse waits for its click', () => {
  let stop: () => void;
  const mouse = (type: string, init?: MouseEventInit, on: EventTarget = document.body) =>
    on.dispatchEvent(new MouseEvent(type, { bubbles: true, ...init }));

  beforeEach(() => {
    vi.useFakeTimers();
    stop = watchPress();
  });

  afterEach(() => {
    mouse('mouseup');
    stop();
    vi.runAllTimers();
  });

  /** A field that is empty and checked on blur, and how many times its rule ran. */
  function blurred(options: EntryOptions = {}) {
    const validator = vi.fn(() => Promise.reject('bad'));
    const { form, items } = mounted({ a: { rules: [{ validator }], triggers: ['blur'], ...options } }, { a: '' });
    return { form, item: items.a.item, validator };
  }

  it.each([
    ['its release', 'mouseup', {}],
    ['the end of a drag', 'dragend', {}],
    ['a move without the button, when the release was not heard', 'mousemove', { buttons: 0 }]
  ])('a blur during a press is checked after %s', async (_name, type, init) => {
    const { form, item, validator } = blurred();
    mouse('mousedown');
    form.blur(item);
    mouse('mousemove', { buttons: 1 });
    await vi.advanceTimersByTimeAsync(1000);
    expect(validator).not.toHaveBeenCalled();
    expect(form.isFieldTouched('a')).toBe(true);
    mouse(type, init);
    expect(validator).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(0);
    expect(validator).toHaveBeenCalledTimes(1);
    expect(form.getFieldError('a')).toEqual(['bad']);
  });

  it('another button of the mouse is not waited for', () => {
    const { form, item, validator } = blurred();
    mouse('mousedown', { button: 2 });
    form.blur(item);
    expect(validator).toHaveBeenCalledTimes(1);
  });

  it.each([['a click', 'click'], ['a key, when the release was not heard', 'keydown']])(
    '%s starts the check before anything on the page hears it',
    async (_name, type) => {
      const { form, item, validator } = blurred();
      const inside = document.body.appendChild(document.createElement('button'));
      const calls: number[] = [];
      inside.addEventListener(type, () => calls.push(validator.mock.calls.length));
      mouse('mousedown', {}, inside);
      form.blur(item);
      mouse(type, {}, inside);
      expect(calls).toEqual([1]);
      form.blur(item);
      expect(validator).toHaveBeenCalledTimes(2);
      inside.remove();
    }
  );

  it('a debounce that ends during a press waits for the click, one that ends after it does not', async () => {
    const { form, item, validator } = blurred({ debounce: 100 });
    form.blur(item);
    await vi.advanceTimersByTimeAsync(50);
    mouse('mousedown');
    await vi.advanceTimersByTimeAsync(500);
    expect(validator).not.toHaveBeenCalled();
    mouse('click');
    expect(validator).toHaveBeenCalledTimes(1);
    mouse('mousedown');
    form.blur(item);
    mouse('click');
    await vi.advanceTimersByTimeAsync(99);
    expect(validator).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(validator).toHaveBeenCalledTimes(2);
  });

  it('a submit takes the waiting check back, and its messages stay', async () => {
    const { form, item, validator } = blurred();
    mouse('mousedown');
    form.blur(item);
    const failed = failure(form);
    mouse('mouseup');
    expect((await failed).errorFields).toEqual([{ name: ['a'], errors: ['bad'], warnings: [] }]);
    await vi.runAllTimersAsync();
    expect(validator).toHaveBeenCalledTimes(1);
    expect(form.getFieldError('a')).toEqual(['bad']);
  });

  it('a field that depends on the one being changed is checked at once, while that one is held', () => {
    const container = document.body.appendChild(document.createElement('div'));
    const validator = vi.fn();
    const { form, items } = mounted(
      { a: { container }, b: { rules: [{ validator }], deps: ['a'] } },
      { a: 0, b: 0 }
    );
    form.userChange(items.b.item, 1);
    expect(validator).toHaveBeenCalledTimes(1);
    mouse('mousedown', {}, container);
    form.userChange(items.a.item, 1);
    expect(validator).toHaveBeenCalledTimes(2);
    container.remove();
  });

  it('a press on what is not an element is no press', () => {
    const { form, item, validator } = blurred();
    mouse('mousedown', {}, window);
    form.blur(item);
    expect(validator).toHaveBeenCalledTimes(1);
  });

  it('a silent validation does not take the check away', async () => {
    const { form, item } = blurred();
    mouse('mousedown');
    form.blur(item);
    form.validateFields(['a'], { validateOnly: true }).catch(() => {});
    mouse('mouseup');
    await vi.advanceTimersByTimeAsync(0);
    expect(form.getFieldError('a')).toEqual(['bad']);
  });

  it.each([
    ['a reset', (form: FormStore) => form.resetFields()],
    ['a written value', (form: FormStore) => form.setFieldValue('a', 'x')]
  ])('%s by the click takes the check away', async (_name, act) => {
    const { form, item, validator } = blurred();
    mouse('mousedown');
    form.blur(item);
    mouse('mouseup');
    act(form);
    await vi.runAllTimersAsync();
    expect(validator).not.toHaveBeenCalled();
  });

  it('a change made while something else is pressed waits, a change by a press inside the item does not', async () => {
    const container = document.body.appendChild(document.createElement('div'));
    const { form, item, validator } = blurred({ triggers: ['change'], container });
    mouse('mousedown');
    form.userChange(item, '1');
    expect(validator).not.toHaveBeenCalled();
    mouse('mouseup');
    await vi.advanceTimersByTimeAsync(0);
    expect(validator).toHaveBeenCalledTimes(1);
    mouse('mousedown', {}, container);
    form.userChange(item, '2');
    expect(validator).toHaveBeenCalledTimes(2);
    container.remove();
  });

  it('the page is listened to until the last form is gone, and nothing stays waiting', async () => {
    const { form, item, validator } = blurred();
    const second = watchPress();
    second();
    mouse('mousedown');
    form.blur(item);
    expect(validator).not.toHaveBeenCalled();
    stop();
    await vi.advanceTimersByTimeAsync(0);
    expect(validator).toHaveBeenCalledTimes(1);
    mouse('mousedown');
    form.blur(item);
    expect(validator).toHaveBeenCalledTimes(2);
    stop = watchPress();
  });

  it('a second press that starts before the page has heard the end of the first is a press of its own', () => {
    mouse('mousedown');
    mouse('mouseup');
    mouse('click');
    mouse('mousedown');
    vi.runAllTimers();
    const { form, item, validator } = blurred();
    form.blur(item);
    expect(validator).not.toHaveBeenCalled();
    mouse('mouseup');
    mouse('click');
    expect(validator).toHaveBeenCalledTimes(1);
  });
});

describe('VAL-2: IME composition', () => {
  it('a change validation is held back while a composition is open and runs at its end with the final value', async () => {
    const validator = vi.fn();
    const { form, items } = mounted({ a: { rules: [{ min: 3, message: 'short' }, { validator }] } }, { a: '' });
    items.a.state.composing = true;
    form.userChange(items.a.item, 'n');
    form.userChange(items.a.item, 'ni');
    await settle();
    expect(form.getFieldError('a')).toEqual([]);
    expect(validator).not.toHaveBeenCalled();
    items.a.state.composing = false;
    form.userChange(items.a.item, 'nihao');
    form.compositionEnd(items.a.item);
    await vi.waitFor(() => expect(validator).toHaveBeenCalled());
    expect(validator.mock.calls.at(-1)?.[1]).toBe('nihao');
    expect(form.getFieldError('a')).toEqual([]);
  });

  it('the end of a composition validates the value it ended with', async () => {
    const { form, items } = mounted({ a: { rules: [{ min: 3, message: 'short' }] } }, { a: '' });
    items.a.state.composing = true;
    form.userChange(items.a.item, 'ni');
    items.a.state.composing = false;
    form.compositionEnd(items.a.item);
    await vi.waitFor(() => expect(form.getFieldError('a')).toEqual(['short']));
  });

  it('a composition end with nothing held back does nothing', async () => {
    const { form, items } = mounted({ a: { rules: [required] } }, { a: '' });
    form.compositionEnd(items.a.item);
    await settle();
    expect(form.getFieldError('a')).toEqual([]);
  });
});

describe('VAL-5 and VAL-7: debounce and stale results', () => {
  it('validateDebounce waits, and a newer change replaces the waiting validation', async () => {
    vi.useFakeTimers();
    const validator = vi.fn();
    const { form, items } = mounted({ a: { rules: [{ validator }], debounce: 100 } }, { a: '' });
    form.userChange(items.a.item, 'a');
    await vi.advanceTimersByTimeAsync(60);
    form.userChange(items.a.item, 'ab');
    await vi.advanceTimersByTimeAsync(60);
    expect(validator).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(60);
    expect(validator).toHaveBeenCalledTimes(1);
    expect(validator.mock.calls[0][1]).toBe('ab');
  });

  it('a submit does the check that waits for the debounce, and its messages stay', async () => {
    vi.useFakeTimers();
    const onBlur: FormRuleConfig = { required: true, message: 'on blur', validateTrigger: 'blur' };
    const { form, items } = mounted({ a: { rules: [onBlur, { min: 0 }], debounce: 100 } }, { a: 'x' });
    form.userChange(items.a.item, '');
    const failed = failure(form);
    await vi.advanceTimersByTimeAsync(0);
    expect((await failed).errorFields).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(200);
    expect(form.getFieldError('a')).toEqual(['on blur']);
  });

  it('only the latest result reaches the field: an older, slower validation is dropped', async () => {
    vi.useFakeTimers();
    const rule: FormRuleConfig = {
      validator: (_rule, value) =>
        new Promise<void>((resolve, reject) => setTimeout(() => (value === 'bad' ? reject(`${value} is bad`) : resolve()), value === 'bad' ? 100 : 10))
    };
    const { form, items } = mounted({ a: { rules: [rule] } }, { a: '' });
    form.userChange(items.a.item, 'bad');
    await vi.advanceTimersByTimeAsync(5);
    form.userChange(items.a.item, 'good');
    await vi.advanceTimersByTimeAsync(200);
    expect(form.getFieldError('a')).toEqual([]);
    expect(form.isFieldValidating('a')).toBe(false);
  });

  it('a waiting check is dropped with the messages: after a reset, a value from code and messages from code', async () => {
    vi.useFakeTimers();
    const actions: [(form: FormStore) => void, string[]][] = [
      [(form) => form.resetFields(), []],
      [(form) => form.resetFields(['a']), []],
      [(form) => form.setFieldValue('a', 'code'), []],
      [(form) => form.setFieldsValue({ a: 'code' }), []],
      [(form) => form.setFields([{ name: ['a'], errors: ['Mine'] }]), ['Mine']]
    ];
    for (const [act, expected] of actions) {
      const validator = vi.fn(() => Promise.reject('late'));
      const { form, items } = mounted({ a: { rules: [{ validator }], debounce: 100 }, b: { rules: [{ validator }], debounce: 100 } }, { a: '', b: '' });
      form.userChange(items.a.item, 'typed');
      form.setFields([{ name: ['b'], touched: true }]);
      act(form);
      await vi.advanceTimersByTimeAsync(200);
      expect(validator).not.toHaveBeenCalled();
      expect(form.getFieldError('a')).toEqual(expected);
    }
  });

  it('a waiting check survives a reset of another field and a touched flag from code', async () => {
    vi.useFakeTimers();
    const { form, items } = mounted({ a: { rules: [required], debounce: 100 }, b: {} }, { a: 'x', b: '' });
    form.userChange(items.a.item, '');
    form.resetFields(['b']);
    form.setFields([{ name: ['a'], touched: true }]);
    await vi.advanceTimersByTimeAsync(200);
    expect(form.getFieldError('a')).toEqual(['needed']);
  });

  it('a check held back by an IME composition is dropped by a reset too', async () => {
    const { form, items } = mounted({ a: { rules: [required] } }, { a: 'x' });
    items.a.state.composing = true;
    form.userChange(items.a.item, '');
    form.resetFields();
    form.setFieldValue('a', '');
    items.a.state.composing = false;
    form.compositionEnd(items.a.item);
    await settle();
    expect(form.getFieldError('a')).toEqual([]);
  });
});

describe('VAL-8: dependencies', () => {
  const rules: FormRuleConfig[] = [{ required: true, message: 'confirm it' }];

  it('a change of a field validates the items that depend on it, when they were touched or validated', async () => {
    const { form, items } = mounted(
      { password: {}, confirm: { rules, deps: ['password'] } },
      { password: '', confirm: '' }
    );
    form.userChange(items.password.item, 'x');
    await settle();
    expect(form.getFieldError('confirm')).toEqual([]);
    form.userChange(items.confirm.item, '');
    await vi.waitFor(() => expect(form.getFieldError('confirm')).toEqual(['confirm it']));
    form.userChange(items.confirm.item, 'ok');
    await vi.waitFor(() => expect(form.getFieldError('confirm')).toEqual([]));
    form.userChange(items.confirm.item, '');
    await vi.waitFor(() => expect(form.getFieldError('confirm')).toEqual(['confirm it']));
    form.setFieldValue('confirm', 'now filled');
    form.userChange(items.password.item, 'y');
    await vi.waitFor(() => expect(form.getFieldError('confirm')).toEqual([]));
  });

  it('a value set from code triggers no dependency', async () => {
    const validator = vi.fn();
    const { form, items } = mounted(
      { password: {}, confirm: { rules: [{ validator }], deps: ['password'] } },
      { password: '', confirm: '' }
    );
    form.userChange(items.confirm.item, 'a');
    await vi.waitFor(() => expect(validator).toHaveBeenCalledTimes(1));
    form.setFieldValue('password', 'from code');
    await settle();
    expect(validator).toHaveBeenCalledTimes(1);
  });

  it('a dependency on a parent or a child path counts', async () => {
    const { form, items } = mounted(
      { 'user,name': {}, summary: { rules, deps: ['user'] } },
      { user: { name: '' }, summary: '' }
    );
    form.userChange(items.summary.item, '');
    await vi.waitFor(() => expect(form.getFieldError('summary')).toEqual(['confirm it']));
    form.setFieldValue('summary', 'x');
    form.userChange(items['user,name'].item, 'n');
    await vi.waitFor(() => expect(form.getFieldError('summary')).toEqual([]));
  });
});

describe('FORM-8: the hooks', () => {
  it('onvalueschange gets what the user changed and all the registered values, and is not called for code', () => {
    const { form, items } = mounted({ a: {}, 'u,v': {} }, { a: 1, u: { v: 1 } });
    const onvalueschange = vi.fn();
    form.bind({ onvalueschange });
    form.userChange(items['u,v'].item, 5);
    expect(onvalueschange).toHaveBeenCalledWith({ u: { v: 5 } }, { a: 1, u: { v: 5 } });
    form.setFieldValue('a', 2);
    form.setFieldsValue({ a: 3 });
    expect(onvalueschange).toHaveBeenCalledTimes(1);
  });

  it('onfieldschange reports the change, then validating true, then validating false with the messages', async () => {
    const { form, items } = mounted({ a: { rules: [required] } }, { a: 'x' });
    const calls: { validating: boolean | undefined; errors: string[] | undefined; value: unknown }[] = [];
    form.bind({
      onfieldschange: (changed) => {
        const [field] = changed;
        calls.push({ validating: field.validating, errors: field.errors, value: field.value });
      }
    });
    form.userChange(items.a.item, '');
    await vi.waitFor(() => expect(calls).toHaveLength(3));
    expect(calls.map((c) => c.validating)).toEqual([false, true, false]);
    expect(calls[2].errors).toEqual(['needed']);
    expect(calls[0].value).toBe('');
  });

  it('submit does nothing without a form, and runs the form submit with one', () => {
    const form = createForm();
    expect(() => form.submit()).not.toThrow();
    const submit = vi.fn();
    form.bind({ submit });
    form.submit();
    expect(submit).toHaveBeenCalledTimes(1);
  });

  it('the messages of the form reach the validation', async () => {
    const { form } = mounted({ a: { rules: [{ required: true }] } }, { a: '' });
    form.bind({ messages: () => ({ required: 'Please fill ${name}' }) });
    expect((await failure(form)).errorFields[0].errors).toEqual(['Please fill a']);
  });
});

describe('STORE-10: preserve', () => {
  it('an item that leaves removes its value when preserve is false, and keeps it otherwise', async () => {
    const form = createForm();
    form.init({ a: 1, b: 2 });
    const keep = entry('a');
    const drop = entry('b', { preserve: false });
    const unregisterKeep = form.register(keep.item);
    const unregisterDrop = form.register(drop.item);
    unregisterKeep();
    unregisterDrop();
    await Promise.resolve();
    expect(form.getFieldsValue(true)).toEqual({ a: 1 });
  });

  it('a value stays while another item still has the same name', () => {
    const form = createForm();
    form.init({ a: 1 });
    const first = entry('a', { preserve: false });
    const second = entry('a', { preserve: false });
    const unregisterFirst = form.register(first.item);
    form.register(second.item);
    unregisterFirst();
    expect(form.getFieldValue('a')).toBe(1);
  });

  it('a leaving item drops its messages and its pending validation', async () => {
    vi.useFakeTimers();
    const validator = vi.fn();
    const form = createForm();
    form.init({ a: '' });
    const a = entry('a', { rules: [{ validator }], debounce: 50 });
    const unregister = form.register(a.item);
    form.userChange(a.item, 'x');
    unregister();
    await vi.advanceTimersByTimeAsync(100);
    expect(validator).not.toHaveBeenCalled();
    expect(form.isFieldTouched('a')).toBe(false);
  });

  it('the value goes at the end of the turn, unless an item takes the name or a value is written to it by then', async () => {
    const leave = (form: FormStore) => form.register(entry('a', { preserve: false }).item)();
    const { form } = mounted({}, { a: 'kept', b: 1 });
    leave(form);
    form.setItemInitial(['a'], 'start');
    const again = form.register(entry('a', { preserve: false }).item);
    await Promise.resolve();
    expect(form.getFieldsValue(true)).toEqual({ a: 'kept', b: 1 });

    again();
    form.setFieldValue('b', 2);
    await Promise.resolve();
    expect(form.getFieldsValue(true)).toEqual({ b: 2 });

    leave(form);
    form.setFieldValue('a', 'written');
    await Promise.resolve();
    expect(form.getFieldsValue(true)).toEqual({ a: 'written', b: 2 });
  });

  it('setFieldsValue keeps the value of an item that left only when it writes to it', async () => {
    const { form } = mounted({ b: {} }, { a: 'old', b: 1, list: ['x', 'y'] });
    const leave = (name: FormNamePath) => form.register(entry(name, { preserve: false }).item)();
    leave('a');
    leave(['list', 0]);
    form.setFieldsValue({ b: 2, list: ['new'] });
    await Promise.resolve();
    expect(form.getFieldsValue(true)).toEqual({ b: 2, list: ['new'] });
  });

  it('an item that takes a name before its owner leaves does not get the messages of the owner', async () => {
    const { form } = mounted({}, { a: '' });
    const leave = form.register(entry('a').item);
    form.setFields([{ name: ['a'], errors: ['needed'], touched: true }]);
    await Promise.resolve();
    form.register(entry('a').item);
    leave();
    expect(form.getFieldError('a')).toEqual([]);
    expect(form.isFieldTouched('a')).toBe(false);
  });

  it('the messages stay when one of two items that live with the same name leaves', async () => {
    const { form } = mounted({}, { a: '' });
    const leave = form.register(entry('a').item);
    form.register(entry('a').item);
    await Promise.resolve();
    form.setFields([{ name: ['a'], errors: ['needed'] }]);
    leave();
    expect(form.getFieldError('a')).toEqual(['needed']);
  });
});

describe('STORE-6: setFields and the reading of a list of fields', () => {
  it('setFields takes any part of the state of a field, and a field with nothing to set changes nothing', () => {
    const { form } = mounted({ a: {} }, { a: '' });
    form.setFields([{ name: ['a'], validating: true }]);
    expect(form.isFieldValidating('a')).toBe(true);
    form.setFields([{ name: ['a'], validating: false, warnings: ['w only'] }]);
    expect(form.getFieldWarning('a')).toEqual(['w only']);
    expect(form.getFieldError('a')).toEqual([]);
    form.setFields([{ name: ['a'], errors: ['e only'] }]);
    expect(form.getFieldError('a')).toEqual(['e only']);
    expect(form.getFieldWarning('a')).toEqual(['w only']);
    form.setFields([{ name: ['a'] }]);
    expect(form.getFieldError('a')).toEqual(['e only']);
  });

  it('two items with the same name are one field in the lists', () => {
    const form = createForm();
    form.init({ a: 1 });
    form.register(entry('a').item);
    form.register(entry('a').item);
    expect(form.getFieldsError()).toEqual([{ name: ['a'], errors: [], warnings: [] }]);
    expect(form.getFieldsValue()).toEqual({ a: 1 });
  });

  it('a rule can list several triggers of its own', async () => {
    const { form, items } = mounted(
      { a: { rules: [{ required: true, message: 'both', validateTrigger: ['change', 'blur'] }], triggers: ['change', 'blur'] } },
      { a: 'x' }
    );
    form.userChange(items.a.item, '');
    await vi.waitFor(() => expect(form.getFieldError('a')).toEqual(['both']));
  });

  it('the failing fields of a validation come in the order of the page, not of the registration', async () => {
    const page = document.createElement('div');
    page.innerHTML = '<div id="first"></div><div id="second"></div>';
    document.body.append(page);
    const form = createForm();
    form.init({ later: '', earlier: '' });
    const later = entry('later', { rules: [required], container: page.querySelector('#second') });
    const earlier = entry('earlier', { rules: [required], container: page.querySelector('#first') });
    form.register(later.item);
    form.register(earlier.item);
    expect((await failure(form)).errorFields.map((field) => field.name[0])).toEqual(['earlier', 'later']);
    page.remove();
  });

  it('fields that share one container keep the order they have', async () => {
    const box = document.createElement('div');
    document.body.append(box);
    const form = createForm();
    form.init({ one: '', two: '' });
    form.register(entry('one', { rules: [required], container: box }).item);
    form.register(entry('two', { rules: [required], container: box }).item);
    expect((await failure(form)).errorFields.map((field) => field.name[0])).toEqual(['one', 'two']);
    box.remove();
  });

  it('a field whose item has a value of undefined as its initial one is removed by resetFields', () => {
    const { form, items } = mounted({ a: {} }, {});
    form.setItemInitial(['a'], undefined);
    form.userChange(items.a.item, 'typed');
    form.resetFields();
    expect(form.getFieldValue('a')).toBeUndefined();
  });
});

describe('STORE-9: scrollToField', () => {
  it('does nothing for a field whose control cannot be found', () => {
    const { form } = mounted({ a: { controlId: 'nowhere', container: null } });
    expect(() => form.scrollToField('a', { focus: true })).not.toThrow();
  });

  it('a control with nothing focusable inside is scrolled to itself and not focused', () => {
    const box = document.createElement('div');
    box.innerHTML = '<div id="plain">text only</div>';
    document.body.append(box);
    const plain = box.querySelector('#plain') as HTMLElement;
    plain.scrollIntoView = vi.fn();
    const { form } = mounted({ a: { controlId: 'plain', container: box } });
    form.scrollToField('a', { focus: true });
    expect(plain.scrollIntoView).toHaveBeenCalled();
    expect(document.activeElement).not.toBe(plain);
    box.remove();
  });

  const place = () => {
    const box = document.createElement('div');
    box.innerHTML = '<input id="control" /><button id="other">x</button>';
    document.body.append(box);
    return box;
  };

  it('scrolls the whole item, its label included; the control alone when the item is higher than the screen', () => {
    const box = place();
    const item = document.createElement('div');
    item.className = 'ads-form-item';
    document.body.append(item);
    item.append(box);
    const input = box.querySelector('#control') as HTMLInputElement;
    input.scrollIntoView = vi.fn();
    item.scrollIntoView = vi.fn();
    const { form } = mounted({ a: { controlId: 'control', container: box } });
    form.scrollToField('a');
    expect(item.scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
    expect(input.scrollIntoView).not.toHaveBeenCalled();
    Object.defineProperty(item, 'offsetHeight', { value: window.innerHeight + 1 });
    form.scrollToField('a');
    expect(input.scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
    item.remove();
  });

  it('scrolls the control into view and focuses it with focus: true', () => {
    const box = place();
    const input = box.querySelector('#control') as HTMLInputElement;
    const scroll = vi.fn();
    input.scrollIntoView = scroll;
    const { form } = mounted({ a: { controlId: 'control', container: box } });
    form.scrollToField('a', { focus: true, behavior: 'smooth' });
    expect(scroll).toHaveBeenCalledWith({ block: 'nearest', behavior: 'smooth' });
    expect(document.activeElement).toBe(input);
    box.remove();
  });

  it('only scrolls without focus, falls back to the first focusable control in the box, and ignores unknown fields', () => {
    const box = place();
    const button = box.querySelector('#other') as HTMLElement;
    const input = box.querySelector('#control') as HTMLInputElement;
    input.scrollIntoView = vi.fn();
    const { form } = mounted({ a: { controlId: 'missing', container: box } });
    form.scrollToField('a');
    expect(document.activeElement).not.toBe(input);
    form.scrollToField('a', { focus: true });
    expect(document.activeElement).toBe(input);
    expect(() => form.scrollToField('unknown', { focus: true })).not.toThrow();
    void button;
    box.remove();
  });

  it('a control that is not focusable itself hands focus to the first focusable inside it', () => {
    const box = document.createElement('div');
    box.innerHTML = '<div id="group"><input id="inner" /></div>';
    document.body.append(box);
    const { form } = mounted({ a: { controlId: 'group', container: box } });
    form.scrollToField('a', { focus: true });
    expect(document.activeElement).toBe(box.querySelector('#inner'));
    box.remove();
  });

  it.each(['', 'true', 'plaintext-only'])('contenteditable="%s" is an editor that takes focus, contenteditable="false" is not', (value) => {
    const box = document.createElement('div');
    box.innerHTML = `<div contenteditable="false" id="fixed">x</div><div contenteditable="${value}" id="editor">y</div>`;
    document.body.append(box);
    const focus = vi.spyOn(box.querySelector<HTMLElement>('#editor')!, 'focus');
    const { form } = mounted({ a: { container: box } });
    form.scrollToField('a', { focus: true });
    expect(focus).toHaveBeenCalledTimes(1);
    box.remove();
  });
});
