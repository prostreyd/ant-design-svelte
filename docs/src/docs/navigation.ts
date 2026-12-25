import { createContext, getAllContexts, setContext } from 'svelte';
import { page } from '$app/state';
import { logicalPath, type SitePath } from './pages';

/** Catalogue navigation updates the visible URL while keeping the current layout. */
export function currentPath(): SitePath {
  return logicalPath(page.shallow?.route?.id ?? page.route.id);
}

/** The address in sight: an article opened over a page has its own, and the router still calls the page below `from`. */
export function currentUrl(): Pick<URL, 'href' | 'pathname'> {
  return page.shallow?.url ?? page.url;
}

/** One delayed destination for the progress bar and the article spinner. */
export const [getLoadingPath, setLoadingPath] = createContext<{
  current: () => SitePath | null;
  article: (path: SitePath | null) => void;
}>();

/** The scroll position that waits for an article which Back or Forward brings again. */
export const [getArticlePosition, setArticlePosition] = createContext<{
  wait: (article: object) => void;
  take: (article: object) => number | null;
  leave: (article: object) => void;
}>();

/** Independent article roots inherit the shell's contexts, including its ownership of SEO tags. */
export const articleContext = Symbol('component article');

export function createArticleContext() {
  setContext(articleContext, true);
  return getAllContexts();
}
