// What the user typed, checked or scrolled in the HTML of a server before its scripts ran (specs/input.md, "Typed before
// hydration"; specs/checkbox.md, "Checked before hydration"; specs/table.md, V1). The HTML comes from a server render in a process of its own. The same in real
// browsers, with InputPassword, InputSearch and CheckboxGroup (jsdom does not hydrate them), is in docs/e2e/site.spec.ts.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { hydrate, tick, unmount, type Component } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Checkbox, Input, InputOTP, InputTextArea, Table } from '../src/lib/index';
import { earlyChecked, earlyMark, earlyText } from '../src/lib/internal/early';

const SCENES = {
  input: ['Input/Input', { value: 'start' }, Input],
  empty: ['Input/Input', {}, Input],
  prefix: ['Input/Input', { prefix: '@' }, Input],
  number: ['Input/Input', { type: 'number', value: '1' }, Input],
  color: ['Input/Input', { type: 'color' }, Input],
  file: ['Input/Input', { type: 'file' }, Input],
  limited: ['Input/Input', { count: { max: 3 } }, Input],
  area: ['Input/InputTextArea', { value: 'start' }, InputTextArea],
  otp: ['Input/InputOTP', { length: 4 }, InputOTP],
  checkbox: ['Checkbox/Checkbox', { checked: true }, Checkbox],
  virtual: [
    'Table/Table',
    { columns: [{ title: 'Name', dataIndex: 'key' }], dataSource: Array.from({ length: 200 }, (_, key) => ({ key })), pagination: false, scroll: { y: 280 }, virtual: true },
    Table
  ]
} as const;
type Scene = keyof typeof SCENES;

const names = Object.keys(SCENES) as Scene[];
const pages = JSON.parse(
  execFileSync(
    process.execPath,
    [join(import.meta.dirname, 'helpers/renderOnServer.mjs'), JSON.stringify(names.map((name) => ({ file: `src/lib/${SCENES[name][0]}.svelte`, props: SCENES[name][1] })))],
    { cwd: join(import.meta.dirname, '..'), encoding: 'utf8' }
  )
) as string[];

let app: Record<string, unknown> | undefined;
let host: HTMLElement;
const control = (index = 0) => host.querySelectorAll<HTMLInputElement>('input, textarea')[index]!;
const texts = () => [...host.querySelectorAll('input')].map((cell) => cell.value);

/** Puts the HTML of the server on the page, lets the user act on it, and hydrates it. */
async function start(scene: Scene, act: () => void, extra: Record<string, unknown> = {}): Promise<void> {
  host = document.createElement('div');
  host.innerHTML = pages[names.indexOf(scene)]!;
  document.body.append(host);
  act();
  const props = Object.defineProperties({ ...SCENES[scene][1] }, Object.getOwnPropertyDescriptors(extra));
  app = hydrate(SCENES[scene][2] as unknown as Component<Record<string, unknown>>, { target: host, props, recover: false });
  await tick();
  await tick();
}

/** A parent with `bind:<name>`: what it holds, and whether it takes a change. */
function bound<T>(name: string, first: T, takes = true) {
  const state = new SvelteMap<string, T>([['held', first]]);
  const props = Object.defineProperty({} as Record<string, unknown>, name, {
    enumerable: true,
    configurable: true,
    get: () => state.get('held'),
    set: (next: T) => {
      if (takes) state.set('held', next);
    }
  });
  return {
    props,
    get held() {
      return state.get('held') as T;
    }
  };
}

afterEach(async () => {
  if (app) await unmount(app);
  app = undefined;
  host.remove();
  document.body.replaceChildren();
});

