// The status of a FormItem reaches the fields inside by itself (specs/form.md, Revision S).
import { render, screen } from '@testing-library/svelte';
import { tick, type Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DatePicker from '../src/lib/DatePicker/DatePicker.svelte';
import DateRangePicker from '../src/lib/DatePicker/DateRangePicker.svelte';
import Checkbox from '../src/lib/Checkbox/Checkbox.svelte';
import CheckboxGroup from '../src/lib/Checkbox/CheckboxGroup.svelte';
import Input from '../src/lib/Input/Input.svelte';
import InputOTP from '../src/lib/Input/InputOTP.svelte';
import InputPassword from '../src/lib/Input/InputPassword.svelte';
import InputSearch from '../src/lib/Input/InputSearch.svelte';
import InputTextArea from '../src/lib/Input/InputTextArea.svelte';
import Radio from '../src/lib/Radio/Radio.svelte';
import RadioGroup from '../src/lib/Radio/RadioGroup.svelte';
import Select from '../src/lib/Select/Select.svelte';
import Switch from '../src/lib/Switch/Switch.svelte';
import TimePicker from '../src/lib/TimePicker/TimePicker.svelte';
import TimeRangePicker from '../src/lib/TimePicker/TimeRangePicker.svelte';
import FormStatusHarness from './fixtures/FormStatusHarness.svelte';
import FormStatusPlaces from './fixtures/FormStatusPlaces.svelte';

type AnyComponent = Component<Record<string, unknown>>;
const as = (component: unknown) => component as AnyComponent;

/** The ten fields of S1 and how many controls each has for a screen reader. */
const FIELDS: Array<[name: string, component: AnyComponent, controls: number]> = [
  ['Input', as(Input), 1],
  ['InputTextArea', as(InputTextArea), 1],
  ['InputPassword', as(InputPassword), 1],
  ['InputSearch', as(InputSearch), 1],
  ['InputOTP', as(InputOTP), 6],
  ['Select', as(Select), 1],
  ['DatePicker', as(DatePicker), 1],
  ['DateRangePicker', as(DateRangePicker), 2],
  ['TimePicker', as(TimePicker), 1],
  ['TimeRangePicker', as(TimeRangePicker), 2]
];

/** The status a part of the page is painted with: what each painted box says, without repeats. */
function painted(root: Element): string[] {
  const found = [...root.querySelectorAll('[class*="-status-"]')].flatMap((element) =>
    [...element.classList].flatMap((name) => /^ads-(?:input|select|picker)-status-(\w+)$/.exec(name)?.[1] ?? [])
  );
  return [...new Set(found)];
}
const invalid = (root: Element) => root.querySelectorAll('[aria-invalid="true"]').length;
const first = () => screen.getByTestId('first');

afterEach(() => vi.unstubAllEnvs());

describe.each(FIELDS)('%s in a FormItem', (_name, component, controls) => {
  it('S1, S3: takes the error of the item, and every control of it is invalid for a screen reader', () => {
    render(FormStatusHarness, { component, item: { validateStatus: 'error' } });
    expect(painted(first())).toEqual(['error']);
    expect(invalid(first())).toBe(controls);
  });

  it('S1, S3: takes the warning of the item, which is not invalid', () => {
    render(FormStatusHarness, { component, item: { validateStatus: 'warning' } });
    expect(painted(first())).toEqual(['warning']);
    expect(invalid(first())).toBe(0);
  });

  it.each(['success', 'validating', undefined] as const)('S1: takes nothing from an item that is %s', (validateStatus) => {
    render(FormStatusHarness, { component, item: { validateStatus, hasFeedback: true } });
    expect(painted(first())).toEqual([]);
    expect(invalid(first())).toBe(0);
  });

  it('S2: its own status wins, null and undefined are not given, an empty one refuses', async () => {
    const view = render(FormStatusHarness, { component, item: { validateStatus: 'error' }, field: { status: 'warning' } });
    expect(painted(first())).toEqual(['warning']);
    expect(invalid(first())).toBe(0);
    for (const [status, look, count] of [['', [], 0], [undefined, ['error'], controls], ['', [], 0], [null, ['error'], controls]] as const) {
      await view.rerender({ field: { status } });
      expect(painted(first()), `status ${String(status)}`).toEqual(look);
      expect(invalid(first()), `status ${String(status)}`).toBe(count);
    }
  });

  it('S2: an empty status outside a form is no status', () => {
    const { container } = render(component, { status: '' });
    expect(painted(container)).toEqual([]);
    expect(invalid(container)).toBe(0);
  });

  it('S2: a wrong status still throws while developing, in a form too', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(FormStatusHarness, { component, item: { validateStatus: 'error' }, field: { status: 'bad' } })).toThrow(/status/);
  });

  it('S7: follows the item in the same elements: error, warning, none, error', async () => {
    const view = render(FormStatusHarness, { component, item: { validateStatus: 'error' } });
    const before = [...first().querySelectorAll('input, textarea, [role="combobox"]')];
    expect(before.length).toBeGreaterThan(0);
    for (const [validateStatus, look] of [['warning', ['warning']], [undefined, []], ['error', ['error']]] as const) {
      await view.rerender({ item: { validateStatus } });
      expect(painted(first())).toEqual(look);
    }
    expect([...first().querySelectorAll('input, textarea, [role="combobox"]')]).toEqual(before);
  });
});

