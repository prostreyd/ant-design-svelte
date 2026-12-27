// The Space page of the documentation site must say what the components really do. The API and token tables are data
// (docs/src/docs/data/space.ts); these tests compare them with the sources and render every example.
import { readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { addonRows, apiRows, compactRows, demos, itemRows, tokenRows } from '../../docs/src/docs/data/space';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const typesSource = read('src/lib/Space/types.ts');
const tokensCss = read('src/lib/tokens.css');
const family = ['Space', 'SpaceItem', 'SpaceCompact', 'SpaceAddon'] as const;
const sourceOf = Object.fromEntries(family.map((name) => [name, read(`src/lib/Space/${name}.svelte`)]));
const tables = { Space: apiRows, SpaceItem: itemRows, SpaceCompact: compactRows, SpaceAddon: addonRows };

/** The property names of an interface of types.ts, without the ones it inherits from the element. */
function declaredProps(name: string): string[] {
  const body = new RegExp(`export interface ${name}Props [^{]*\\{([\\s\\S]*?)\\n\\}`).exec(typesSource)?.[1];
  expect(body, `${name}Props not found in types.ts`).toBeDefined();
  return [...body!.matchAll(/^ {2}(\w+)\??:/gm)].map((match) => match[1]);
}

const documented = (name: keyof typeof tables) =>
  tables[name].filter((row) => row.name !== 'native attributes').flatMap((row) => row.name.split(' / '));

describe('Space page: API tables', () => {
  it.each(family)('%s: documents every property and nothing else', (name) => {
    expect(documented(name).sort()).toEqual(declaredProps(name).sort());
  });

  it.each(family)('%s: the default column matches the component', (name) => {
    const body = /let \{([\s\S]*?)\}: \w+Props = \$props\(\);/.exec(sourceOf[name])?.[1] ?? '';
    const defaults = withProviderFallback(
      new Map([...body.matchAll(/(\w+) = ([^,\n]+?)(?:,|\n|\s*$)/g)].map((match) => [match[1], match[2].trim()])),
      sourceOf[name]
    );
    for (const row of tables[name].filter((item) => !item.name.includes('/') && item.name !== 'native attributes')) {
      const declared = defaults.get(row.name);
      expect(row.default, `${name}.${row.name}`).toBe(declared === undefined || declared === 'undefined' ? '—' : declared);
    }
  });

  it('the documented unions are the ones of types.ts', () => {
    const union = (name: string) => new RegExp(`export type ${name} = ([^;]+);`).exec(typesSource)![1];
    expect(apiRows.find((row) => row.name === 'orientation')!.type).toBe(union('SpaceOrientation'));
    expect(apiRows.find((row) => row.name === 'align')!.type).toBe(union('SpaceAlign'));
  });

  it('the children of SpaceCompact name every control that joins the block, in three languages', () => {
    const components = import.meta.glob<string>('../../src/lib/*/*.svelte', { eager: true, query: '?raw', import: 'default' });
    const joining = Object.keys(components).filter((path) => components[path].includes('getCompact()'));
    // An InputPassword joins through the Input inside it.
    const names = [...joining.map((path) => basename(path, '.svelte')), 'InputPassword'].sort();
    const { description } = compactRows.find((row) => row.name === 'children')!;
    for (const lang of ['en', 'ru', 'zh'] as const) {
      expect([...description[lang].matchAll(/<code>(\w+)<\/code>/g)].map((match) => match[1]).sort(), lang).toEqual(names);
    }
  });

  it('every row is described in English, Russian and Chinese', () => {
    for (const row of Object.values(tables).flat()) {
      for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
    }
  });
});

describe('Space page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()]));
  // The gaps are named in the helper of the size; the divider is read by the Button.
  const users = [...Object.values(sourceOf), read('src/lib/Space/options.ts'), read('src/lib/Button/Button.svelte')].join('\n');

  it.each(tokenRows)('$name: exists in tokens.css with the documented default', (row) => {
    expect(tokens.get(row.name)).toBe(row.value);
  });

  it.each(tokenRows)('$name: is used', (row) => {
    const used = row.name.startsWith('--ads-space-gap-') ? 'var(--ads-space-gap-' : `var(${row.name})`;
    expect(users).toContain(used);
  });

  it('lists every --ads-space-* token of tokens.css', () => {
    expect(tokenRows.map((row) => row.name).sort()).toEqual([...tokens.keys()].filter((name) => name.startsWith('--ads-space-')).sort());
  });
});

describe('Space page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/space/*.svelte', { eager: true });
  const sources = import.meta.glob<string>('../../docs/src/docs/examples/space/*.svelte', { eager: true, query: '?raw', import: 'default' });
  const files = Object.keys(examples).sort();

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, index) => index + 1));
  });

  it.each(files)('%s: renders the components of the library', (file) => {
    const { container } = render(examples[file].default);
    expect(container.querySelector('.ads-space, .ads-space-compact')).not.toBeNull();
    for (const node of container.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) expect((node.textContent ?? '').trim(), 'loose text').toBe('');
    }
  });

  it('every property of the API tables is shown in at least one example', () => {
    const code = Object.values(sources).join('\n');
    for (const name of new Set([...documented('Space'), ...documented('SpaceCompact')])) {
      if (name === 'children') continue;
      expect(new RegExp(`\\b${name}\\b`).test(code), `${name} is not used in any example`).toBe(true);
    }
  });

  it('every demo has a title and a description in three languages', () => {
    for (const demo of demos) {
      for (const lang of ['en', 'ru', 'zh'] as const) {
        expect(demo.title[lang].trim(), `${demo.slug} title (${lang})`).not.toBe('');
        expect(demo.description[lang].trim(), `${demo.slug} description (${lang})`).not.toBe('');
      }
    }
  });
});
