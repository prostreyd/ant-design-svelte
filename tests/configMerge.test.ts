import { describe, expect, it } from 'vitest';
import {
  ROOT_CONFIG,
  mergeComponent,
  mergeConfig,
  mergeRecords,
  mergeTheme,
  pick
} from '../src/lib/internal/config/merge.js';

describe('ConfigProvider: merging of settings (specs/config-provider.md)', () => {
  it('C1: own prop wins, false and 0 included; then the provider; then the default', () => {
    expect(pick(false, true, true)).toBe(false);
    expect(pick(0, 5, 1)).toBe(0);
    expect(pick(undefined, 'small', 'medium')).toBe('small');
    expect(pick(undefined, undefined, 'medium')).toBe('medium');
  });

  it('C2: a provider inherits what it does not set and overrides what it sets', () => {
    const outer = mergeConfig(ROOT_CONFIG, { componentSize: 'large', direction: 'rtl', virtual: false });
    const inner = mergeConfig(outer, { componentSize: 'small', direction: undefined });
    expect(inner.componentSize).toBe('small');
    expect(inner.direction).toBe('rtl');
    expect(inner.virtual).toBe(false);
    expect(outer.componentSize).toBe('large');
  });

  it('C2: a disabled outer provider can be undone by an inner one with false', () => {
    const outer = mergeConfig(ROOT_CONFIG, { componentDisabled: true });
    expect(mergeConfig(outer, { componentDisabled: false }).componentDisabled).toBe(false);
  });

  it('C2: locale merges key by key, deeply', () => {
    const outer = mergeConfig(ROOT_CONFIG, { locale: { modal: { okText: 'ОК', cancelText: 'Отмена' }, empty: { description: 'Нет данных' } } });
    const inner = mergeConfig(outer, { locale: { modal: { okText: 'Да' } } });
    expect(inner.locale).toEqual({ modal: { okText: 'Да', cancelText: 'Отмена' }, empty: { description: 'Нет данных' } });
  });

  it('mergeRecords: arrays and functions replace, undefined keeps', () => {
    const fn = () => 'x';
    expect(mergeRecords<Record<string, unknown>>({ a: [1, 2], b: 1 }, { a: [3], b: undefined, c: fn })).toEqual({ a: [3], b: 1, c: fn });
    expect(mergeRecords(undefined, { a: 1 })).toEqual({ a: 1 });
    expect(mergeRecords({ a: 1 }, undefined)).toEqual({ a: 1 });
  });

  it('C2: theme tokens merge; a child changing colorPrimary keeps the parent radius', () => {
    const outer = mergeTheme(ROOT_CONFIG.theme, { token: { colorPrimary: '#f00', borderRadius: 2 } });
    const inner = mergeTheme(outer, { token: { colorPrimary: '#0f0', borderRadius: undefined } });
    expect(inner.token).toEqual({ colorPrimary: '#0f0', borderRadius: 2 });
    expect(inner.set).toBe(true);
  });

  it('C2: theme.inherit false starts from the defaults, light', () => {
    const outer = mergeTheme(ROOT_CONFIG.theme, { token: { colorPrimary: '#f00' }, algorithm: 'dark' });
    const inner = mergeTheme(outer, { inherit: false, token: { borderRadius: 0 } });
    expect(inner.token).toEqual({ borderRadius: 0 });
    expect(inner.dark).toBe(false);
  });

  it('C9: algorithm sets dark; unset keeps the dark of the parent; an array may hold it', () => {
    const dark = mergeTheme(ROOT_CONFIG.theme, { algorithm: ['default', 'dark'] });
    expect(dark.dark).toBe(true);
    expect(mergeTheme(dark, { token: { borderRadius: 4 } }).dark).toBe(true);
    expect(mergeTheme(dark, { algorithm: 'default' }).dark).toBe(false);
    expect(ROOT_CONFIG.theme.dark).toBeUndefined();
    expect(ROOT_CONFIG.theme.set).toBe(false);
  });

  it('no theme in a provider leaves the parent theme as it is', () => {
    const outer = mergeTheme(ROOT_CONFIG.theme, { token: { colorPrimary: '#f00' } });
    expect(mergeTheme(outer, undefined)).toBe(outer);
  });

  it('C13: a component key merges prop by prop, classNames and styles part by part', () => {
    const parent = { variant: 'filled', classNames: { root: 'a', icon: 'b' }, styles: { root: { color: 'red' } } };
    const own = { closeIcon: false, classNames: { icon: 'c' }, styles: { content: { margin: 0 } } };
    expect(mergeComponent(parent, own)).toEqual({
      variant: 'filled',
      closeIcon: false,
      classNames: { root: 'a', icon: 'c' },
      styles: { root: { color: 'red' }, content: { margin: 0 } }
    });
    expect(mergeComponent(undefined, own)).toBe(own);
    expect(mergeComponent(parent, undefined)).toBe(parent);
  });

  it('C13: keys of nested providers combine per key, other keys stay', () => {
    const outer = mergeConfig(ROOT_CONFIG, { components: { tag: { variant: 'outlined' }, modal: { centered: true } } });
    const inner = mergeConfig(outer, { components: { tag: { closeIcon: false, variant: undefined }, card: undefined } });
    expect(inner.components).toEqual({ tag: { variant: 'outlined', closeIcon: false }, modal: { centered: true } });
  });
});
