// The arithmetic of the Pagination (specs/pagination.md, R1, R2, R5, R6, R8) without a component.
import { describe, expect, it } from 'vitest';
import {
  clampPage,
  countPages,
  digitsOnly,
  isPageSize,
  itemRange,
  jumpStep,
  pageList,
  recommendedPage,
  safeTotal,
  sizeChoices
} from '../src/lib/Pagination/pages';
import { OBSERVED, OBSERVED_LESS } from './fixtures/paginationPages';

const written = (current: number, pages: number, less: boolean) =>
  pageList(current, pages, less)
    .map((slot) => (slot === 'jump-prev' ? '<<' : slot === 'jump-next' ? '>>' : String(slot)))
    .join(' ');

describe('R2: the list of pages (D1 A)', () => {
  for (const [name, table, less] of [
    ['the default list', OBSERVED, false],
    ['showLessItems', OBSERVED_LESS, true]
  ] as const) {
    it(`${name}: 1 to 20 pages, every current page, as observed in React`, () => {
      expect(table).toHaveLength(20);
      for (let pages = 1; pages <= 20; pages++) {
        expect(Array.from({ length: pages }, (_, index) => written(index + 1, pages, less)), `${pages} pages`).toEqual(table[pages - 1]);
      }
    });
  }

  it('the default list has seven slots from 8 pages on, whatever the page', () => {
    for (const pages of [8, 9, 10, 20, 100, 10_000]) {
      for (let current = 1; current <= Math.min(pages, 60); current++) expect(pageList(current, pages)).toHaveLength(7);
      expect(pageList(pages, pages)).toHaveLength(7);
    }
  });

  it('every list holds the current page, never next to a jump on both sides, in rising order without repeats', () => {
    for (const less of [false, true]) {
      for (let pages = 1; pages <= 60; pages++) {
        for (let current = 1; current <= pages; current++) {
          const slots = pageList(current, pages, less);
          const numbers = slots.filter((slot): slot is number => typeof slot === 'number');
          expect(numbers).toContain(current);
          expect(numbers).toEqual([...new Set(numbers)].sort((a, b) => a - b));
          expect([numbers[0], numbers.at(-1)]).toEqual([1, pages]);
          // R16: what a narrow window hides is never the current page.
          slots.forEach((slot, index) => {
            const hidden = slots[index - 1] === 'jump-prev' || slots[index + 1] === 'jump-next';
            if (hidden) expect(slot, `${current} of ${pages}`).not.toBe(current);
          });
        }
      }
    }
  });
});

describe('R1: numbers from outside', () => {
  it.each([
    [50, 50],
    [0, 0],
    [-5, 0],
    [Number.NaN, 0],
    [Number.POSITIVE_INFINITY, 0],
    ['50', 0],
    [undefined, 0]
  ])('total %s counts as %s', (value, expected) => {
    expect(safeTotal(value)).toBe(expected);
  });

  it.each([
    [1, true],
    [10, true],
    [0, false],
    [-10, false],
    [2.5, false],
    [Number.NaN, false],
    [Number.POSITIVE_INFINITY, false],
    ['10', false]
  ])('pageSize %s is a size: %s', (value, expected) => {
    expect(isPageSize(value)).toBe(expected);
  });

  it('there is at least one page, and a part of a page is a page', () => {
    expect([countPages(0, 10), countPages(1, 10), countPages(10, 10), countPages(11, 10)]).toEqual([1, 1, 1, 2]);
  });
});

describe('R5: the page that is shown', () => {
  it.each([
    [3, 3],
    [10, 5],
    [0, 1],
    [-3, 1],
    [2.5, 2],
    [Number.NaN, 1],
    [Number.POSITIVE_INFINITY, 5],
    [undefined, 1]
  ])('current %s of 5 pages is page %s', (value, expected) => {
    expect(clampPage(value, 5)).toBe(expected);
  });
});

describe('R6, R8: the size changer and the jumps', () => {
  it('a jump moves 5 pages, 3 with showLessItems', () => {
    expect([jumpStep(false), jumpStep(true)]).toEqual([5, 3]);
  });

  it.each([
    // old page, old size, new size, recommended (observed in React with a total of 500)
    [1, 10, 20, 1],
    [7, 10, 20, 4],
    [50, 10, 100, 5],
    [3, 10, 50, 1]
  ])('page %s of %s a page, then %s a page: the first item is on page %s', (page, oldSize, newSize, expected) => {
    expect(recommendedPage(page, oldSize, newSize, 500)).toBe(expected);
  });

  it('the range of the items of a page, [0, 0] with nothing', () => {
    expect(itemRange(85, 1, 20)).toEqual([1, 20]);
    expect(itemRange(85, 5, 20)).toEqual([81, 85]);
    expect(itemRange(0, 1, 20)).toEqual([0, 0]);
  });

  it('the sizes: strings are numbers, what is not a size is left out, the order given is kept', () => {
    expect(sizeChoices([50, '10', 20, 20, 0, 'x', -1, 2.5], 20)).toEqual([50, 10, 20]);
  });

  it('the size in use is added in order when it is not among the sizes', () => {
    expect(sizeChoices([10, 20, 50, 100], 15)).toEqual([10, 15, 20, 50, 100]);
    expect(sizeChoices([], 10)).toEqual([10]);
  });
});

describe('R7, R9: what stays of a typed text', () => {
  it.each([
    ['7', '7'],
    ['abc', ''],
    ['2.5', '25'],
    ['-2', '2'],
    [' 1 2 ', '12'],
    ['１２', '12'],
    ['', '']
  ])('%j keeps %j', (value, expected) => {
    expect(digitsOnly(value)).toBe(expected);
  });
});
