// The logo of the site: four rounded tiles laid in an S along the diagonal, the last one red. Drawn for this
// project. Logo.svelte, static/favicon.svg and scripts/make-og-image.mjs are all drawn from this one description.

export const LOGO_VIEWBOX = '0 0 64 64';

/** The tiles are laid out on a grid, then the whole group is turned by this angle around the centre. */
export const LOGO_ROTATE = 'rotate(-45 32 32)';

/** The colour of a tile: a site token (`--logo-<tone>`). `red` is filled with a gradient from `red-1` to `red-2`. */
export type LogoTone = 'soft' | 'mid' | 'deep' | 'red';

export interface LogoTile {
  x: number;
  y: number;
  tone: LogoTone;
}

export const LOGO_TILE = { size: 13, radius: 3.5 } as const;

/** In the order the S is drawn: the pale tile at the bottom left, the red one at the top right. */
export const LOGO_TILES: readonly LogoTile[] = [
  { x: 9.5, y: 33.5, tone: 'soft' },
  { x: 25.5, y: 33.5, tone: 'mid' },
  { x: 25.5, y: 17.5, tone: 'deep' },
  { x: 41.5, y: 17.5, tone: 'red' }
];

/** The light colours, for the files that cannot follow the theme (the favicon and the link preview). */
export const LOGO_LIGHT = { soft: '#91caff', mid: '#4096ff', deep: '#0050d0', 'red-1': '#ff4d4f', 'red-2': '#cf1322' } as const;

/** The whole logo as a standalone SVG document in the light colours. */
export function logoSvg(attributes = ''): string {
  const tiles = LOGO_TILES.map(
    (tile) =>
      `<rect x="${tile.x}" y="${tile.y}" width="${LOGO_TILE.size}" height="${LOGO_TILE.size}" rx="${LOGO_TILE.radius}" fill="${tile.tone === 'red' ? 'url(#r)' : LOGO_LIGHT[tile.tone]}"/>`
  ).join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}"${attributes ? ` ${attributes}` : ''}>` +
    `<defs><linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${LOGO_LIGHT['red-1']}"/><stop offset="1" stop-color="${LOGO_LIGHT['red-2']}"/></linearGradient></defs>` +
    `<g transform="${LOGO_ROTATE}">${tiles}</g></svg>`
  );
}
