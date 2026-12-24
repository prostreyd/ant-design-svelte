// The ConfigProvider page of the documentation site must say what the component really does. The tables are data
// (docs/src/docs/data/config-provider.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, fnRows, keyRows } from '../../docs/src/docs/data/config-provider';
import { getConfig } from '../../src/lib/index';
import { THEME_TOKENS } from '../../src/lib/internal/config/theme';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const typesSource = read('src/lib/ConfigProvider/types.ts');

/** The props of ConfigProvider besides the keys: the members of the object type of `ConfigProviderProps`. */
function globalProps(): string[] {
  const body = /export type ConfigProviderProps = ConfigProviderComponents & \{([\s\S]*?)\n\};/.exec(typesSource)?.[1];
  expect(body, 'ConfigProviderProps not found').toBeDefined();
  return [...body!.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]!);
}

/** The fields of the settings that exist only in a key: `AlertGlobalConfig`, `ButtonGlobalConfig`. */
const onlyInKey = (name: string): string[] => {
  const body = new RegExp(`export interface ${name}GlobalConfig \\{([\\s\\S]*?)\\n\\}`).exec(read(`src/lib/${name}/types.ts`))?.[1];
  expect(body, `${name}GlobalConfig not found`).toBeDefined();
  return [...body!.matchAll(/^ {2}(\w+)\?:/gm)].map((m) => m[1]!);
};

/** The keys and what each takes besides the look: `Key<Props, 'a' | 'b'>`, or the config type of a host. */
function keys(): Map<string, string> {
  const body = /export interface ConfigProviderComponents \{([\s\S]*?)\n\}/.exec(typesSource)?.[1];
  expect(body, 'ConfigProviderComponents not found').toBeDefined();
  return new Map(
    [...body!.matchAll(/^ {2}(\w+)\?: (.+);$/gm)].map((m) => {
      const own = [...(/, ((?:'\w+'(?: \| )?)+)>(?: & \w+GlobalConfig)?$/.exec(m[2]!)?.[1] ?? '').matchAll(/'(\w+)'/g)].map((p) => p[1]);
      const only = / & (\w+)GlobalConfig$/.exec(m[2]!)?.[1];
      const props = [...own, ...(only ? onlyInKey(only) : [])].join(', ');
      return [m[1]!, m[2]!.includes('Config') && !m[2]!.startsWith('Key') ? 'host' : props || 'look only'];
    })
  );
}

const declaredType = (name: string) => new RegExp(`export type ${name} = ([^;]+);`).exec(typesSource)?.[1]?.trim();

describe('ConfigProvider page: API table', () => {
  it('documents every prop besides the keys, and nothing else', () => {
    expect(apiRows.map((row) => row.name).sort()).toEqual(globalProps().sort());
  });

  it('no prop has a default: every one is inherited from the provider above', () => {
    for (const row of apiRows) expect(row.default, row.name).toBe('—');
  });

  it('the union types are the ones of the component', () => {
    expect(apiRows.find((row) => row.name === 'direction')!.type).toBe("'ltr' | 'rtl'");
    expect(apiRows.find((row) => row.name === 'componentSize')!.type).toBe("'small' | 'medium' | 'middle' | 'large'");
    expect(apiRows.find((row) => row.name === 'variant')!.type).toBe("'outlined' | 'filled' | 'borderless' | 'underlined'");
    expect(declaredType('ConfigProviderContainer')).toBe('HTMLElement | ((anchor?: HTMLElement) => HTMLElement)');
    expect(apiRows.find((row) => row.name === 'container')!.type).toBe(declaredType('ConfigProviderContainer'));
  });

  it('the theme row names every supported seed token', () => {
    const row = apiRows.find((one) => one.name === 'theme')!;
    for (const token of THEME_TOKENS) expect(row.description.en, token).toContain(`<code>${token}</code>`);
  });
});

describe('ConfigProvider page: keys table', () => {
  const declared = keys();

  it('documents every key and nothing else', () => {
    expect(keyRows.map((row) => row.name).sort()).toEqual([...declared.keys()].sort());
  });

  for (const row of keyRows) {
    it(`${row.name}: the props besides the look are the ones of the type`, () => {
      const props = declared.get(row.name);
      if (props === 'host') expect(row.type).toMatch(/^the props of (Message|Notification)Host$/);
      else expect(row.type).toBe(props);
    });
  }
});

describe('ConfigProvider page: functions table', () => {
  it('getConfig is exported and its fields are the ones of ConfigInfo', () => {
    expect(typeof getConfig).toBe('function');
    const fields = [...(/export interface ConfigInfo \{([\s\S]*?)\n\}/.exec(typesSource)?.[1] ?? '').matchAll(/readonly (\w+):/g)].map((m) => m[1]);
    expect(fnRows.map((row) => row.name)).toEqual(['getConfig']);
    expect(fnRows[0]!.signature).toBe(`() => { ${fields.join(', ')} }`);
  });
});

describe('ConfigProvider page: texts', () => {
  it('describes every row and demo in English, Russian and Chinese', () => {
    for (const row of [...apiRows, ...keyRows, ...fnRows, ...demos.map((demo) => ({ name: demo.slug, description: demo.description }))]) {
      for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
    }
  });
});

describe('ConfigProvider page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/config-provider/[0-9]*.svelte', { eager: true });
  const files = Object.keys(examples).sort();

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, i) => i + 1));
  });

  for (const file of files) {
    const name = file.split('/').pop()!;

    it(`${name}: renders a real provider and is built of units`, () => {
      const { container } = render(examples[file]!.default);
      expect(container.querySelectorAll('.ads-config-provider').length, container.innerHTML).toBeGreaterThan(0);
      expect(container.querySelector('.field'), 'a .field unit').not.toBeNull();
      for (const node of container.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) expect((node.textContent ?? '').trim(), 'loose text').toBe('');
      }
    });
  }

  it('05-theme.svelte: with the dark switch off the part keeps the palette of the page (B1)', () => {
    const file = files.find((one) => one.endsWith('-theme.svelte'))!;
    const { container } = render(examples[file]!.default);
    expect(container.querySelector('.ads-config-provider')!.getAttribute('data-ads-theme')).toBe('inherit');
  });
});
