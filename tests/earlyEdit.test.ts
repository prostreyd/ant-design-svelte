// @vitest-environment jsdom
// What the user typed or chose before the scripts ran, in the components whose edits are more than a text (specs/input.md, "Typed
// before hydration"; specs/radio.md, "Chosen before hydration"). jsdom does not hydrate a component with icons, so the control of the
// server is a stand-in here, found the way the real one is; the hydration itself, in real browsers, is in docs/e2e/site.spec.ts.
import { cleanup, render } from '@testing-library/svelte';
import { flushSync, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DatePicker, DateRangePicker, Pagination, Radio, RadioButton, Select } from '../src/lib/index';
import EarlyForm from './fixtures/EarlyForm.svelte';
import EarlyRadios from './fixtures/EarlyRadios.svelte';

/** The controls a server left on the page, in the order the components ask for them; `null` for one that is as it was. */
function left(...edits: Array<string | boolean | null>): void {
  const queue = edits.map((edit) => {
    const control = document.createElement('input');
    if (typeof edit === 'boolean') {
      control.type = 'radio';
      control.defaultChecked = !edit;
      control.checked = edit;
    } else control.value = edit ?? '';
    const around = document.createElement('span');
    around.append(control);
    return { control, around };
  });
  const byId = document.getElementById.bind(document);
  vi.spyOn(document, 'getElementById').mockImplementation((id) => (id.endsWith('-early') ? (queue.shift()?.around ?? null) : byId(id)));
  const query = document.querySelector.bind(document);
  vi.spyOn(document, 'querySelector').mockImplementation((selector: string) =>
    selector.startsWith('[data-ads-early=') && marked ? (queue.shift()?.control ?? null) : query(selector)
  );
}
/** The pickers mark the control itself, the others the element around it. */
let marked = false;

const inputs = () => [...document.body.querySelectorAll<HTMLInputElement>('input')];
/** Shows a component and puts the focus where the user has it, before the edit is taken. */
async function show(component: unknown, props: Record<string, unknown>, focus?: number) {
  const view = render(component as never, { props: props as never });
  flushSync();
  if (focus !== undefined) inputs()[focus].focus();
  await tick();
  await tick();
  return view;
}

afterEach(() => {
  vi.restoreAllMocks();
  cleanup();
  marked = false;
});

describe('Select: the search', () => {
  const options = ['Apple', 'Pear'];

  it('the user is still in the field: the text stays, `onsearch` gets it, the list is open', async () => {
    left('Pe');
    const onsearch = vi.fn();
    const oninput = vi.fn();
    await show(Select, { options, showSearch: true, 'aria-label': 'Fruit', onsearch, oninput }, 0);
    expect(inputs()[0].value).toBe('Pe');
    expect(onsearch.mock.calls).toEqual([['Pe']]);
    expect(oninput).toHaveBeenCalledTimes(1);
    expect(inputs()[0].getAttribute('aria-expanded')).toBe('true');
  });

  it('the user has left it: the text is dropped, as on every leaving, and the list is closed', async () => {
    left('Pe');
    const onblur = vi.fn();
    await show(Select, { options, showSearch: true, 'aria-label': 'Fruit', onblur });
    expect(inputs()[0].value).toBe('');
    expect(inputs()[0].getAttribute('aria-expanded')).toBe('false');
    expect(onblur).toHaveBeenCalledTimes(1);
  });

  it('nothing was typed: nothing is sent', async () => {
    left(null);
    const calls = { onsearch: vi.fn(), oninput: vi.fn(), onfocus: vi.fn(), onblur: vi.fn() };
    await show(Select, { options, showSearch: true, 'aria-label': 'Fruit', ...calls });
    for (const call of Object.values(calls)) expect(call).not.toHaveBeenCalled();
  });

  it('gone at once: nothing is sent', async () => {
    left('Pe');
    const onsearch = vi.fn();
    const view = render(Select, { props: { options, showSearch: true, 'aria-label': 'Fruit', onsearch } });
    view.unmount();
    await tick();
    await tick();
    expect(onsearch).not.toHaveBeenCalled();
  });
});

describe('Pagination: the two fields', () => {
  it('the jumper keeps the number while the user is in it, and goes to the page when the user has left', async () => {
    left(null, '3');
    const onchange = vi.fn();
    await show(Pagination, { total: 100, showQuickJumper: true, showSizeChanger: false, onchange }, 0);
    expect(inputs()[0].value).toBe('3');
    expect(onchange).not.toHaveBeenCalled();
    cleanup();
    vi.restoreAllMocks();

    left(null, '3');
    await show(Pagination, { total: 100, showQuickJumper: true, showSizeChanger: false, onchange });
    expect(onchange.mock.calls.map(([page]) => page)).toEqual([3]);
    expect(inputs()[0].value).toBe('');
  });

  it('the simple form does the same', async () => {
    left('4');
    const onchange = vi.fn();
    await show(Pagination, { total: 100, simple: true, onchange }, 0);
    expect(inputs()[0].value).toBe('4');
    expect(onchange).not.toHaveBeenCalled();
    cleanup();
    vi.restoreAllMocks();

    left('4');
    await show(Pagination, { total: 100, simple: true, onchange });
    expect(onchange.mock.calls.map(([page]) => page)).toEqual([4]);
    expect(inputs()[0].value).toBe('4');
  });
});

