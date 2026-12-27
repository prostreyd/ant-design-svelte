// The server render of Alert, in a process of its own (tests/helpers/renderOnServer.mjs).
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');
const onServer = (file: string, props: Record<string, unknown>): string =>
  (JSON.parse(
    execFileSync(process.execPath, [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify([{ file, props }])], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe']
    })
  ) as string[])[0]!;

describe('Alert on the server', () => {
  it('A1: the texts, the icon, the role and the close button are in the page before any script', () => {
    const html = onServer('src/lib/Alert/Alert.svelte', { type: 'error', title: 'Upload failed', showIcon: true, closable: true });
    expect(html).toContain('role="alert"');
    expect(html).toContain('Error: ');
    expect(html).toContain('Upload failed');
    expect(html).toContain('<svg');
    expect(html).toContain('aria-label="Close"');
  }, 30_000);

  it('E5: a boundary draws its content; a failure there is not caught by default, as Svelte says', () => {
    const file = 'tests/fixtures/AlertBoundaryHarness.svelte';
    expect(onServer(file, { ok: true })).toContain('Report');
    expect(() => onServer(file, { ok: false })).toThrow(/Report failed|Command failed/);
    // Two processes, each of which starts a Vite server.
  }, 30_000);
});
