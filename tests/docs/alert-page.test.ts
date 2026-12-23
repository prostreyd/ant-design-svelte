// The Alert page of the documentation site must say what the component really does.
// The API, semantic parts and token tables are data (docs/src/docs/data/alert.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, boundaryRows, closableRows, demos, partRows, tokenRows } from '../../docs/src/docs/data/alert';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const componentSource = read('src/lib/Alert/Alert.svelte');
const typesSource = read('src/lib/Alert/types.ts');
const tokensCss = read('src/lib/tokens.css');

const documentedNames = apiRows.filter((row) => row.name !== 'native attributes').map((row) => row.name);
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

/** Property names of the `AlertProps` type of the component. */
function declaredProps(): string[] {
  const body = /type AlertProps = [\s\S]*?& \{([\s\S]*?)\n\};/.exec(typesSource)?.[1];
  expect(body, 'AlertProps block not found in types.ts').toBeDefined();
  return [...body!.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);
}

/** Default values from the `$props()` destructuring of the component, also of a renamed property (`name: local = value`). */
function declaredDefaults(): Map<string, string> {
  const body = /let \{([\s\S]*?)\}: AlertProps = \$props\(\);/.exec(componentSource)?.[1];
  expect(body, '$props() destructuring not found in Alert.svelte').toBeDefined();
  return new Map([...body!.matchAll(/^ {4}(\w+)(?:: \w+)? = ([^,\n]+),?$/gm)].map((m) => [m[1], m[2].trim()]));
}

/** The type of a union declared in types.ts. */
const declaredType = (name: string) => new RegExp(`export type ${name} = ([^;]+);`).exec(typesSource)?.[1]?.trim();

describe('Alert page: API table', () => {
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

  it('the union types are the ones of types.ts', () => {
    for (const [name, type] of [
      ['type', 'AlertType'],
      ['variant', 'AlertVariant']
    ] as const) {
      expect(apiRows.find((r) => r.name === name)!.type, name).toBe(declaredType(type));
    }
  });

  it('classNames and styles: both document exactly the parts of AlertSemanticName', () => {
    const parts = declaredType('AlertSemanticName');
    expect(parts, 'AlertSemanticName not found in types.ts').toBeDefined();
    for (const name of ['classNames', 'styles']) {
      expect(values(apiRows.find((r) => r.name === name)!.type), name).toEqual(values(parts!));
    }
  });

  it('describes every row in English, Russian and Chinese', () => {
    for (const row of [...apiRows, ...closableRows, ...boundaryRows, ...partRows, ...tokenRows]) {
      for (const lang of ['en', 'ru', 'zh'] as const) {
        expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
      }
    }
  });

  it('the closable and AlertErrorBoundary tables list exactly the fields of their types', () => {
    const fields = (name: string) => {
      const body = new RegExp(`export interface ${name} \\{([\\s\\S]*?)\\n\\}`).exec(typesSource)?.[1] ?? '';
      return [...body.matchAll(/^ {2}'?([\w-]+)'?\??:/gm)].map((m) => m[1]);
    };
    expect(closableRows.map((row) => row.name)).toEqual(fields('AlertClosable'));
    expect(boundaryRows.map((row) => row.name)).toEqual(fields('AlertErrorBoundaryProps'));
  });

  it('has no method table: the component exports no method', () => {
    expect(componentSource).not.toMatch(/^ {2}export function /m);
  });
});

describe('Alert page: semantic parts table', () => {
  it('lists exactly the parts of AlertSemanticName, in order', () => {
    const parts = declaredType('AlertSemanticName') ?? '';
    expect(partRows.map((row) => row.name)).toEqual([...parts.matchAll(/'([^']+)'/g)].map((m) => m[1]));
  });

  it('every part has a class of its own in the component', () => {
    for (const row of partRows) {
      const className = row.name === 'root' ? 'ads-alert' : `ads-alert-${row.name}`;
      expect(componentSource, row.name).toContain(`'${className}'`);
    }
  });
});

describe('Alert page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().toLowerCase()]));

  for (const row of tokenRows) {
    it(`${row.name}: exists in tokens.css with the documented default`, () => {
      expect(tokens.get(row.name)).toBe(row.value.toLowerCase());
    });

    it(`${row.name}: is used by the Alert`, () => {
      expect(componentSource).toContain(`var(${row.name})`);
    });
  }

  it('lists every --ads-alert-* token of tokens.css', () => {
    const defined = [...tokens.keys()].filter((name) => name.startsWith('--ads-alert-')).sort();
    expect(tokenRows.map((row) => row.name).sort()).toEqual(defined);
  });
});

describe('Alert page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/alert/*.svelte', { eager: true });
  const sources = import.meta.glob<string>('../../docs/src/docs/examples/alert/*.svelte', { eager: true, query: '?raw', import: 'default' });
  const files = Object.keys(examples).sort();
  const fileOf = (slug: string) => files.find((file) => file.endsWith(`-${slug}.svelte`))!;

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, i) => i + 1));
  });

  for (const file of files) {
    const name = file.split('/').pop()!;

    it(`${name}: renders the real library`, () => {
      const { container } = render(examples[file].default);
      // The boundary example draws an alert only after a failure.
      expect(container.querySelectorAll('[class*="ads-"]').length, container.innerHTML).toBeGreaterThan(0);
    });

    it(`${name}: is built on a stack of units, with no loose text at the root`, () => {
      const { container } = render(examples[file].default);
      expect(container.querySelector('.stack'), 'a .stack wrapper').not.toBeNull();
      for (const node of container.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) expect((node.textContent ?? '').trim(), 'loose text').toBe('');
      }
    });
  }

  it('every property of the API tables is shown in at least one example', () => {
    const code = Object.values(sources).join('\n');
    for (const name of [...documentedNames, ...closableRows.map((row) => row.name), 'AlertErrorBoundary', 'onerror']) {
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

  it('the boundary example: a failure draws an alert, and the content comes back', async () => {
    const { container, getByRole } = render(examples[fileOf('error-boundary')].default);
    expect(container.querySelector('.ads-alert')).toBeNull();
    await fireEvent.click(getByRole('button', { name: 'Break the report' }));
    expect(container.querySelector('.ads-alert-title')).toHaveTextContent('The report could not be shown');
    await fireEvent.click(getByRole('button', { name: 'Load again' }));
    expect(container.querySelector('.ads-alert')).toBeNull();
    expect(container).toHaveTextContent('Orders today: 48');
    await fireEvent.click(getByRole('button', { name: 'Lose the list' }));
    expect(container.querySelector('.ads-alert-title')).toHaveTextContent('The guest list is empty');
  });
});
