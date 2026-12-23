import { articleModule, hybridArticle } from '#docs/hybrid';
import { logicalPath } from '#docs/pages';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = async ({ route }) => {
  const slug = hybridArticle(logicalPath(route.id));
  if (!slug) return { article: null };
  const { default: component } = await articleModule(slug);
  return { article: { slug, component } };
};
