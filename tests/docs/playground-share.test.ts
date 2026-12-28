import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { readSnapshot, shareUrl } from '../../docs/src/docs/playground/share';

const location = new URL('https://example.org/docs/ru/playground/?example=button/types#old');
const sample = {
  files: {
    'App.svelte': '<script>import Part from "./a.part.svelte";</script><Part />',
    'a.part.svelte': '<p>Привет, 世界! 🌍 # % /</p>',
    'untitled.svelte': ''
  },
  active: 'a.part.svelte',
  column: true
};

const packed = (value: unknown) => '#share=v1.' + gzipSync(JSON.stringify(value)).toString('base64url');

describe('playground links', () => {
  it('preserves every source, the active file, the layout and the site path without carrying query parameters', async () => {
    const link = await shareUrl(location, sample);
    expect(link).toMatch(/^https:\/\/example\.org\/docs\/ru\/playground\/#share=v1\.[\w-]+$/);
    expect(await readSnapshot(new URL(link!).hash)).toEqual(sample);
    expect(location.hash).toBe('#old');
  });

  it('rejects invalid, truncated and unsupported links', async () => {
    const hash = packed(sample);
    for (const value of ['', '#share=v1.', '#share=v1.%', hash.slice(0, -3), hash.replace('v1.', 'v2.')]) {
      expect(await readSnapshot(value)).toBeNull();
    }
  });

  it('validates all member names and values before they can reach the editor or ZIP export', async () => {
    for (const value of [
      null, { ...sample, active: 'missing.svelte' }, { ...sample, column: 'true' },
      { ...sample, files: { 'a.part.svelte': 'no entry point' } },
      { ...sample, files: { ...sample.files, '../escape.svelte': 'no' } },
      { ...sample, files: { ...sample.files, ['a'.repeat(249) + '.svelte']: '' } },
      { ...sample, files: { ...sample.files, 'bad.svelte': false } }
    ]) {
      expect(await readSnapshot(packed(value))).toBeNull();
    }
  });

  it('bounds the compressed URL, the number of files and the expanded content independently', async () => {
    const large = { ...sample, files: { ...sample.files, 'App.svelte': 'a'.repeat(530000) } };
    const many = { ...sample, files: { ...sample.files, ...Object.fromEntries(Array.from({ length: 100 }, (_, i) => [i + '.svelte', ''])) } };
    for (const value of [large, many]) {
      expect(await shareUrl(location, value)).toBeNull();
      expect(await readSnapshot(packed(value))).toBeNull();
    }
    expect(await shareUrl(new URL('https://example.org/' + 'x'.repeat(16384)), sample)).toBeNull();
    expect(await readSnapshot('#share=v1.' + 'a'.repeat(16384))).toBeNull();
  });
});
