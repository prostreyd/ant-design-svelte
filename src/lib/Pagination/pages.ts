/*
 * The arithmetic of the Pagination (specs/pagination.md, R1, R2, R5, R6, R8): numbers that come from outside are made safe here, and the
 * list of page slots is decided here. Kept free of Svelte so that every case can be tested on its own.
 */

/** One place of the list: a page number, or a control that jumps over the folded pages. */
export type PageSlot = number | 'jump-prev' | 'jump-next';

export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_PAGE_SIZE_OPTIONS: readonly number[] = [10, 20, 50, 100];
export const DEFAULT_SIZE_CHANGER_BOUNDARY = 50;

export const isPageSize = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value > 0;

/** R1: a total that is negative or not a finite number is 0. */
export const safeTotal = (value: unknown): number => (typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0);

/** R1: there is always at least one page, also with nothing to show. */
export const countPages = (total: number, pageSize: number): number => Math.max(1, Math.ceil(total / pageSize));

/** R5: the nearest page there is; a fraction is rounded down, and what is not a number is the first page. */
export function clampPage(page: unknown, pages: number): number {
  const number = typeof page === 'number' && !Number.isNaN(page) ? Math.floor(page) : 1;
  return Math.min(pages, Math.max(1, number));
}

const run = (from: number, to: number): number[] => Array.from({ length: to - from + 1 }, (_, index) => from + index);

/**
 * R2 (D1 A): the slots of the list. All pages while there are few of them (up to 7, or 5 with `showLessItems`). Otherwise the first and the
 * last page always stay; near an end that end is shown as a block of numbers, and in the middle the current page keeps one neighbor on each
 * side, with a jump control for what is folded. Without `showLessItems` the list always has seven slots, so the buttons do not move.
 *
 * @param current a page inside the range
 */
export function pageList(current: number, pages: number, showLessItems = false): PageSlot[] {
  if (pages <= (showLessItems ? 5 : 7)) return run(1, pages);

  // How many numbers the block at an end has when the current page is `distance` pages from that end; 0 means "not near it".
  const block = (distance: number): number => {
    if (!showLessItems) return distance <= 3 ? 5 : 0;
    if (distance <= 1) return 3;
    return distance === 2 ? 4 : 0;
  };

  const atStart = block(current - 1);
  if (atStart) return [...run(1, atStart), 'jump-next', pages];
  const atEnd = block(pages - current);
  if (atEnd) return [1, 'jump-prev', ...run(pages - atEnd + 1, pages)];
  return [1, 'jump-prev', current - 1, current, current + 1, 'jump-next', pages];
}

/** R8: how many pages a jump control moves. */
export const jumpStep = (showLessItems: boolean): number => (showLessItems ? 3 : 5);

/** R6: the page of the new size that holds the first item of the old page. */
export const recommendedPage = (page: number, oldSize: number, newSize: number, total: number): number =>
  clampPage(Math.floor(((page - 1) * oldSize) / newSize) + 1, countPages(total, newSize));

/** The first and the last item of a page, as numbers that start at 1; `[0, 0]` when there is nothing. */
export function itemRange(total: number, page: number, pageSize: number): [number, number] {
  if (total === 0) return [0, 0];
  return [(page - 1) * pageSize + 1, Math.min(page * pageSize, total)];
}

/** R6: the sizes of the selector. What is not a size is left out; the size in use is added, in order, when it is missing. */
export function sizeChoices(options: ReadonlyArray<number | string>, pageSize: number): number[] {
  const sizes = [...new Set(options.map(Number).filter(isPageSize))];
  if (sizes.includes(pageSize)) return sizes;
  return [...sizes, pageSize].sort((first, second) => first - second);
}

/** R7, R9: what stays of a typed text. Full-width digits (typed with an input method) count as digits. */
export const digitsOnly = (text: string): string => text.normalize('NFKC').replace(/\D+/g, '');
