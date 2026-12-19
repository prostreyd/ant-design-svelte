// The DatePicker page of the documentation site must say what the components really do. The API and token tables are data
// (docs/src/docs/data/date-picker.ts); these tests compare them with the sources and render every example.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { describe, expect, it } from 'vitest';
import { apiRows, demos, localeRows, methodRows, rangeRows, timeRows, tokenRows } from '../../docs/src/docs/data/date-picker';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const typesSource = read('src/lib/DatePicker/types.ts');
const sourceOf = {
  DatePicker: read('src/lib/DatePicker/DatePicker.svelte'),
  DateRangePicker: read('src/lib/DatePicker/DateRangePicker.svelte')
};
const tokensCss = read('src/lib/tokens.css');

/** The text between a marker and the end of its block (a line of its own with the closing brace at that indentation). */
function block(source: string, start: RegExp, end: RegExp): string {
  const from = start.exec(source);
  expect(from, `${start} not found`).not.toBeNull();
  const rest = source.slice(from!.index + from![0].length);
  return rest.slice(0, end.exec(rest)!.index);
}

const names = (body: string, indent: number) => [...body.matchAll(new RegExp(`^ {${indent}}(\\w+)\\??:`, 'gm'))].map((match) => match[1]);

const common = names(block(typesSource, /export interface PickerCommonProps \{\n/, /^\}/m), 2);
const valueProps = names(block(typesSource, /export interface DatePickerValueProps[^{]*\{\n/, /^\}/m), 2);
const single = names(block(typesSource, /export type DatePickerProps<[\s\S]*?PickerCommonProps & \{\n/, /^ {2}\};/m), 4);
const range = names(block(typesSource, /export type DateRangePickerProps =[\s\S]*?PickerCommonProps & \{\n/, /^ {2}\};/m), 4);

const documented = (rows: typeof apiRows) =>
  rows.filter((row) => row.name !== 'native attributes').flatMap((row) => row.name.split(' / '));

/** The defaults of the destructured props of a component; `$bindable(x)` stands for x. */
function defaultsOf(name: keyof typeof sourceOf): Map<string, string> {
  const body = new RegExp(`let \\{\\n([\\s\\S]*?)\\n  \\}: ${name}Props(?:<\\w+>)? = \\$props\\(\\);`).exec(sourceOf[name])![1];
  return withProviderFallback(
    new Map(
    [...body.matchAll(/^ {4}(\w+)(?:: \w+)? = (.+?),?$/gm)].map((match) => {
      const value = /^\$bindable\((.*)\)$/.exec(match[2])?.[1] ?? match[2];
      return [match[1], value === '' || value === 'undefined' ? '—' : value];
    })
  ),
    sourceOf[name]
  );
}

describe('DatePicker page: API tables', () => {
  it('DatePicker: documents every property and nothing else', () => {
    expect(documented(apiRows).sort()).toEqual([...new Set([...common, ...valueProps, ...single])].sort());
  });

  it('DateRangePicker: documents its own properties', () => {
    expect(documented(rangeRows).sort()).toEqual([...range].sort());
  });

  it.each([
    ['DatePicker', apiRows],
    ['DateRangePicker', rangeRows]
  ] as const)('%s: the default column matches the component', (name, rows) => {
    const defaults = defaultsOf(name);
    for (const row of rows.filter((item) => !item.name.includes('/') && item.name !== 'native attributes')) {
      // `multiple` has no default value in the source, because its type is the generic: left out, it is false.
      const declared = row.name === 'multiple' ? 'false' : (defaults.get(row.name) ?? '—');
      expect(row.default, `${name}.${row.name}`).toBe(declared);
    }
  });

  it('TimeOptions: every option', () => {
    const options = names(block(read('src/lib/internal/picker-core/time.ts'), /export interface TimeOptions \{\n/, /^\}/m), 2);
    expect(timeRows.map((row) => row.name).sort()).toEqual(options.sort());
  });

  it('DatePickerLocale: every part', () => {
    const parts = names(block(read('src/lib/internal/picker-core/locale.ts'), /export interface DatePickerLocale \{\n/, /^\}/m), 2);
    expect(localeRows.map((row) => row.name).sort()).toEqual(parts.sort());
  });

  it('the methods are the exported functions of both components', () => {
    for (const source of Object.values(sourceOf)) {
      expect([...source.matchAll(/export function (\w+)\(/g)].map((match) => match[1]).sort()).toEqual(methodRows.map((row) => row.name).sort());
    }
  });

  it('every row is described in English, Russian and Chinese', () => {
    for (const row of [...apiRows, ...rangeRows, ...timeRows, ...localeRows, ...methodRows, ...tokenRows]) {
      for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
    }
  });
});

describe('DatePicker page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()]));
  const users = ['PickerField', 'PickerHeader', 'PickerInput', 'PickerLayout', 'PickerPanel', 'TimePanel']
    .map((name) => read(`src/lib/internal/picker-core/${name}.svelte`))
    .concat(Object.values(sourceOf))
    .join('\n');

  it.each(tokenRows)('$name: exists in tokens.css with the documented default', (row) => {
    expect(tokens.get(row.name)).toBe(row.value);
  });

  it.each(tokenRows)('$name: is used', (row) => {
    expect(users).toContain(`var(${row.name}`);
  });

  it('lists every --ads-picker-* token of tokens.css and the heights of the controls', () => {
    expect(tokenRows.map((row) => row.name).sort()).toEqual([...tokens.keys()].filter((name) => name.startsWith('--ads-picker-') || name.startsWith('--ads-control-height')).sort());
  });
});

describe('DatePicker page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/date-picker/*.svelte', { eager: true });
  const sources = import.meta.glob<string>('../../docs/src/docs/examples/date-picker/*.svelte', { eager: true, query: '?raw', import: 'default' });
  const files = Object.keys(examples).sort();

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, index) => index + 1));
  });

  it.each(files)('%s: renders a field of the library with a name, and no loose text', (file) => {
    const { container } = render(examples[file].default);
    const fields = container.querySelectorAll('.ads-picker');
    expect(fields.length).toBeGreaterThan(0);
    for (const input of container.querySelectorAll('.ads-picker input')) {
      expect(input.getAttribute('aria-label') ?? input.closest('[role="group"]')?.getAttribute('aria-label'), file).toBeTruthy();
    }
    for (const node of container.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) expect((node.textContent ?? '').trim(), 'loose text').toBe('');
    }
  });

  it('every property of the API tables is shown in at least one example', () => {
    const code = Object.values(sources).join('\n');
    // `autofocus` would take the focus and scroll the documentation page when it loads.
    for (const name of new Set([...documented(apiRows), ...documented(rangeRows)])) {
      if (name === 'autofocus') continue;
      expect(new RegExp(`\\b${name}\\b`).test(code), `${name} is not used in any example`).toBe(true);
    }
    for (const option of timeRows.map((row) => row.name)) {
      expect(new RegExp(`\\b${option}\\b`).test(code), `showTime.${option} is not used in any example`).toBe(true);
    }
  });

  it('no example calls a method: the methods are only in the table', () => {
    expect(Object.values(sources).join('\n')).not.toMatch(/\.(focus|blur)\(\)/);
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
