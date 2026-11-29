// Which entry of the "On this page" list of the documentation site is the current one (docs/src/docs/toc.ts).
import { describe, expect, it } from 'vitest';
import { currentAnchor, REACH } from '../../docs/src/docs/toc';

const HEIGHT = 900;

/** A page scrolled by `scroll`: two headings, two rows of two examples side by side, a last heading. */
const page = (scroll: number) =>
  [
    ['when', 300],
    ['examples', 500],
    ['example-a', 560],
    ['example-b', 560],
    ['example-c', 900],
    ['example-d', 900],
    ['api', 1300]
  ].map(([id, top]) => ({ id: id as string, top: (top as number) - scroll }));

describe('table of contents: the current entry', () => {
  it('an empty list has none', () => {
    expect(currentAnchor([], '', false, HEIGHT)).toBe('');
  });

  it('before anything is reached it is the first one', () => {
    expect(currentAnchor(page(0), '', false, HEIGHT)).toBe('when');
  });

  it('it is the last one that has come up to the line under the top edge', () => {
    expect(currentAnchor(page(500 - REACH), '', false, HEIGHT)).toBe('examples');
    expect(currentAnchor(page(499 - REACH), '', false, HEIGHT)).toBe('when');
    expect(currentAnchor(page(1300), '', false, HEIGHT)).toBe('api');
  });

  it('of two examples side by side it is the first', () => {
    expect(currentAnchor(page(900), '', false, HEIGHT)).toBe('example-c');
    // Positions of a real browser are fractions: half a pixel does not put them in two rows.
    const halves = [{ id: 'left', top: 23.6 }, { id: 'right', top: 24.1 }];
    expect(currentAnchor(halves, '', false, HEIGHT)).toBe('left');
  });

  it('the one named by the address wins while it is at the top: the second of a row', () => {
    expect(currentAnchor(page(876), 'example-d', false, HEIGHT)).toBe('example-d');
  });

  it('the one named by the address wins while it is at the top: a heading with an example close under it', () => {
    expect(currentAnchor(page(476), 'examples', false, HEIGHT)).toBe('examples');
    expect(currentAnchor(page(476), '', false, HEIGHT)).toBe('example-a');
  });

  it('the one named by the address is forgotten once the reader has scrolled away from it', () => {
    expect(currentAnchor(page(1300), 'examples', false, HEIGHT)).toBe('api');
    expect(currentAnchor(page(0), 'example-d', false, HEIGHT)).toBe('when');
  });

  it('a fragment that names no entry changes nothing', () => {
    expect(currentAnchor(page(900), 'main', false, HEIGHT)).toBe('example-c');
  });

  it('at the end of the page it is the last one, which cannot come up to the line', () => {
    expect(currentAnchor(page(600), '', true, HEIGHT)).toBe('api');
  });

  it('at the end of the page the one named by the address stays while it is in the window', () => {
    expect(currentAnchor(page(600), 'example-d', true, HEIGHT)).toBe('example-d');
    expect(currentAnchor(page(600), 'when', true, HEIGHT)).toBe('api');
  });
});
