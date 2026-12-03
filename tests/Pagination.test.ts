// The Pagination: the list, every prop and its default, the callbacks, the size changer (specs/pagination.md, R1 to R6, R8, R10, R11, R14, P1,
// P2, P7, P9). The keyboard, focus, the number fields and `itemRender` are in PaginationBehavior.test.ts.
import { fireEvent, render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PAGINATION_LOCALE, Pagination } from '../src/lib/index';
import { installMatchMedia } from './helpers/matchMedia';
import { button, entries, jumper, mount, nav, next, page, prev, queryButton, read, state } from './paginationHelpers';

let media: ReturnType<typeof installMatchMedia> | undefined;
afterEach(() => {
  media?.uninstall();
  media = undefined;
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  document.body.innerHTML = '';
});

const root = () => nav() as HTMLElement;
const sizer = () => screen.queryByRole('combobox') as HTMLElement | null;
const sizerText = () => document.querySelector('.ads-pagination-size-changer')?.textContent?.trim();
const optionTexts = () => screen.queryAllByRole('option').map((option) => option.textContent?.trim());
const openSizer = async () => {
  await userEvent.click(sizer() as HTMLElement);
  await tick();
};
const chooseSize = async (text: string) => {
  await openSizer();
  await userEvent.click(screen.getAllByRole('option').find((option) => option.textContent?.trim() === text) as HTMLElement);
  await tick();
};

describe('defaults', () => {
  it('with nothing given: previous and next disabled, a first page that is not current and leads nowhere', () => {
    mount();
    expect(read()).toBe('(<) 1 (>)');
    expect(page(1)).toBeDisabled();
    expect(page(1)).not.toHaveAttribute('aria-current');
    expect(state()).toBe('1/10');
  });

  it('medium, aligned to the start, no total, no jumper, no size changer up to 50 items', () => {
    mount({ total: 50 });
    expect(root()).toHaveClass('ads-pagination', 'ads-pagination-medium', 'ads-pagination-align-start');
    expect(root()).not.toHaveClass('ads-pagination-disabled', 'ads-pagination-simple');
    expect(read()).toBe('(<) [1] 2 3 4 5 >');
    expect(sizer()).toBeNull();
    expect(jumper()).toBeNull();
    expect(document.querySelector('.ads-pagination-total')).toBeNull();
  });
});

describe('without bind:', () => {
  it('P1: the component keeps its own page and size after a press; the defaults are 1 and 10', async () => {
    render(Pagination, { props: { total: 50 } });
    expect(read()).toBe('(<) [1] 2 3 4 5 >');
    await userEvent.click(page(3));
    expect(read()).toBe('< 1 2 [3] 4 5 >');
  });
});

