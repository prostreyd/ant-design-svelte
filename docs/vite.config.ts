import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { pageStrings } from './scripts/page-strings.ts';
import { deferredExamples } from './src/docs/article-loading.ts';
import { allEntries } from './src/docs/pages.ts';

// The site imports the real library from ../src/lib, never a copy, so the examples show what ships.
const lib = fileURLToPath(new URL('../src/lib', import.meta.url));

/** Where the site is served from: '' locally, '/ant-design-svelte' on GitHub Pages (set by CI). */
const base = process.env.BASE_PATH ?? '';
/** Used for canonical URLs, hreflang links and the sitemap while prerendering. */
const origin = process.env.SITE_ORIGIN ?? 'https://prostreyd.github.io';

export default defineConfig({
  // The compiler worker loads the formatter as a separate chunk on the first request.
  worker: { format: 'es' },
  define: {
    __SITE_BASE__: JSON.stringify(base),
    __SITE_ORIGIN__: JSON.stringify(origin)
  },
  resolve: {
    alias: [
      { find: /^svelte-ant-design\/tokens\.css$/, replacement: `${lib}/tokens.css` },
      { find: /^svelte-ant-design\/icons$/, replacement: `${lib}/Icon/icons/index.ts` },
      { find: /^svelte-ant-design\/icons\/(.+)$/, replacement: `${lib}/Icon/icons/$1.svelte` },
      { find: /^svelte-ant-design\/locales\/(.+)$/, replacement: `${lib}/DatePicker/locales/$1.ts` },
      { find: /^svelte-ant-design$/, replacement: `${lib}/index.ts` }
    ],
    // One copy of Svelte for the site and for the library sources outside this folder.
    dedupe: ['svelte']
  },
  server: { fs: { allow: ['..'] } },
  plugins: [
    pageStrings(fileURLToPath(new URL('./src', import.meta.url))),
    {
      name: 'playground-modules',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const path = req.url?.split('?')[0];
          if (path?.startsWith(base + '/playground/') && /\.(js|css)$/.test(path)) res.setHeader('Access-Control-Allow-Origin', '*');
          next();
        });
      }
    },
    // The static document and the catalogue fragment both include escaped demo sources.
    // Keep the ordinary ?raw import as a lazy fallback for sidebar navigation. Playground
    // imports bypass this hook because they always need the original individual files.
    {
      name: 'article-example-source',
      enforce: 'pre',
      resolveId(id, importer, options) {
        if (options.ssr || !importer?.endsWith('-examples.ts')) return;
        // Keep the first screen and height-changing examples synchronous. The
        // other previews on these large pages can use their prerendered markup.
        const demo = /\/examples\/([\w-]+)\/(\d+)-([\w-]+)\.svelte$/.exec(id);
        if (demo && deferredExamples.includes(demo[1]) && Number(demo[2]) > 4 && !['instance', 'dynamic'].includes(demo[3])) {
          return `\0article-preview:${demo[1]}/${demo[2]}-${demo[3]}`;
        }
        const match = /\/examples\/([\w-]+)\/\d+-([\w-]+)\.svelte\?raw$/.exec(id);
        if (match) return `\0article-source:${match[1]}/${match[2]}:${id.split('/').pop()}`;
      },
      load(id) {
        if (id.startsWith('\0article-preview:')) {
          const file = `#docs/examples/${id.split(':')[1]}.svelte`;
          return `export default { load: () => import(${JSON.stringify(file)}) };`;
        }
        if (!id.startsWith('\0article-source:')) return;
        const [, key, file] = id.split(':');
        const fallback = `#docs/examples/${key.split('/')[0]}/${file}`;
        return `const text = document.querySelector('code[data-source="${key}"]')?.textContent;
          export default text ?? (await import(${JSON.stringify(fallback)})).default;`;
      }
    },
    sveltekit({
      compilerOptions: {
        // Runes mode for the site and the library sources; dependencies decide for themselves.
        runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
      },
      // Every page is prerendered; 404.html boots the client router for unknown URLs.
      adapter: adapter({ fallback: '404.html' }),
      paths: { base: base as '' | `/${string}`, origin },
      // '*' finds the English pages; the Russian and Chinese ones are listed explicitly so none is missed.
      prerender: { entries: ['*', ...allEntries()] }
    })
  ]
});
