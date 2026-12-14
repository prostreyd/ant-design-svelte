// The modules an example of the playground may import, by the name it imports them with: the build of the playground makes one
// browser module of each (docs/scripts/build-playground.mjs), and a unit test checks that every example imports only these.
import { readdirSync } from 'node:fs';

/** The parts of Svelte the compiled code of an example or the code itself may import. */
export const SVELTE_MODULES = [
  'svelte',
  'svelte/internal/client',
  'svelte/internal/disclose-version',
  'svelte/internal/flags/legacy',
  'svelte/internal/flags/async',
  'svelte/animate',
  'svelte/attachments',
  'svelte/easing',
  'svelte/events',
  'svelte/motion',
  'svelte/reactivity',
  'svelte/reactivity/window',
  'svelte/store',
  'svelte/transition'
];

/**
 * Specifier -> [file name of the module in the output, without .js; its source]. `lib` is the folder of the library sources.
 * @param {string} lib
 * @returns {Record<string, [string, string]>}
 */
export function playgroundModules(lib) {
  const locales = readdirSync(`${lib}/DatePicker/locales`)
    .filter((file) => file.endsWith('.ts'))
    .map((file) => file.replace(/\.ts$/, ''));
  return Object.fromEntries([
    ...SVELTE_MODULES.map((name) => [name, [name.replace(/\//g, '-'), name]]),
    ['svelte-ant-design', ['svelte-ant-design', `${lib}/index.ts`]],
    ['svelte-ant-design/icons', ['svelte-ant-design-icons', `${lib}/Icon/icons/index.ts`]],
    ...locales.map((name) => [`svelte-ant-design/locales/${name}`, [`svelte-ant-design-locales-${name}`, `${lib}/DatePicker/locales/${name}.ts`]])
  ]);
}
