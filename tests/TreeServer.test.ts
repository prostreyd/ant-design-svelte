// The server render of the trees: nothing here has a document, a layout or an effect. The components are rendered in a process
// of their own (tests/helpers/renderOnServer.mjs), so the coverage of the browser build stays what it is.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');

function renderOnServer(cases: Array<{ file: string; props: Record<string, unknown> }>): string[] {
  const output = execFileSync(process.execPath, [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify(cases)], {
    cwd: root,
    encoding: 'utf8'
  });
  return JSON.parse(output) as string[];
}

const treeData = [{ key: 'a', title: 'alpha', children: [{ key: 'b', title: 'beta' }] }];
const many = Array.from({ length: 1000 }, (_, index) => ({ key: index, title: `node-${index}.` }));

describe('Tree on the server', () => {
  const [data, markup, long, files] = renderOnServer([
    { file: 'src/lib/Tree/Tree.svelte', props: { treeData, defaultExpandAll: true, checkable: true, checkedKeys: ['b'], 'aria-label': 'Greek' } },
    { file: 'tests/fixtures/TreeMarkupHarness.svelte', props: {} },
    { file: 'src/lib/Tree/Tree.svelte', props: { treeData: many, height: 200 } },
    { file: 'src/lib/Tree/DirectoryTree.svelte', props: { treeData, expandedKeys: ['a'] } }
  ]);

  it('the open nodes are in the HTML with their roles and states', () => {
    expect(data).toContain('role="tree"');
    expect(data).toContain('aria-label="Greek"');
    expect(data.match(/role="treeitem"/g)).toHaveLength(2);
    expect(data).toContain('beta');
    expect(data).toContain('aria-level="2"');
    expect(data).toContain('aria-checked="true"');
    expect(data).toContain('tabindex="0"');
  });

  it('M4: nodes written as markup are in the HTML, open and in their order', () => {
    expect(markup.match(/role="treeitem"/g)).toHaveLength(5);
    expect(markup).toContain('Alpha');
    expect(markup).toContain('z title');
    expect(markup.indexOf('>b<')).toBeLessThan(markup.indexOf('>c<'));
    expect(markup).toContain('aria-level="2"');
  });

  it('V1: a virtual tree renders the first rows only', () => {
    const rows = long.match(/role="treeitem"/g)!;
    expect(rows.length).toBeLessThan(50);
    expect(long).toContain('node-0.');
    expect(long).not.toContain('node-500.');
  });

  it('a DirectoryTree renders with its icons', () => {
    expect(files).toContain('ads-tree-directory');
    expect(files).toContain('<svg');
  });
});
