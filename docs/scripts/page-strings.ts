import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { normalizePath, type Plugin } from 'vite';
import { strings } from '../src/docs/i18n/strings.ts';

// Keep all languages of a page together. Only literal keys exclusive to one +page
// can move out of the shell. Shared, computed and unrecognised keys stay available
// before any route loads (in particular the title and lead in ArticleIntro).
export function pageStrings(src: string): Plugin {
  const dictionary = normalizePath(resolve(src, 'docs/i18n/strings.ts'));
  const owners = new Map<string, string | null>();
  const pages = new Map<string, Record<string, unknown>>();
  const shared: Record<string, unknown> = {};
  return {
    name: 'page-strings',
    apply: 'build',
    enforce: 'post',
    buildStart() {
      for (const file of readdirSync(src, { recursive: true, encoding: 'utf8' })) {
        if (!/\.(svelte|ts)$/.test(file)) continue;
        const id = normalizePath(resolve(src, file));
        if (id === dictionary) continue;
        const owner = id.endsWith('+page.svelte') ? id : null;
        const text = readFileSync(id, 'utf8');
        for (const [, key] of text.matchAll(/['"`]([\w.-]+)['"`]/g)) {
          if (Object.hasOwn(strings, key)) owners.set(key, owners.has(key) && owners.get(key) !== owner ? null : owner);
        }
      }
      for (const [key, value] of Object.entries(strings)) {
        const owner = owners.get(key);
        if (!owner || /\.(lead|title)$/.test(key)) shared[key] = value;
        else {
          if (!pages.has(owner)) pages.set(owner, {});
          pages.get(owner)![key] = value;
        }
      }
    },
    transform(code, id, options) {
      if (options?.ssr) return;
      if (id === dictionary) return `export const strings = ${JSON.stringify(shared)};`;
      const local = pages.get(id);
      if (local) return `import { strings as pageStrings } from '#docs/i18n/strings';\nObject.assign(pageStrings, ${JSON.stringify(local)});\n${code}`;
    }
  };
}
