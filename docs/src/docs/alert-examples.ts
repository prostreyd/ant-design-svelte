import type { Component } from 'svelte';

const components = import.meta.glob<{ default: Component }>('./examples/alert/*.svelte', { eager: true });
const sources = import.meta.glob<string>('./examples/alert/*.svelte', { eager: true, query: '?raw', import: 'default' });

export interface AlertExample {
  /** 'types' for ./alert/01-types.svelte; matches the slug in data/alert.ts. */
  slug: string;
  component: Component;
  /** The file itself: the code shown on the page is the code that runs above it. */
  code: string;
}

export const alertExamples: AlertExample[] = Object.keys(components)
  .sort()
  .map((file) => ({
    slug: file.replace(/^.*\/\d+-/, '').replace(/\.svelte$/, ''),
    component: components[file].default,
    code: sources[file]
  }));
