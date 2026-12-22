// GitHub Pages serves the full HTML for direct visits. Catalogue navigation only needs the article.
// Store gzip bytes separately so this also works on static hosts without HTTP compression.
import { readFileSync, writeFileSync } from 'node:fs';
import { componentPages } from '../src/docs/pages.ts';
import { gzipSync } from 'node:zlib';

const styles = (html, folder) => [...html.matchAll(/<link href="([^"]+)" rel="stylesheet"/g)]
  .map((match) => new URL(match[1], folder).href);

for (const lang of ['', 'ru/', 'zh/']) {
  const catalogue = new URL(`../build/${lang}components/`, import.meta.url);
  const shared = new Set(styles(readFileSync(new URL('index.html', catalogue), 'utf8'), catalogue));
  for (const { path } of componentPages) {
    if (path === '/components/') continue;
    const slug = path.split('/')[2];
    const folder = new URL(`../build/${lang}components/${slug}/`, import.meta.url);
    const html = readFileSync(new URL('index.html', folder), 'utf8');
    const start = html.indexOf(`<div class="component-article" data-article="${slug}">`);
    const end = html.indexOf('<!--end-article-->', start);
    if (start < 0 || end <= start) throw new Error(`Missing static article in ${folder.pathname}`);
    // The examples can paint before their JS modules and associated stylesheets arrive.
    const css = styles(html, folder).filter((href) => !shared.has(href))
      .map((href) => readFileSync(new URL(href), 'utf8')).join('\n');
    const fragment = `<style data-article-styles>${css}</style>${html.slice(start, end)}</div>`;
    writeFileSync(new URL('article.bin', folder), gzipSync(fragment));
  }
}
