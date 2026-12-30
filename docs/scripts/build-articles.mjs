// Stream the selected HTML first. The two remaining translations follow in the
// same response so switching while examples load needs no extra round trip.
import { readFileSync, writeFileSync } from 'node:fs';
import { createGzip, constants } from 'node:zlib';
import { buffer } from 'node:stream/consumers';
import { articleParts, restoreTranslation } from '../src/docs/article-format.ts';
import { componentPages, localize } from '../src/docs/pages.ts';
import { trimPageStyles } from './page-styles.mjs';

const articleStyles = trimPageStyles();
const languages = ['en', 'ru', 'zh'];

// Keep the original markup, including hydration comments. Reference identical
// pieces of the first language instead of sending the examples three times.
async function pack(lang, fragments) {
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
  const gzip = createGzip({ level: 9 });
  const result = buffer(gzip);
  // NUL cannot occur in HTML. Flush the first record independently of the tail.
  gzip.write(lang + '\n' + html + '\0');
  gzip.flush(constants.Z_SYNC_FLUSH);
  gzip.end(JSON.stringify(translations));
  return result;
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
    writeFileSync(new URL(`../build${localize(path, lang)}article.bin`, import.meta.url), await pack(lang, fragments));
  }
}
