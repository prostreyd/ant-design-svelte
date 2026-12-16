#!/usr/bin/env node
// Builds what the playground page runs an example with (docs/src/docs/playground/): the runtime of Svelte and the library as
// browser modules, and the page of the frame the example runs in. The output goes to docs/static/playground/ (not in git), so
// the dev server and the site serve it next to the pages.
//
// The modules come from the same sources as the site: the library from ../src/lib, Svelte from node_modules, the compiler of
// the page from the same package. An edited example therefore runs what the page documents, released or not.
//
//   node scripts/build-playground.mjs
import { copyFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { build } from 'vite';
import { playgroundModules } from './playground-modules.mjs';

const docs = fileURLToPath(new URL('..', import.meta.url));
const lib = fileURLToPath(new URL('../../src/lib', import.meta.url));
const out = fileURLToPath(new URL('../static/playground', import.meta.url));

const modules = playgroundModules(lib);

rmSync(out, { recursive: true, force: true });

await build({
  configFile: false,
  root: docs,
  logLevel: 'warn',
  resolve: {
    alias: [
      // The library imports its own parts by relative paths; an example imports it by the package name.
      { find: /^svelte-ant-design$/, replacement: `${lib}/index.ts` }
    ],
    conditions: ['browser'],
    dedupe: ['svelte']
  },
  plugins: [
    svelte({
      configFile: false,
      // The styles of the library go with its components: the frame loads no other stylesheet than the tokens.
      compilerOptions: { css: 'injected', runes: true }
    })
  ],
  build: {
    outDir: out,
    emptyOutDir: true,
    target: 'es2022',
    minify: true,
    copyPublicDir: false,
    // The library and its icons are one module each on purpose: an example imports any part of them.
    chunkSizeWarningLimit: 1024,
    rollupOptions: {
      input: Object.fromEntries(Object.values(modules)),
      // Every entry keeps all its exports: the example, compiled in the browser, imports any of them.
      preserveEntrySignatures: 'strict',
      output: {
        format: 'es',
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js'
      }
    }
  }
});

copyFileSync(`${lib}/tokens.css`, `${out}/tokens.css`);

const importMap = { imports: Object.fromEntries(Object.entries(modules).map(([name, [file]]) => [name, `./${file}.js`])) };
writeFileSync(`${out}/importmap.json`, `${JSON.stringify(importMap, null, 2)}\n`);

// The frame: a page of its own, so that the styles and the errors of an edited example stay inside it. Addresses are relative to
// it, so the same files work under any base path of the site.
writeFileSync(
  `${out}/frame.html`,
  `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Example</title>
<script type="importmap">${JSON.stringify(importMap)}</script>
<link rel="stylesheet" href="./tokens.css">
<style>
  html { color-scheme: light; }
  html[data-theme='dark'] { color-scheme: dark; }
  body { margin: 0; background: var(--ads-color-bg-container); color: var(--ads-color-text); font-family: var(--ads-font-family, system-ui, sans-serif); font-size: 14px; }
  #app { box-sizing: border-box; min-height: 100vh; padding: 36px 20px 28px; display: flex; flex-wrap: wrap; align-items: center; align-content: flex-start; gap: 8px; }
  #app.col { flex-direction: column; align-items: stretch; }
</style>
</head>
<body>
<div id="app"></div>
<script type="module" src="./frame.js"></script>
</body>
</html>
`
);

// The script of the frame. The page sends the compiled modules of the example; the frame turns each into a module URL of its
// own, replaces the imports of the parts with them, mounts the example and reports what went wrong.
writeFileSync(
  `${out}/frame.js`,
  `import { mount, unmount } from 'svelte';

const app = document.getElementById('app');
let current = null;
let urls = [];

const report = (message) => parent.postMessage({ type: 'playground:error', message: String(message) }, location.origin);
addEventListener('error', (event) => report(event.error?.message ?? event.message));
addEventListener('unhandledrejection', (event) => report(event.reason?.message ?? event.reason));

addEventListener('message', async (event) => {
  if (event.origin !== location.origin || event.source !== parent) return;
  const data = event.data;
  if (data?.type === 'playground:theme') {
    document.documentElement.dataset.theme = data.theme;
    return;
  }
  if (data?.type !== 'playground:run') return;
  app.classList.toggle('col', !!data.column);
  // Parts first: the example imports them by their file name. A part imports no other part (none of the examples does).
  const made = [];
  const address = {};
  try {
    for (const [name, code] of Object.entries(data.parts)) {
      address[name] = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
      made.push(address[name]);
    }
    const replace = (code) => code.replace(/(['"])\\.\\/([\\w.-]+\\.svelte)\\1/g, (whole, quote, name) => (address[name] ? quote + address[name] + quote : whole));
    const entry = URL.createObjectURL(new Blob([replace(data.app)], { type: 'text/javascript' }));
    made.push(entry);
    const module = await import(entry);
    if (current) unmount(current);
    // The styles of the run before (STYLE_PREFIX in docs/src/docs/playground/compile-files.ts).
    for (const style of document.querySelectorAll('style[id^="example-"]')) style.remove();
    app.textContent = '';
    current = mount(module.default, { target: app });
    for (const url of urls) URL.revokeObjectURL(url);
    urls = made;
    parent.postMessage({ type: 'playground:ok', id: data.id }, location.origin);
  } catch (error) {
    for (const url of made) URL.revokeObjectURL(url);
    report(error?.message ?? error);
  }
});

// Ready once the page has loaded: an example mounted sooner would be laid out before the tokens apply.
if (document.readyState !== 'complete') await new Promise((resolve) => addEventListener('load', resolve, { once: true }));
parent.postMessage({ type: 'playground:ready' }, location.origin);
`
);

console.log(`Playground runtime: ${Object.keys(modules).length} modules in ${out}`);
