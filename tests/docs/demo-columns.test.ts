// The demos of a component page: two columns that go down on their own (docs/src/docs/demo-columns.ts).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GAP, placeDemos } from '../../docs/src/docs/demo-columns';

const demo = (height: number, wide = false) => ({ height, wide });

describe('placeDemos', () => {
  it('puts odd demos on the left and even ones on the right, whatever their heights', () => {
    const { slots } = placeDemos([demo(500), demo(100), demo(100), demo(100), demo(100)]);
    expect(slots.map((slot) => slot.column)).toEqual(['left', 'right', 'left', 'right', 'left']);
  });

  it('starts a demo one gap below the one before it in its own column, not below the taller one of a row', () => {
    const { slots } = placeDemos([demo(500), demo(100), demo(200), demo(300)]);
    expect(slots.map((slot) => slot.top)).toEqual([0, 0, 500 + GAP, 100 + GAP]);
  });

  it('starts a wide demo below both columns and counts the columns anew after it', () => {
    const { slots } = placeDemos([demo(500), demo(100), demo(100), demo(80, true), demo(50), demo(60)]);
    const belowColumns = 500 + GAP + 100 + GAP;
    expect(slots[3]).toEqual({ column: 'wide', top: belowColumns });
    expect(slots[4]).toEqual({ column: 'left', top: belowColumns + 80 + GAP });
    expect(slots[5]).toEqual({ column: 'right', top: belowColumns + 80 + GAP });
  });

  it('gives the whole row to a narrow demo that has no partner between wide ones, so no half row stays empty', () => {
    const { slots } = placeDemos([demo(100), demo(80, true), demo(50), demo(60, true), demo(40), demo(30)]);
    expect(slots.map((slot) => slot.column)).toEqual(['wide', 'wide', 'wide', 'wide', 'left', 'right']);
    expect(placeDemos([demo(80, true), demo(50)]).slots[1].column).toBe('wide');
    // The last of an odd number of demos keeps its column: it has partners above it.
    expect(placeDemos([demo(50), demo(50), demo(50), demo(80, true)]).slots[2].column).toBe('left');
    // A page with one demo keeps the layout of the grid.
    expect(placeDemos([demo(50)]).slots[0].column).toBe('left');
  });

  it('makes the list as tall as its longer column, without a gap at the end', () => {
    expect(placeDemos([demo(100), demo(300), demo(100)]).height).toBe(300);
    expect(placeDemos([demo(100, true)]).height).toBe(100);
    expect(placeDemos([]).height).toBe(0);
  });

  it('a taller demo moves only the demos below it in its own column', () => {
    const before = placeDemos([demo(100), demo(100), demo(100), demo(100)]).slots;
    const after = placeDemos([demo(400), demo(100), demo(100), demo(100)]).slots;
    expect(after[1]).toEqual(before[1]);
    expect(after[3]).toEqual(before[3]);
    expect(after[2].top - before[2].top).toBe(300);
  });
});

describe('component pages', () => {
  const root = join(import.meta.dirname, '..', '..', 'docs', 'src');
  const pagesDir = join(root, 'routes', '[[lang=lang]]', 'components');
  const slugs = readdirSync(pagesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(pagesDir, entry.name, '+page.svelte')))
    .map((entry) => entry.name)
    .filter((slug) => readFileSync(join(pagesDir, slug, '+page.svelte'), 'utf8').includes('class="demos'));

  it('has pages with demos to check', () => {
    expect(slugs.length).toBeGreaterThan(20);
  });

  for (const slug of slugs) {
    it(`${slug}: the list of demos is laid out by demoColumns, and a demo marked wide in the data is wide on the page`, () => {
      const page = readFileSync(join(pagesDir, slug, '+page.svelte'), 'utf8');
      expect(page).toContain('<div class="demos" {@attach demoColumns}>');
      const data = join(root, 'docs', 'data', `${slug}.ts`);
      // The Notification page once dropped the flag: its wide demos stood in half a row.
      if (existsSync(data) && /wide: true/.test(readFileSync(data, 'utf8'))) expect(page).toMatch(/wide=\{demo\.wide\}/);
    });
  }
});
