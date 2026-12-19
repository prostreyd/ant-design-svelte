// The Empty page of the documentation site must say what the component really does.
// The API, semantic parts and token tables are data (docs/src/docs/data/empty.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, partRows, tokenRows } from '../../docs/src/docs/data/empty';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const componentSource = read('src/lib/Empty/Empty.svelte');
const drawings = read('src/lib/Empty/EmptyDefaultImage.svelte') + read('src/lib/Empty/EmptySimpleImage.svelte');
const typesSource = read('src/lib/Empty/types.ts');
const tokensCss = read('src/lib/tokens.css');

const squash = (text: string) => text.replace(/\s+/g, ' ').trim();
const documentedNames = apiRows.filter((row) => row.name !== 'native attributes').map((row) => row.name);
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

/** Property names of the `EmptyProps` type of the component. */
function declaredProps(): string[] {
  const body = /type EmptyProps = [\s\S]*?& \{([\s\S]*?)\n\};/.exec(typesSource)?.[1];
  expect(body, 'EmptyProps block not found in types.ts').toBeDefined();
  return [...body!.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);
}

/** Default values from the `$props()` destructuring of the component. */
function declaredDefaults(): Map<string, string> {
  const body = /let \{([\s\S]*?)\}: EmptyProps = \$props\(\);/.exec(componentSource)?.[1];
  expect(body, '$props() destructuring not found in Empty.svelte').toBeDefined();
  return withProviderFallback(new Map([...body!.matchAll(/^ {4}(\w+) = ([^,\n]+),?$/gm)].map((m) => [m[1], m[2].trim()])), componentSource);
}

describe('Empty page: API table', () => {
  it('documents every property of the component and nothing else', () => {
    expect([...documentedNames].sort()).toEqual([...declaredProps()].sort());
    expect(new Set(documentedNames).size).toBe(documentedNames.length);
  });

  describe('default values', () => {
    const defaults = declaredDefaults();
    for (const row of apiRows.filter((r) => r.name !== 'native attributes')) {
      it(`${row.name}: the default column matches the component`, () => {
        const declared = defaults.get(row.name);
        expect(row.default).toBe(declared === undefined || declared === 'undefined' ? '—' : declared);
      });
    }
  });

  it('description and image: the type column equals the types of types.ts', () => {
    for (const [name, type] of [['description', 'EmptyDescription'], ['image', 'EmptyImage']] as const) {
      const declared = new RegExp(`export type ${type} = ([^;]+);`).exec(typesSource)?.[1];
      expect(declared, `${type} not found in types.ts`).toBeDefined();
      expect(squash(apiRows.find((r) => r.name === name)!.type), name).toBe(squash(declared!.replace('(string & {})', 'string')));
    }
  });

  it('classNames and styles: both document exactly the parts of EmptySemanticName', () => {
    const parts = /export type EmptySemanticName = ([^;]+);/.exec(typesSource)?.[1];
    expect(parts, 'EmptySemanticName not found in types.ts').toBeDefined();
    for (const name of ['classNames', 'styles']) {
      expect(values(apiRows.find((r) => r.name === name)!.type), name).toEqual(values(parts!));
    }
  });

  it('describes every row in English, Russian and Chinese', () => {
    for (const row of [...apiRows, ...partRows, ...tokenRows]) {
      for (const lang of ['en', 'ru', 'zh'] as const) {
        expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
      }
    }
  });

  it('has no method table: the component exports no method', () => {
    expect(componentSource).not.toMatch(/^ {2}export function /m);
  });
});

describe('Empty page: semantic parts table', () => {
  it('lists exactly the parts of EmptySemanticName, in order', () => {
    const parts = /export type EmptySemanticName = ([^;]+);/.exec(typesSource)?.[1] ?? '';
    expect(partRows.map((row) => row.name)).toEqual([...parts.matchAll(/'([^']+)'/g)].map((m) => m[1]));
  });

  it('every part has a class of its own in the component', () => {
    for (const row of partRows) {
      const className = row.name === 'root' ? 'ads-empty' : `ads-empty-${row.name}`;
      expect(componentSource, row.name).toContain(`'${className}'`);
    }
  });
});

describe('Empty page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().toLowerCase()]));

  for (const row of tokenRows) {
    it(`${row.name}: exists in tokens.css with the documented default`, () => {
      expect(tokens.get(row.name)).toBe(row.value.toLowerCase());
    });

    it(`${row.name}: is used by the Empty`, () => {
      expect(componentSource + drawings).toContain(`var(${row.name})`);
    });
  }

  it('lists every --ads-empty-* token of tokens.css', () => {
    const defined = [...tokens.keys()].filter((name) => name.startsWith('--ads-empty-')).sort();
    expect(tokenRows.map((row) => row.name).sort()).toEqual(defined);
  });
});

