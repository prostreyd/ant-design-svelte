import type { PaginationLocale } from './types.js';

/** The texts of a Pagination in English, until there is a global setting (specs/pagination.md, P9). */
export const PAGINATION_LOCALE: Readonly<PaginationLocale> = Object.freeze({
  label: 'Pagination',
  prevPage: 'Previous Page',
  nextPage: 'Next Page',
  prev5: 'Previous 5 Pages',
  next5: 'Next 5 Pages',
  prev3: 'Previous 3 Pages',
  next3: 'Next 3 Pages',
  page: 'Page',
  pageNumber: (page: number) => `Page ${page}`,
  itemsPerPage: '/ page',
  pageSize: 'Page Size',
  jumpTo: 'Go to',
  jumpToUnit: 'Page',
  jumpToConfirm: 'OK'
});
