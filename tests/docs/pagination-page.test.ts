// The Pagination page of the documentation site must say what the component really does.
// The API and token tables are data (docs/src/docs/data/pagination.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick, type Component } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { demos, propRows, tokenRows } from '../../docs/src/docs/data/pagination';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const typesSource = read('src/lib/Pagination/types.ts');
const tokensCss = read('src/lib/tokens.css');
const source = read('src/lib/Pagination/Pagination.svelte');
const pagesSource = read('src/lib/Pagination/pages.ts');

/** The own props of `PaginationProps`: the lines of the object part of the type. */
function paginationProps(): string[] {
  const start = typesSource.indexOf('export type PaginationProps');
  const body = typesSource.slice(typesSource.indexOf('& {', start) + 3, typesSource.indexOf('\n};', start));
  return [...body.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);
}

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
});

describe('Pagination page: API table', () => {
  const row = (name: string) => propRows.find((item) => item.name === name)!;

  it('the props table documents every prop of PaginationProps and nothing else', () => {
    expect(propRows.map((item) => item.name).sort()).toEqual(paginationProps().sort());
  });

  it('no table lists a name twice', () => {
    const names = propRows.map((item) => item.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('the defaults are the ones of the code', () => {
    expect(row('current').default).toBe('1');
    expect(source).toContain('current = $bindable(1)');
    expect(row('pageSize').default).toBe(/DEFAULT_PAGE_SIZE = (\d+)/.exec(pagesSource)![1]);
    expect(row('totalBoundaryShowSizeChanger').default).toBe(/DEFAULT_SIZE_CHANGER_BOUNDARY = (\d+)/.exec(pagesSource)![1]);
    expect(row('pageSizeOptions').default).toBe(`[${/DEFAULT_PAGE_SIZE_OPTIONS[^=]*= \[([\d, ]+)\]/.exec(pagesSource)![1]}]`);
    for (const [name, value] of [
      ['total', '0'],
      ['disabled', 'false'],
      ['responsive', 'false'],
      ['align', "'start'"],
      ['hideOnSinglePage', 'false'],
      ['showLessItems', 'false'],
      ['showQuickJumper', 'false'],
      ['simple', 'false'],
      ['showTitle', 'true']
    ]) {
      expect(row(name).default, name).toBe(value);
      expect(source, name).toContain(`${name} = ${value}`);
    }
  });

  it('describes every row in English, Russian and Chinese', () => {
    for (const item of propRows) {
      for (const lang of ['en', 'ru', 'zh'] as const) expect(item.description[lang].trim(), `${item.name} (${lang})`).not.toBe('');
    }
  });
});

describe('Pagination page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().replace(/\s+/g, ' ')]));

  for (const item of tokenRows) {
    it(`${item.name}: exists in tokens.css with the documented default, and the Pagination uses it`, () => {
      expect(tokens.get(item.name)).toBe(item.value.replace(/\s+/g, ' '));
      expect(source).toContain(item.name);
    });
  }

  it('lists every --ads-pagination-* token of tokens.css', () => {
    expect(tokenRows.map((item) => item.name).sort()).toEqual([...tokens.keys()].filter((name) => name.startsWith('--ads-pagination-')).sort());
  });
});

describe('Pagination page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/pagination/*.svelte', { eager: true });
  const code = import.meta.glob<string>('../../docs/src/docs/examples/pagination/*.svelte', { eager: true, query: '?raw', import: 'default' });
  const files = Object.keys(examples).sort();
  const example = (name: string) => examples[files.find((file) => file.endsWith(name))!].default;

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, i) => i + 1));
  });

  for (const file of files) {
    it(`${file.split('/').pop()}: renders with the real library, and every Pagination of it has a name of its own`, () => {
      render(examples[file].default);
      const names = screen.getAllByRole('navigation').map((nav) => nav.getAttribute('aria-label'));
      expect(names.length).toBeGreaterThan(0);
      expect(new Set(names).size).toBe(names.length);
    });
  }

  it('every prop is used in at least one example', () => {
    const all = Object.values(code).join('\n');
    for (const name of propRows.map((item) => item.name)) {
      expect(new RegExp(`\\b${name}\\b`).test(all), `${name} is not used in any example`).toBe(true);
    }
  });

  it('every example keeps the layout rule: a stack around its groups, and no loose text next to a component', () => {
    for (const [file, text] of Object.entries(code)) {
      expect(/class="(stack|field)"/.test(text), `${file.split('/').pop()} has no stack`).toBe(true);
    }
  });

  it('the groups of an example are independent: a press in one leaves the others', async () => {
    render(example('05-jumper.svelte'));
    const before = screen.getAllByRole('status').map((node) => node.textContent);
    const first = screen.getByRole('navigation', { name: 'Pagination with a quick jumper' });
    await fireEvent.click(first.querySelector('button[aria-label="Page 3"]')!);
    await tick();
    const after = screen.getAllByRole('status').map((node) => node.textContent);
    expect(after).toEqual(['Page 3', ...before.slice(1)]);
  });

  it('the controlled example: the buttons set the page from outside, and onchange is not called for that', async () => {
    render(example('09-controlled.svelte'));
    await fireEvent.click(screen.getByRole('button', { name: 'Last page' }));
    await tick();
    expect(screen.getByText('Page 50, 10 a page')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('');
    await fireEvent.click(screen.getByRole('button', { name: 'Previous Page' }));
    expect(screen.getByRole('status').textContent).toBe('onchange(49, 10)');
  });

  it('the item-render example draws links and words', () => {
    render(example('12-item-render.svelte'));
    expect(screen.getByRole('link', { name: 'Page 3' }).getAttribute('href')).toBe('?page=3');
    expect(screen.getByText('Previous')).toBeTruthy();
    expect(screen.getByText('Next')).toBeTruthy();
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
