// Writes src/lib/internal/config/themeMap.ts: which tokens of tokens.css a theme of ConfigProvider sets, and from what
// (specs/config-provider.md, Q3, C9). Run it after a change of the light or dark block of tokens.css:
//   npm run generate:theme-map            (writes the table)
//   node scripts/generate-theme-map.mjs --check   (fails when the table is out of date)
// tests/configTheme.test.ts fails while the written table and tokens.css disagree.
//
// Colors: a token whose light value with the default seed is exactly a shade of the palette of that seed
// (`@ant-design/colors`) follows the shade; its dark value follows the shade of the light or the dark palette it is, or,
// when it was chosen by hand for contrast, the nearest shade or the middle of the two nearest. Sizes: a radius, a font size or a control height follows its seed in proportion.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { generate } from '@ant-design/colors';

const root = fileURLToPath(new URL('..', import.meta.url));
const OUT = `${root}src/lib/internal/config/themeMap.ts`;

/** The seeds of colors, their default value, and the tokens that are another meaning of the same color. */
const COLOR_SEEDS = {
  colorPrimary: {
    value: '#1677ff',
    tokens: /^--ads-(color-primary|button-primary-bg|color-focus-outline|switch-track-on|checkbox-(border-hover|checked-bg|indeterminate)|radio-(border-hover|checked-bg)|input-border-(hover|active)|select-option-selected|spin-|menu-(item-active|item-selected|submenu-selected|horizontal|dark-item-selected)|picker-(time-selected|range)|tree-node-selected|table-row-selected|notification-progress|icon-twotone-secondary)/
  },
  colorError: {
    value: '#ff4d4f',
    tokens: /^--ads-(color-danger|button-danger-bg|form-error|input-error|message-icon-error|notification-icon-error|menu-danger|menu-dark-danger|modal-confirm-icon-error|tag-error|badge-status-error)/
  },
  colorLink: { value: '#1677ff', tokens: /^--ads-color-link/ }
};

/** The seeds of sizes, their default in px, and the tokens that follow them. */
const SIZE_SEEDS = {
  borderRadius: { value: 6, tokens: /^--ads-([\w-]*-)?radius(-[\w]+)?$/, values: [2, 4, 6, 8] },
  fontSize: { value: 14, tokens: /^--ads-([\w-]*-)?font-size(-[\w]+)?$/, values: [12, 14, 16] },
  controlHeight: { value: 32, tokens: /^--ads-control-height(-\w+)?$/, values: [24, 32, 40] }
};

const css = readFileSync(`${root}src/lib/tokens.css`, 'utf8');
// The light block is the first one of `:root` (with the wrapper of a theme), the dark one the block of `data-theme='dark'`.
const lightStart = css.indexOf('[data-ads-theme],\n:root {');
const darkStart = css.indexOf("[data-ads-theme='dark'],");
if (lightStart === -1 || darkStart === -1) throw new Error('generate-theme-map: the light or the dark block of tokens.css was not found.');
const block = (start) => css.slice(start, css.indexOf('\n}', start));
const parse = (text) => Object.fromEntries([...text.matchAll(/(--ads-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].replace(/\s+/g, ' ').trim().toLowerCase()]));
const light = parse(block(lightStart));
const dark = parse(block(darkStart));

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const distance = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
const mix = (a, b) => `#${rgb(a).map((v, i) => Math.round((v + rgb(b)[i]) / 2).toString(16).padStart(2, '0')).join('')}`;

/** The shade a value is, as `L5` (light palette), `D2` (dark palette) or `L3+L4` (the middle of two), or null. */
function shadeOf(value, palettes, exactOnly = false) {
  const shades = [...palettes.L.map((c, i) => [`L${i}`, c]), ...palettes.D.map((c, i) => [`D${i}`, c])];
  const exact = shades.find(([, c]) => c === value);
  if (exact) return exact[0];
  if (!/^#[0-9a-f]{6}$/.test(value)) return null;
  if (exactOnly) {
    // The exact middle of two shades of the light palette is a shade too.
    for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) if (mix(palettes.L[i], palettes.L[j]) === value) return `L${i}+L${j}`;
    return null;
  }
  let best = null;
  for (let i = 0; i < shades.length; i++) {
    for (let j = i; j < shades.length; j++) {
      const candidate = i === j ? shades[i][1] : mix(shades[i][1], shades[j][1]);
      const d = distance(candidate, value);
      // `~` marks a shade that is near the value and not the value: a dark value chosen by hand.
      if (!best || d < best.d) best = { d, spec: i === j ? `${shades[i][0]}~` : `${shades[i][0]}+${shades[j][0]}` };
    }
  }
  // A value chosen by hand for contrast (the dark theme) follows the nearest shade, or the middle of two.
  return best ? best.spec : null;
}