describe('typed before hydration', () => {
  it.each(['input', 'area'] as const)('%s: the text stays, the binding gets it, `oninput` and `onchange` are called once', async (scene) => {
    const parent = bound('value', 'start');
    const [oninput, onchange] = [vi.fn(), vi.fn()];
    await start(scene, () => (control().value = 'typed'), Object.defineProperties({ oninput, onchange }, Object.getOwnPropertyDescriptors(parent.props)));
    expect(control().value).toBe('typed');
    expect(parent.held).toBe('typed');
    expect(oninput).toHaveBeenCalledTimes(1);
    expect(onchange.mock.calls.map(([text]) => text)).toEqual(['typed']);
  });

  it.each(['empty', 'prefix'] as const)('%s: a field with no binding keeps it', async (scene) => {
    await start(scene, () => (control().value = 'typed'));
    expect(control().value).toBe('typed');
  });

  it('a text the user deleted stays deleted', async () => {
    const parent = bound('value', 'start');
    await start('input', () => (control().value = ''), parent.props);
    expect(control().value).toBe('');
    expect(parent.held).toBe('');
  });

  it('a parent that refuses the edit gets its own text back', async () => {
    const parent = bound('value', 'start', false);
    await start('input', () => (control().value = 'typed'), parent.props);
    expect(control().value).toBe('start');
  });

  it('the text goes the way of every edit: `count.exceedFormatter` cuts it', async () => {
    await start('limited', () => (control().value = 'typed'), { count: { max: 3, exceedFormatter: (text: string) => text.slice(0, 3) } });
    expect(control().value).toBe('typ');
  });

  it('a number keeps it too', async () => {
    const onchange = vi.fn();
    await start('number', () => (control().value = '25'), { onchange });
    expect(control().value).toBe('25');
    expect(onchange).toHaveBeenCalledTimes(1);
  });

  it.each(['input', 'empty', 'number', 'color', 'file', 'area', 'otp'] as const)('%s: a field nobody touched is no edit', async (scene) => {
    const [oninput, onchange] = [vi.fn(), vi.fn()];
    await start(scene, () => {}, { oninput, onchange });
    expect(oninput).not.toHaveBeenCalled();
    expect(onchange).not.toHaveBeenCalled();
  });

  it.each(['input', 'area'] as const)('%s: the caret and the selection stay in a text nobody changed', async (scene) => {
    await start(scene, () => {
      control().focus();
      control().setSelectionRange(1, 3);
    });
    expect([control().value, control().selectionStart, control().selectionEnd]).toEqual(['start', 1, 3]);
  });

  it('InputOTP takes a character from each cell, and a whole code from the first', async () => {
    const parent = bound('value', '');
    await start('otp', () => ['1', '2'].forEach((text, index) => (control(index).value = text)), parent.props);
    expect(parent.held).toBe('12');
    expect(texts()).toEqual(['1', '2', '', '']);
    await unmount(app!);
    host.remove();
    const other = bound('value', '');
    await start('otp', () => (control().value = '12 34'), other.props);
    expect(other.held).toBe('1234');
    expect(texts()).toEqual(['1', '2', '3', '4']);
  });

  it('InputOTP goes on to the next cell, but takes no focus from another element', async () => {
    await start('otp', () => {
      control().value = '1';
      control().focus();
    });
    expect(document.activeElement).toBe(control(1));
    await unmount(app!);
    host.remove();
    const elsewhere = document.body.appendChild(document.createElement('button'));
    await start('otp', () => {
      control().value = '1';
      elsewhere.focus();
    });
    expect(texts()[0]).toBe('1');
    expect(document.activeElement).toBe(elsewhere);
  });

  it('the mark of the server is gone after hydration', async () => {
    for (const scene of ['input', 'area', 'checkbox'] as const) expect(pages[names.indexOf(scene)], scene).toContain('-early"');
    await start('input', () => {});
    expect(host.querySelector('[id$="-early"]')).toBeNull();
  });
});

describe('checked before hydration', () => {
  it('Checkbox keeps what the user did, tells the binding, and calls `onchange` once', async () => {
    const parent = bound('checked', true);
    const onchange = vi.fn();
    await start('checkbox', () => control().click(), Object.defineProperties({ onchange }, Object.getOwnPropertyDescriptors(parent.props)));
    expect(control().checked).toBe(false);
    expect(parent.held).toBe(false);
    expect(onchange.mock.calls.map(([checked]) => checked)).toEqual([false]);
  });

  it('a Checkbox nobody touched is no toggle, and a refused one goes back', async () => {
    const onchange = vi.fn();
    await start('checkbox', () => {}, { onchange });
    expect(onchange).not.toHaveBeenCalled();
    await unmount(app!);
    host.remove();
    await start('checkbox', () => control().click(), bound('checked', true, false).props);
    expect(control().checked).toBe(true);
  });
});

describe('scrolled before hydration', () => {
  it('a virtual Table draws the rows of the place it was scrolled to (V1)', async () => {
    await start('virtual', () => (host.querySelector('.ads-table-content')!.scrollTop = 2800));
    // 28 px is what a row counts for before it is measured, and jsdom measures none.
    expect(host.querySelector('tr[data-row-key="100"]')).not.toBeNull();
    expect(host.querySelector('tr[data-row-key="0"]')).toBeNull();
    expect(host.querySelector('.ads-table-content')!.scrollTop).toBe(2800);
  });
});

describe('on a server and in the browser', () => {
  it('only a server marks the element, and it finds nothing typed', () => {
    expect(earlyMark('s1')).toBeUndefined();
    vi.stubGlobal('document', undefined);
    const found = [earlyMark('s1'), earlyText('s1'), earlyChecked('s1')];
    vi.unstubAllGlobals();
    expect(found).toEqual(['s1-early', undefined, undefined]);
  });
});
