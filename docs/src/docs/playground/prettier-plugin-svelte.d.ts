// The plugin publishes its types for the Node entry only.
declare module 'prettier-plugin-svelte/browser' {
  import type { Plugin } from 'prettier';
  export const parsers: Plugin['parsers'];
  export const printers: Plugin['printers'];
}
