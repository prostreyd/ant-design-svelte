import { render, screen } from '@testing-library/svelte';
import axe from 'axe-core';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { hydrate, tick, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ConfigProvider from '../src/lib/ConfigProvider/ConfigProvider.svelte';
import { ConfigProvider as Exported, getConfig as ExportedGetConfig } from '../src/lib/index';
import { getConfig } from '../src/lib/ConfigProvider/getConfig.js';
import { OUTERMOST_READER } from '../src/lib/internal/config/context.svelte.js';
import ConfigProviderHarness from './fixtures/ConfigProviderHarness.svelte';

const probe = (id: string) => screen.getByTestId(id);
const wrappers = () => [...document.querySelectorAll('.ads-config-provider')] as HTMLElement[];

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('ConfigProvider: the component', () => {
  it('is exported from the library with getConfig', () => {
    expect(Exported).toBe(ConfigProvider);
    expect(ExportedGetConfig).toBe(getConfig);
  });

  it('C4: one wrapper div, no role, no dir and no theme mark when nothing asks for them', () => {
    render(ConfigProviderHarness, { outer: {} });
    expect(wrappers()).toHaveLength(1);
    const [wrapper] = wrappers();
    expect(wrapper.tagName).toBe('DIV');
    expect(wrapper).not.toHaveAttribute('role');
    expect(wrapper).not.toHaveAttribute('dir');
    expect(wrapper).not.toHaveAttribute('data-ads-theme');
    expect(wrapper.contains(probe('outer'))).toBe(true);
  });

  it('C4: direction sets dir on the wrapper; an inner provider without direction adds none', () => {
    render(ConfigProviderHarness, { outer: { direction: 'rtl' }, inner: { componentSize: 'small' } });
    const [outer, inner] = wrappers();
    expect(outer).toHaveAttribute('dir', 'rtl');
    expect(inner).not.toHaveAttribute('dir');
    expect(probe('inner').dataset.direction).toBe('rtl');
  });

  it('C4: a theme marks the wrapper with its palette, light or dark', () => {
    render(ConfigProviderHarness, { outer: { theme: { algorithm: 'dark' } }, inner: { theme: { token: { borderRadius: 2 } } } });
    const [outer, inner] = wrappers();
    expect(outer).toHaveAttribute('data-ads-theme', 'dark');
    expect(inner).toHaveAttribute('data-ads-theme', 'dark');
    expect(probe('inner').dataset.dark).toBe('true');
  });

  it('C4: a light theme inside a dark one', () => {
    render(ConfigProviderHarness, { outer: { theme: { algorithm: 'dark' } }, inner: { theme: { algorithm: 'default' } } });
    expect(wrappers()[1]).toHaveAttribute('data-ads-theme', 'light');
  });

  it('getConfig outside every provider: nothing is set', () => {
    render(ConfigProviderHarness, { outer: { componentSize: 'large' } });
    const outside = probe('outside').dataset;
    expect(outside.size).toBe('');
    expect(outside.disabled).toBe('');
    expect(outside.direction).toBe('');
    expect(outside.ok).toBe('');
  });

  it('getConfig: the settings of the provider (React useConfig)', () => {
    render(ConfigProviderHarness, {
      outer: { componentSize: 'large', componentDisabled: true, direction: 'rtl', locale: { modal: { okText: 'ОК' } } }
    });
    const outer = probe('outer').dataset;
    expect(outer.size).toBe('large');
    expect(outer.disabled).toBe('true');
    expect(outer.direction).toBe('rtl');
    expect(outer.ok).toBe('ОК');
  });

  it('C2: the inner provider inherits what it does not set and overrides what it sets', () => {
    render(ConfigProviderHarness, {
      outer: { componentSize: 'large', componentDisabled: true, virtual: false, variant: 'filled', tag: { variant: 'outlined' } },
      inner: { componentSize: 'small', componentDisabled: false, tag: { closeIcon: false } }
    });
    const inner = probe('inner').dataset;
    expect(inner.size).toBe('small');
    expect(inner.disabled).toBe('false');
    expect(inner.virtual).toBe('false');
    expect(inner.variant).toBe('filled');
    expect(JSON.parse(inner.tag as string)).toEqual({ variant: 'outlined', closeIcon: false });
    expect(probe('outer').dataset.size).toBe('large');
  });

  it('C2, C3: getConfig().locale follows partial overrides, removal and parent changes', async () => {
    const outer = { locale: { modal: { okText: 'Parent' } } };
    const view = render(ConfigProviderHarness, { outer, inner: { locale: { modal: { cancelText: 'Back' } } } });
    const child = probe('inner');
    expect(child.dataset.ok).toBe('Parent');
    await view.rerender({ outer, inner: { locale: { modal: { okText: 'Child' } } } });
    expect(child.dataset.ok).toBe('Child');
    expect(probe('outer').dataset.ok).toBe('Parent');
    await view.rerender({ outer: { locale: { modal: { okText: 'Updated' } } }, inner: {} });
    expect(child.dataset.ok).toBe('Updated');
    await view.rerender({ outer: {}, inner: {} });
    expect(child.dataset.ok).toBe('');
  });

  it('C2: middle is accepted as the Vue name of medium', () => {
    render(ConfigProviderHarness, { outer: { componentSize: 'middle' } });
    expect(probe('outer').dataset.size).toBe('middle');
  });

  it('C3: a change of a prop updates the components inside without remounting them, also theme from none to one', async () => {
    const view = render(ConfigProviderHarness, { outer: { componentSize: 'small' }, inner: {} });
    const before = probe('inner');
    const wrapper = wrappers()[0];
    await view.rerender({ outer: { componentSize: 'large', direction: 'rtl', theme: { algorithm: 'dark' } }, inner: {} });
    expect(probe('inner')).toBe(before);
    expect(wrappers()[0]).toBe(wrapper);
    expect(before.dataset.size).toBe('large');
    expect(wrapper).toHaveAttribute('dir', 'rtl');
    expect(wrapper).toHaveAttribute('data-ads-theme', 'dark');
    await view.rerender({ outer: {}, inner: {} });
    expect(probe('inner')).toBe(before);
    expect(before.dataset.size).toBe('');
    expect(wrapper).not.toHaveAttribute('dir');
    expect(wrapper).not.toHaveAttribute('data-ads-theme');
  });

  it('C11: a wrong direction, size, variant or algorithm throws outside production', () => {
    const wrong: Array<[string, Record<string, unknown>]> = [
      ['direction', { direction: 'up' }],
      ['componentSize', { componentSize: 'huge' }],
      ['variant', { variant: 'dotted' }],
      ['theme.algorithm', { theme: { algorithm: ['dark', 'compact'] } }]
    ];
    for (const [name, outer] of wrong) {
      expect(() => render(ConfigProviderHarness, { outer })).toThrow(`ConfigProvider: ${name}`);
      document.body.innerHTML = '';
    }
  });

  it.each([{ algorithm: 42 }, { algorithm: null }, { algorithm: [undefined] }])('C11: rejects malformed theme.algorithm %j with a provider error', ({ algorithm }) => {
    expect(() => render(ConfigProviderHarness, { outer: { theme: { algorithm } } as Record<string, unknown> }))
      .toThrow('ConfigProvider: theme.algorithm');
  });

  it.each([
    ['componentDisabled', 'false'],
    ['virtual', 1],
    ['popupMatchSelectWidth', Number.NaN],
    ['popupMatchSelectWidth', 'auto']
  ] as const)('C11: rejects an invalid %s value %s', (name, value) => {
    expect(() => render(ConfigProviderHarness, { outer: { [name]: value } })).toThrow(`ConfigProvider: ${name}`);
  });

  it('C11: invalid flags in production keep the inherited booleans', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(ConfigProviderHarness, {
      outer: { componentDisabled: false, virtual: true },
      inner: { componentDisabled: 'false', virtual: 1 } as Record<string, unknown>
    });
    expect(probe('inner').dataset.disabled).toBe('false');
    expect(probe('inner').dataset.virtual).toBe('true');
  });

  it('C11: a malformed algorithm in production inherits the palette without losing valid tokens', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(ConfigProviderHarness, {
      outer: { theme: { algorithm: 'dark' } },
      inner: { theme: { algorithm: 42, token: { borderRadius: 0 } } } as Record<string, unknown>
    });
    expect(wrappers()[1]).toHaveAttribute('data-ads-theme', 'dark');
    expect(wrappers()[1]!.style.getPropertyValue('--ads-radius-md')).toBe('0px');
  });

  it('C11: in production a wrong value counts as unset, so the value above applies', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(ConfigProviderHarness, {
      outer: { componentSize: 'large', direction: 'rtl', variant: 'filled', theme: { algorithm: 'dark' } },
      inner: {
        componentSize: 'huge',
        direction: 'up',
        variant: 'dotted',
        theme: { algorithm: 'compact', token: { borderRadius: 2 } }
      } as Record<string, unknown>
    });
    const inner = probe('inner').dataset;
    expect(inner.size).toBe('large');
    expect(inner.direction).toBe('rtl');
    expect(inner.variant).toBe('filled');
    expect(inner.dark).toBe('true');
    expect(wrappers()[1]).not.toHaveAttribute('dir');
  });

  it('C12 (Q9): the outermost mounted provider is what the automatic layers read; an inner one is not', async () => {
    expect(OUTERMOST_READER.current.componentSize).toBeUndefined();
    const view = render(ConfigProviderHarness, { outer: { componentSize: 'large' }, inner: { componentSize: 'small' } });
    expect(OUTERMOST_READER.current.componentSize).toBe('large');
    await view.rerender({ outer: { componentSize: 'medium' }, inner: { componentSize: 'small' } });
    expect(OUTERMOST_READER.current.componentSize).toBe('medium');
    view.unmount();
    expect(OUTERMOST_READER.current.componentSize).toBeUndefined();
  });

  it('C12 (Q9): with two outermost providers the first mounted one wins, the second after it is gone', () => {
    const first = render(ConfigProviderHarness, { outer: { componentSize: 'large' } });
    const second = render(ConfigProviderHarness, { outer: { componentSize: 'small' } });
    expect(OUTERMOST_READER.current.componentSize).toBe('large');
    first.unmount();
    expect(OUTERMOST_READER.current.componentSize).toBe('small');
    second.unmount();
  });

  it('A11y: the wrapper adds no violation', async () => {
    render(ConfigProviderHarness, { outer: { direction: 'rtl', theme: { algorithm: 'dark' } }, inner: {} });
    const result = await axe.run(document.body, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
      rules: { 'color-contrast': { enabled: false }, region: { enabled: false } }
    });
    expect(result.violations).toEqual([]);
  });
});

