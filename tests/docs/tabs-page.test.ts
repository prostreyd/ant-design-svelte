// The Tabs page of the documentation site must say what the components really do.
// The API and token tables are data (docs/src/docs/data/tabs.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, paneRows, partRows, tokenRows } from '../../docs/src/docs/data/tabs';
import type { ApiRow } from '../../docs/src/docs/data/button';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const tokensCss = read('src/lib/tokens.css');
const typesSource = read('src/lib/Tabs/types.ts');
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

const propsOf = (file: string, type: string) => new RegExp(`let \\{([\\s\\S]*?)\\}: ${type} = \\$props\\(\\);`).exec(read(file))![1];
const fields = (type: string) =>
  [...new RegExp(`export interface ${type}[^{]*\\{([\\s\\S]*?)\\n\\}`).exec(typesSource)![1].matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);

describe('Tabs page: the API tables', () => {
  it('document every property, the native attributes, and nothing else, once', () => {
    for (const [rows, type] of [[apiRows, 'TabsProps'], [paneRows, 'TabItem']] as [ApiRow[], string][]) {
      const names = rows.map((row) => row.name).filter((name) => name !== 'native attributes');
      expect([...names].sort(), type).toEqual(fields(type).sort());
      expect(new Set(names).size).toBe(names.length);
    }
    expect(apiRows.map((row) => row.name)).toContain('native attributes');
  });

  it('the default column matches the $props() destructuring', () => {
    const body = propsOf('src/lib/Tabs/Tabs.svelte', 'TabsProps');
    const defaults = withProviderFallback(
      new Map([...body.matchAll(/^ {4}(\w+) = (.+?),?$/gm)].map((m) => [m[1], m[2].replace(/^\$bindable\((.*)\)$/, '$1')])),
      read('src/lib/Tabs/Tabs.svelte')
    );
    for (const row of apiRows) expect(row.default, row.name).toBe(defaults.get(row.name) || '—');
    for (const row of paneRows) expect(row.default, row.name).toBe('—');
  });

  it('describe every row in English, Russian and Chinese', () => {
    for (const row of [...apiRows, ...paneRows, ...partRows, ...tokenRows]) {
      for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
    }
  });

  it('every token of the component is in the table', () => {
    const root = /:root \{([\s\S]*?)\n\}/.exec(tokensCss)![1];
    expect(tokenRows.map((row) => row.name)).toEqual([...root.matchAll(/(--ads-tabs-[\w-]+):/g)].map((m) => m[1]));
  });
});

describe('Tabs page: types and parts', () => {
  it('type, size and tabPlacement: the documented values are their types', () => {
    for (const [name, type] of [['type', 'TabsType'], ['size', 'TabsSize'], ['tabPlacement', 'TabsPlacement']]) {
      const accepted = new RegExp(`export type ${type} = ([^;]+);`).exec(typesSource)![1];
      expect(values(apiRows.find((row) => row.name === name)!.type), type).toEqual(values(accepted));
    }
  });

  it('classNames, styles and the part table hold exactly the parts', () => {
    const parts = values(/export type TabsSemanticName = ([^;]+);/.exec(typesSource)![1]);
    for (const name of ['classNames', 'styles']) expect(values(apiRows.find((r) => r.name === name)!.type), name).toEqual(parts);
    expect(partRows.map((row) => row.name).sort()).toEqual(parts);
  });
});

describe('Tabs page: tokens', () => {
  const root = /:root \{([\s\S]*?)\n\}/.exec(tokensCss)![1];
  for (const row of tokenRows) {
    it(`${row.name} is ${row.value} in tokens.css`, () => {
      const declared = new RegExp(`${row.name}: ([^;]+);`).exec(root)?.[1];
      expect(declared).toBe(row.value);
    });
  }
});

describe('Tabs page: examples', () => {
  const components = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/tabs/*.svelte', { eager: true });
  const files = Object.keys(components).sort();

  it('has one file per demo, in the order of the data', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
  });

  for (const file of files) {
    it(`${file.replace(/^.*\//, '')} renders`, () => {
      const view = render(components[file].default);
      expect(view.container.querySelector('[role="tab"]')).not.toBeNull();
      view.unmount();
    });
  }
});