describe('current, pageSize, total', () => {
  it('current and pageSize give the page that is shown', () => {
    mount({ total: 500, current: 10, pageSize: 20 });
    expect(read()).toContain('<< 9 [10] 11 >>');
    expect(page(25)).toBeTruthy();
  });

  it('a press changes the bound page', async () => {
    mount({ total: 50 });
    await userEvent.click(page(3));
    expect(state()).toBe('3/10');
    expect(page(3)).toHaveAttribute('aria-current', 'page');
  });

  it('P1: a change of the prop by the parent is followed', async () => {
    const view = mount({ total: 50, current: 2 });
    await view.rerender({ total: 50, current: 4 } as never);
    expect(page(4)).toHaveAttribute('aria-current', 'page');
  });

  it('a change of pageSize by the parent redraws the list and reports nothing', async () => {
    const onchange = vi.fn();
    const onshowsizechange = vi.fn();
    const view = mount({ total: 50, onchange, onshowsizechange });
    await view.rerender({ total: 50, pageSize: 25, onchange, onshowsizechange } as never);
    expect(read()).toBe('(<) [1] 2 >');
    expect(onchange).not.toHaveBeenCalled();
    expect(onshowsizechange).not.toHaveBeenCalled();
  });

  it('a change of total redraws the list', async () => {
    const view = mount({ total: 30 });
    await view.rerender({ total: 500 } as never);
    expect(read()).toContain('2 3 4 5 >> 50');
  });

  it('R1: an invalid pageSize is 10, with a warning while developing', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount({ total: 50, pageSize: 0 });
    await tick();
    expect(read()).toBe('(<) [1] 2 3 4 5 >');
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('pageSize must be a positive whole number'));
  });

  it('R1: a production build says nothing about it', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount({ total: 50, pageSize: -1 });
    await tick();
    expect(warn).not.toHaveBeenCalled();
  });

  it('R1: a total that is not a number of items is 0', () => {
    mount({ total: Number.NaN });
    expect(read()).toBe('(<) 1 (>)');
  });

  it.each([
    [10, '< 1 2 3 4 [5] (>)'],
    [0, '(<) [1] 2 3 4 5 >'],
    [2.5, '< 1 [2] 3 4 5 >']
  ])('R5, P3: current %s is shown as the nearest page; the bound value is not rewritten and nothing is reported', async (current, list) => {
    const onchange = vi.fn();
    mount({ total: 50, current, onchange });
    await tick();
    expect(read()).toBe(list);
    expect(state()).toBe(`${current}/10`);
    expect(onchange).not.toHaveBeenCalled();
  });
});

describe('R4: changes of the page', () => {
  it('a page, previous and next report once each, with the page and the size', async () => {
    const onchange = vi.fn();
    mount({ total: 500, onchange });
    await userEvent.click(page(3));
    await userEvent.click(next());
    await userEvent.click(prev());
    expect(onchange.mock.calls).toEqual([
      [3, 10],
      [4, 10],
      [3, 10]
    ]);
  });

  it('a press on the current page reports nothing', async () => {
    const onchange = vi.fn();
    mount({ total: 50, current: 2, onchange });
    await userEvent.click(page(2));
    expect(onchange).not.toHaveBeenCalled();
  });

  it('the disabled edges report nothing', async () => {
    const onchange = vi.fn();
    mount({ total: 50, onchange });
    await fireEvent.click(prev());
    expect(onchange).not.toHaveBeenCalled();
    expect(prev()).toBeDisabled();
    expect(prev()).toHaveAttribute('aria-disabled', 'true');
    expect(prev()).toHaveAttribute('tabindex', '-1');
    expect(next()).not.toBeDisabled();
  });

  it('R8: the jump controls move 5 pages, limited to the range', async () => {
    const onchange = vi.fn();
    mount({ total: 500, onchange });
    await userEvent.click(button('Next 5 Pages'));
    await userEvent.click(button('Next 5 Pages'));
    await userEvent.click(button('Previous 5 Pages'));
    expect(onchange.mock.calls.map((call) => call[0])).toEqual([6, 11, 6]);
    await userEvent.click(button('Previous 5 Pages'));
    expect(state()).toBe('1/10');
  });

  it('R8: with showLessItems they move 3 pages and are named for 3', async () => {
    mount({ total: 500, showLessItems: true, showSizeChanger: false });
    await userEvent.click(button('Next 3 Pages'));
    expect(state()).toBe('4/10');
    expect(button('Previous 3 Pages')).toBeTruthy();
  });

  it('R4: a bound page that is past the range is reported from the page that is shown', async () => {
    const onchange = vi.fn();
    mount({ total: 50, current: 10, onchange });
    await userEvent.click(prev());
    expect(onchange).toHaveBeenCalledWith(4, 10);
    expect(state()).toBe('4/10');
  });
});

describe('hideOnSinglePage', () => {
  it.each([0, 5, 10])('draws nothing for a total of %s', (total) => {
    mount({ total, hideOnSinglePage: true });
    expect(nav()).toBeNull();
  });

  it('draws from two pages on, and appears when the total grows', async () => {
    const view = mount({ total: 10, hideOnSinglePage: true });
    await view.rerender({ total: 11, hideOnSinglePage: true } as never);
    expect(read()).toBe('(<) [1] 2 >');
  });
});

