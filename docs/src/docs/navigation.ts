import { createContext, getAllContexts, setContext } from 'svelte';
import { page } from '$app/state';
import { logicalPath, type SitePath } from './pages';

/** Catalogue navigation updates the visible URL while keeping the current layout. */
export function currentPath(): SitePath {
  return logicalPath(page.shallow?.route?.id ?? page.route.id);
}

/** One delayed destination for the progress bar and the article spinner. */
export const [getLoadingPath, setLoadingPath] = createContext<{
  current: () => SitePath | null;
  article: (path: SitePath | null) => void;
}>();

/** Independent article roots inherit the shell's contexts, including its ownership of SEO tags. */
export const articleContext = Symbol('component article');

export function createArticleContext() {
  setContext(articleContext, true);
  return getAllContexts();
}
