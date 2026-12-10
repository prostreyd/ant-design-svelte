// The Popover page of the documentation site must say what the component really does.
// The API and token tables are data (docs/src/docs/data/popover.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, tokenRows } from '../../docs/src/docs/data/popover';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const popoverSource = read('src/lib/Popover/Popover.svelte');
const popupSource = read('src/lib/internal/popup/Popup.svelte');
const typesSource = read('src/lib/Popover/types.ts');
const presetSource = read('src/lib/internal/presetColors.ts');
const popupTypes = read('src/lib/internal/popup/types.ts');
const tokensCss = read('src/lib/tokens.css');

const squash = (text: string) => text.replace(/\s+/g, ' ').trim();
const documentedNames = apiRows.map((row) => row.name);
const values = (text: string) => [...text.matchAll(/'([^']+)'/g)].map((m) => m[1]).sort();

/** Property names of the `PopoverProps` type of the component. */
function declaredProps(): string[] {
  const body = /type PopoverProps = \{([\s\S]*?)\n {2}\};/.exec(popoverSource)?.[1];
  expect(body, 'PopoverProps block not found in Popover.svelte').toBeDefined();
  return [...body!.matchAll(/^ {4}(\w+)\??:/gm)].map((m) => m[1]);
}

/** Default values from the `$props()` destructuring of the component. */
function declaredDefaults(): Map<string, string> {
  const body = /let \{([\s\S]*?)\}: PopoverProps = \$props\(\);/.exec(popoverSource)?.[1];
  expect(body, '$props() destructuring not found in Popover.svelte').toBeDefined();
  return new Map([...body!.matchAll(/^ {4}(\w+) = (.+?),?$/gm)].map((m) => [m[1], m[2].trim().replace(/^\$bindable\((.*)\)$/, '$1')]));
}

describe('Popover page: API table', () => {
  it('documents every property of the component and nothing else', () => {
    expect([...documentedNames].sort()).toEqual(declaredProps().sort());
  });

  it('has no property listed twice', () => {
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

  describe('allowed values', () => {
    it('placement: the documented values are the 12 of the popup primitive', () => {
      const accepted = /export const POPUP_PLACEMENTS = \[([^\]]+)\] as const/.exec(popupTypes)?.[1];
      expect(values(apiRows.find((r) => r.name === 'placement')!.type)).toEqual(values(accepted!));
    });

    it('trigger: the documented values are the ones the component accepts', () => {
      const accepted = /const TRIGGERS = \[([^\]]+)\] as const/.exec(popoverSource)?.[1];
      expect(accepted, 'TRIGGERS not found in Popover.svelte').toBeDefined();
      expect([...new Set(values(apiRows.find((r) => r.name === 'trigger')!.type))]).toEqual(values(accepted!));
    });

    it('classNames and styles: both document exactly the parts of PopoverSemanticName', () => {
      const parts = /export type PopoverSemanticName = ([^;]+);/.exec(typesSource)?.[1];
      expect(parts, 'PopoverSemanticName not found in types.ts').toBeDefined();
      for (const name of ['classNames', 'styles']) {
        expect(values(apiRows.find((r) => r.name === name)!.type), name).toEqual(values(parts!));
      }
    });

    it('color: the description names the 13 presets', () => {
      const presets = /PRESET_COLORS = \[([^\]]+)\] as const/.exec(presetSource)![1];
      const description = apiRows.find((r) => r.name === 'color')!.description.en;
      for (const name of values(presets)) expect(description, name).toContain(`<code>${name}</code>`);
    });

    it('title and content: the type column is the PopoverText of types.ts', () => {
      const text = /export type PopoverText = ([^;]+);/.exec(typesSource)?.[1];
      expect(text, 'PopoverText not found').toBeDefined();
      for (const name of ['title', 'content']) {
        expect(popoverSource, name).toMatch(new RegExp(`^ {4}${name}\\?: PopoverText;`, 'm'));
        expect(squash(apiRows.find((r) => r.name === name)!.type), name).toBe(squash(text!));
      }
    });
  });

  it('describes every row in English, Russian and Chinese', () => {
    for (const row of apiRows) {
      for (const lang of ['en', 'ru', 'zh'] as const) {
        expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
      }
    }
  });
});

describe('Popover page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const dark = /:root\[data-theme='dark'\]\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], squash(m[2]).toLowerCase()]));
  const used = popoverSource + popupSource;

  for (const row of tokenRows) {
    it(`${row.name}: exists in tokens.css with the documented default`, () => {
      expect(tokens.get(row.name)).toBe(squash(row.value).toLowerCase());
    });

    it(`${row.name}: is used by the Popover`, () => {
      expect(used).toContain(row.name);
    });
  }

  it('lists every --ads-popover-* token of tokens.css', () => {
    const defined = [...tokens.keys()].filter((name) => name.startsWith('--ads-popover-')).sort();
    expect(tokenRows.map((row) => row.name).sort()).toEqual(defined);
  });

  it('defines the colour tokens and the shadow again for the dark theme', () => {
    for (const name of ['--ads-popover-bg', '--ads-popover-color', '--ads-popover-title-color', '--ads-popover-shadow']) {
      expect(dark, name).toContain(`${name}:`);
    }
  });
});

describe('Popover page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/popover/*.svelte', { eager: true });
  const sources = import.meta.glob<string>('../../docs/src/docs/examples/popover/*.svelte', { eager: true, query: '?raw', import: 'default' });
  const files = Object.keys(examples).sort();

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, i) => i + 1));
  });

  for (const file of files) {
    it(`${file.split('/').pop()}: renders popovers of the real library`, () => {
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

  it('every placement, every trigger and every preset color is shown in an example', () => {
    const code = Object.values(sources).join('\n');
    for (const trigger of ['hover', 'focus', 'click', 'contextMenu']) expect(code, trigger).toContain(trigger);
    const presets = /PRESET_COLORS = \[([^\]]+)\] as const/.exec(presetSource)![1];
    for (const name of values(presets)) expect(code, name).toContain(`'${name}'`);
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
