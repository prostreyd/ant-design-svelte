// The names of the public API keep one form (the pass over the API before 1.0, 2026-12-16): after 1.0 a name changes only
// in a major version, so a name of another form has to be caught before it is released.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const lib = join(__dirname, '..', 'src', 'lib');
const index = readFileSync(join(lib, 'index.ts'), 'utf8');

/** The members (`name?: type`) of the interfaces and of the object types of a source. */
function members(source: string): string[] {
  const found: string[] = [];
  const visit = (node: ts.Node): void => {
    if ((ts.isPropertySignature(node) || ts.isMethodSignature(node)) && node.name) found.push(node.name.getText());
    ts.forEachChild(node, visit);
  };
  visit(ts.createSourceFile('types.ts', source, ts.ScriptTarget.Latest, true));
  return found;
}

const folders = readdirSync(lib, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== 'internal')
  .map((entry) => entry.name);

/** The types files and the scripts of the components: a prop can be declared in either. */
const sources = folders.flatMap((folder) =>
  readdirSync(join(lib, folder))
    .filter((name) => name.endsWith('.svelte') || name === 'types.ts')
    .map((name) => {
      const text = readFileSync(join(lib, folder, name), 'utf8');
      return { file: `${folder}/${name}`, script: name.endsWith('.svelte') ? (/<script lang="ts"[^>]*>([\s\S]*?)<\/script>/.exec(text)?.[1] ?? '') : text };
    })
);

describe('the names of the public API', () => {
  // Functions that return the attributes of an element or decide about a row, not callbacks: React's names.
  const NOT_CALLBACKS = ['Table/types.ts: onCell', 'Table/types.ts: onFilter', 'Table/types.ts: onHeaderCell', 'Table/types.ts: onHeaderRow', 'Table/types.ts: onRow'];

  it('a callback is lower case, as the handlers of Svelte (`onclose`, not `onClose`)', () => {
    const camel = sources.flatMap(({ file, script }) => members(script).filter((name) => /^on[A-Z]/.test(name)).map((name) => `${file}: ${name}`));
    expect([...new Set(camel)].sort()).toEqual(NOT_CALLBACKS);
  });

  it('whether something is open is `open`; `visible` is the text of InputPassword', () => {
    const found = sources
      .filter(({ file }) => file.endsWith('types.ts'))
      .flatMap(({ file, script }) => members(script).filter((name) => name === 'visible').map(() => file));
    expect([...new Set(found)]).toEqual(['Input/types.ts']);
  });

  it('the names of the parts are `<Component>SemanticName`', () => {
    // A part of the path of a field is not a part of a component.
    expect([...index.matchAll(/^ {2}(\w+Part),?$/gm)].map((match) => match[1]).filter((name) => name !== 'FormNamePathPart')).toEqual([]);
    for (const name of ['ModalSemanticName', 'DrawerSemanticName', 'SpaceSemanticName']) expect(index).toMatch(new RegExp(`^ {2}${name},?$`, 'm'));
  });

  it('every component exports the type of its props', () => {
    // The hosts take the settings of their function; the parts of a table take the type of a column, or a few attributes.
    const OTHERWISE: Record<string, string | null> = {
      MessageHost: 'MessageConfig',
      NotificationHost: 'NotificationConfig',
      ModalHost: null,
      TableColumn: 'TableColumnType',
      TableColumnGroup: 'TableColumnGroupType',
      TableSummary: null,
      TableSummaryRow: null,
      TableSummaryCell: null
    };
    const components = [...index.matchAll(/export \{ default as (\w+) \}/g)].map((match) => match[1]!);
    expect(components.length).toBeGreaterThan(50);
    const types = new Set([...index.matchAll(/export type \{([^}]*)\}/g)].flatMap((match) => match[1]!.split(',').map((name) => name.trim())));
    const missing = components.filter((name) => {
      const type = name in OTHERWISE ? OTHERWISE[name] : `${name}Props`;
      return type !== null && !types.has(type!);
    });
    expect(missing).toEqual([]);
  });
});
