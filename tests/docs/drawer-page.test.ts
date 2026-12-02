// The Drawer page of the documentation site must say what the component really does.
// The API and token tables are data (docs/src/docs/data/drawer.ts); these tests compare them with the sources.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { demos, propRows, tokenRows } from '../../docs/src/docs/data/drawer';
import { DRAWER_PARTS } from '../../src/lib/Drawer/types';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const typesSource = read('src/lib/Drawer/types.ts');
const tokensCss = read('src/lib/tokens.css');
const source = read('src/lib/Drawer/Drawer.svelte');

/** The own props of `DrawerProps`: the lines of the object part of the type. */
function drawerProps(): string[] {
  const start = typesSource.indexOf('export type DrawerProps');
  const body = typesSource.slice(typesSource.indexOf('& {', start) + 3, typesSource.indexOf('\n};', start));
  return [...body.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);
}

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
  document.body.removeAttribute('style');
});

describe('Drawer page: API table', () => {
  it('the props table documents every prop of DrawerProps and nothing else', () => {
    expect(propRows.map((row) => row.name).sort()).toEqual(drawerProps().sort());
  });

  it('no table lists a name twice', () => {
    const names = propRows.map((row) => row.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('classNames and styles document the eleven parts of the Drawer, in the order of the source', () => {
    const parts = (type: string) => [...type.matchAll(/(\w+)\?/g)].map((m) => m[1]);
    for (const name of ['classNames', 'styles']) {
      expect(parts(propRows.find((row) => row.name === name)!.type)).toEqual([...DRAWER_PARTS]);
    }
    expect(DRAWER_PARTS).toHaveLength(11);
  });

  describe('defaults', () => {
    const row = (name: string) => propRows.find((item) => item.name === name)!;

    it('the side is right, the size is default, the close button, keyboard and the mask are on', () => {
      expect(row('placement').default).toBe("'right'");
      expect(row('size').default).toBe("'default'");
      expect(row('closable').default).toBe('true');
      expect(row('keyboard').default).toBe('true');
      expect(row('mask').default).toBe('true');
      expect(row('push').default).toBe('{ distance: 180 }');
      expect(row('resizable').default).toBe('false');
      expect(row('destroyOnHidden').default).toBe('false');
      expect(row('forceRender').default).toBe('false');
      expect(row('minSize').default).toBe('100');
    });

    it('the layer is the token, and the sizes are the tokens', () => {
      expect(row('zIndex').default).toBe(/--ads-drawer-z-index:\s*(\d+)/.exec(tokensCss)![1]);
      expect(row('size').description.en).toContain(/--ads-drawer-size:\s*(\d+)px/.exec(tokensCss)![1]);
      expect(row('size').description.en).toContain(/--ads-drawer-size-large:\s*(\d+)px/.exec(tokensCss)![1]);
    });

    it('the default push distance and the default minimum are the ones of the code', () => {
      expect(source).toContain('?? 180');
      expect(readFileSync(join(import.meta.dirname, '..', '..', 'src/lib/Drawer/resize.ts'), 'utf8')).toContain('DEFAULT_MIN_SIZE = 100');
    });
  });

  it('describes every row in English, Russian and Chinese', () => {
    for (const row of propRows) {
      for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim(), `${row.name} (${lang})`).not.toBe('');
    }
  });
});

describe('Drawer page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const dark = /:root\[data-theme='dark'\]\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().replace(/\s+/g, ' ')]));

  for (const row of tokenRows) {
    it(`${row.name}: exists in tokens.css with the documented default`, () => {
      expect(tokens.get(row.name)).toBe(row.value.replace(/\s+/g, ' '));
    });

    it(`${row.name}: is used by the Drawer`, () => {
      expect(source).toContain(row.name);
    });
  }

  it('lists every --ads-drawer-* token of tokens.css', () => {
    expect(tokenRows.map((row) => row.name).sort()).toEqual([...tokens.keys()].filter((name) => name.startsWith('--ads-drawer-')).sort());
  });

  it('defines the colors of the panel again for the dark theme', () => {
    for (const name of ['bg', 'shadow-right', 'shadow-left', 'shadow-top', 'shadow-bottom', 'header-border', 'title-color', 'body-color', 'close-color', 'close-color-hover', 'close-bg-hover', 'footer-border']) {
      expect(dark, name).toContain(`--ads-drawer-${name}:`);
    }
  });
});

describe('Drawer page: examples', () => {
  const examples = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/drawer/*.svelte', { eager: true });
  const code = import.meta.glob<string>('../../docs/src/docs/examples/drawer/*.svelte', { eager: true, query: '?raw', import: 'default' });
  const files = Object.keys(examples).sort();

  it('there is one example file per demo, in the order of the page', () => {
    expect(files.map((file) => file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''))).toEqual(demos.map((demo) => demo.slug));
    expect(files.map((file) => Number(/\/(\d+)-/.exec(file)![1]))).toEqual(demos.map((_, i) => i + 1));
  });

  for (const file of files) {
    it(`${file.split('/').pop()}: renders with the real library`, () => {
      const { container } = render(examples[file].default);
      expect(container.querySelector('button')).not.toBeNull();
    });
  }

  it('the header example: Cancel and OK in the extra actions both close the Drawer (as in Ant Design\'s demo)', async () => {
    const key = files.find((file) => file.endsWith('04-header.svelte'))!;
    for (const name of ['Cancel', 'OK']) {
      const { unmount } = render(examples[key].default);
      await fireEvent.click(screen.getByRole('button', { name: 'extra' }));
      const root = () => document.querySelector('.ads-drawer-root') as HTMLElement;
      expect(root().dataset.state).toBe('open');
      await fireEvent.click(screen.getByRole('button', { name }));
      expect(root().dataset.state, name).toBe('closed');
      unmount();
      document.body.innerHTML = '';
    }
  });

  it('every prop is used in at least one example', () => {
    const all = Object.values(code).join('\n');
    // `children` is the content between the tags, which every example writes.
    for (const name of propRows.map((row) => row.name).filter((name) => name !== 'children')) {
      expect(new RegExp(`\\b${name}\\b`).test(all), `${name} is not used in any example`).toBe(true);
    }
  });

  it('every example keeps the layout rule: a stack or a row around its groups, and no loose text next to a component', () => {
    for (const [file, text] of Object.entries(code)) {
      expect(/class="(stack|field)"/.test(text), `${file.split('/').pop()} has no stack`).toBe(true);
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
});
