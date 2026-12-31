// SvelteKit includes CSS from dynamic article imports in the shared layout.
// Keep the static import tree for the current page and its prerendered demos.
import { readFileSync, writeFileSync } from 'node:fs';
import { hash } from 'node:crypto';
import { JSDOM } from 'jsdom';
import { allPages, localize } from '../src/docs/pages.ts';

const build = new URL('../build/', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('../.svelte-kit/output/client/.vite/manifest.json', import.meta.url), 'utf8'));
const modules = new Map(Object.entries(manifest).map(([id, entry]) => [entry.file, id]));

function pageStyles(links, path) {
  const css = new Set();
  const seen = new Set();
  function visit(id) {
    if (seen.has(id)) return;
    seen.add(id);
    const entry = manifest[id];
    if (!entry) throw new Error(`Missing client module for ${path}: ${id}`);
    for (const file of entry.css ?? []) css.add(new URL(file, build).href);
    for (const next of entry.imports ?? []) visit(next);
  }
  for (const link of links) {
    if (link.relList.contains('modulepreload') && link.href.startsWith(build.href)) {
      visit(modules.get(link.href.slice(build.href.length)));
    }
  }
  const slug = path.match(/^\/components\/([^/]+)\/$/)?.[1];
  if (slug) {
    visit(`src/routes/[[lang=lang]]${path}+page.svelte`);
    for (const id of Object.keys(manifest)) {
      if (id.startsWith(`src/docs/examples/${slug}/`) && id.endsWith('.svelte')) visit(id);
    }
    if (slug === 'icon') visit('src/docs/components/IconGrid.svelte');
  }
  if (!css.size) throw new Error(`No styles found for ${path}`);
  return css;
}

function trimPage(index, path) {
  const html = readFileSync(index, 'utf8');
  // Parse the head only. Remove links by source offsets so Svelte's hydration
  // comments, inline scripts and the complete body stay byte-for-byte intact.
  const end = html.indexOf('</head>');
  if (end < 0) throw new Error(`Missing head in ${index}`);
  const dom = new JSDOM(html.slice(0, end), { url: index.href, includeNodeLocations: true });
  try {
    const links = [...dom.window.document.head.querySelectorAll('link[href]')];
    const needed = pageStyles(links, path);
    const kept = [];
    let result = '';
    let cursor = 0;
    for (const link of links) {
      if (!link.relList.contains('stylesheet') || !link.href.startsWith(build.href)) continue;
      if (needed.delete(link.href)) kept.push(link.href);
      else {
        const { startOffset, endOffset } = dom.nodeLocation(link);
        result += html.slice(cursor, startOffset);
        cursor = endOffset;
      }
    }
    if (!kept.length) throw new Error(`Missing stylesheet links in ${index}`);
    result += html.slice(cursor, end);
    // Deferred modules already have visible HTML. Bundle their missing styles once.
    if (needed.size) {
      const previews = [...needed].map(href => readFileSync(new URL(href), 'utf8')).join('\n');
      const name = `previews.${hash('sha256', previews).slice(0, 12)}.css`;
      const source = links.find(link => link.href === kept[0]);
      const href = source.getAttribute('href');
      const asset = new URL(name, source.href);
      writeFileSync(asset, previews);
      kept.push(asset.href);
      result += `<link href="${href.slice(0, href.lastIndexOf('/') + 1)}${name}" rel="stylesheet">`;
    }
    writeFileSync(index, result + html.slice(end));
    return kept;
  } finally {
    dom.window.close();
  }
}

export function trimPageStyles() {
  const pages = new Map();
  for (const { path } of allPages) {
    for (const lang of ['en', 'ru', 'zh']) {
      const route = localize(path, lang);
      pages.set(route, trimPage(new URL(`.${route}index.html`, build), path));
    }
  }
  // Search can open an article from any page. Only omit styles present on every one.
  const shared = new Set(pages.get('/'));
  for (const files of pages.values()) {
    for (const file of shared) if (!files.includes(file)) shared.delete(file);
  }
  return route => pages.get(route).filter(file => !shared.has(file));
}
