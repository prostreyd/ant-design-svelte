// The server render of the virtual list: no layout and no effect there. Rendered in a process of its own
// (tests/helpers/renderOnServer.mjs), so the coverage of the browser build stays what it is.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');
const file = 'tests/fixtures/VirtualListHarness.svelte';

function renderOnServer(cases: Array<{ file: string; props: Record<string, unknown> }>): string[] {
  const output = execFileSync(process.execPath, [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify(cases)], {
    cwd: root,
    encoding: 'utf8'
  });
  return JSON.parse(output) as string[];
}

describe('VirtualList on the server', () => {
  const [windowed] = renderOnServer([{ file, props: { count: 1000, height: 200 } }]);

  it('VL11: the first rows for the height are in the HTML, and the room of the others', () => {
    const rows = windowed.match(/class="cell/g) ?? [];
    expect(rows.length).toBeGreaterThanOrEqual(10);
    expect(rows.length).toBeLessThan(50);
    expect(windowed).toContain('>r0<');
    expect(windowed).not.toContain('>r500<');
    expect(windowed).toContain(`height: ${(1000 - rows.length) * 20}px`);
  });
});