/** The spec of one value: a shade, or a gradient of shades. */
function specOf(value, palettes, exactOnly) {
  const gradient = /^linear-gradient\((\d+deg), (#[0-9a-f]{6}), (#[0-9a-f]{6})\)$/.exec(value);
  if (gradient) {
    const a = shadeOf(gradient[2], palettes, exactOnly);
    const b = shadeOf(gradient[3], palettes, exactOnly);
    return a && b ? `gradient(${gradient[1]},${a},${b})` : null;
  }
  return shadeOf(value, palettes, exactOnly);
}

const colors = {};
for (const [seed, { value, tokens }] of Object.entries(COLOR_SEEDS)) {
  const palettes = {
    L: generate(value).map((c) => c.toLowerCase()),
    D: generate(value, { theme: 'dark', backgroundColor: '#141414' }).map((c) => c.toLowerCase())
  };
  const rows = [];
  for (const name of Object.keys(light).filter((token) => tokens.test(token))) {
    if (seed === 'colorPrimary' && name.startsWith('--ads-color-link')) continue;
    // In the light theme the token must be a shade exactly: else it is another color that only looks alike (white).
    const l = specOf(light[name], palettes, true);
    const d = dark[name] === undefined ? l : specOf(dark[name], palettes, false);
    if (l && d) rows.push([name, l, d]);
  }
  colors[seed] = rows;
}

const sizes = {};
for (const [seed, { value, tokens, values }] of Object.entries(SIZE_SEEDS)) {
  sizes[seed] = Object.entries(light)
    .filter(([name, v]) => tokens.test(name) && /^\d+px$/.test(v) && values.includes(parseInt(v, 10)))
    .map(([name, v]) => [name, parseInt(v, 10) / value]);
}

const quote = (row) => `[${row.map((cell) => (typeof cell === 'number' ? String(Math.round(cell * 10000) / 10000) : `'${cell}'`)).join(', ')}]`;
const out = `// Written by scripts/generate-theme-map.mjs from tokens.css; do not edit by hand (npm run generate:theme-map).
// Which tokens a theme of ConfigProvider sets, and from what (specs/config-provider.md, Q3, C9).

/**
 * A shade of the palette of a seed: \`L5\` is the sixth shade of the light palette, \`D2\` the third of the dark one,
 * \`L3+L4\` the middle of two shades, \`D0~\` the shade nearest to a value chosen by hand, \`gradient(90deg,L3,L5)\` a gradient of two.
 */
export type ShadeSpec = string;

/** For each seed of color: the token, its shade in the light theme, its shade in the dark theme. */
export const COLOR_MAP: Readonly<Record<'colorPrimary' | 'colorError' | 'colorLink', ReadonlyArray<readonly [string, ShadeSpec, ShadeSpec]>>> = {
${Object.entries(colors)
  .map(([seed, rows]) => `  ${seed}: [\n${rows.map((row) => `    ${quote(row)}`).join(',\n')}\n  ]`)
  .join(',\n')}
};

/** For each seed of size: the token and its value as a share of the seed. */
export const SIZE_MAP: Readonly<Record<'borderRadius' | 'fontSize' | 'controlHeight', ReadonlyArray<readonly [string, number]>>> = {
${Object.entries(sizes)
  .map(([seed, rows]) => `  ${seed}: [\n${rows.map((row) => `    ${quote(row)}`).join(',\n')}\n  ]`)
  .join(',\n')}
};
`;
if (process.argv.includes('--check')) {
  // tests/configTheme.test.ts: the written table must be the one tokens.css gives now.
  if (readFileSync(OUT, 'utf8') !== out) {
    console.error('themeMap.ts is out of date: run `npm run generate:theme-map`.');
    process.exit(1);
  }
  console.log('themeMap.ts is up to date.');
} else {
  writeFileSync(OUT, out);
  console.log(`themeMap: ${Object.values(colors).flat().length} colors, ${Object.values(sizes).flat().length} sizes`);
}
