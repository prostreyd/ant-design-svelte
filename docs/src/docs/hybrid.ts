import type { Component } from 'svelte';
import type { SitePath } from './pages';

const articles = import.meta.glob<{ default: Component }>('../routes/*/components/*/+page.svelte');

export function hybridArticle(path: SitePath) {
  const slug = /^\/components\/([a-z0-9-]+)\/$/.exec(path)?.[1];
  return slug ?? null;
}

export function articleModule(slug: string) {
  return articles[`../routes/[[lang=lang]]/components/${slug}/+page.svelte`]();
}

/** The target is an empty, independent hydration root. Only use HTML from this site's build. */
export async function loadArticle(url: string, slug: string, target: HTMLElement, signal: AbortSignal) {
  const packed = import.meta.env.PROD && typeof DecompressionStream !== 'undefined';
  const response = await fetch(packed ? new URL('article.bin', url) : url, {
    signal, mode: 'same-origin', redirect: 'error', priority: 'high'
  });
  if (!response.ok || !response.body) throw new Error('Missing article');
  const html = packed
    ? await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text()
    : await response.text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const body = doc.querySelector(`[data-article="${slug}"]`);
  if (!body || body.querySelector('script')) throw new Error('Invalid article');
  if (!body.querySelector('code[data-source]')) throw new Error('Missing example sources');
  signal.throwIfAborted();
  const styles = doc.querySelector('style[data-article-styles]');
  target.replaceChildren(...body.childNodes);
  if (styles) target.prepend(styles);
  return styles;
}
