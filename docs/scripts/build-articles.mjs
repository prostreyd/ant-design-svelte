import { hash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { articleParts, restoreTranslation } from '../src/docs/article-format.ts';
import { componentPages, localize } from '../src/docs/pages.ts';
import { trimPageStyles } from './page-styles.mjs';

const articleStyles = trimPageStyles();
const languages = ['en', 'ru', 'zh'];

// Keep the original markup, including hydration comments. Reference identical
// pieces of the first language instead of sending the examples three times.
function pack(lang, fragments, folder) {
  const html = fragments[lang];
  const base = articleParts(html);
  const indexes = new Map(base.map((part, i) => [part, i]));
  const translations = {};
  for (const other of languages) {
    if (other === lang) continue;
    let offset = 0;
    const translation = articleParts(fragments[other]).map((part, i) => {
      if (base[i + offset] === part) return offset;
      const index = indexes.get(part);
      if (index === undefined) return part;
      offset = index - i;
      return offset;
    });
    if (restoreTranslation(base, translation) !== fragments[other]) throw new Error(`Invalid translation: ${lang} to ${other}`);
    translations[other] = translation;
  }
  // A cached translation must only be applied to the matching HTML, even across deploys.
  const revision = hash('sha256', html);
  writeFileSync(new URL('article.bin', folder), gzipSync(lang + '\n' + revision + '\n' + html, { level: 9 }));
  writeFileSync(new URL('translations.bin', folder), gzipSync(JSON.stringify({ revision, translations }), { level: 9 }));
}

for (const { path } of componentPages) {
  if (path === '/components/') continue;
  const slug = path.split('/')[2];
  const fragments = {};
  for (const lang of languages) {
    const route = localize(path, lang);
    const folder = new URL(`../build${route}`, import.meta.url);
    const html = readFileSync(new URL('index.html', folder), 'utf8');
    const start = html.indexOf(`<div class="component-article" data-article="${slug}">`);
    const end = html.indexOf('<!--end-article-->', start);
    if (start < 0 || end <= start) throw new Error(`Missing static article in ${folder.pathname}`);
    const css = articleStyles(route)
      .map((href) => readFileSync(new URL(href), 'utf8')).join('\n');
    fragments[lang] = `<style data-article-styles>${css}</style>${html.slice(start, end)}</div>`;
  }
  for (const lang of languages) {
    pack(lang, fragments, new URL(`../build${localize(path, lang)}`, import.meta.url));
  }
}
