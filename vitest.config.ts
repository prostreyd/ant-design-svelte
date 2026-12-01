import { fileURLToPath } from 'node:url';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [svelte({ configFile: fileURLToPath(new URL('./svelte.config.js', import.meta.url)) })],
  resolve: {
    alias: [
      { find: '$lib', replacement: fileURLToPath(new URL('./src/lib', import.meta.url)) },
      // The examples of the documentation site import the library by its package name.
      { find: /^svelte-ant-design\/icons$/, replacement: fileURLToPath(new URL('./src/lib/Icon/icons/index.ts', import.meta.url)) },
      { find: /^svelte-ant-design\/icons\/(.+)$/, replacement: fileURLToPath(new URL('./src/lib/Icon/icons/$1.svelte', import.meta.url)) },
      { find: /^svelte-ant-design\/locales\/(.+)$/, replacement: fileURLToPath(new URL('./src/lib/DatePicker/locales/$1.ts', import.meta.url)) },
      { find: /^svelte-ant-design$/, replacement: fileURLToPath(new URL('./src/lib/index.ts', import.meta.url)) }
    ],
    conditions: ['browser']
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.{test,spec}.{ts,js}'],
    globalSetup: ['./vitest-global-setup.ts'],
    setupFiles: ['./vitest-setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.{ts,svelte}'],
      exclude: ['src/lib/**/types.ts'],
      reporter: ['text', 'lcov'],
      thresholds: {
        lines: 90,
        branches: 100
      }
    }
  }
});
