// The server render of the Pagination: no document and no window. The component is rendered in a process of its own
// (tests/helpers/renderOnServer.mjs), so the coverage of the browser build stays what it is.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');
const file = 'src/lib/Pagination/Pagination.svelte';

const scenes: Record<string, Record<string, unknown>> = {
  plain: { total: 50 },
  folded: { total: 500, current: 10, showQuickJumper: true },
  simple: { total: 50, current: 2, simple: true },
  responsive: { total: 50, responsive: true },
  hidden: { total: 5, hideOnSinglePage: true }
};

function renderOnServer(cases: Array<{ file: string; props: Record<string, unknown> }>): string[] {
  const output = execFileSync(process.execPath, [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify(cases)], {
    cwd: root,
    encoding: 'utf8'
  });
  return JSON.parse(output) as string[];
}

describe('Pagination on the server', () => {
  const names = Object.keys(scenes);
  const html = renderOnServer(names.map((name) => ({ file, props: scenes[name] })));
  const of = (name: string) => html[names.indexOf(name)];

  it('renders the landmark, the pages and the current one', () => {
    expect(of('plain')).toContain('aria-label="Pagination"');
    expect(of('plain')).toContain('aria-label="Page 5"');
    expect(of('plain')).toContain('aria-current="page"');
  });

  it('renders the folded list with the size changer and the quick jumper', () => {
    expect(of('folded')).toContain('aria-label="Next 5 Pages"');
    expect(of('folded')).toContain('aria-label="Page Size"');
    expect(of('folded')).toContain('ads-pagination-quick-jumper');
  });

  it('renders the field of the simple form with the page', () => {
    expect(of('simple')).toContain('value="2"');
  });

  it('keeps the default size where the window cannot be asked (R11)', () => {
    expect(of('responsive')).toContain('ads-pagination-medium');
  });

  it('renders nothing for a single page with hideOnSinglePage', () => {
    expect(of('hidden')).not.toContain('ads-pagination');
  });
});
