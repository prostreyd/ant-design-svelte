// The Divider page of the documentation site must say what the component really does.
// The API, semantic parts and token tables are data (docs/src/docs/data/divider.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, partRows, tokenRows } from '../../docs/src/docs/data/divider';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const componentSource = read('src/lib/Divider/Divider.svelte');
const typesSource = read('src/lib/Divider/types.ts');
const tokensCss = read('src/lib/tokens.css');

const documentedNames = apiRows.filter((row) => row.name !== 'native attributes').map((row) => row.name);
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

/** Property names of the `DividerProps` type of the component. */
function declaredProps(): string[] {
  const body = /type DividerProps = [\s\S]*?& \{([\s\S]*?)\n\};/.exec(typesSource)?.[1];
  expect(body, 'DividerProps block not found in types.ts').toBeDefined();
  return [...body!.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);
}

/** Default values from the `$props()` destructuring of the component, also of a renamed property (`name: local = value`). */
function declaredDefaults(): Map<string, string> {
  const body = /let \{([\s\S]*?)\}: DividerProps = \$props\(\);/.exec(componentSource)?.[1];
  expect(body, '$props() destructuring not found in Divider.svelte').toBeDefined();
  return new Map([...body!.matchAll(/^ {4}(\w+)(?:: \w+)? = ([^,\n]+),?$/gm)].map((m) => [m[1], m[2].trim()]));
}

/** The type of a union declared in types.ts. */
const declaredType = (name: string) => new RegExp(`export type ${name} = ([^;]+);`).exec(typesSource)?.[1]?.trim();

describe('Divider page: API table', () => {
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
      ['orientation', 'DividerOrientation'],
      ['titlePlacement', 'DividerTitlePlacement'],
      ['variant', 'DividerVariant'],
      ['size', 'DividerSize']
    ] as const) {
      expect(apiRows.find((r) => r.name === name)!.type, name).toBe(declaredType(type));
    }
  });

  it('classNames and styles: both document exactly the parts of DividerSemanticName', () => {
    const parts = declaredType('DividerSemanticName');
    expect(parts, 'DividerSemanticName not found in types.ts').toBeDefined();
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

describe('Divider page: semantic parts table', () => {
  it('lists exactly the parts of DividerSemanticName, in order', () => {
    const parts = declaredType('DividerSemanticName') ?? '';
    expect(partRows.map((row) => row.name)).toEqual([...parts.matchAll(/'([^']+)'/g)].map((m) => m[1]));
  });

  it('every part has a class of its own in the component', () => {
    for (const row of partRows) {
      const className = row.name === 'root' ? 'ads-divider' : `ads-divider-${row.name}`;
      expect(componentSource, row.name).toContain(`'${className}'`);
    }
  });
});

describe('Divider page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().toLowerCase()]));

  for (const row of tokenRows) {
    it(`${row.name}: exists in tokens.css with the documented default`, () => {
      expect(tokens.get(row.name)).toBe(row.value.toLowerCase());
    });

    it(`${row.name}: is used by the Divider`, () => {
      expect(componentSource).toContain(`var(${row.name})`);
    });
  }

  it('lists every --ads-divider-* token of tokens.css', () => {
    const defined = [...tokens.keys()].filter((name) => name.startsWith('--ads-divider-')).sort();
    expect(tokenRows.map((row) => row.name).sort()).toEqual(defined);
  });
});

describe('Divider page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/divider/*.svelte', { eager: true });
  const sources = import.meta.glob<string>('../../docs/src/docs/examples/divider/*.svelte', { eager: true, query: '?raw', import: 'default' });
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
      expect(container.querySelectorAll('.ads-divider').length, container.innerHTML).toBeGreaterThan(0);
    });

    it(`${name}: is built on a stack of units, with no loose text at the root`, () => {
      const { container } = render(examples[file].default);
      expect(container.querySelector('.stack'), 'a .stack wrapper').not.toBeNull();
      for (const node of container.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) expect((node.textContent ?? '').trim(), 'loose text').toBe('');
      }
    });
  }

  it('every property of the API table is shown in at least one example (children: a title between the tags)', () => {
    const code = Object.values(sources).join('\n');
    for (const name of documentedNames.filter((name) => name !== 'children')) {
      expect(new RegExp(`\\b${name}\\b`).test(code), `${name} is not used in any example`).toBe(true);
    }
    expect(code).toMatch(/<Divider[^>]*>[^<]+<\/Divider>/);
  });

  it('every demo has a title and a description in three languages', () => {
    for (const demo of demos) {
      for (const lang of ['en', 'ru', 'zh'] as const) {
        expect(demo.title[lang].trim(), `${demo.slug} title (${lang})`).not.toBe('');
        expect(demo.description[lang].trim(), `${demo.slug} description (${lang})`).not.toBe('');
      }
    }
  });

  it('the title example shows the three placements', () => {
    const { container } = render(examples[fileOf('title')].default);
    for (const placement of ['start', 'center', 'end']) {
      expect(container.querySelector(`.ads-divider-with-text-${placement}`), placement).not.toBeNull();
    }
  });

  it('the vertical example keeps its lines inside the paragraphs, as separators', () => {
    const { container } = render(examples[fileOf('vertical')].default);
    const lines = container.querySelectorAll('p > .ads-divider-vertical');
    expect(lines.length).toBe(4);
    for (const line of lines) expect(line).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('the heading example: a real heading and link in a line with no role', () => {
    const { container } = render(examples[fileOf('heading')].default);
    expect(container.querySelector('.ads-divider-content h3 a')).not.toBeNull();
    expect(container.querySelector('[role="separator"]')).toBeNull();
  });
});