describe('size, responsive, align', () => {
  it.each([
    ['small', 'small'],
    ['large', 'large'],
    ['medium', 'medium'],
    ['middle', 'medium'],
    ['default', 'medium']
  ])('size %s is drawn as %s', (size, drawn) => {
    mount({ total: 50, size });
    expect(root()).toHaveClass(`ads-pagination-${drawn}`);
  });

  it('a size outside the contract throws while developing', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => mount({ size: 'huge' })).toThrow('Pagination size must be one of');
  });

  it('and is medium in a production build', () => {
    vi.stubEnv('NODE_ENV', 'production');
    mount({ total: 50, size: 'huge', align: 'middle' });
    expect(root()).toHaveClass('ads-pagination-medium', 'ads-pagination-align-start');
  });

  it.each(['start', 'center', 'end'])('align %s', (align) => {
    mount({ total: 50, align });
    expect(root()).toHaveClass(`ads-pagination-align-${align}`);
  });

  it('R11: responsive is small on a window below 576 px and follows the window', async () => {
    media = installMatchMedia(400);
    mount({ total: 50, responsive: true });
    expect(root()).toHaveClass('ads-pagination-small');
    media.setWidth(900);
    await tick();
    expect(root()).toHaveClass('ads-pagination-medium');
  });

  it('R11: responsive set later is followed too', async () => {
    media = installMatchMedia(400);
    const view = mount({ total: 50 });
    expect(root()).toHaveClass('ads-pagination-medium');
    await view.rerender({ total: 50, responsive: true } as never);
    expect(root()).toHaveClass('ads-pagination-small');
  });

  it('R11: size wins over responsive', () => {
    media = installMatchMedia(400);
    mount({ total: 50, responsive: true, size: 'large' });
    expect(root()).toHaveClass('ads-pagination-large');
  });

  it('inside a SpaceCompact the Pagination keeps its own size and is not joined', () => {
    mount({ total: 500, compact: true });
    expect(root()).toHaveClass('ads-pagination-medium');
    expect((sizer() as HTMLElement).closest('.ads-select')).not.toHaveClass('ads-select-compact', 'ads-select-large');
  });
});

describe('R10: disabled', () => {
  it('every control, the size changer and the fields are disabled; nothing is reported', async () => {
    const onchange = vi.fn();
    mount({ total: 500, current: 10, disabled: true, showQuickJumper: { goButton: true }, onchange });
    expect(root()).toHaveClass('ads-pagination-disabled');
    for (const control of root().querySelectorAll('li[data-control] button')) {
      expect(control).toBeDisabled();
      await fireEvent.click(control);
    }
    expect(jumper()).toBeDisabled();
    expect(button('OK')).toBeDisabled();
    expect(sizer()).toHaveAttribute('aria-disabled', 'true');
    expect(onchange).not.toHaveBeenCalled();
    // The current page keeps being the current page.
    expect(page(10)).toHaveAttribute('aria-current', 'page');
  });
});

describe('showTitle', () => {
  it('gives each item its native tooltip by default', () => {
    mount({ total: 500, current: 10, showSizeChanger: false });
    expect(entries().map((li) => li.title)).toEqual(['Previous Page', '1', 'Previous 5 Pages', '9', '10', '11', 'Next 5 Pages', '50', 'Next Page']);
  });

  it('false leaves them out; the names stay', () => {
    mount({ total: 500, showTitle: false });
    expect(document.querySelectorAll('li[title]')).toHaveLength(0);
    expect(page(1)).toBeTruthy();
  });

  it('the jumps name 3 pages with showLessItems', () => {
    mount({ total: 500, current: 10, showLessItems: true, showSizeChanger: false });
    expect(entries().map((li) => li.title)).toContain('Previous 3 Pages');
    expect(entries().map((li) => li.title)).toContain('Next 3 Pages');
  });
});

