// The Card page of the documentation site must say what the components really do.
// The API and token tables are data (docs/src/docs/data/card.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, gridRows, metaPartRows, metaRows, partRows, tokenRows } from '../../docs/src/docs/data/card';
import type { ApiRow } from '../../docs/src/docs/data/button';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const tokensCss = read('src/lib/tokens.css');
const typesSource = read('src/lib/Card/types.ts');
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

const tables: Array<[string, string, string, ApiRow[]]> = [
  ['Card', 'src/lib/Card/Card.svelte', 'CardProps', apiRows],
  ['CardMeta', 'src/lib/Card/CardMeta.svelte', 'CardMetaProps', metaRows],
  ['CardGrid', 'src/lib/Card/CardGrid.svelte', 'CardGridProps', gridRows]
];

for (const [name, file, typeName, rows] of tables) {
  const source = read(file);
  describe(`Card page: the ${name} table`, () => {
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

describe('Card page: types and parts', () => {
  it('size, variant and type: the documented values are their types', () => {
    for (const [name, type] of [['size', 'CardSize'], ['variant', 'CardVariant'], ['type', 'CardType']]) {
      const accepted = new RegExp(`export type ${type} = ([^;]+);`).exec(typesSource)![1];
      expect(values(apiRows.find((r) => r.name === name)!.type), type).toEqual(values(accepted));
    }
  });

  it('classNames, styles and the part tables hold exactly the parts', () => {
    for (const [type, rows, table] of [['CardSemanticName', apiRows, partRows], ['CardMetaSemanticName', metaRows, metaPartRows]] as const) {
      const parts = values(new RegExp(`export type ${type} = ([^;]+);`).exec(typesSource)![1]);
      for (const name of ['classNames', 'styles']) expect(values(rows.find((r) => r.name === name)!.type), name).toEqual(parts);
      expect(table.map((row) => row.name).sort()).toEqual(parts);
    }
  });
});

describe('Card page: tokens', () => {
  const root = /:root \{([\s\S]*?)\n\}/.exec(tokensCss)![1];
  it('every token of the component is in the table', () => {
    expect(tokenRows.map((row) => row.name)).toEqual([...root.matchAll(/(--ads-card-[\w-]+):/g)].map((m) => m[1]));
  });

  for (const row of tokenRows) {
    it(`${row.name} is ${row.value} in tokens.css`, () => {
      const declared = new RegExp(`${row.name}: ([^;]+);`).exec(root)?.[1];
      expect(declared).toBe(row.value);
    });
  }
});

describe('Card page: examples', () => {
  const components = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/card/*.svelte', { eager: true });
  const files = Object.keys(components).sort();

  it('has one file per demo, in the order of the data', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
  });

  for (const file of files) {
    it(`${file.replace(/^.*\//, '')} renders`, () => {
      const view = render(components[file].default);
      expect(view.container.querySelector('.ads-card')).not.toBeNull();
      view.unmount();
    });
  }
});
