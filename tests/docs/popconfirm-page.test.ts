// The Popconfirm page of the documentation site must say what the component really does.
// The API and token tables are data (docs/src/docs/data/popconfirm.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, tokenRows } from '../../docs/src/docs/data/popconfirm';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const componentSource = read('src/lib/Popconfirm/Popconfirm.svelte');
const typesSource = read('src/lib/Popconfirm/types.ts');
const popupTypes = read('src/lib/internal/popup/types.ts');
const buttonTypes = read('src/lib/Button/types.ts');
const tokensCss = read('src/lib/tokens.css');
const accessibleCss = read('src/lib/tokens-accessible.css');

const squash = (text: string) => text.replace(/\s+/g, ' ').trim();
const documentedNames = apiRows.map((row) => row.name);
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

/** Property names of the `PopconfirmProps` type. */
function declaredProps(): string[] {
  const body = /export type PopconfirmProps = \{([\s\S]*?)\n\};/.exec(typesSource)?.[1];
  expect(body, 'PopconfirmProps not found in types.ts').toBeDefined();
  return [...body!.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);
}

/** Default values from the `$props()` destructuring of the component. */
function declaredDefaults(): Map<string, string> {
  const body = /let \{([\s\S]*?)\}: PopconfirmProps = \$props\(\);/.exec(componentSource)?.[1];
  expect(body, '$props() destructuring not found in Popconfirm.svelte').toBeDefined();
  return withProviderFallback(
    new Map([...body!.matchAll(/^ {4}(\w+) = (.+?),?$/gm)].map((m) => [m[1], m[2].trim().replace(/^\$bindable\((.*)\)$/, '$1')])),
    componentSource
  );
}

describe('Popconfirm page: API table', () => {
  it('documents every property of the component and nothing else, once', () => {
    expect([...documentedNames].sort()).toEqual(declaredProps().sort());
    expect(new Set(documentedNames).size).toBe(documentedNames.length);
  });

  describe('default values', () => {
    const defaults = declaredDefaults();
    for (const row of apiRows) {
      it(`${row.name}: the default column matches the component`, () => {
        const declared = defaults.get(row.name);
        expect(row.default).toBe(declared === undefined || declared === 'undefined' ? '—' : declared);
      });
    }
  });

  it('placement: the documented values are the 12 of the popup primitive', () => {
    const accepted = /export const POPUP_PLACEMENTS = \[([^\]]+)\] as const/.exec(popupTypes)![1];
    expect(values(apiRows.find((r) => r.name === 'placement')!.type)).toEqual(values(accepted));
  });

  it('trigger: the documented values are the four of the popup primitive', () => {
    const accepted = /export type PopupTrigger = ([^;]+);/.exec(popupTypes)![1];
    expect([...new Set(values(apiRows.find((r) => r.name === 'trigger')!.type))]).toEqual(values(accepted));
  });

  it('okType: the documented values are the Button types', () => {
    const accepted = /export type ButtonType = ([^;]+);/.exec(buttonTypes)![1];
    expect(values(apiRows.find((r) => r.name === 'okType')!.type)).toEqual(values(accepted));
  });

  it('classNames and styles: both document exactly the parts of PopconfirmSemanticName', () => {
    const parts = /export type PopconfirmSemanticName = ([^;]+);/.exec(typesSource)![1];
    for (const name of ['classNames', 'styles']) expect(values(apiRows.find((r) => r.name === name)!.type), name).toEqual(values(parts));
  });

  it('title and description: the type column is PopconfirmText', () => {
    const text = /export type PopconfirmText = ([^;]+);/.exec(typesSource)![1];
    for (const name of ['title', 'description']) expect(squash(apiRows.find((r) => r.name === name)!.type), name).toBe(squash(text));
  });

  it('describes every row in English, Russian and Chinese', () => {
    for (const row of apiRows) {
      for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
    }
  });
});

describe('Popconfirm page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const dark = /:root\[data-theme='dark'\]\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], squash(m[2]).toLowerCase()]));

  for (const row of tokenRows) {
    it(`${row.name}: exists in tokens.css with the documented default and is used by the Popconfirm`, () => {
      expect(tokens.get(row.name)).toBe(squash(row.value).toLowerCase());
      expect(componentSource).toContain(row.name);
    });
  }

  it('lists every --ads-popconfirm-* token of tokens.css', () => {
    const defined = [...tokens.keys()].filter((name) => name.startsWith('--ads-popconfirm-')).sort();
    expect(tokenRows.map((row) => row.name).sort()).toEqual(defined);
  });

  it('the dark and the accessible values of the mark are the ones the table names', () => {
    const description = tokenRows.find((row) => row.name === '--ads-popconfirm-icon-color')!.description.en;
    expect(dark).toContain('--ads-popconfirm-icon-color: #d89614;');
    expect(accessibleCss).toContain('--ads-popconfirm-icon-color: #c27c00;');
    expect(description).toContain('#d89614');
    expect(description).toContain('#c27c00');
  });
});

describe('Popconfirm page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/popconfirm/*.svelte', { eager: true });
  const sources = import.meta.glob<string>('../../docs/src/docs/examples/popconfirm/*.svelte', { eager: true, query: '?raw', import: 'default' });
  const files = Object.keys(examples).sort();

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, i) => i + 1));
  });

  for (const file of files) {
    it(`${file.split('/').pop()}: renders popconfirms of the real library`, () => {
      const { container } = render(examples[file].default);
      expect(container.querySelectorAll('.ads-popover-trigger').length).toBeGreaterThan(0);
    });
  }

  it('every property of the API table is shown in at least one example', () => {
    const code = Object.values(sources).join('\n');
    // `children` is the content between the tags, in every example.
    for (const name of documentedNames.filter((n) => n !== 'children')) {
      expect(new RegExp(`\\b${name}\\b`).test(code), `${name} is not used in any example`).toBe(true);
    }
  });

  it('every placement is shown', () => {
    const code = Object.values(sources).join('\n');
    const placements = /export const POPUP_PLACEMENTS = \[([^\]]+)\] as const/.exec(popupTypes)![1];
    for (const placement of values(placements)) expect(code, placement).toContain(`'${placement}'`);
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
