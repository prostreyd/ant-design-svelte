// The theme of a ConfigProvider (specs/config-provider.md, Q3, C9): the seed tokens made into values of tokens.css.
import { render } from '@testing-library/svelte';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ROOT_CONFIG, mergeTheme } from '../src/lib/internal/config/merge.js';
import { COLOR_MAP, SIZE_MAP } from '../src/lib/internal/config/themeMap.js';
import { THEME_TOKENS, themeMode, themeStyle, themeVariables } from '../src/lib/internal/config/theme.js';
import ConfigProviderHarness from './fixtures/ConfigProviderHarness.svelte';

const root = join(import.meta.dirname, '..');
const css = readFileSync(join(root, 'src/lib/tokens.css'), 'utf8');
const block = (start: string) => {
  const from = css.indexOf(start);
  return Object.fromEntries(
    [...css.slice(from, css.indexOf('\n}', from)).matchAll(/(--ads-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!.replace(/\s+/g, ' ').trim().toLowerCase()])
  );
};
const LIGHT = block('[data-ads-theme],\n:root {');
const DARK = { ...LIGHT, ...block("[data-ads-theme='dark'],") };

const theme = (token: Record<string, unknown>, algorithm?: 'dark' | 'default') =>
  mergeTheme(ROOT_CONFIG.theme, { token: token as Record<string, string>, algorithm });

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('ConfigProvider: C9 the theme', () => {
  it('the table of tokens is the one tokens.css gives now (npm run generate:theme-map)', () => {
    expect(() => execFileSync(process.execPath, [join(root, 'scripts/generate-theme-map.mjs'), '--check'], { cwd: root, stdio: 'pipe' })).not.toThrow();
  }, 30_000);

  it('C9: the default seeds give the values of tokens.css, light and dark (exact shades)', () => {
    for (const [mode, values] of [
      [undefined, LIGHT],
      ['dark', DARK]
    ] as const) {
      const vars = themeVariables(theme({ colorPrimary: '#1677ff', colorError: '#ff4d4f' }, mode));
      for (const seed of ['colorPrimary', 'colorError', 'colorLink'] as const) {
        for (const [name, light, dark] of COLOR_MAP[seed]) {
          const spec = mode === 'dark' ? dark : light;
          if (spec.includes('+') || spec.includes('~')) continue;
          expect(vars[name], `${mode ?? 'light'} ${name}`).toBe(values[name]);
        }
      }
    }
  });

  it('C9: a shade chosen by hand is near its shade or the middle of its two shades', () => {
    const vars = themeVariables(theme({ colorPrimary: '#1677ff' }, 'dark'));
    const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    for (const [name, , dark] of COLOR_MAP.colorPrimary) {
      if (!dark.includes('+') && !dark.includes('~')) continue;
      const distance = Math.hypot(...rgb(vars[name]!).map((value, i) => value - rgb(DARK[name]!)[i]!));
      expect(distance, name).toBeLessThan(24);
    }
  });

  it('C9: the default sizes give the values of tokens.css', () => {
    const vars = themeVariables(theme({ borderRadius: 6, fontSize: 14, controlHeight: 32 }));
    for (const seed of ['borderRadius', 'fontSize', 'controlHeight'] as const) {
      for (const [name] of SIZE_MAP[seed]) expect(vars[name], name).toBe(LIGHT[name]);
    }
  });

  it('C9: another color sets the whole family from its palette', () => {
    const vars = themeVariables(theme({ colorPrimary: '#00b96b' }));
    expect(vars['--ads-color-primary']).toBe('#00b96b');
    expect(vars['--ads-color-primary-hover']).toMatch(/^#[0-9a-f]{6}$/);
    expect(vars['--ads-color-primary-hover']).not.toBe(LIGHT['--ads-color-primary-hover']);
    expect(vars['--ads-menu-item-selected-bg']).not.toBe(LIGHT['--ads-menu-item-selected-bg']);
    // A link follows the primary color unless it has its own.
    expect(vars['--ads-color-link']).toBe('#00b96b');
    expect(themeVariables(theme({ colorPrimary: '#00b96b', colorLink: '#722ed1' }))['--ads-color-link']).toBe('#722ed1');
  });

  it('C9: the light fills of a Button and the text on them follow the primary and the error color (specs/button.md, B10)', () => {
    const vars = themeVariables(theme({ colorPrimary: '#00b96b', colorError: '#fa541c' }));
    for (const name of ['primary', 'danger']) {
      for (const part of ['bg', 'bg-hover', 'bg-active', 'bg-color']) {
        const token = `--ads-button-${name}-${part}`;
        expect(vars[token], token).toMatch(/^#[0-9a-f]{6}$/);
        expect(vars[token], token).not.toBe(LIGHT[token]);
      }
    }
    // A preset is a color of its own.
    expect(vars['--ads-button-blue-bg']).toBeUndefined();
  });

  it('C9: sizes follow their seed in proportion; fontFamily is set as it is; motion false stops the durations', () => {
    const vars = themeVariables(theme({ borderRadius: 2, fontSize: 16, controlHeight: 40, fontFamily: 'Georgia, serif', motion: false }));
    expect(vars['--ads-radius-md']).toBe('2px');
    expect(vars['--ads-radius-lg']).toBe('3px');
    expect(vars['--ads-font-size']).toBe('16px');
    expect(vars['--ads-font-size-lg']).toBe('18px');
    expect(vars['--ads-control-height']).toBe('40px');
    expect(vars['--ads-control-height-sm']).toBe('30px');
    expect(vars['--ads-font-family']).toBe('Georgia, serif');
    expect(vars['--ads-motion-duration']).toBe('0s');
    expect(themeVariables(theme({ motion: true }))).toEqual({});
  });

  it('C9: no token, no values', () => {
    expect(themeVariables(theme({}))).toEqual({});
    expect(themeStyle(theme({}))).toBeUndefined();
    expect(themeStyle(theme({ fontSize: 16 }))).toContain('--ads-font-size: 16px');
  });

  it('C11: a token not supported or a value of the wrong kind throws outside production, is left out in production', () => {
    expect(() => themeVariables(theme({ colorSuccess: '#52c41a' }))).toThrow('theme.token.colorSuccess is not supported');
    expect(() => themeVariables(theme({ borderRadius: '4px' }))).toThrow('theme.token.borderRadius must be a number');
    expect(() => themeVariables(theme({ colorPrimary: 5 }))).toThrow('theme.token.colorPrimary must be a color');
    expect(() => themeVariables(theme({ fontFamily: ' ' }))).toThrow('theme.token.fontFamily');
    expect(() => themeVariables(theme({ motion: 'no' }))).toThrow('theme.token.motion must be true or false');
    vi.stubEnv('NODE_ENV', 'production');
    expect(themeVariables(theme({ colorSuccess: '#52c41a', borderRadius: '4px', fontSize: 16 }))).toEqual(
      Object.fromEntries(SIZE_MAP.fontSize.map(([name, share]) => [name, `${Math.round(16 * share)}px`]))
    );
  });

  it('C11: invalid nested tokens in production leave inherited values and valid siblings intact', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(ConfigProviderHarness, {
      outer: { theme: { token: { colorPrimary: '#00b96b', borderRadius: 3 } } },
      inner: { theme: { token: { colorPrimary: 5, borderRadius: -1, fontSize: 18 } } }
    });
    const inner = document.querySelectorAll<HTMLElement>('.ads-config-provider')[1]!;
    expect(inner.style.getPropertyValue('--ads-color-primary')).toBe('#00b96b');
    expect(inner.style.getPropertyValue('--ads-color-link')).toBe('#00b96b');
    expect(inner.style.getPropertyValue('--ads-radius-md')).toBe('3px');
    expect(inner.style.getPropertyValue('--ads-font-size')).toBe('18px');
  });

  it('C11: a rejected primary color in production does not generate link colors', () => {
    vi.stubEnv('NODE_ENV', 'production');
    expect(themeVariables(theme({ colorPrimary: ' ' }))).toEqual({});
  });

  it('the supported tokens are the ones of Q3', () => {
    expect([...THEME_TOKENS]).toEqual(['colorPrimary', 'colorError', 'colorLink', 'borderRadius', 'fontSize', 'fontFamily', 'controlHeight', 'motion']);
  });

  it('C9: the mark of the palette: dark, light, or the one of the page', () => {
    expect(themeMode(ROOT_CONFIG.theme)).toBeUndefined();
    expect(themeMode(theme({ fontSize: 16 }))).toBe('inherit');
    expect(themeMode(theme({}, 'dark'))).toBe('dark');
    expect(themeMode(theme({}, 'default'))).toBe('light');
  });

  it('C9: the wrapper carries the values, the ones of the provider above included', () => {
    render(ConfigProviderHarness, { props: { outer: { theme: { token: { borderRadius: 2 } } }, inner: { theme: { token: { fontSize: 16 } } } } });
    const [outer, inner] = [...document.querySelectorAll('.ads-config-provider')] as HTMLElement[];
    expect(outer!.getAttribute('style')).toContain('--ads-radius-md: 2px');
    expect(outer!.getAttribute('data-ads-theme')).toBe('inherit');
    expect(inner!.getAttribute('style')).toContain('--ads-radius-md: 2px');
    expect(inner!.getAttribute('style')).toContain('--ads-font-size: 16px');
  });

  it('the token files declare the tokens again on the wrapper', () => {
    expect(css).toContain('[data-ads-theme],\n:root {');
    expect(css).toContain("[data-ads-theme='dark'],\n:root[data-theme='dark'] [data-ads-theme='inherit'],\n:root[data-theme='dark'] {");
    const accessible = readFileSync(join(root, 'src/lib/tokens-accessible.css'), 'utf8');
    expect(accessible).toContain("[data-ads-theme][data-ads-theme='light'],\n:root:not([data-theme='dark']) [data-ads-theme='inherit'],\n:root:not([data-theme='dark']) {");
  });
});
