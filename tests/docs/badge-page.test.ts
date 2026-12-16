// The Badge page of the documentation site must say what the components really do.
// The API and token tables are data (docs/src/docs/data/badge.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, partRows, ribbonRows, tokenRows } from '../../docs/src/docs/data/badge';
import type { ApiRow } from '../../docs/src/docs/data/button';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const tokensCss = read('src/lib/tokens.css');
const typesSource = read('src/lib/Badge/types.ts');
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

const tables: Array<[string, string, string, ApiRow[]]> = [
  ['Badge', 'src/lib/Badge/Badge.svelte', 'BadgeProps', apiRows],
  ['BadgeRibbon', 'src/lib/Badge/BadgeRibbon.svelte', 'BadgeRibbonProps', ribbonRows]
];

for (const [name, file, typeName, rows] of tables) {
  const source = read(file);
  describe(`Badge page: the ${name} table`, () => {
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
      const defaults = new Map(
        [...body!.matchAll(/^ {4}(\w+)(?:: \w+)? = (.+?),?$/gm)].map((m) => [m[1], m[2].trim().replace(/^\$bindable\((.*)\)$/, '$1')])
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

describe('Badge page: types and parts', () => {
  it('status, size and placement: the documented values are their types', () => {
    for (const [rows, name, type] of [[apiRows, 'status', 'BadgeStatus'], [apiRows, 'size', 'BadgeSize'], [ribbonRows, 'placement', 'BadgeRibbonPlacement']] as const) {
      const accepted = new RegExp(`export type ${type} = ([^;]+);`).exec(typesSource)![1];
      expect(values(rows.find((r) => r.name === name)!.type), name).toEqual(values(accepted));
    }
  });

  it('classNames and styles: each table documents exactly the parts of its component, and the part table all of them', () => {
    for (const [rows, type] of [[apiRows, 'BadgeSemanticName'], [ribbonRows, 'BadgeRibbonSemanticName']] as const) {
      const parts = values(new RegExp(`export type ${type} = ([^;]+);`).exec(typesSource)![1]);
      for (const name of ['classNames', 'styles']) expect(values(rows.find((r) => r.name === name)!.type), name).toEqual(parts);
      expect(partRows.map((row) => row.name)).toEqual(expect.arrayContaining(parts));
    }
    expect(partRows).toHaveLength(3);
  });

  it('color: the documented presets are the presets of the library', () => {
    const presets = /export const PRESET_COLORS = \[([^\]]+)\]/.exec(read('src/lib/internal/presetColors.ts'))![1];
    const documented = apiRows.find((r) => r.name === 'color')!.description.en;
    for (const name of values(presets)) expect(documented, name).toContain(name);
  });
});

describe('Badge page: tokens', () => {
  const root = /:root \{([\s\S]*?)\n\}/.exec(tokensCss)![1];
  for (const row of tokenRows) {
    it(`${row.name} is ${row.value} in tokens.css`, () => {
      const declared = new RegExp(`${row.name}: ([^;]+);`).exec(root)?.[1];
      expect(declared).toBe(row.value);
    });
  }
});

describe('Badge page: examples', () => {
  const components = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/badge/*.svelte', { eager: true });
  const files = Object.keys(components).sort();

  it('has one file per demo, in the order of the data', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
  });

  for (const file of files) {
    it(`${file.replace(/^.*\//, '')} renders`, () => {
      const view = render(components[file].default);
      expect(view.container.querySelector('.ads-badge, .ads-badge-ribbon')).not.toBeNull();
      view.unmount();
    });
  }
});
