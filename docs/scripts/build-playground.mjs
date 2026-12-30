#!/usr/bin/env node
// Builds what the playground page runs an example with (docs/src/docs/playground/): the runtime of Svelte and the library as
// browser modules, and the page of the frame the example runs in. The output goes to docs/static/playground/ (not in git), so
// the dev server and the site serve it next to the pages.
//
// The modules come from the same sources as the site: the library from ../src/lib, Svelte from node_modules, the compiler of
// the page from the same package. An edited example therefore runs what the page documents, released or not.
//
//   node scripts/build-playground.mjs
import { copyFileSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { build } from 'vite';
import { playgroundModules, SVELTE_MODULES } from './playground-modules.mjs';

const docs = fileURLToPath(new URL('..', import.meta.url));
const lib = fileURLToPath(new URL('../../src/lib', import.meta.url));
const out = fileURLToPath(new URL('../static/playground', import.meta.url));

const modules = playgroundModules(lib);
// Compile the unedited starters once with the same library and Svelte runtime as edited projects.
const starterDir = `${docs}/src/docs/playground/starters`;
const starters = Object.fromEntries(readdirSync(starterDir, { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(({ name }) => [`starter-${name}`, `${starterDir}/${name}/App.svelte`]));

rmSync(out, { recursive: true, force: true });

// Keep the full module entries out of the starter build so unused exports can be
// removed. Both builds share the frame's Svelte instance through its import map.
await bundle(Object.fromEntries(Object.values(modules)), []);
await bundle(starters, SVELTE_MODULES);

function bundle(input, external) {
  return build({
    configFile: false,
    root: docs,
    logLevel: 'warn',
    resolve: {
      alias: [
        { find: /^svelte-ant-design\/icons$/, replacement: `${lib}/Icon/icons/index.ts` },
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
      emptyOutDir: false,
      target: 'es2022',
      minify: true,
      copyPublicDir: false,
      // The library and its icons are one module each on purpose: an example imports any part of them.
      chunkSizeWarningLimit: 1024,
      rollupOptions: {
        input,
        external,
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
}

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
<style>${readFileSync(`${lib}/tokens.css`, 'utf8')}</style>
<style>
  html { color-scheme: light; }
  html[data-theme='dark'] { color-scheme: dark; }
  body { margin: 0; background: transparent; color: var(--ads-color-text); font-family: var(--ads-font-family, system-ui, sans-serif); font-size: 14px; }
  #app { box-sizing: border-box; min-height: 100vh; padding: 36px 20px 28px; display: flex; flex-wrap: wrap; align-items: center; align-content: flex-start; gap: 8px; }
  #app.col { flex-direction: column; align-items: stretch; }
</style>
</head>
<body>
<main id="app"></main>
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

let sequence = 0;
const send = (type, message = '') => parent.postMessage({ type, message, id: sequence }, location.origin);
const report = (message) => send('playground:error', String(message));
for (const method of ['log', 'info', 'warn', 'error']) {
  const original = console[method];
  console[method] = (...args) => {
    original.apply(console, args);
    const text = args.map(value => {
      try { return typeof value === 'object' ? JSON.stringify(value) : String(value); }
      catch { return '[…]'; }
    }).join(' ');
    send('playground:log', text.slice(0, 4000));
  };
}
addEventListener('error', (event) => report(event.error?.message ?? event.message));
addEventListener('unhandledrejection', (event) => report(event.reason?.message ?? event.reason));

async function receive(data) {
  if (data?.type === 'playground:theme') {
    document.documentElement.dataset.theme = data.theme;
    document.documentElement.dir = data.rtl ? 'rtl' : 'ltr';
    return;
  }
  if (data?.type !== 'playground:run') return;
  sequence = data.id;
  app.classList.toggle('col', !!data.column);
  const made = [];
  const address = new Map();
  const pending = new Set();
  // Allocate a URL only once per imported module, including imports between user-created files.
  function link(name, source) {
    if (address.has(name)) return address.get(name);
    if (pending.has(name)) throw new Error('Circular import: ' + name);
    pending.add(name);
    const code = source.replace(/(\\bfrom\\s*|\\bimport\\s*(?:\\(\\s*)?)(['"])\\.\\/([\\w.-]+\\.svelte)\\2/g, (match, prefix, quote, file) => {
      if (!Object.hasOwn(data.parts, file)) throw new Error('Missing file: ' + file);
      return prefix + quote + link(file, data.parts[file]) + quote;
    });
    const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    address.set(name, url);
    pending.delete(name);
    made.push(url);
    return url;
  }
  try {
    const starter = 'starter-' + data.starter;
    const module = await import(${JSON.stringify(Object.keys(starters))}.includes(starter)
      ? './' + starter + '.js' : link('App.svelte', data.app));
    if (data.id !== sequence) {
      for (const url of made) URL.revokeObjectURL(url);
      return;
    }
    if (current) unmount(current);
    // The styles of the run before (STYLE_PREFIX in docs/src/docs/playground/compile-files.ts).
    for (const style of document.querySelectorAll('style[id^="example-"]')) style.remove();
    app.textContent = '';
    current = mount(module.default, { target: app });
    for (const url of urls) URL.revokeObjectURL(url);
    urls = made;
    send('playground:ok');
  } catch (error) {
    for (const url of made) URL.revokeObjectURL(url);
    if (data.id === sequence) report(error?.message ?? error);
  }
}

// Ready once the page has loaded: an example mounted sooner would be laid out before the tokens apply.
if (document.readyState !== 'complete') await new Promise((resolve) => addEventListener('load', resolve, { once: true }));
if (parent === window) {
  // Standalone runtime smoke tests post examples directly to this document.
  addEventListener('message', event => {
    if (event.source === window && event.origin === location.origin) receive(event.data);
  });
} else {
  // The sandbox has an opaque origin. Keep all source code on a channel tied to this document.
  const channel = new MessageChannel();
  channel.port1.onmessage = event => receive(event.data);
  parent.postMessage({ type: 'playground:ready' }, location.origin, [channel.port2]);
}
`
);

console.log(`Playground runtime: ${Object.keys(modules).length} modules in ${out}`);