describe('showTotal (D4)', () => {
  it('gets the total and the items of the page, and stands before the controls', () => {
    mount({ total: 85, pageSize: 20, totalAs: true });
    expect(screen.getByTestId('total').textContent).toBe('1-20 of 85');
    expect(entries()[0]).toHaveClass('ads-pagination-total');
  });

  it('follows the page, and stops at the total on the last one', async () => {
    mount({ total: 85, pageSize: 20, totalAs: true });
    await userEvent.click(page(5));
    expect(screen.getByTestId('total').textContent).toBe('81-85 of 85');
  });

  it('is 0-0 with nothing', () => {
    mount({ total: 0, totalAs: true });
    expect(screen.getByTestId('total').textContent).toBe('0-0 of 0');
  });
});

describe('R6: the size changer', () => {
  it('appears when total is above 50, with the name "Page Size" and no search (P7)', async () => {
    mount({ total: 51 });
    expect(sizer()).toHaveAccessibleName('Page Size');
    expect(sizer()?.tagName).not.toBe('INPUT');
    expect(sizerText()).toBe('10 / page');
    await openSizer();
    expect(optionTexts()).toEqual(['10 / page', '20 / page', '50 / page', '100 / page']);
  });

  it('the boundary is a prop', () => {
    mount({ total: 30, totalBoundaryShowSizeChanger: 20 });
    expect(sizer()).not.toBeNull();
  });

  it('true shows it for any total, false hides it', async () => {
    const view = mount({ total: 20, showSizeChanger: true });
    expect(sizer()).not.toBeNull();
    await view.rerender({ total: 500, showSizeChanger: false } as never);
    expect(sizer()).toBeNull();
  });

  it('pageSizeOptions are the choices, strings too; the size in use is added in order', async () => {
    mount({ total: 500, pageSize: 15, pageSizeOptions: ['10', 25] });
    await openSizer();
    expect(optionTexts()).toEqual(['10 / page', '15 / page', '25 / page']);
  });

  it('P2: choosing a size reports the page of before and the size, then the new page with recommendPage', async () => {
    const calls: unknown[] = [];
    mount({
      total: 500,
      current: 50,
      onshowsizechange: (current: number, size: number) => calls.push(['size', current, size]),
      onchange: (...args: unknown[]) => calls.push(['change', ...args])
    });
    await chooseSize('100 / page');
    expect(calls).toEqual([
      ['size', 50, 100],
      ['change', 5, 100, { recommendPage: 5 }]
    ]);
    expect(state()).toBe('5/100');
  });

  it('the page number is kept while it exists', async () => {
    const onchange = vi.fn();
    mount({ total: 500, current: 7, onchange });
    await chooseSize('20 / page');
    expect(onchange).toHaveBeenCalledWith(7, 20, { recommendPage: 4 });
    expect(state()).toBe('7/20');
  });

  it('choosing the size in use reports nothing', async () => {
    const onchange = vi.fn();
    mount({ total: 500, onchange });
    await chooseSize('10 / page');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('an object is given to the Select: its options, name and onchange take effect, value stays ours', async () => {
    const own = vi.fn();
    const onchange = vi.fn();
    mount({
      total: 500,
      onchange,
      showSizeChanger: { options: [{ value: 5, label: 'five' }, { value: 10, label: 'ten' }], 'aria-label': 'Rows', value: 5, onchange: own }
    });
    expect(sizer()).toHaveAccessibleName('Rows');
    expect(sizerText()).toBe('ten');
    await chooseSize('five');
    expect(onchange).toHaveBeenCalledWith(1, 5, { recommendPage: 1 });
    expect(own).toHaveBeenCalledTimes(1);
    expect(own.mock.calls[0][0]).toBe(5);
  });

  it('an object value that is not a size changes nothing, and its onchange is still called', async () => {
    const own = vi.fn();
    const onchange = vi.fn();
    mount({ total: 500, onchange, showSizeChanger: { options: [{ value: 'all', label: 'All' }], onchange: own } });
    await chooseSize('All');
    expect(onchange).not.toHaveBeenCalled();
    expect(own).toHaveBeenCalledTimes(1);
    expect(state()).toBe('1/10');
  });

  it('an object shows it for any total, can disable it and turn the search on (P7)', () => {
    mount({ total: 20, showSizeChanger: { disabled: true, showSearch: true, class: 'mine' } });
    expect(sizer()).toBeDisabled();
    expect(sizer()?.tagName).toBe('INPUT');
    expect(document.querySelector('.ads-pagination-size-changer .ads-select')).toHaveClass('mine');
  });

  it('the Select takes the size of the Pagination', () => {
    mount({ total: 500, size: 'small' });
    expect(document.querySelector('.ads-pagination-size-changer .ads-select')).toHaveClass('ads-select-small');
  });
});

describe('P9: locale', () => {
  it('replaces the texts it names and keeps the others', async () => {
    mount({
      total: 500,
      current: 10,
      showQuickJumper: { goButton: true },
      locale: { label: 'Страницы', pageNumber: (n: number) => `Страница ${n}`, itemsPerPage: 'на странице', jumpTo: 'Перейти', jumpToConfirm: 'Да' }
    });
    expect(screen.getByRole('navigation', { name: 'Страницы' })).toBeTruthy();
    expect(button('Страница 9')).toBeTruthy();
    expect(button('Previous Page')).toBeTruthy();
    expect(sizerText()).toBe('10 на странице');
    expect(jumper()).toHaveAccessibleName('Перейти');
    expect(button('Да')).toBeTruthy();
  });

  it('the English texts are exported and cannot be changed', () => {
    expect(PAGINATION_LOCALE.pageNumber(3)).toBe('Page 3');
    expect(Object.isFrozen(PAGINATION_LOCALE)).toBe(true);
  });
});

describe('classNames, styles, class, style, rest', () => {
  it('root gets class, style, classNames.root, styles.root and the other attributes', () => {
    mount({
      total: 50,
      class: 'mine',
      style: 'margin: 1px',
      classNames: { root: 'more' },
      styles: { root: { padding: '2px' } },
      id: 'pg',
      'data-x': '1'
    });
    expect(root()).toHaveClass('ads-pagination', 'mine', 'more');
    expect(root().getAttribute('style')?.replace(/;$/, '')).toBe('margin: 1px; padding: 2px');
    expect(root()).toHaveAttribute('id', 'pg');
    expect(root()).toHaveAttribute('data-x', '1');
  });

  it('item is previous, next and every page, not the jump controls and not the total', () => {
    mount({ total: 500, current: 10, totalAs: true, showSizeChanger: false, classNames: { item: 'it' }, styles: { item: { color: 'red' } } });
    const marked = entries().map((li) => (li.classList.contains('it') ? 1 : 0));
    expect(marked.join('')).toBe('0110111011');
    expect(entries()[1].style.color).toBe('red');
  });
});

describe('R14: zero as custom content', () => {
  it('is shown', () => {
    mount({ total: 20, itemAs: 'zero' });
    expect(page(1).textContent).toBe('0');
  });

  it('a goButton of "0" is shown', () => {
    mount({ total: 50, showQuickJumper: { goButton: '0' } });
    expect(button('0')).toBeTruthy();
  });
});

describe('the quick jumper is not drawn with one page (as React)', () => {
  it('a total of one page has none; two pages have it', async () => {
    const view = mount({ total: 10, showQuickJumper: true });
    expect(jumper()).toBeNull();
    await view.rerender({ total: 11, showQuickJumper: true } as never);
    expect(jumper()).not.toBeNull();
    expect(queryButton('OK')).toBeNull();
  });
});
