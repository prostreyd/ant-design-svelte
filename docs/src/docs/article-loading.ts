// The build splits the scripts at the same boundary the page uses for hydration.
const splitArticles = ['table', 'form', 'config-provider'];
export const heavyArticles = [...splitArticles, 'icon'];
export const firstBatchSize = 3;

export function deferPreview(article: string, position: number, slug: string) {
  if (!splitArticles.includes(article) || position <= firstBatchSize) return false;
  // These fields grow on mount. Delaying them moves the examples below them.
  if (article === 'form' && ['instance', 'dynamic'].includes(slug)) return false;
  return true;
}
