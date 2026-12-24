// The per-component keys of a ConfigProvider (specs/config-provider.md, Q10, C13): a key gives every instance inside
// what the same prop given to the instance gives. The comparison draws the component once with the key and once with
// the prop and compares a signature of the page (classes of the library, styles, disabled and hidden states), so it does
// not depend on the markup of each component. Classes given here start with `ads-` so that the signature keeps them.
import { cleanup, render, screen } from '@testing-library/svelte';
import { createRawSnippet, tick, type Component } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import * as library from '../src/lib/index';
import ConfigWrap from './fixtures/ConfigWrap.svelte';

type Props = Record<string, unknown>;
const lib = library as unknown as Record<string, Component<Props>>;
/** The element a popup opens from: without one a popup draws nothing. */
const anchor = createRawSnippet(() => ({ render: () => '<button type="button">Open</button>' }));
const options = [
  { label: 'One', value: 'one' },
  { label: 'Two', value: 'two' }
];

/** A component, its key, the props it needs to be drawn, whether it has `class` and `style` of its own, and samples of defaults. */
const CASES: Array<{ name: string; key: string; props?: Props; look?: boolean; parts?: boolean; defaults?: Props[] }> = [
  { name: 'Alert', key: 'alert', props: { title: 'Saved' }, defaults: [{ variant: 'filled' }, { closable: true }] },
  { name: 'Badge', key: 'badge', props: { count: 5 } },
  { name: 'BadgeRibbon', key: 'ribbon', props: { text: 'New' } },
  { name: 'Button', key: 'button', defaults: [{ shape: 'round' }, { color: 'green' }, { variant: 'filled' }] },
  { name: 'Card', key: 'card', props: { title: 'Title' }, defaults: [{ variant: 'borderless' }] },
  { name: 'CardMeta', key: 'cardMeta', props: { title: 'Title' } },
  { name: 'Checkbox', key: 'checkbox' },
  { name: 'DatePicker', key: 'datePicker', defaults: [{ allowClear: false }, { variant: 'filled' }, { suffix: null }] },
  { name: 'DateRangePicker', key: 'rangePicker', defaults: [{ allowClear: false }, { variant: 'borderless' }] },
  { name: 'Divider', key: 'divider', defaults: [{ variant: 'dashed' }] },
  { name: 'Drawer', key: 'drawer', props: { open: true, title: 'Panel' }, defaults: [{ closable: false }, { mask: false }] },
  { name: 'Dropdown', key: 'dropdown', props: { open: true, menu: { items: [{ key: 'a', label: 'A' }] }, children: anchor }, look: false },
  { name: 'Empty', key: 'empty', defaults: [{ image: 'simple' }] },
  { name: 'Form', key: 'form' },
  { name: 'Input', key: 'input', defaults: [{ variant: 'filled' }] },
  { name: 'InputTextArea', key: 'textArea', defaults: [{ variant: 'underlined' }] },
  { name: 'InputSearch', key: 'inputSearch' },
  { name: 'InputPassword', key: 'inputPassword' },
  { name: 'InputOTP', key: 'otp', defaults: [{ variant: 'filled' }] },
  { name: 'Menu', key: 'menu', props: { items: [{ key: 'a', label: 'A' }] } },
  { name: 'Modal', key: 'modal', props: { open: true, title: 'Dialog' }, defaults: [{ centered: true }, { closable: false }, { mask: false }] },
  { name: 'Pagination', key: 'pagination', props: { total: 50 }, defaults: [{ showSizeChanger: true }] },
  { name: 'Popconfirm', key: 'popconfirm', props: { open: true, title: 'Sure?', children: anchor }, look: false },
  { name: 'Popover', key: 'popover', props: { open: true, title: 'Title', content: 'Text', children: anchor }, look: false },
  { name: 'Radio', key: 'radio' },
  { name: 'RadioButton', key: 'radio' },
  { name: 'Select', key: 'select', props: { options }, defaults: [{ showSearch: true }, { variant: 'filled' }, { suffix: null }] },
  { name: 'Skeleton', key: 'skeleton' },
  { name: 'Space', key: 'space', defaults: [{ size: 'large' }] },
  { name: 'Spin', key: 'spin' },
  { name: 'Switch', key: 'switch' },
  {
    name: 'Table',
    key: 'table',
    props: { columns: [{ title: 'Name', dataIndex: 'name', key: 'name' }], dataSource: [{ key: '1', name: 'Ann' }] },
    defaults: [{ scroll: { x: 800 } }]
  },
  { name: 'Tabs', key: 'tabs', props: { items: [{ key: 'a', label: 'A' }] } },
  { name: 'Tag', key: 'tag', props: { closable: true }, defaults: [{ variant: 'outlined' }, { closeIcon: null }] },
  { name: 'TimePicker', key: 'timePicker', defaults: [{ allowClear: false }, { variant: 'filled' }] },
  { name: 'TimeRangePicker', key: 'timePicker', defaults: [{ variant: 'filled' }] },
  { name: 'Tooltip', key: 'tooltip', props: { open: true, title: 'Tip', children: anchor }, look: false },
  { name: 'Tree', key: 'tree', props: { treeData: [{ key: 'a', title: 'A' }] } },
  { name: 'TypographyText', key: 'typography' }
];