describe('Empty page: the notice of the drawings', () => {
  const notices = read('THIRD-PARTY-NOTICES.md');

  it('both drawing files name the license and its holder', () => {
    for (const file of ['src/lib/Empty/EmptyDefaultImage.svelte', 'src/lib/Empty/EmptySimpleImage.svelte']) {
      expect(read(file), file).toContain('MIT License, Copyright (c) 2015-present Ant UED');
      expect(read(file), file).toContain('THIRD-PARTY-NOTICES.md');
    }
  });

  it('the notices file carries the copyright line and the permission notice, and is published with the package', () => {
    expect(notices).toContain('Copyright (c) 2015-present Ant UED');
    expect(notices).toContain('Permission is hereby granted, free of charge');
    expect(notices).toContain('The above copyright notice and this permission notice shall be');
    expect(JSON.parse(read('package.json')).files).toContain('THIRD-PARTY-NOTICES.md');
  });

  it('the README, the component README and the site say that the pictures are not our own', () => {
    expect(read('README.md')).toContain('THIRD-PARTY-NOTICES.md');
    expect(read('src/lib/Empty/README.md')).toContain('except the two built-in pictures');
    expect(read('docs/src/docs/i18n/strings.ts')).toContain('except the two pictures of Empty');
  });
});

describe('Empty page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/empty/*.svelte', { eager: true });
  const sources = import.meta.glob<string>('../../docs/src/docs/examples/empty/*.svelte', { eager: true, query: '?raw', import: 'default' });
  const files = Object.keys(examples).sort();

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, i) => i + 1));
  });

  for (const file of files) {
    const name = file.split('/').pop()!;

    it(`${name}: renders the real library`, async () => {
      const { container } = render(examples[file].default);
      if (name.includes('list')) await userEvent.click(screen.getByRole('button', { name: 'Remove' }));
      if (name.includes('select')) await userEvent.click(screen.getByRole('combobox', { name: 'Nothing to choose' }));
      expect(document.querySelectorAll('.ads-empty').length, container.innerHTML).toBeGreaterThan(0);
    });

    it(`${name}: is built on a stack of units, with no loose text at the root`, () => {
      const { container } = render(examples[file].default);
      const root = container.querySelector('.stack');
      expect(root, 'a .stack wrapper').not.toBeNull();
      for (const node of container.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) expect((node.textContent ?? '').trim(), 'loose text').toBe('');
      }
    });
  }

  it('every property of the API table is shown in at least one example', () => {
    const code = Object.values(sources).join('\n');
    for (const name of documentedNames) {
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

  it('the list example: an emptied list shows the Empty and says so in its own live region; its button brings an item back', async () => {
    const file = files.find((x) => x.includes('list'))!;
    render(examples[file].default);
    const status = screen.getByRole('status');
    expect(status.textContent).toBe('');
    await userEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(document.querySelector('.ads-empty')).not.toBeNull();
    expect(status.textContent).toBe('The list is empty');
    await userEvent.click(screen.getByRole('button', { name: 'Add a task' }));
    expect(document.querySelector('.ads-empty')).toBeNull();
    expect(screen.getByText('Task 1')).toBeInTheDocument();
  });

  it('the actions example reports each press under the button', async () => {
    const file = files.find((x) => x.includes('actions'))!;
    render(examples[file].default);
    await userEvent.click(screen.getByRole('button', { name: 'Create a project' }));
    expect(screen.getByRole('status').textContent).toBe('Create was pressed 1 times');
  });

  it('the examples keep their state apart: nothing is bound', () => {
    for (const [file, code] of Object.entries(sources)) expect(code.match(/bind:/g), file).toBeNull();
  });
});
