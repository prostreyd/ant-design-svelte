// The props that every component has and that draw nothing by themselves: `class`, `style`, `classNames`, `styles` and the
// native attributes. They behave the same everywhere, so one test holds them for all the components: one instance is
// drawn as it is, then with empty values, then with all of them set, then without them again. What each component needs is in
// componentRegistry.ts.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, render } from '@testing-library/svelte';
import { tick, type Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as library from '../src/lib/index';
import { REGISTRY } from './componentRegistry';
import CommonPropsChild from './fixtures/CommonPropsChild.svelte';

const root = join(__dirname, '..');
const index = readFileSync(join(root, 'src/lib/index.ts'), 'utf8');
const exported = [...index.matchAll(/export \{ default as (\w+) \} from '\.\/([^']+)'/g)].map((match) => ({ name: match[1]!, file: match[2]! }));
const sourceOf = (file: string) => readFileSync(join(root, 'src/lib', file), 'utf8');

/** The parts that `classNames` and `styles` of a component address, from its types. */
const partsOf = (name: string, file: string): string[] => {
  const folder = file.split('/')[0]!;
  const types = readFileSync(join(root, 'src/lib', folder, 'types.ts'), 'utf8');
  const union = (type: string) => new RegExp(`export type ${type} =([^;]+);`).exec(types)?.[1];
  const read = (body: string): string[] => [
    ...[...body.matchAll(/'(\w+)'/g)].map((match) => match[1]!),
    ...[...body.matchAll(/typeof (\w+)/g)].flatMap((match) => read(new RegExp(`const ${match[1]} = \\[([^\\]]*)\\]`).exec(types)?.[1] ?? '')),
    ...[...body.matchAll(/\b(\w+SemanticName)\b/g)].flatMap((match) => read(union(match[1]!) ?? ''))
  ];
  // A range picker has the parts of its picker, a kind of a component those of the component.
  return read(union(`${name}SemanticName`) ?? union(`${folder}SemanticName`) ?? '');
};
const has = (source: string, prop: string) => new RegExp(`\\b${prop}\\b`).test(/let \{([\s\S]*?)\}: /.exec(source)?.[1] ?? '');
/**
 * The page as it is drawn. An empty `style` is the same as none, and so is an empty `dir`, which Svelte leaves after it
 * sets the direction of an element again. The place of a panel is left out: nothing has a size in this environment.
 */
const drawn = () => document.body.innerHTML.replace(/ (style|dir)=""/g, '').replace(/translate\([^)]*\)/g, '').replace(/<!--.*?-->/g, '');

const settled = async () => {
  await tick();
  await new Promise((resolve) => setTimeout(resolve, 60));
};

afterEach(() => cleanup());

describe('class, style, classNames, styles and native attributes', () => {
  it('every component of the library is held here, or says why not', () => {
    expect(exported.map(({ name }) => name).filter((name) => REGISTRY[name]?.common === undefined)).toEqual([]);
    expect(Object.keys(REGISTRY).filter((name) => !exported.some((one) => one.name === name))).toEqual([]);
  });

  for (const { name, file } of exported) {
    const { props: needed = {}, common } = REGISTRY[name] ?? {};
    // A string says why the component has none of these props.
    if (common === undefined || typeof common === 'string') continue;
    const { native, part = 'root', aria, press, panel, child } = common;
    const component = (child ? CommonPropsChild : (library as unknown as Record<string, unknown>)[name]) as Component<Record<string, unknown>>;
    const props = child ? { of: name } : needed;
    const named = !child && has(sourceOf(file), 'classNames');
    const parts = named ? partsOf(name, file) : [];
    const each = <T>(value: (part: string) => T) => Object.fromEntries(parts.map((one) => [one, value(one)]));
    const styled = !panel && child !== 'class';

    describe(name, () => {
      it('empty values add nothing, and nothing stays of the ones taken away', async () => {
        const view = render(component, { props: { ...props } });
        // A panel is placed, and has come in, some time after it is open.
        await settled();
        const plain = drawn();
        expect(plain).not.toMatch(/class="[^"]*\b(undefined|null|false|\[object)/);
        const empty = { ...(panel ? {} : { class: '' }), ...(styled ? { style: '' } : {}), ...(named ? { classNames: {}, styles: {} } : {}) };
        await view.rerender({ ...props, ...empty });
        expect(drawn(), 'empty strings and objects').toBe(plain);
        if (named) {
          expect(parts.length, 'the parts are read from the types').toBeGreaterThan(1);
          await view.rerender({ ...props, ...empty, classNames: each(() => ''), styles: each(() => ({})) });
          expect(drawn(), 'empty parts').toBe(plain);
          await view.rerender({ ...props, ...empty, classNames: each(() => undefined), styles: each(() => ({ color: '', '--x': undefined })) });
          expect(drawn(), 'parts with no value').toBe(plain);
        }
        const set = {
          ...(panel ? {} : { class: 'own' }),
          ...(styled ? { style: '--own: 1' } : {}),
          ...(named ? { classNames: each((one) => `part-${one}`), styles: each(() => ({ '--part': '1' })) } : {}),
          ...(styled && child !== 'style' ? { 'data-own': 'yes' } : {})
        };
        await view.rerender({ ...props, ...set });
        expect(drawn()).not.toBe(plain);
        await view.rerender({ ...props, ...Object.fromEntries(Object.keys(set).map((key) => [key, undefined])) });
        expect(drawn(), 'after they are taken away').toBe(plain);
      });

      if (panel) return;

      it('class and style go to one element, and keep what the library set', async () => {
        const view = render(component, { props: { ...props, class: 'own two', ...(styled ? { style: '--own: 1; --rest: 2' } : {}) } });
        await tick();
        const own = document.querySelectorAll<HTMLElement>('.own');
        expect(own).toHaveLength(1);
        expect(own[0]).toHaveClass('two');
        expect([...own[0]!.classList].some((one) => one.startsWith('ads-'))).toBe(true);
        if (styled) expect(own[0]!.style.getPropertyValue('--own')).toBe('1');
        if (!named || part === null) return;
        await view.rerender({ ...props, class: 'own two', style: '--own: 1; --rest: 2', classNames: { [part]: 'part' }, styles: { [part]: { '--own': '9' } } });
        expect(own[0], `classNames.${part} is added to class`).toHaveClass('own', 'two', 'part');
        expect(own[0]!.style.getPropertyValue('--own'), `styles.${part} wins over style`).toBe('9');
        expect(own[0]!.style.getPropertyValue('--rest'), 'the rest of style stays').toBe('2');
      });

      if (child === 'class' || child === 'style') return;

      it('native attributes go to one element, and its handler is called', async () => {
        const onclick = vi.fn();
        render(component, { props: { ...props, class: 'own', 'data-own': 'yes', 'aria-describedby': 'note', onclick } });
        await tick();
        const found = document.querySelectorAll<HTMLElement>('[data-own]');
        expect(found).toHaveLength(1);
        const described = aria ? found[0]!.querySelector(aria) : found[0];
        expect(described!.getAttribute('aria-describedby')?.split(' ')).toContain('note');
        if (native) expect(found[0]!.matches(native), found[0]!.outerHTML.slice(0, 200)).toBe(true);
        else expect(found[0], 'the element of class').toHaveClass('own');
        (press ? found[0]!.querySelector<HTMLElement>(press)! : found[0]!).click();
        expect(onclick).toHaveBeenCalledTimes(1);
      });
    });
  }
});
