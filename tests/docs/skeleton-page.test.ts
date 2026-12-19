// The Skeleton page of the documentation site must say what the components really do.
// The API and token tables are data (docs/src/docs/data/skeleton.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, avatarRows, buttonRows, demos, imageRows, inputRows, nodeRows, partRows, tokenRows } from '../../docs/src/docs/data/skeleton';
import type { ApiRow } from '../../docs/src/docs/data/button';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const tokensCss = read('src/lib/tokens.css');
const typesSource = read('src/lib/Skeleton/types.ts');
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

const tables: Array<[string, string, string, ApiRow[]]> = [
  ['Skeleton', 'src/lib/Skeleton/Skeleton.svelte', 'SkeletonProps', apiRows],
  ['SkeletonButton', 'src/lib/Skeleton/SkeletonButton.svelte', 'SkeletonButtonProps', buttonRows],
  ['SkeletonAvatar', 'src/lib/Skeleton/SkeletonAvatar.svelte', 'SkeletonAvatarProps', avatarRows],
  ['SkeletonInput', 'src/lib/Skeleton/SkeletonInput.svelte', 'SkeletonInputProps', inputRows],
  ['SkeletonImage', 'src/lib/Skeleton/SkeletonImage.svelte', 'SkeletonImageProps', imageRows],
  ['SkeletonNode', 'src/lib/Skeleton/SkeletonNode.svelte', 'SkeletonNodeProps', nodeRows]
];

for (const [name, file, typeName, rows] of tables) {
  const source = read(file);
  describe(`Skeleton page: the ${name} table`, () => {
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

describe('Skeleton page: types and parts', () => {
  it('size and shape: the documented values are their types', () => {
    const cases = [
      [buttonRows, 'size', 'SkeletonSize'],
      [inputRows, 'size', 'SkeletonSize'],
      [avatarRows, 'size', 'SkeletonSize'],
      [buttonRows, 'shape', 'SkeletonButtonShape'],
      [avatarRows, 'shape', 'SkeletonAvatarShape']
    ] as const;
    for (const [rows, name, type] of cases) {
      const accepted = new RegExp(`export type ${type} = ([^;]+);`).exec(typesSource)![1];
      expect(values(rows.find((r) => r.name === name)!.type), type).toEqual(values(accepted));
    }
  });

  it('classNames, styles and the part table hold exactly the parts', () => {
    const parts = values(/export type SkeletonSemanticName = ([^;]+);/.exec(typesSource)![1]);
    for (const name of ['classNames', 'styles']) expect(values(apiRows.find((r) => r.name === name)!.type), name).toEqual(parts);
    expect(partRows.map((row) => row.name).sort()).toEqual(parts);
  });
});

describe('Skeleton page: tokens', () => {
  const root = /:root \{([\s\S]*?)\n\}/.exec(tokensCss)![1];
  for (const row of tokenRows) {
    it(`${row.name} is ${row.value} in tokens.css`, () => {
      const declared = new RegExp(`${row.name}: ([^;]+);`).exec(root)?.[1];
      expect(declared).toBe(row.value);
    });
  }
});

describe('Skeleton page: examples', () => {
  const components = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/skeleton/*.svelte', { eager: true });
  const files = Object.keys(components).sort();

  it('has one file per demo, in the order of the data', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
  });

  for (const file of files) {
    it(`${file.replace(/^.*\//, '')} renders`, () => {
      const view = render(components[file].default);
      expect(view.container.querySelector('.ads-skeleton-shape, section')).not.toBeNull();
      view.unmount();
    });
  }
});