describe('several fields in one item (S-Q1)', () => {
  it('S1: all take the status, and an empty one leaves a field out', async () => {
    const view = render(FormStatusHarness, { component: as(Input), item: { validateStatus: 'error' }, second: {} });
    expect(painted(screen.getByTestId('first'))).toEqual(['error']);
    expect(painted(screen.getByTestId('second'))).toEqual(['error']);
    await view.rerender({ second: { status: '' } });
    expect(painted(screen.getByTestId('first'))).toEqual(['error']);
    expect(painted(screen.getByTestId('second'))).toEqual([]);
  });
});

describe('what opens from an item', () => {
  const box = (testId: string) => screen.getByTestId(testId).closest('.ads-input')!;

  it.each(['Select', 'Popover', 'Popconfirm', 'Tooltip', 'Dropdown', 'Modal', 'Drawer', 'Modal in place', 'Drawer in place'])(
    'S4: a field in what %s opens does not take the status',
    async (place) => {
      render(FormStatusPlaces, { place });
      await tick();
      expect(box('inner')).not.toHaveClass('ads-input-status-error');
      expect(screen.getByTestId('inner')).not.toHaveAttribute('aria-invalid');
    }
  );

  it.each(['Popover', 'Popconfirm', 'Tooltip', 'Dropdown'])('S4: a field that is the trigger of %s takes it', async (place) => {
    render(FormStatusPlaces, { place });
    await tick();
    expect(box('trigger')).toHaveClass('ads-input-status-error');
  });
});

describe('what stands inside an item', () => {
  it.each([
    ['Pagination', '.ads-select'],
    ['Typography', '.ads-typography-edit-content textarea'],
    ['Table', '.ads-table-filter-search input']
  ])('S5: the own field of %s does not take the status', async (place, selector) => {
    render(FormStatusPlaces, { place });
    await tick();
    expect(document.querySelector(selector), 'the field is there').not.toBeNull();
    expect(painted(document.body)).toEqual([]);
    expect(invalid(document.body)).toBe(0);
  });

  it.each([
    ['Form', []],
    ['FormItem', []],
    ['FormItem with warning', ['warning']]
  ])('S6: inside a nested %s the nearest decides', (place, look) => {
    render(FormStatusPlaces, { place });
    expect(painted(document.body)).toEqual(look);
  });

  it.each([
    ['Checkbox', as(Checkbox), {}],
    ['CheckboxGroup', as(CheckboxGroup), { options: ['a'] }],
    ['Radio', as(Radio), {}],
    ['RadioGroup', as(RadioGroup), { name: 'pick', options: ['a'] }],
    ['Switch', as(Switch), {}]
  ])('S8: %s has no status and does not change', (_name, component, field) => {
    render(FormStatusHarness, { component, field, item: { validateStatus: 'error' } });
    const withError = first().innerHTML;
    document.body.innerHTML = '';
    render(FormStatusHarness, { component, field });
    const ids = (html: string) => html.replace(/\b(id|name|for|aria-labelledby)="[^"]*"/g, '');
    expect(ids(withError)).toBe(ids(first().innerHTML));
  });
});
