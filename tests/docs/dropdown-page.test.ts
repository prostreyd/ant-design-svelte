// The Dropdown page of the documentation site must say what the component really does.
// The API and token tables are data (docs/src/docs/data/dropdown.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, itemTables, tokenRows } from '../../docs/src/docs/data/dropdown';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const source = read('src/lib/Dropdown/Dropdown.svelte');
const panelSource = read('src/lib/Dropdown/DropdownPanel.svelte');
const listSource = read('src/lib/Menu/MenuList.svelte');
const typesSource = read('src/lib/Dropdown/types.ts');
const popupSource = read('src/lib/internal/popup/Popup.svelte');
const tokensCss = read('src/lib/tokens.css');

const documentedNames = apiRows.map((row) => row.name);
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

/** The member names of `export interface <name> ... { }` in types.ts. */
function members(name: string): string[] {
  const body = new RegExp(`export interface ${name}\\b[^{]*\\{([\\s\\S]*?)\\n\\}`).exec(typesSource)?.[1];
  expect(body, `${name} not found in types.ts`).toBeDefined();
  return [...body!.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);
}

/** Default values from the `$props()` destructuring of the component. */
function declaredDefaults(): Map<string, string> {
  const body = /let \{([\s\S]*?)\}: DropdownProps = \$props\(\);/.exec(source)?.[1];
  expect(body, '$props() destructuring not found in Dropdown.svelte').toBeDefined();
  return new Map([...body!.matchAll(/^ {4}(\w+) = (.+?),?$/gm)].map((m) => [m[1], m[2].trim().replace(/^\$bindable\((.*)\)$/, '$1')]));
}

describe('Dropdown page: API table', () => {
  it('documents every property of the component and nothing else', () => {
    expect([...documentedNames].sort()).toEqual(members('DropdownProps').sort());
  });

  describe('default values', () => {
    const defaults = declaredDefaults();
    for (const row of apiRows) {
      it(`${row.name}: the default column matches the component`, () => {
        expect(row.default).toBe(defaults.get(row.name) ?? '—');
      });
    }
  });

  it('trigger and placement: the documented values are the ones the component accepts', () => {
    const triggers = /export const DROPDOWN_TRIGGERS = \[([^\]]+)\] as const/.exec(typesSource)![1];
    expect(values(apiRows.find((r) => r.name === 'trigger')!.type)).toEqual(values(triggers));
    const placements = /export const POPUP_PLACEMENTS = \[([^\]]+)\] as const/.exec(read('src/lib/internal/popup/types.ts'))![1];
    expect(values(apiRows.find((r) => r.name === 'placement')!.type)).toEqual(values(placements));
  });

  it('classNames: the description names every part', () => {
    const parts = /export type DropdownSemanticName = ([^;]+);/.exec(typesSource)![1];
    for (const name of values(parts)) {
      expect(apiRows.find((r) => r.name === 'classNames')!.description.en, name).toContain(`<code>${name}</code>`);
    }
  });

  it('menu: the description names every Menu prop the object leaves out', () => {
    const omitted = /export type DropdownMenuProps = Omit<\s*MenuProps,([^>]+)>/.exec(typesSource)![1];
    for (const name of values(omitted)) {
      expect(apiRows.find((r) => r.name === 'menu')!.description.en, name).toContain(`<code>${name}</code>`);
    }
  });

  it('describes every row of every table in English, Russian and Chinese', () => {
    for (const row of [...apiRows, ...itemTables.flatMap((table) => table.rows)]) {
      for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
    }
  });
});

describe('Dropdown page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].replace(/\s+/g, ' ').trim().toLowerCase()]));
  const used = source + panelSource + listSource + popupSource;

  for (const row of tokenRows) {
    it(`${row.name}: exists in tokens.css with the documented default`, () => {
      expect(tokens.get(row.name)).toBe(row.value.replace(/\s+/g, ' ').toLowerCase());
    });

    it(`${row.name}: is used by the Dropdown`, () => {
      expect(used).toContain(row.name);
    });
  }

  it('lists every --ads-dropdown-* token of tokens.css', () => {
    const defined = [...tokens.keys()].filter((name) => name.startsWith('--ads-dropdown-')).sort();
    expect(tokenRows.map((row) => row.name).sort()).toEqual(defined);
  });
});

describe('Dropdown page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/dropdown/*.svelte', { eager: true });
  const sources = import.meta.glob<string>('../../docs/src/docs/examples/dropdown/*.svelte', { eager: true, query: '?raw', import: 'default' });
  const files = Object.keys(examples).sort();

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, i) => i + 1));
  });

  for (const file of files) {
    it(`${file.split('/').pop()}: renders a Dropdown of the real library`, () => {
      const { container } = render(examples[file].default);
      expect(container.querySelectorAll('.ads-dropdown-trigger').length).toBeGreaterThan(0);
    });
  }

  it('every property of the API table is shown in at least one example', () => {
    const code = Object.values(sources).join('\n');
    // `children` is the element written inside every Dropdown.
    for (const name of documentedNames.filter((n) => n !== 'children')) {
      expect(new RegExp(`\\b${name}\\b`).test(code), `${name} is not used in any example`).toBe(true);
    }
  });

  it('every trigger, both forms of the menu and a link item are shown', () => {
    const code = Object.values(sources).join('\n');
    for (const value of ['hover', 'click', 'contextMenu', '{#snippet menu()}', 'menu={{', 'href:']) expect(code, value).toContain(value);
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
