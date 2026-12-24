// The server render of the Table (specs/table.md, T34): the rows of the page and the header in the HTML, nothing measured.
// Rendered in a process of its own (tests/helpers/renderOnServer.mjs).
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

const dataSource = Array.from({ length: 25 }, (_, index) => ({ key: String(index), name: `name-${index}`, age: index }));
const columns = [
  { title: 'Name', dataIndex: 'name' },
  { title: 'Age', dataIndex: 'age', defaultSortOrder: 'descend' }
];

describe('Table on the server', () => {
  const [plain, markup, virtual, selected, separated, summary] = renderOnServer([
    { file: 'src/lib/Table/Table.svelte', props: { dataSource, columns, 'aria-label': 'People' } },
    { file: 'tests/fixtures/TableMarkupHarness.svelte', props: {} },
    { file: 'src/lib/Table/Table.svelte', props: { dataSource, columns, virtual: true, scroll: { y: 200 }, pagination: false } },
    { file: 'src/lib/Table/Table.svelte', props: { dataSource, columns, rowSelection: { defaultSelectedRowKeys: ['1'] } } },
    { file: 'tests/fixtures/TableRowIdsHarness.svelte', props: {} },
    { file: 'tests/fixtures/TableSummaryHarness.svelte', props: { scroll: { y: 300 } } }
  ]);

  it('the header and the ten rows of the first page are in the HTML', () => {
    expect(plain).toContain('<table');
    expect(plain).toContain('aria-label="People"');
    expect(plain.match(/<th/g)!.length).toBeGreaterThanOrEqual(2);
    expect(plain.match(/class="ads-table-row /g)).toHaveLength(10);
    expect(plain).toContain('name-0');
    expect(plain).not.toContain('name-10');
  });

  it('columns written as markup are in the HTML, with their group and the summary', () => {
    expect(markup).toContain('Details');
    expect(markup).toContain('colspan="2"');
    expect(markup).toContain('Ann');
    expect(markup).toContain('Total');
    expect(markup).toContain('70');
  });

  it('the rows of a fixed summary are in the HTML once, the top ones too, where they are written (T33)', () => {
    const host = document.createElement('div');
    host.innerHTML = summary;
    expect([...host.querySelectorAll('td')].map((cell) => cell.textContent!.trim())).toEqual(['Ann', 'First', 'Second', 'Both', 'Total', 'Balance']);
  });

  it('a virtual table draws the first rows only', () => {
    const count = virtual.match(/class="ads-table-row /g)!.length;
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(25);
  });

  it('a default selection is drawn checked', () => {
    expect(selected).toContain('ads-table-row-selected');
  });

  it('the ids of an open row and of rows with one key are written without a control character, and stay apart', () => {
    expect(separated).toContain('About Ann');
    // A NUL is not allowed in HTML: a parser reads U+FFFD in its place, and tools take the page for a binary file.
    expect(separated).not.toMatch(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/);
    const written = [...separated!.matchAll(/data-row-id="([^"]*)"/g)].map((match) => match[1]);
    const host = document.createElement('div');
    host.innerHTML = separated!;
    const read = [...host.querySelectorAll<HTMLElement>('tr[data-row-id]')].map((row) => row.dataset.rowId);
    expect(read).toEqual(written);
    expect(read).toHaveLength(4);
    expect(new Set(read).size).toBe(4);
  });
});
