// The server render of a DatePicker and a DateRangePicker: nothing here has a document, a layout or an effect. The components are
// rendered in a process of their own (tests/helpers/renderOnServer.mjs), so the coverage of the browser build stays what it is.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');
const file = 'src/lib/DatePicker/DatePicker.svelte';
const range = 'src/lib/DatePicker/DateRangePicker.svelte';

function renderOnServer(cases: Array<{ file: string; props: Record<string, unknown> }>): string[] {
  const output = execFileSync(process.execPath, [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify(cases)], {
    cwd: root,
    encoding: 'utf8'
  });
  return JSON.parse(output) as string[];
}

describe('DatePicker on the server', () => {
  const [empty, open, stay] = renderOnServer([
    { file, props: { 'aria-label': 'Born' } },
    { file, props: { 'aria-label': 'Born', open: true, placeholder: 'When?' } },
    { file: range, props: { 'aria-label': 'Stay', open: true } }
  ]);

  it('the field is in the HTML, closed, with its placeholder; no panel is rendered, also when open', () => {
    expect(empty).toContain('role="combobox"');
    expect(empty).toContain('placeholder="Select date"');
    expect(empty).toContain('aria-haspopup="dialog"');
    expect(open).toContain('placeholder="When?"');
    expect(open).not.toContain('role="grid"');
    expect(open).not.toContain('role="dialog"');
  });

  it('R1: the range is a group with its two inputs, and no panel', () => {
    expect(stay).toContain('role="group"');
    expect(stay).toContain('aria-label="Start date"');
    expect(stay).toContain('aria-label="End date"');
    expect(stay).not.toContain('role="dialog"');
  });
});
