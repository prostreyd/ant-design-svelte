// Whether the site that is already built can be used by `npm run test:affected`.

/**
 * Was the site built under `base`? A build made by hand without `BASE_PATH` is newer than every source, yet the checks of the built site
 * run with the base path and would report every link of such a build. The home page names its own address in the canonical link; a page
 * without that link counts as built differently, so the site is built again.
 */
export function builtForBase(html, base) {
  const href = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
  return href !== undefined && new URL(href, 'http://localhost').pathname === `${base}/`;
}
