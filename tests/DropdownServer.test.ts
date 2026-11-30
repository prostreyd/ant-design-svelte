// The server render of a Dropdown (specs/dropdown.md): the trigger and nothing else. The components are rendered in a
// process of their own (tests/helpers/renderOnServer.mjs), so the coverage of the browser build stays what it is.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');
const harness = 'tests/fixtures/DropdownHarness.svelte';

function renderOnServer(cases: Array<{ file: string; props: Record<string, unknown> }>): string[] {
  const output = execFileSync(process.execPath, [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify(cases)], {
    cwd: root,
    encoding: 'utf8'
  });
  return JSON.parse(output) as string[];
}

describe('Dropdown on the server', () => {
  const [closed, open, snippet] = renderOnServer([
    { file: harness, props: {} },
    { file: harness, props: { initial: true } },
    { file: harness, props: { initial: true, form: 'snippet' } }
  ]);

  it('the wrapper and the trigger are in the HTML', () => {
    expect(closed).toContain('ads-dropdown-trigger');
    expect(closed).toContain('data-testid="trigger"');
  });

  it('no panel and no menu, also for an open Dropdown and a written menu', () => {
    for (const html of [closed, open, snippet]) {
      expect(html).not.toContain('role="menu"');
      expect(html).not.toContain('ads-popup');
      expect(html).not.toContain('Alpha');
      expect(html).not.toContain('aria-haspopup');
    }
  });
});
