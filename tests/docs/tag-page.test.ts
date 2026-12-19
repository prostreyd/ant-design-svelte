// The Tag page of the documentation site must say what the components really do.
// The API and token tables are data (docs/src/docs/data/tag.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, checkableRows, demos, groupRows, partRows, tokenRows } from '../../docs/src/docs/data/tag';
import type { ApiRow } from '../../docs/src/docs/data/button';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const tokensCss = read('src/lib/tokens.css');
const typesSource = read('src/lib/Tag/types.ts');
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

const tables: Array<[string, string, string, ApiRow[]]> = [
  ['Tag', 'src/lib/Tag/Tag.svelte', 'TagProps', apiRows],
  ['CheckableTag', 'src/lib/Tag/CheckableTag.svelte', 'CheckableTagProps', checkableRows],
  ['CheckableTagGroup', 'src/lib/Tag/CheckableTagGroup.svelte', 'CheckableTagGroupProps', groupRows]
];

for (const [name, file, typeName, rows] of tables) {
  const source = read(file);
  describe(`Tag page: the ${name} table`, () => {
    it('documents every property of the component, the native attributes, and nothing else, once', () => {
      const body = new RegExp(`type ${typeName} = [\\s\\S]*?& \\{([\\s\\S]*?)\\n\\};`).exec(typesSource)?.[1];
      expect(body, `${typeName} not found`).toBeDefined();
      const declared = [...body!.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);
      const documented = rows.map((row) => row.name).filter((row) => row !== 'native attributes');
      expect([...documented].sort()).toEqual(declared.sort());
      expect(rows.map((row) => row.name)).toContain('native attributes');
      expect(new Set(rows.map((row) => row.name)).size).toBe(rows.length);
    });

    it('the default column matches the $props() destructuring', () => {
      const body = new RegExp(`let \\{([\\s\\S]*?)\\}: ${typeName} = \\$props\\(\\);`).exec(source)?.[1];
      expect(body).toBeDefined();
      const defaults = withProviderFallback(
        new Map([...body!.matchAll(/^ {4}(\w+)(?:: \w+)? = (.+?),?$/gm)].map((m) => [m[1], m[2].trim().replace(/^\$bindable\((.*)\)$/, '$1')])),
        source
      );
      for (const row of rows) {
        if (row.name === 'native attributes') continue;
        const declared = defaults.get(row.name);
        expect(row.default, row.name).toBe(declared === undefined || declared === 'undefined' || declared === '' ? '—' : declared);
      }
    });

    it('describes every row in English, Russian and Chinese', () => {
      for (const row of rows) {
        for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
      }
    });
  });
}

describe('Tag page: types and parts', () => {
  it('variant: the documented values are the TagVariant type', () => {
    const accepted = /export type TagVariant = ([^;]+);/.exec(typesSource)![1];
    expect(values(apiRows.find((r) => r.name === 'variant')!.type)).toEqual(values(accepted));
  });

  it('classNames and styles: both document exactly the parts of TagSemanticName, and the part table too', () => {
    const parts = values(/export type TagSemanticName = ([^;]+);/.exec(typesSource)![1]);
    for (const name of ['classNames', 'styles']) expect(values(apiRows.find((r) => r.name === name)!.type), name).toEqual(parts);
    expect(partRows.map((row) => row.name).sort()).toEqual(parts);
  });

  it('the group: classNames and styles document the parts of CheckableTagGroupSemanticName', () => {
    const parts = values(/export type CheckableTagGroupSemanticName = ([^;]+);/.exec(typesSource)![1]);
    for (const name of ['classNames', 'styles']) expect(values(groupRows.find((r) => r.name === name)!.type), name).toEqual(parts);
  });

  it('color: the documented presets are the presets of the library', () => {
    const presets = /export const PRESET_COLORS = \[([^\]]+)\]/.exec(read('src/lib/internal/presetColors.ts'))![1];
    const documented = apiRows.find((r) => r.name === 'color')!.description.en;
    for (const name of values(presets)) expect(documented, name).toContain(name);
  });
});

describe('Tag page: tokens', () => {
  const root = /:root \{([\s\S]*?)\n\}/.exec(tokensCss)![1];
  for (const row of tokenRows) {
    it(`${row.name} is ${row.value} in tokens.css`, () => {
      const declared = new RegExp(`${row.name}: ([^;]+);`).exec(root)?.[1];
      expect(declared).toBe(row.value);
    });
  }
});

describe('Tag page: examples', () => {
  const components = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/tag/*.svelte', { eager: true });
  const files = Object.keys(components).sort();

  it('has one file per demo, in the order of the data', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
  });

  for (const file of files) {
    it(`${file.replace(/^.*\//, '')} renders`, () => {
      const view = render(components[file].default);
      expect(view.container.querySelector('.ads-tag, .ads-tag-checkable')).not.toBeNull();
      view.unmount();
    });
  }
});
