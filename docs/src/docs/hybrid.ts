import type { Component } from 'svelte';
import type { SitePath } from './pages';
import { articleParts, restoreTranslation, type Translation } from './article-format';
import type { Lang } from './i18n';

const articles = import.meta.glob<{ default: Component }>('../routes/*/components/*/+page.svelte');

export function hybridArticle(path: SitePath) {
  const slug = /^\/components\/([a-z0-9-]+)\/$/.exec(path)?.[1];
  return slug ?? null;
}

export function articleModule(slug: string) {
  return articles[`../routes/[[lang=lang]]/components/${slug}/+page.svelte`]();
}

type Translations = Partial<Record<Lang, Translation>>;

export const packedArticles = import.meta.env.PROD && typeof DecompressionStream !== 'undefined' && typeof TextDecoderStream !== 'undefined';

/** The first record contains the current HTML. Only decode the other languages on demand. */
export async function loadArticle(url: string, slug: string, target: HTMLElement, signal: AbortSignal) {
  const response = await fetch(packedArticles ? new URL('article.bin', url) : url, {
    signal, mode: 'same-origin', redirect: 'error', priority: 'high'
  });
  if (!response.ok || !response.body) throw new Error('Missing article');
  const show = (html: string) => showArticle(html, slug, target, signal);
  if (!packedArticles) {
    const html = await response.text();
    return { render: () => show(html), complete: Promise.resolve() };
  }

  const reader = response.body.pipeThrough(new DecompressionStream('gzip')).pipeThrough(new TextDecoderStream()).getReader();
  let first = '';
  let rest = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) throw new Error('Incomplete article');
    const end = value.indexOf('\0');
    if (end >= 0) {
      first += value.slice(0, end);
      rest = value.slice(end + 1);
      break;
    }
    first += value;
  }
  const separator = first.indexOf('\n');
  const current = first.slice(0, separator);
  const html = first.slice(separator + 1);
  let translations: Translations | undefined;
  async function finish() {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return;
      rest += value;
    }
  }
  let loaded = false;
  const complete = finish().then(() => { loaded = true; });
  function render(lang: Lang) {
    if (lang === current) return show(html);
    if (!loaded) return null;
    translations ??= JSON.parse(rest) as Translations;
    const translation = translations[lang];
    if (!translation) throw new Error('Missing translation');
    return show(restoreTranslation(articleParts(html), translation));
  }
  return { render, complete };
}

/** The target is an empty, independent hydration root. Only use HTML from this site's build. */
function showArticle(html: string, slug: string, target: HTMLElement, signal: AbortSignal) {
  signal.throwIfAborted();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const body = doc.querySelector(`[data-article="${slug}"]`);
  if (!body || body.querySelector('script')) throw new Error('Invalid article');
  if (!body.querySelector('code[data-source]')) throw new Error('Missing example sources');
  const styles = doc.querySelector('style[data-article-styles]');
  target.replaceChildren(...body.childNodes);
  return styles?.textContent ?? '';
}