describe('ConfigProvider: server render (C10)', () => {
  it('C10: hydration preserves server elements, direction, size and theme tokens', async () => {
    const props = { outer: { direction: 'rtl', componentSize: 'large', theme: { algorithm: 'dark', token: { borderRadius: 3 } } } } as const;
    const output = execFileSync(
      process.execPath,
      [
        join(import.meta.dirname, 'helpers/renderOnServer.mjs'),
        JSON.stringify([{ file: 'tests/fixtures/ConfigProviderHarness.svelte', props }])
      ],
      { cwd: join(import.meta.dirname, '..'), encoding: 'utf8' }
    );
    const [html] = JSON.parse(output) as string[];
    const host = document.createElement('div');
    host.innerHTML = html;
    const wrapper = host.querySelector('.ads-config-provider');
    const child = host.querySelector('[data-testid="outer"]');
    const check = () => {
      expect(host.querySelector('.ads-config-provider')).toBe(wrapper);
      expect(host.querySelector('[data-testid="outer"]')).toBe(child);
      expect(wrapper).toHaveAttribute('dir', 'rtl');
      expect(wrapper).toHaveAttribute('data-ads-theme', 'dark');
      expect((wrapper as HTMLElement).style.getPropertyValue('--ads-radius-md')).toBe('3px');
      expect(child).toHaveAttribute('data-size', 'large');
    };
    check();
    const app = hydrate(ConfigProviderHarness, { target: host, props, recover: false });
    try {
      await tick();
      check();
    } finally {
      await unmount(app);
    }
  }, 30_000);
});
