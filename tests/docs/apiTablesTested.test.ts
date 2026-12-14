// Every table of properties and of methods that a component page documents is read by the test of that page
// (tests/docs/<page>-page.test.ts), which holds it against the code: every property of the component and no other,
// the defaults of `$props()`. A new table that no test reads could drift from the component without anyone noticing.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { apiTableNames } from '../../scripts/three-views.mjs';

const root = join(__dirname, '..', '..');
const pages = import.meta.glob<Record<string, unknown>>('../../docs/src/docs/data/*.ts', { eager: true });

describe('the API tables of every page are held by its test', () => {
  const documented = Object.entries(pages)
    .map(([path, data]) => ({ page: path.replace(/^.*\/(.+)\.ts$/, '$1'), tables: apiTableNames(data) }))
    .filter(({ tables }) => tables.length);

  it('the pages document tables', () => {
    expect(documented.length).toBeGreaterThan(20);
  });

  for (const { page, tables } of documented) {
    it(`${page}: tests/docs/${page}-page.test.ts reads every table: ${tables.join(', ')}`, () => {
      const test = join(root, 'tests', 'docs', `${page}-page.test.ts`);
      expect(existsSync(test)).toBe(true);
      const source = readFileSync(test, 'utf8');
      expect(tables.filter((table) => !new RegExp(`\\b${table}\\b`).test(source))).toEqual([]);
    });
  }
});
