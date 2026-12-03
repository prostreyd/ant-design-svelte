import type { Component } from 'svelte';

const components = import.meta.glob<{ default: Component }>('./examples/pagination/*.svelte', { eager: true });
const sources = import.meta.glob<string>('./examples/pagination/*.svelte', { eager: true, query: '?raw', import: 'default' });

export interface PaginationExample {
  /** 'basic' for ./pagination/01-basic.svelte; matches the slug in data/pagination.ts. */
  slug: string;
  component: Component;
  /** The file itself: the code shown on the page is the code that runs above it. */
  code: string;
}

export const paginationExamples: PaginationExample[] = Object.keys(components)
  .sort()
  .map((file) => ({
    slug: file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''),
    component: components[file].default,
    code: sources[file]
  }));