describe('the pickers', () => {
  const day = (date: Date | null) => date && [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');

  it('a date: the text stays while the user is in the field and is taken when the user has left', async () => {
    marked = true;
    left('2026-05-05');
    const onchange = vi.fn();
    await show(DatePicker, { 'aria-label': 'Day', onchange }, 0);
    expect(inputs()[0].value).toBe('2026-05-05');
    expect(onchange).not.toHaveBeenCalled();
    expect(inputs()[0].getAttribute('aria-expanded')).toBe('true');
    cleanup();
    vi.restoreAllMocks();

    left('2026-05-05');
    await show(DatePicker, { 'aria-label': 'Day', onchange });
    expect(onchange.mock.calls.map(([date]) => day(date))).toEqual(['2026-5-5']);
    expect(inputs()[0].getAttribute('aria-expanded')).toBe('false');
  });

  it('a range: both ends typed and left are one range', async () => {
    marked = true;
    left('2026-05-05', '2026-05-09');
    const onchange = vi.fn();
    await show(DateRangePicker, { onchange });
    expect(onchange).toHaveBeenCalledTimes(1);
    expect(onchange.mock.calls[0][0].map(day)).toEqual(['2026-5-5', '2026-5-9']);
    expect(inputs().map((input) => input.value)).toEqual(['2026-05-05', '2026-05-09']);
  });

  it.each([0, 1])('a range: the focus in end %i, both texts stay and the panel asks for that end', async (end) => {
    marked = true;
    left('2026-05-05', '2026-05-09');
    const onchange = vi.fn();
    await show(DateRangePicker, { onchange }, end);
    expect(inputs().map((input) => input.value)).toEqual(['2026-05-05', '2026-05-09']);
    expect(onchange).not.toHaveBeenCalled();
    expect(inputs().map((input) => input.getAttribute('aria-expanded'))).toEqual(end === 0 ? ['true', 'false'] : ['false', 'true']);
  });
});

describe('the radios', () => {
  it.each([
    ['Radio', Radio],
    ['RadioButton', RadioButton]
  ])('%s alone: the choice stays and is reported once; the one that lost the mark is off and says nothing', async (_, component) => {
    const onchange = vi.fn();
    left(true);
    await show(component, { onchange });
    expect(inputs()[0].checked).toBe(true);
    expect(onchange.mock.calls.map(([on]) => on)).toEqual([true]);
    cleanup();
    vi.restoreAllMocks();

    left(false);
    await show(component, { checked: true, onchange });
    expect(inputs()[0].checked).toBe(false);
    expect(onchange).toHaveBeenCalledTimes(1);
  });

  it.each(['default', 'button'] as const)('a group (%s) takes the choice once, and a group that refuses it goes back', async (optionType) => {
    const onchange = vi.fn();
    left(false, true);
    await show(EarlyRadios, { optionType, onchange });
    expect(inputs().map((input) => input.checked)).toEqual([false, true]);
    expect(onchange.mock.calls.map(([value]) => value)).toEqual(['b']);
    cleanup();
    vi.restoreAllMocks();

    left(false, true);
    await show(EarlyRadios, { optionType, refuses: true });
    expect(inputs().map((input) => input.checked)).toEqual([true, false]);
  });
});

describe('Form: a text typed into a field', () => {
  for (const own of [false, true]) {
    const where = own ? 'a control that binds the model' : 'a control that binds the field';

    it(`${where}: \`onvalueschange\` gets every field of the form, the field is touched and checked`, async () => {
      left('Al', null);
      const onvalueschange = vi.fn();
      const view = await show(EarlyForm, { own, onvalueschange }, 0);
      await vi.waitFor(() => expect(document.body.textContent).toContain('too short'));
      expect(onvalueschange.mock.calls).toEqual([[{ name: 'Al' }, { name: 'Al', city: 'Oslo' }]]);
      expect((view.component as unknown as { touched: () => string[] }).touched()).toEqual(['name']);
      expect(inputs().map((input) => input.value)).toEqual(['Al', 'Oslo']);
    });

    it(`${where}: two fields are reported one after the other`, async () => {
      left('Alice', 'Rome');
      const onvalueschange = vi.fn();
      const view = await show(EarlyForm, { own, onvalueschange });
      const all = { name: 'Alice', city: 'Rome' };
      await vi.waitFor(() => expect(onvalueschange.mock.calls).toEqual([[{ name: 'Alice' }, all], [{ city: 'Rome' }, all]]));
      expect((view.component as unknown as { touched: () => string[] }).touched()).toEqual(['name', 'city']);
    });
  }

  it('gone at once: nothing is sent', async () => {
    left('Al', null);
    const onvalueschange = vi.fn();
    const view = render(EarlyForm, { props: { onvalueschange } });
    view.unmount();
    await tick();
    await tick();
    expect(onvalueschange).not.toHaveBeenCalled();
  });
});
