// The defaults a ConfigProvider (and a Form) gives to the components inside (specs/config-provider.md, C1, C7, C8, Q6):
// a component inside a provider is drawn as the same component given the same value as its own prop. The comparison is
// a signature of the drawn elements (classes of the library, disabled and readonly states), so the test does not depend
// on how each component names its sizes.
import { cleanup, render, waitFor } from '@testing-library/svelte';
import { installMatchMedia } from './helpers/matchMedia';
import { tick, type Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as library from '../src/lib/index';
import ConfigWrap from './fixtures/ConfigWrap.svelte';

type Props = Record<string, unknown>;
const lib = library as unknown as Record<string, Component<Props>>;

const options = [
  { label: 'One', value: 'one' },
  { label: 'Two', value: 'two' }
];

/** Each component with the props it needs to draw, and which settings it takes. */
const CASES: Array<{ name: string; props?: Props; size?: string[]; disabled?: boolean; variant?: boolean }> = [
  { name: 'Button', props: {}, size: ['small', 'large'], disabled: true },
  { name: 'Input', size: ['small', 'large'], disabled: true, variant: true },
  { name: 'InputTextArea', size: ['small', 'large'], disabled: true, variant: true },
  { name: 'InputOTP', size: ['small', 'large'], disabled: true, variant: true },
  { name: 'InputPassword', disabled: true },
  { name: 'InputSearch', size: ['small', 'large'], disabled: true },
  { name: 'Select', props: { options }, size: ['small', 'large'], disabled: true, variant: true },
  { name: 'DatePicker', size: ['small', 'large'], disabled: true, variant: true },
  { name: 'DateRangePicker', size: ['small', 'large'], disabled: true, variant: true },
  { name: 'TimePicker', size: ['small', 'large'], disabled: true, variant: true },
  { name: 'TimeRangePicker', size: ['small', 'large'], disabled: true, variant: true },
  { name: 'Checkbox', disabled: true },
  { name: 'CheckboxGroup', props: { options }, disabled: true },
  { name: 'Radio', disabled: true },
  { name: 'RadioButton', disabled: true },
  { name: 'RadioGroup', props: { options, optionType: 'button' }, size: ['small', 'large'], disabled: true },
  { name: 'Switch', size: ['small'], disabled: true },
  { name: 'Pagination', props: { total: 50 }, size: ['small', 'large'] },
  { name: 'Card', props: { title: 'Title' }, size: ['small'] },
  { name: 'Tabs', props: { items: [{ key: 'a', label: 'A' }] }, size: ['small', 'large'] },
  {
    name: 'Table',
    props: { columns: [{ title: 'Name', dataIndex: 'name', key: 'name' }], dataSource: [{ key: '1', name: 'Ann' }] },
    size: ['small', 'medium']
  },
  { name: 'Spin', size: ['small', 'large'] },
  { name: 'SkeletonAvatar', size: ['small', 'large'] },
  { name: 'SkeletonButton', size: ['small', 'large'] },
  { name: 'SkeletonInput', size: ['small', 'large'] }
];

/** What the component looks like: every element's library classes and its disabled, readonly and pressed state. */
function signature(ignore?: string): string {
  const host = document.querySelector('[data-testid="host"]')!;
  // The wrappers are left out: the provider's own element, the form and the compact block around the component.
  const wrapper = (element: Element) =>
    element.matches('.ads-config-provider, form, .ads-space-compact') || element.closest('.ads-form-item') === element;
  return [...host.querySelectorAll('*')]
    .filter((element) => !wrapper(element) && !(ignore && element.matches(ignore)))
    .map((element) => {
      const classes = [...element.classList].filter((name) => name.startsWith('ads-')).sort().join('.');
      const state = ['disabled', 'aria-disabled', 'readonly'].map((name) => element.getAttribute(name) ?? '-').join(',');
      return `${element.tagName}.${classes}[${state}]`;
    })
    .join('\n');
}

function drawn(name: string, props: Props, wrap: { config?: Props; form?: Props; compact?: Props } = {}): string {
  render(ConfigWrap, { props: { component: lib[name]!, props, ...wrap } });
  // The Spin and the Pagination of a Table take the size of the provider themselves (C7), as anywhere: the table is
  // compared without them.
  const result = signature(name === 'Table' ? '.ads-spin, .ads-pagination' : undefined);
  cleanup();
  return result;
}

afterEach(() => cleanup());

describe('ConfigProvider: C7 componentSize', () => {
  for (const { name, props = {}, size = [] } of CASES) {
    for (const value of size) {
      it(`C7: ${name} in a provider of ${value} is drawn as ${name} with size ${value}`, () => {
        const own = drawn(name, { ...props, size: value });
        expect(drawn(name, props, { config: { componentSize: value } })).toBe(own);
        expect(own).not.toBe(drawn(name, props));
      });
    }
    if (size.length > 0) {
      it(`C1: ${name}: its own size wins over the provider`, () => {
        const other = size[0] === 'small' ? 'large' : 'small';
        const ownSize = name === 'Switch' || name === 'Card' ? 'medium' : other;
        expect(drawn(name, { ...props, size: ownSize }, { config: { componentSize: size[0] } })).toBe(drawn(name, { ...props, size: ownSize }));
      });
    }
  }

  it('C7: a size the component does not have leaves its own default (Switch and Card have no large)', () => {
    for (const name of ['Switch', 'Card']) {
      const props = name === 'Card' ? { title: 'Title' } : {};
      expect(drawn(name, props, { config: { componentSize: 'large' } })).toBe(drawn(name, props));
    }
  });

  it('C7: middle is the Vue name of medium', () => {
    expect(drawn('Button', {}, { config: { componentSize: 'middle' } })).toBe(drawn('Button', { size: 'medium' }));
  });

  it('C7: a compact block wins over the provider; the own size over both', () => {
    expect(drawn('Button', {}, { config: { componentSize: 'small' }, compact: { size: 'large' } })).toBe(
      drawn('Button', {}, { compact: { size: 'large' } })
    );
    expect(drawn('Input', { size: 'medium' }, { config: { componentSize: 'small' }, compact: { size: 'large' } })).toBe(
      drawn('Input', { size: 'medium' }, { compact: { size: 'large' } })
    );
  });

  it('C7: responsive Pagination overrides the provider below 576px and restores it on resize', async () => {
    const media = installMatchMedia(575);
    try {
      render(ConfigWrap, { props: {
        component: lib.Pagination!,
        props: { total: 50, responsive: true },
        config: { componentSize: 'large' }
      } });
      const pagination = document.querySelector('.ads-pagination');
      expect(pagination).toHaveClass('ads-pagination-small');
      media.setWidth(576);
      await tick();
      expect(pagination).toHaveClass('ads-pagination-large');
    } finally {
      media.uninstall();
    }
  });
});

describe('ConfigProvider: C8 componentDisabled', () => {
  for (const { name, props = {}, disabled } of CASES) {
    if (!disabled) continue;
    it(`C8: ${name} in a disabled provider is drawn as a disabled ${name}`, () => {
      const own = drawn(name, { ...props, disabled: true });
      expect(drawn(name, props, { config: { componentDisabled: true } })).toBe(own);
      expect(own).not.toBe(drawn(name, props));
    });
    it(`C1: ${name}: its own disabled={false} wins over a disabled provider`, () => {
      expect(drawn(name, { ...props, disabled: false }, { config: { componentDisabled: true } })).toBe(drawn(name, props));
    });
  }

  it('C8: the components that are not fields keep their state (Tag, Pagination)', () => {
    expect(drawn('Tag', { closable: true }, { config: { componentDisabled: true } })).toBe(drawn('Tag', { closable: true }));
    expect(drawn('Pagination', { total: 50 }, { config: { componentDisabled: true } })).toBe(drawn('Pagination', { total: 50 }));
  });

  it('C8: an item of a group follows the group, which follows the provider', () => {
    const items = { options };
    expect(drawn('CheckboxGroup', { ...items, disabled: false }, { config: { componentDisabled: true } })).toBe(drawn('CheckboxGroup', items));
    expect(drawn('RadioGroup', { ...items, disabled: false }, { config: { componentDisabled: true } })).toBe(drawn('RadioGroup', items));
  });
});

it('C11: in production Select keeps the outer popup width when an inner width is not finite', async () => {
  const viewport = vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(800);
  vi.stubEnv('NODE_ENV', 'production');
  try {
    render(ConfigWrap, { props: {
      component: lib.Select!,
      props: { options, open: true, 'aria-label': 'Number' },
      outer: { popupMatchSelectWidth: 310 },
      config: { popupMatchSelectWidth: Infinity }
    } });
    await waitFor(() => expect(document.querySelector<HTMLElement>('.ads-popup')?.style.minWidth).toBe('310px'));
  } finally {
    vi.unstubAllEnvs();
    viewport.mockRestore();
  }
});

describe('ConfigProvider: variant', () => {
  for (const { name, props = {}, variant } of CASES) {
    if (!variant) continue;
    it(`${name} in a provider of variant filled is drawn as ${name} with variant filled`, () => {
      const own = drawn(name, { ...props, variant: 'filled' });
      expect(drawn(name, props, { config: { variant: 'filled' } })).toBe(own);
      expect(own).not.toBe(drawn(name, props));
      expect(drawn(name, { ...props, variant: 'borderless' }, { config: { variant: 'filled' } })).toBe(drawn(name, { ...props, variant: 'borderless' }));
    });
  }
});

/** The first element of the component itself: the one that must stay the same node when the provider changes. */
function rootOf(): Element {
  const host = document.querySelector('[data-testid="host"]')!;
  return [...host.querySelectorAll('*')].find((element) => !element.matches('.ads-config-provider, form, .ads-space-compact'))!;
}

describe('ConfigProvider: C3 a change of the setting, and its removal, for every component', () => {
  /** The values a setting takes in turn: the first, a second one, then none. */
  const turns = (setting: 'size' | 'disabled' | 'variant', size: string[]): [unknown, unknown] =>
    setting === 'size' ? [size[0], size[1] ?? 'medium'] : setting === 'disabled' ? [true, false] : ['filled', 'borderless'];
  const configOf = { size: 'componentSize', disabled: 'componentDisabled', variant: 'variant' } as const;

  for (const { name, props = {}, size = [], disabled, variant } of CASES) {
    const settings = [size.length > 0 && 'size', disabled && 'disabled', variant && 'variant'].filter(Boolean) as Array<'size' | 'disabled' | 'variant'>;
    for (const setting of settings) {
      it(`C3: ${name}: a change of ${configOf[setting]} reaches it in place, and its removal brings back its own default`, async () => {
        const [first, second] = turns(setting, size);
        const ignore = name === 'Table' ? '.ads-spin, .ads-pagination' : undefined;
        const ownSecond = drawn(name, { ...props, [setting]: second });
        const bare = drawn(name, props);
        const view = render(ConfigWrap, { props: { component: lib[name]!, props, config: { [configOf[setting]]: first } } });
        const root = rootOf();
        await view.rerender({ config: { [configOf[setting]]: second } });
        await tick();
        expect(signature(ignore), 'after the change').toBe(ownSecond);
        expect(rootOf(), 'the same element after the change').toBe(root);
        // An empty provider stays in place: only the setting is gone.
        await view.rerender({ config: {} });
        await tick();
        expect(signature(ignore), 'after the removal').toBe(bare);
        expect(rootOf(), 'the same element after the removal').toBe(root);
      });
    }
  }
});

describe('Form as a source (Q6)', () => {
  it('Q6: a Form gives disabled, size and variant to a control inside', () => {
    expect(drawn('Input', {}, { form: { disabled: true, size: 'large', variant: 'filled' } })).toBe(
      drawn('Input', { disabled: true, size: 'large', variant: 'filled' })
    );
  });

  it('Q6: a Form overrides the provider around it, and keeps what it does not set', () => {
    expect(drawn('Input', {}, { config: { componentSize: 'small', variant: 'filled' }, form: { size: 'large' } })).toBe(
      drawn('Input', { size: 'large', variant: 'filled' })
    );
  });

  it('Q6: a Form with disabled={false} enables what a disabled provider disables', () => {
    expect(drawn('Input', {}, { config: { componentDisabled: true }, form: { disabled: false } })).toBe(drawn('Input', {}));
  });

  it('Q6: the control keeps its own value inside a Form', () => {
    expect(drawn('Button', { size: 'small' }, { form: { size: 'large' } })).toBe(drawn('Button', { size: 'small' }));
  });
});
