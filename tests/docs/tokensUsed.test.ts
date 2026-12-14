// Every token that a component page documents is read somewhere in the library: by `var(--name)`, by its name in a
// string (a token read from script, as the motion offset of Message), or by a name built in a template
// (`var(--ads-tag-${name}-${part})`). A documented token that nothing reads is a promise the library does not keep: a
// user sets it and nothing changes. The files that only define the tokens (tokens.css, tokens-accessible.css) do not
// count. A token may be read by another component (the divider of Space.Compact is drawn by Button): it still works.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(__dirname, '..', '..');

const walk = (path: string): string[] =>
  statSync(path).isDirectory() ? readdirSync(path).flatMap((name) => walk(join(path, name))) : [path];

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The ways a library reads a token, from its sources. */
export function readers(source: string) {
  const templates = [...source.matchAll(/--ads-[\w-]*\$\{[^}]*\}[\w${}-]*/g)].map(
    (match) => new RegExp(`^${match[0].split(/\$\{[^}]*\}/).map(escape).join('[\\w-]+')}$`)
  );
  return (name: string) =>
    new RegExp(`var\\(${escape(name)}[\\s,)]`).test(source) ||
    new RegExp(`['"\`]${escape(name)}['"\`]`).test(source) ||
    templates.some((pattern) => pattern.test(name));
}

describe('documented tokens: how a token counts as read', () => {
  const used = readers(
    [
      'color: var(--ads-a-bg);',
      'border: var(--ads-b-border, red);',
      "const MOTION = { offsetToken: '--ads-c-offset' };",
      'const token = (part) => `--_${part}: var(--ads-tag-${name}-${part})`;'
    ].join('\n')
  );

  it('by var(), with or without a fallback', () => {
    expect(used('--ads-a-bg')).toBe(true);
    expect(used('--ads-b-border')).toBe(true);
  });

  it('by its name in a string', () => {
    expect(used('--ads-c-offset')).toBe(true);
  });

  it('by a name built in a template', () => {
    expect(used('--ads-tag-red-solid-bg')).toBe(true);
  });

  it('not by a longer or a shorter name that starts the same', () => {
    expect(used('--ads-a')).toBe(false);
    expect(used('--ads-a-bg-hover')).toBe(false);
    expect(used('--ads-d-color')).toBe(false);
  });
});

const library = walk(join(root, 'src', 'lib'))
  .filter((path) => /\.(svelte|ts|js|css)$/.test(path) && !/[\\/]tokens[^\\/]*\.css$/.test(path))
  .map((path) => readFileSync(path, 'utf8'))
  .join('\n');
const isRead = readers(library);

type TokenRow = { name: string };
const pages = import.meta.glob<{ tokenRows?: TokenRow[] }>('../../docs/src/docs/data/*.ts', { eager: true });

describe('documented tokens: every one is read by the library', () => {
  const documented = Object.entries(pages).filter(([, data]) => Array.isArray(data.tokenRows) && data.tokenRows.length);

  it('the pages document tokens', () => {
    expect(documented.length).toBeGreaterThan(20);
  });

  for (const [path, data] of documented) {
    const page = path.replace(/^.*\/(.+)\.ts$/, '$1');
    it(`${page}: every documented token is read`, () => {
      expect((data.tokenRows ?? []).map((row) => row.name).filter((name) => !isRead(name))).toEqual([]);
    });
  }
});
