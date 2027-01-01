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

interface TranslationFile {
  revision: string;
  translations: Partial<Record<Lang, Translation>>;
}

export const packedArticles = import.meta.env.PROD && typeof DecompressionStream !== 'undefined';

// Client only. After a menu choice, anticipate another switch in this tab.
let multilingual = false;
export function anticipateLanguageSwitch() {
  multilingual = true;
}

async function unpack(response: Response) {
  if (!response.ok || !response.body) throw new Error('Missing article');
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text();
}

/** Only the requested language is required. Live examples can translate themselves. */
export async function loadArticle(url: string, slug: string, target: HTMLElement, signal: AbortSignal) {
  const show = (html: string) => showArticle(html, slug, target, signal);
  if (!packedArticles) {
    const response = await fetch(url, { signal, mode: 'same-origin', redirect: 'error', priority: 'high' });
    if (!response.ok) throw new Error('Missing article');
    const html = await response.text();
    return { render: () => show(html), complete: Promise.resolve() };
  }

  const options = { signal, mode: 'same-origin', redirect: 'error' } as const;
  const article = fetch(new URL('article.bin', url), { ...options, priority: 'high' }).then(unpack);
  let extra: TranslationFile | undefined;
  // The translations would share the connection with the article and delay it, so they wait until it is here.
  // When switching languages, overlap both round trips from the start.
  if (!multilingual) await article;
  const complete = fetch(new URL('translations.bin', url), { ...options, priority: 'low' })
    .then(unpack)
    .then(text => { extra = JSON.parse(text); })
    .catch(() => { /* Optional. The page module handles a missing or cancelled translation. */ });
  const text = await article;
  const separator = text.indexOf('\n');
  const end = text.indexOf('\n', separator + 1);
  if (separator < 0 || end < 0) throw new Error('Invalid article');
  const current = text.slice(0, separator);
  const revision = text.slice(separator + 1, end);
  const html = text.slice(end + 1);
  function render(lang: Lang) {
    if (lang === current) return show(html);
    const translation = extra?.revision === revision && extra.translations?.[lang];
    if (translation) return show(restoreTranslation(articleParts(html), translation));
    // Leave an empty mount point if the live page wins the race with the translation.
    target.replaceChildren();
    return null;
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