/** The page as drawn: every element's library classes, its style and its disabled and hidden states. */
function signature(): string {
  return [...document.body.querySelectorAll('*')]
    .filter((element) => !element.matches('.ads-config-provider, [data-testid="host"]'))
    .map((element) => {
      const classes = [...element.classList].filter((name) => name.startsWith('ads-')).sort().join('.');
      const state = ['style', 'disabled', 'aria-disabled', 'hidden', 'aria-hidden'].map((name) => element.getAttribute(name) ?? '-').join(',');
      return `${element.tagName}.${classes}[${state}]`;
    })
    .join('\n')
    .replace(/(id|for|aria-\w+)="[^"]*"/g, '')
    // Where a popup stands is measured without layout here (jsdom): its offset depends on the order of the renders.
    .replace(/transform: translate\([^)]*\);?/g, '');
}

async function drawn(name: string, props: Props, config?: Props): Promise<string> {
  render(ConfigWrap, { props: { component: lib[name]!, props, config } });
  await tick();
  const result = signature();
  expect(result.split('\n').length, `${name} draws something`).toBeGreaterThan(1);
  cleanup();
  document.body.innerHTML = '';
  return result;
}

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
});

describe('ConfigProvider: C13 the look of a key', () => {
  for (const { name, key, props = {}, look = true, parts = true } of CASES) {
    if (look) {
      it(`C13: ${name}: ${key}.class and ${key}.style are drawn as its own class and style`, async () => {
        const given = { class: 'ads-test-key', style: 'margin-top: 3px' };
        expect(await drawn(name, props, { [key]: given })).toBe(await drawn(name, { ...props, ...given }));
      });

      it(`C13: ${name}: the own class comes after the key's, the own style wins`, async () => {
        const both = await drawn(name, { ...props, class: 'ads-test-own', style: 'margin-top: 5px' }, { [key]: { class: 'ads-test-key', style: 'margin-top: 3px' } });
        expect(both).toBe(await drawn(name, { ...props, class: 'ads-test-key ads-test-own', style: 'margin-top: 3px; margin-top: 5px' }));
      });
    }
    if (parts) {
      it(`C13: ${name}: ${key}.classNames and ${key}.styles join its own part by part`, async () => {
        const fromKey = { classNames: { root: 'ads-test-key' }, styles: { root: { 'margin-top': '3px' } } };
        expect(await drawn(name, props, { [key]: fromKey })).toBe(await drawn(name, { ...props, ...fromKey }));
        const own = { classNames: { root: 'ads-test-own' }, styles: { root: { 'margin-top': '5px', padding: '1px' } } };
        expect(await drawn(name, { ...props, ...own }, { [key]: fromKey })).toBe(
          await drawn(name, { ...props, classNames: { root: 'ads-test-key ads-test-own' }, styles: { root: { 'margin-top': '5px', padding: '1px' } } })
        );
      });
    }
    for (const sample of CASES.find((one) => one.name === name)?.defaults ?? []) {
      const [prop, value] = Object.entries(sample)[0]!;
      it(`C13: ${name}: ${key}.${prop} = ${JSON.stringify(value)} is drawn as its own ${prop}, and its own value wins`, async () => {
        const own = await drawn(name, { ...props, ...sample });
        expect(own).not.toBe(await drawn(name, props));
        expect(await drawn(name, props, { [key]: sample })).toBe(own);
        expect(await drawn(name, { ...props, ...sample }, { [key]: { [prop]: 'not-used' } })).toBe(own);
      });
    }
  }

  it('C13: a nested provider overrides one Tag part and keeps the other parts', () => {
    render(ConfigWrap, { props: {
      component: lib.Tag!,
      props: { children: createRawSnippet(() => ({ render: () => '<span>New</span>' })) },
      outer: { tag: { classNames: { root: 'outer', content: 'old' } } },
      config: { tag: { classNames: { content: 'inner' } } }
    } });
    expect(document.querySelector('.ads-tag')).toHaveClass('outer');
    expect(document.querySelector('.ads-tag-content')).toHaveClass('inner');
    expect(document.querySelector('.ads-tag-content')).not.toHaveClass('old');
  });

  it('C13: Table merges nested parts with its own classes and declarations', () => {
    render(ConfigWrap, { props: {
      component: lib.Table!,
      config: { table: {
        classNames: { root: '', header: { cell: 'preset' } },
        styles: { header: { cell: { padding: '2px', color: 'red' }, row: { height: '32px' } } }
      } },
      props: {
        columns: [{ title: 'Name', dataIndex: 'name', key: 'name' }],
        dataSource: [{ key: '1', name: 'Ann' }],
        classNames: { root: '', header: { cell: 'own' }, body: { cell: 'data' } },
        styles: { header: { cell: { color: 'blue' } }, body: { cell: { padding: '5px' } } }
      }
    } });
    const header = document.querySelector<HTMLElement>('thead th')!;
    expect(header).toHaveClass('preset', 'own');
    expect(header.style.padding).toBe('2px');
    expect(header.style.color).toBe('blue');
    expect(header.closest('tr')!.style.height).toBe('32px');
    expect(document.querySelector('tbody td')).toHaveClass('data');
    expect(document.querySelector<HTMLElement>('tbody td')!.style.padding).toBe('5px');
  });

  it.each(['Select', 'Table'])('C1: %s uses renderEmpty with its name unless it has its own content', async (name) => {
    const renderEmpty = createRawSnippet<[string]>((component) => ({ render: () => `<span>Empty ${component()}</span>` }));
    const props = name === 'Select' ? { open: true, options: [] } : { columns: [{ key: 'a', title: 'A' }], dataSource: [] };
    const own = name === 'Select' ? { notFoundContent: 'Mine' } : { locale: { emptyText: 'Mine' } };
    render(ConfigWrap, { props: { component: lib[name]!, props, config: { renderEmpty } } });
    expect(await screen.findByText(`Empty ${name}`)).toBeInTheDocument();
    cleanup();
    render(ConfigWrap, { props: { component: lib[name]!, props: { ...props, ...own }, config: { renderEmpty } } });
    expect(await screen.findByText('Mine')).toBeInTheDocument();
    expect(screen.queryByText(`Empty ${name}`)).toBeNull();
  });
});

