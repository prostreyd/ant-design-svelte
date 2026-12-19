// The Tree page of the documentation site must say what the component really does. The API, method and token tables are data
// (docs/src/docs/data/tree.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, directoryRows, keyRows, methodRows, nodeRows, tokenRows } from '../../docs/src/docs/data/tree';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const tree = read('src/lib/Tree/Tree.svelte');
const directory = read('src/lib/Tree/DirectoryTree.svelte');
const types = read('src/lib/Tree/types.ts');
const tokensCss = read('src/lib/tokens.css');

/** The property names written in an interface of types.ts. */
function declared(name: string): string[] {
  const body = new RegExp(`export interface ${name}\\b[\\s\\S]*?\\{\\n([\\s\\S]*?)\\n\\}`).exec(types)?.[1];
  expect(body, `${name} not found in types.ts`).toBeDefined();
  return [...body!.matchAll(/^ {2}(\w+)\??:/gm)].map((match) => match[1]);
}

/** The defaults of the `$props()` destructuring. */
function defaults(source: string): Map<string, string> {
  const body = /^ {2}let \{\n([\s\S]*?)\n {2}\}: [^=]*= \$props\(\);/m.exec(source)?.[1];
  expect(body, '$props() destructuring not found').toBeDefined();
  return withProviderFallback(
    new Map([...body!.matchAll(/^ {4}(\w+) = (?:\$bindable\()?([^,\n)]*)\)?,?$/gm)].map((match) => [match[1], match[2].trim()])),
    source
  );
}

describe('Tree page: API tables', () => {
  const documented = apiRows.filter((row) => row.name !== 'native attributes').map((row) => row.name);

  it('documents every property of TreeProps and nothing else', () => {
    // The interface follows `extends Omit<…>`, whose list of names has no property lines.
    expect([...documented].sort()).toEqual(declared('TreeProps').sort());
    expect(new Set(documented).size).toBe(documented.length);
  });

  const values = defaults(tree);
  for (const row of apiRows.filter((r) => r.name !== 'native attributes')) {
    it(`${row.name}: the default column matches the component`, () => {
      const value = values.get(row.name);
      expect(row.default).toBe(value === undefined || value === '' || value === 'undefined' ? '—' : value);
    });
  }

  it('DirectoryTree: its own property and default', () => {
    expect(directoryRows.map((row) => row.name)).toEqual(declared('DirectoryTreeProps'));
    expect(defaults(directory).get('expandAction')).toBe(directoryRows[0].default);
    expect(defaults(directory).get('showIcon')).toBe('true');
    expect(defaults(directory).get('blockNode')).toBe('true');
  });

  it('the node table lists every field of a node', () => {
    const names = nodeRows.flatMap((row) => row.name.split(', '));
    expect([...names].sort()).toEqual(declared('TreeDataNode').sort());
    expect(declared('TreeNodeProps').filter((name) => !names.includes(name))).toEqual([]);
  });

  it('lists every method both trees export, with no other', () => {
    for (const source of [tree, directory]) {
      const exported = [...source.matchAll(/^ {2}export function (\w+)\(/gm)].map((match) => match[1]);
      expect(exported.sort()).toEqual(methodRows.map((row) => row.name).sort());
    }
  });

  it('describes every row in English, Russian and Chinese', () => {
    for (const row of [...apiRows, ...directoryRows, ...nodeRows, ...methodRows, ...keyRows, ...tokenRows, ...demos]) {
      for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim()).not.toBe('');
    }
  });
});

describe('Tree page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().toLowerCase()]));

  for (const row of tokenRows) {
    it(`${row.name}: exists in tokens.css with the documented default and is used by the Tree`, () => {
      expect(tokens.get(row.name)).toBe(row.value.toLowerCase());
      expect(tree).toContain(`var(${row.name})`);
    });
  }

  it('lists every --ads-tree-* token of tokens.css', () => {
    const defined = [...tokens.keys()].filter((name) => name.startsWith('--ads-tree-')).sort();
    expect(tokenRows.map((row) => row.name).sort()).toEqual(defined);
  });
});

describe('Tree page: examples', () => {
  const modules = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/tree/*.svelte', { eager: true });
  const examples = Object.keys(modules).sort();
  const component = (slug: string) => modules[examples.find((file) => file.endsWith(`-${slug}.svelte`))!].default;

  it('there is one example file for each demo, in the order of the page', () => {
    expect(examples.map((file) => file.replace(/^.*\/\d+-/, '').replace('.svelte', ''))).toEqual(demos.map((demo) => demo.slug));
  });

  it.each(demos.map((demo) => demo.slug))('%s: renders, and every tree has a name', (slug) => {
    render(component(slug));
    const trees = screen.getAllByRole('tree');
    for (const element of trees) expect(element.getAttribute('aria-label')).toBeTruthy();
  });

  it('basic: a click on a title is told below the tree', async () => {
    render(component('basic'));
    await userEvent.setup().click(screen.getByText('Lake'));
    expect(screen.getByRole('status')).toHaveTextContent('selected: lake');
  });

  it('checkable: the two trees keep their own checks', async () => {
    render(component('checkable'));
    const [together, strict] = screen.getAllByRole('tree');
    const box = (root: HTMLElement) => [...root.querySelectorAll('[role="treeitem"]')].find((row) => row.textContent!.trim() === 'Lake')!.querySelector('.ads-tree-checkbox')!;
    const checked = (root: HTMLElement) => root.querySelectorAll('[aria-checked="true"]').length;
    const before = checked(strict);
    await userEvent.setup().click(box(together));
    expect(checked(together)).toBeGreaterThan(1);
    expect(checked(strict)).toBe(before);
  });

  it('controlled: the buttons change the state of the page', async () => {
    render(component('controlled'));
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Open all' }));
    expect(screen.getByText(/expandedKeys:/)).toHaveTextContent('["north","hill","south"]');
    await user.click(screen.getByRole('button', { name: 'Uncheck all' }));
    expect(screen.getByText(/checkedKeys:/)).toHaveTextContent('[]');
  });
});
