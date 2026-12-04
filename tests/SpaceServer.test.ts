// The server render of Space: nothing here has a document, a layout or an effect. The components are rendered in a process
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

describe('Space on the server', () => {
  const [row, block, withPicker] = renderOnServer([
    { file: 'tests/fixtures/SpaceHarness.svelte', props: { separator: '|', size: 'large' } },
    { file: 'tests/fixtures/CompactHarness.svelte', props: { size: 'large' } },
    { file: 'tests/fixtures/CompactPickerHarness.svelte', props: {} }
  ]);

  it('SP1, SP6: the row, its gap, its items and their separators are in the HTML', () => {
    expect(row).toContain('ads-space-horizontal');
    expect(row).toContain('var(--ads-space-gap-large)');
    expect(row.match(/ads-space-separator/g)).toHaveLength(2);
    expect(row.match(/ads-space-item/g)).toHaveLength(2);
  });

  it('C14: the controls of a block are joined and sized in the HTML', () => {
    for (const name of ['ads-btn-compact', 'ads-input-compact', 'ads-select-compact', 'ads-space-addon-compact', 'ads-btn-large', 'ads-input-large']) {
      expect(block, name).toContain(name);
    }
  });

  it('C17: the server renders a row; the column of a narrow screen starts in the browser', () => {
    expect(withPicker).toContain('ads-space-compact-block');
    expect(withPicker).not.toContain('ads-space-compact-stacks');
  });
});
