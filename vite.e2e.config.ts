import { realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig, searchForWorkspaceRoot } from 'vite';

// The package of the font of the stands, where it really lies (e2e/fixtures/font.ts).
const standFont = dirname(realpathSync(createRequire(import.meta.url).resolve('@fontsource/roboto/latin-400.css')));

// Dedicated Vite app for Playwright. It serves e2e/fixtures and imports the real
// library source through `$lib`, so e2e tests exercise the shipped components.
export default defineConfig({
  root: 'e2e/fixtures',
  plugins: [svelte({ configFile: fileURLToPath(new URL('./svelte.config.js', import.meta.url)) })],
  resolve: {
    alias: {
      $lib: fileURLToPath(new URL('./src/lib', import.meta.url))
    }
  },
  server: {
    // E2E_PORT lets a second run (another folder, another chat) have its own server.
    port: Number(process.env.E2E_PORT ?? 4174),
    strictPort: true,
    // In a second working copy `node_modules` is a link to the main folder, outside this root: without this the server
    // refuses the font files of the stands.
    fs: { allow: [searchForWorkspaceRoot(process.cwd()), standFont] }
  }
});
