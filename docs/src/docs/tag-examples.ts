import type { Component } from 'svelte';

const components = import.meta.glob<{ default: Component }>('./examples/tag/*.svelte', { eager: true });
const sources = import.meta.glob<string>('./examples/tag/*.svelte', { eager: true, query: '?raw', import: 'default' });

export interface TagExample {
  /** 'basic' for ./tag/01-basic.svelte; matches the slug in data/tag.ts. */
  slug: string;
  component: Component;
  /** The file itself: the code shown on the page is the code that runs above it. */
  code: string;
}

export const tagExamples: TagExample[] = Object.keys(components)
  .sort()
  .map((file) => ({
    slug: file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''),
    component: components[file].default,
    code: sources[file]
  }));
