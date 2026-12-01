// The server render of a TimePicker and a TimeRangePicker: nothing here has a document, a layout or an effect. The components are
// rendered in a process of their own (tests/helpers/renderOnServer.mjs), so the coverage of the browser build stays what it is.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');
const file = 'src/lib/TimePicker/TimePicker.svelte';
const range = 'src/lib/TimePicker/TimeRangePicker.svelte';

function renderOnServer(cases: Array<{ file: string; props: Record<string, unknown> }>): string[] {
  const output = execFileSync(process.execPath, [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify(cases)], {
    cwd: root,
    encoding: 'utf8'
  });
  return JSON.parse(output) as string[];
}

describe('TimePicker on the server', () => {
  const [empty, open, shift] = renderOnServer([
    { file, props: { 'aria-label': 'Start' } },
    { file, props: { 'aria-label': 'Start', open: true, placeholder: 'When?', changeOnScroll: true } },
    { file: range, props: { 'aria-label': 'Shift', open: true } }
  ]);

  it('the field is in the HTML, closed, with its placeholder; no panel is rendered, also when open', () => {
    expect(empty).toContain('role="combobox"');
    expect(empty).toContain('placeholder="Select time"');
    expect(empty).toContain('aria-haspopup="dialog"');
    expect(open).toContain('placeholder="When?"');
    expect(open).not.toContain('role="listbox"');
    expect(open).not.toContain('role="dialog"');
  });

  it('the range is a group with its two inputs, and no panel', () => {
    expect(shift).toContain('role="group"');
    expect(shift).toContain('aria-label="Start time"');
    expect(shift).toContain('aria-label="End time"');
    expect(shift).not.toContain('role="dialog"');
  });
});
