import { page } from '$app/state';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params, url, depends }) => {
  depends('docs:language');
  // A shallow visit keeps the original route. Only its own refresh reads the overlaid article's language.
  // Visiting any other route, including a preload, uses that route's parameters.
  const path = url.pathname;
  const lang = params.lang ?? 'en';
  if (!import.meta.env.SSR && page.shallow && page.url.pathname === path) return { lang: page.shallow.params?.lang ?? 'en' };
  return { lang };
};
