import type { Component } from 'svelte';

const components = import.meta.glob<{ default: Component }>('./examples/divider/*.svelte', { eager: true });
const sources = import.meta.glob<string>('./examples/divider/*.svelte', { eager: true, query: '?raw', import: 'default' });

export interface DividerExample {
  /** 'horizontal' for ./divider/01-horizontal.svelte; matches the slug in data/divider.ts. */
  slug: string;
  component: Component;
  /** The file itself: the code shown on the page is the code that runs above it. */
  code: string;
}

export const dividerExamples: DividerExample[] = Object.keys(components)
  .sort()
  .map((file) => ({
    slug: file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''),
    component: components[file].default,
    code: sources[file]
  }));