describe('ConfigProvider: C3 a change of a key, and its removal, for every component', () => {
  for (const { name, key, props = {}, look = true, parts = true, defaults = [] } of CASES) {
    // What the key gives first, what it gives after the change: a class, or the parts, or the first default.
    const first: Props = look ? { class: 'ads-test-first' } : parts ? { classNames: { root: 'ads-test-first' } } : defaults[0] ?? {};
    const second: Props = look ? { class: 'ads-test-second' } : parts ? { classNames: { root: 'ads-test-second' } } : {};
    it(`C3: ${name}: a change of the ${key} key reaches it in place, and its removal brings back its own look`, async () => {
      const ownSecond = await drawn(name, { ...props, ...second });
      const bare = await drawn(name, props);
      const view = render(ConfigWrap, { props: { component: lib[name]!, props, config: { [key]: first } } });
      await tick();
      const root = document.querySelector('[data-testid="host"] .ads-config-provider')!.firstElementChild;
      // Only `config` is passed again: an object with a `props` key is taken for the options of the render.
      await view.rerender({ config: { [key]: second } });
      await tick();
      expect(signature(), 'after the change').toBe(ownSecond);
      await view.rerender({ config: {} });
      await tick();
      expect(signature(), 'after the removal').toBe(bare);
      expect(document.querySelector('[data-testid="host"] .ads-config-provider')!.firstElementChild, 'the same element').toBe(root);
    });
  }
});
