// The scripts a page of the site loads in advance (docs/scripts/preloads.mjs).
import { describe, expect, it } from 'vitest';
import { preloadsOf } from '../../docs/scripts/preloads.mjs';

const BUILD: Record<string, string> = {
  'entry/start.a.js': 'const start=()=>import("../chunks/kit.js");',
  'entry/app.b.js': 'import"../chunks/svelte.js";const pages=[()=>import("../nodes/0.c.js"),()=>import("../nodes/7.d.js")];',
  'nodes/0.c.js': 'import{a}from"../chunks/shell.js";',
  'nodes/7.d.js': 'import{t}from"../chunks/table.js";const later=()=>import("../chunks/later.js");',
  'chunks/kit.js': 'export{s}from"./svelte.js";',
  'chunks/svelte.js': '',
  'chunks/shell.js': 'import"./svelte.js";',
  'chunks/table.js': 'import{s}from"./shell.js";import{t}from"./table.js";',
  'chunks/later.js': ''
};
const page = (preloads: string[], ids = '0, 7') => `
  ${preloads.map((name) => `<link href="../../_app/immutable/${name}" rel="modulepreload">`).join('')}
  <link href="../../_app/immutable/assets/a.css" rel="stylesheet">
  <script>import("../../_app/immutable/entry/start.a.js").then(async (kit) => {
    const app = await import("../../_app/immutable/entry/app.b.js"); kit.start(app, element, { node_ids: [${ids}] });
  });</script>`;
const check = (preloads: string[], ids?: string) => preloadsOf(page(preloads, ids), Object.keys(BUILD), (name) => BUILD[name]);

describe('scripts loaded in advance', () => {
  it('what the entry, the layout and the page use is needed, also through other files', () => {
    const all = ['entry/start.a.js', 'entry/app.b.js', 'nodes/0.c.js', 'nodes/7.d.js', 'chunks/kit.js', 'chunks/svelte.js', 'chunks/shell.js', 'chunks/table.js'];
    expect(check(all)).toEqual({ preloaded: all, unneeded: [] });
  });

  it('a script that the page loads only later, and the one of another page, are not needed', () => {
    expect(check(['chunks/table.js', 'chunks/later.js']).unneeded).toEqual(['chunks/later.js']);
    expect(check(['chunks/table.js', 'chunks/shell.js'], '0').unneeded).toEqual(['chunks/table.js']);
  });

  it('a page without such scripts gives an empty list, and a page that names a missing node is a mistake', () => {
    expect(check([])).toEqual({ preloaded: [], unneeded: [] });
    expect(() => check([], '0, 9')).toThrow('no script for the node 9');
  });
});
