// Renders components to HTML the way a server does, in a process of its own: Vitest measures the coverage of the
// code its own process runs, and the server build of a component would be counted against the browser build of it.
//   node renderOnServer.mjs '[{"file": "src/lib/Select/Select.svelte", "props": {...}}, ...]'
// It starts a Vite server, which takes 2 to 3 seconds alone and more than the default 5 of a test on a busy machine: a test
// that calls it has a limit of its own (`}, 30_000)`).
import { fileURLToPath } from 'node:url';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('../..', import.meta.url));
const cases = JSON.parse(process.argv[2]);

// The pre-bundled dependencies live in the checkout itself (`tmp/` is ignored by git), not in Vite's default
// `node_modules/.vite`: a second working copy links `node_modules` to the first one, so that cache was shared, and
// the copies, whose `$lib` points to different folders, rebuilt it under each other's running processes
// (`ERR_OUTDATED_OPTIMIZED_DEP`, or a test past its time while it waited). The processes of one copy agree on the
// cache and share it safely. ADS_SSR_CACHE_DIR gives a run a cache of its own (a mutation run).
const cacheDir = process.env.ADS_SSR_CACHE_DIR ?? fileURLToPath(new URL('../../tmp/vite-ssr', import.meta.url));

const server = await createServer({
  root,
  cacheDir,
  configFile: false,
  appType: 'custom',
  logLevel: 'silent',
  server: { middlewareMode: true },
  // The validation library of the Form is named up front: a process that found it after the others had built the
  // pre-bundled dependencies would re-bundle the shared cache under them (`ERR_OUTDATED_OPTIMIZED_DEP`).
  ssr: { optimizeDeps: { include: ['@rc-component/async-validator'] } },
  plugins: [svelte({ configFile: fileURLToPath(new URL('../../svelte.config.js', import.meta.url)) })],
  resolve: { alias: { $lib: fileURLToPath(new URL('../../src/lib', import.meta.url)) } }
});

try {
  // From the same Vite server as the components, so that both use one copy of Svelte.
  const { render } = await server.ssrLoadModule('svelte/server');
  const bodies = [];
  for (const { file, props } of cases) {
    const module = await server.ssrLoadModule(`/${file}`);
    bodies.push(render(module.default, { props }).body);
  }
  process.stdout.write(JSON.stringify(bodies));
} finally {
  await server.close();
}
