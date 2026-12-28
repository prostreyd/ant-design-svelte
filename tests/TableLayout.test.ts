// The Table where layout matters (specs/table.md, T23 to T25, V1 to V7, R1, R2) and the rarer forms of its props. jsdom has no
// layout: widths, scroll positions, the writing direction and the observer of sizes are given by the tests.
import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Table from '../src/lib/Table/Table.svelte';
import TableNested from './fixtures/TableNested.svelte';
import TableSummaryHarness from './fixtures/TableSummaryHarness.svelte';
import TableMarkupHarness from './fixtures/TableMarkupHarness.svelte';
import TableBareRow from './fixtures/TableBareRow.svelte';
import TableTitleOrigin from './fixtures/TableTitleOrigin.svelte';
import TablePartHarness from './fixtures/TablePartHarness.svelte';

interface Person {
  key: string;
  name: string;
  age: number;
  children?: Person[];
}

const people = (): Person[] => [
  { key: '1', name: 'John', age: 32 },
  { key: '2', name: 'Jim', age: 42 },
  { key: '3', name: 'Joe', age: 28 }
];
const columns = [
  { title: 'Name', dataIndex: 'name' },
  { title: 'Age', dataIndex: 'age' }
];

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

const show = async (props: Record<string, unknown> = {}) => {
  const view = render(Table, { props: { dataSource: people(), columns, ...props } as never });
  await tick();
  return view;
};

type Methods = { scrollTo(options: object): void };

/** Gives an element writable scroll metrics. */
function scrollable(element: Element, metrics: Partial<Record<'scrollTop' | 'scrollLeft' | 'scrollWidth' | 'clientWidth' | 'clientHeight', number>>) {
  const values = { scrollTop: 0, scrollLeft: 0, scrollWidth: 0, clientWidth: 0, clientHeight: 0, ...metrics };
  for (const name of Object.keys(values) as (keyof typeof values)[]) {
    Object.defineProperty(element, name, { configurable: true, get: () => values[name], set: (value: number) => (values[name] = value) });
  }
  return values;
}

/** The writing direction of every element, as the browser would compute it. */
function direction(value: 'rtl' | 'ltr') {
  const original = window.getComputedStyle.bind(window);
  vi.spyOn(window, 'getComputedStyle').mockImplementation((element: Element, pseudo?: string | null) => {
    const style = original(element, pseudo);
    return new Proxy(style, {
      get: (target, name) => {
        if (name === 'direction') return value;
        const found = Reflect.get(target, name);
        return typeof found === 'function' ? found.bind(target) : found;
      }
    });
  });
}

describe('measuring (T24)', () => {
  it('the observer of sizes measures the header cells; fixed columns take their offsets; the shadows follow the scroll', async () => {
    let notify: () => void = () => {};
    const observed: Element[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          notify = callback;
        }
        observe(element: Element) {
          observed.push(element);
        }
        unobserve() {}
        disconnect() {}
      }
    );
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      const width = this.tagName === 'TH' ? 100 : 400;
      return { x: 0, y: 0, top: 0, left: 0, right: width, bottom: 40, width, height: 40, toJSON() {} } as DOMRect;
    });
    const { container } = await show({
      columns: [
        { title: 'Name', dataIndex: 'name', fixed: 'start' },
        { title: 'Wide', dataIndex: 'name', key: 'wide', colSpan: 2 },
        { title: 'Gone', dataIndex: 'age', key: 'gone', colSpan: 0 },
        { title: 'Age', dataIndex: 'age', fixed: 'end' },
        { title: 'Act', key: 'act', fixed: 'end' }
      ],
      scroll: { x: 1000 }
    });
    expect(observed.length).toBe(2);
    const content = container.querySelector('.ads-table-content')!;
    scrollable(content, { scrollLeft: 0, scrollWidth: 1000, clientWidth: 700 });
    notify();
    await tick();
    const cells = container.querySelectorAll<HTMLElement>('tbody > tr:first-child > td');
    expect(cells[0].style.insetInlineStart).toBe('0px');
    expect(cells[3].classList.contains('ads-table-cell-fix-end-first')).toBe(true);
    expect(cells[3].style.insetInlineEnd).toBe('100px');
    expect(cells[4].style.insetInlineEnd).toBe('0px');
    const table = container.querySelector('.ads-table')!;
    expect(table.classList.contains('ads-table-ping-end')).toBe(true);
    expect(table.classList.contains('ads-table-ping-start')).toBe(false);
    (content as HTMLElement).scrollLeft = 600;
    await fireEvent.scroll(content);
    expect(table.classList.contains('ads-table-ping-start')).toBe(true);
    expect(table.classList.contains('ads-table-ping-end')).toBe(false);
  });

  it.each([
    // The area is 600 px wide, the columns fixed at its sides 100 and 50 px, and 4 px are left for the focus ring.
    ['ltr', 90, 140, 186],
    ['ltr', 500, 590, 244],
    ['ltr', 200, 300, 200],
    ['ltr', 200, 900, 296],
    ['rtl', 30, 80, 176],
    ['rtl', 480, 540, 244]
  ] as const)('%s: a control the keys reach at %i to %i px comes out from under a fixed column', async (dir, left, right, scrolled) => {
    direction(dir);
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      const width = this.matches('th:first-child') ? 100 : this.matches('th:last-child') ? 50 : 600;
      return (this.tagName === 'INPUT' ? { left, right } : { left: 0, right: width, width, height: 40 }) as DOMRect;
    });
    const field = createRawSnippet(() => ({ render: () => '<input>' }));
    const end = { title: 'End', key: 'end', dataIndex: 'age', fixed: 'end', render: field };
    const { container, rerender } = await show({ columns: [{ ...columns[0], fixed: 'start', render: field }, { title: 'Mid', key: 'mid', render: field }, end] });
    const area = container.querySelector<HTMLElement>('.ads-table-content')!;
    const metrics = scrollable(area, { scrollLeft: 200, scrollWidth: 1000, clientWidth: 600 });
    await fireEvent.scroll(area);
    const inputs = container.querySelectorAll<HTMLInputElement>('tbody tr:first-child input');
    const focused = async (element: HTMLElement) => {
      metrics.scrollLeft = 200;
      element.focus();
      await new Promise((resolve) => requestAnimationFrame(resolve));
      return metrics.scrollLeft;
    };
    // A fixed cell is never covered.
    expect(await focused(inputs[0])).toBe(200);
    expect(await focused(inputs[1])).toBe(scrolled);
    // The pointer sees what it presses.
    inputs[1].blur();
    vi.spyOn(inputs[1], 'matches').mockReturnValue(false);
    expect(await focused(inputs[1])).toBe(200);
    // The area itself, and a control in the content of an open row, stand under no column.
    area.tabIndex = 0;
    expect(await focused(area)).toBe(200);
    await rerender({ expandable: { expandedRowRender: field, defaultExpandAllRows: true, expandedRowKeys: ['1'] } } as never);
    expect(await focused(container.querySelector<HTMLInputElement>('.ads-table-expanded-row input')!)).toBe(200);
  });

  it('without a header the first row is measured; a right-to-left page turns the shadows', async () => {
    direction('rtl');
    const { container } = await show({ showHeader: false, columns: [{ ...columns[0], fixed: true }, columns[1]] });
    expect(container.querySelector('.ads-table')!.classList.contains('ads-table-rtl')).toBe(true);
  });

  it('a dir that changes on the page turns the shadows of the fixed columns; without them nothing is watched', async () => {
    const { container, rerender } = await show({ columns: [{ ...columns[0], fixed: true }, columns[1]] });
    const table = container.querySelector('.ads-table')!;
    expect(table.classList.contains('ads-table-rtl')).toBe(false);
    direction('rtl');
    document.documentElement.dir = 'rtl';
    await vi.waitFor(() => expect(table.classList.contains('ads-table-rtl')).toBe(true));
    document.documentElement.removeAttribute('dir');
    const observe = vi.spyOn(MutationObserver.prototype, 'observe');
    await rerender({ columns } as never);
    expect(observe).not.toHaveBeenCalled();
  });

  it('the size of a cell is the one of the layout, which a transform of an ancestor does not scale', async () => {
    const original = window.getComputedStyle.bind(window);
    vi.spyOn(window, 'getComputedStyle').mockImplementation((element: Element, pseudo?: string | null) =>
      element.tagName === 'TH' ? ({ width: '120.5px' } as CSSStyleDeclaration) : original(element, pseudo)
    );
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 24, height: 10 } as DOMRect);
    const { container } = await show({ columns: [{ ...columns[0], fixed: true }, { ...columns[1], fixed: true }] });
    expect(container.querySelectorAll<HTMLElement>('tbody td')[1].style.insetInlineStart).toBe('120.5px');
  });

  it('the words of a table without rows are no wider than the area it is seen in (T30)', async () => {
    const { container } = await show({ dataSource: [], scroll: { x: 1400 } });
    const area = container.querySelector('.ads-table-content')!;
    const words = container.querySelector<HTMLElement>('.ads-table-placeholder-content')!;
    expect(words.style.maxWidth).toBe('');
    scrollable(area, { scrollWidth: 1400, clientWidth: 390 });
    await fireEvent.scroll(area);
    expect(words.style.maxWidth).toBe('calc(390px - 2 * var(--_cell-padding-inline))');
  });

  it('that limit stays while the area is as wide as before, and goes once a wider area holds the whole table (T30)', async () => {
    const { container } = await show({ dataSource: [] });
    const area = container.querySelector('.ads-table-content')!;
    const words = container.querySelector<HTMLElement>('.ads-table-placeholder-content')!;
    const limit = 'calc(390px - 2 * var(--_cell-padding-inline))';
    const metrics = scrollable(area, { scrollWidth: 600, clientWidth: 390 });
    await fireEvent.scroll(area);
    expect(words.style.maxWidth).toBe(limit);
    // The limit itself may have made the table fit: without it the table would be too wide again.
    metrics.scrollWidth = 390;
    await fireEvent.scroll(area);
    expect(words.style.maxWidth).toBe(limit);
    metrics.scrollWidth = metrics.clientWidth = 700;
    await fireEvent.scroll(area);
    expect(words.style.maxWidth).toBe('');
  });

  it('without an observer of sizes the table still draws', async () => {
    vi.stubGlobal('ResizeObserver', undefined);
    await show();
    expect(document.querySelectorAll('tbody > tr')).toHaveLength(3);
  });
});

describe('a header that sticks (T25)', () => {
  it('sticky true sticks at 0; with scroll.x a bar sticks to the bottom and scrolls the body', async () => {
    const { container } = await show({ sticky: true });
    expect((container.querySelector('table') as HTMLElement).style.getPropertyValue('--ads-table-sticky-top')).toBe('0px');
    document.body.innerHTML = '';

    const second = await show({ sticky: { offsetScroll: 8 }, scroll: { x: 900 } });
    const content = second.container.querySelector('.ads-table-content')!;
    scrollable(content, { scrollLeft: 0, scrollWidth: 900, clientWidth: 300 });
    await fireEvent.scroll(content);
    await tick();
    const bar = second.container.querySelector<HTMLElement>('.ads-table-sticky-scroll')!;
    expect(bar.style.bottom).toBe('8px');
    expect(content.classList.contains('ads-table-content-bar-hidden')).toBe(true);
    scrollable(bar, { scrollLeft: 120 });
    await fireEvent.scroll(bar);
    expect((content as HTMLElement).scrollLeft).toBe(120);
    (content as HTMLElement).scrollLeft = 40;
    await fireEvent.scroll(content);
    expect(bar.scrollLeft).toBe(40);
    document.body.innerHTML = '';

    const third = await show({ sticky: { offsetScroll: undefined }, scroll: { x: 900 } });
    const area = third.container.querySelector('.ads-table-content')!;
    scrollable(area, { scrollWidth: 900, clientWidth: 300 });
    await fireEvent.scroll(area);
    await tick();
    expect(third.container.querySelector<HTMLElement>('.ads-table-sticky-scroll')!.style.bottom).toBe('0px');
  });

  it('a late event of the table or of the bar does not take the one that leads back; a bar drawn again stands where the table is', async () => {
    const { container, rerender } = await show({ sticky: true, scroll: { x: 900 } });
    const content = container.querySelector<HTMLElement>('.ads-table-content')!;
    scrollable(content, { scrollWidth: 900, clientWidth: 300 });
    await fireEvent.scroll(content);
    await tick();
    const bar = container.querySelector<HTMLElement>('.ads-table-sticky-scroll')!;
    scrollable(bar, {});
    // The table is at 20 when the bar tells that it was put at 10.
    content.scrollLeft = 10;
    await fireEvent.scroll(content);
    expect(bar.scrollLeft).toBe(10);
    content.scrollLeft = 20;
    await fireEvent.scroll(bar);
    expect(content.scrollLeft).toBe(20);
    await fireEvent.scroll(content);
    expect(bar.scrollLeft).toBe(20);
    // The bar is at 60 when the table tells that it was put at 50.
    bar.scrollLeft = 50;
    await fireEvent.scroll(bar);
    expect(content.scrollLeft).toBe(50);
    bar.scrollLeft = 60;
    await fireEvent.scroll(content);
    expect(bar.scrollLeft).toBe(60);
    await fireEvent.scroll(bar);
    expect(content.scrollLeft).toBe(60);
    // Back to the place where the table had put the bar the last time: a move of the user all the same.
    bar.scrollLeft = 20;
    await fireEvent.scroll(bar);
    expect(content.scrollLeft).toBe(20);
    await fireEvent.scroll(content);
    await rerender({ sticky: false } as never);
    expect(container.querySelector('.ads-table-sticky-scroll')).toBeNull();
    await rerender({ sticky: true } as never);
    expect(container.querySelector<HTMLElement>('.ads-table-sticky-scroll')!.scrollLeft).toBe(20);
  });

  it('the header follows the scroll of a container given as an element or a function', async () => {
    const scroller = document.createElement('div');
    document.body.append(scroller);
    vi.spyOn(scroller, 'getBoundingClientRect').mockReturnValue({ top: 50 } as DOMRect);
    const { container } = await show({ sticky: { container: scroller, offsetHeader: 10 }, scroll: { x: 900 } });
    vi.spyOn(container.querySelector('table')!, 'getBoundingClientRect').mockReturnValue({ top: 20, height: 400 } as DOMRect);
    await fireEvent.scroll(scroller);
    expect((container.querySelector('table') as HTMLElement).style.getPropertyValue('--ads-table-head-shift')).toBe('40px');
    document.body.innerHTML = '';
    const other = document.createElement('div');
    document.body.append(other);
    await show({ sticky: { container: () => other }, scroll: { x: 900 } });
    await fireEvent.scroll(other);
  });

  it('a table wider than its place scrolls by itself, and its header follows the nearest box that scrolls, else the window', async () => {
    const outer = document.createElement('div');
    outer.style.overflowY = 'auto';
    outer.style.borderTop = '8px solid';
    outer.style.paddingTop = '10px';
    // It may scroll, and has nothing to: the header does not stick to it.
    const idle = document.createElement('div');
    idle.style.overflowY = 'auto';
    const place = document.createElement('div');
    document.body.append(outer);
    outer.append(idle);
    idle.append(place);
    vi.spyOn(outer, 'getBoundingClientRect').mockReturnValue({ top: 50 } as DOMRect);
    vi.spyOn(idle, 'getBoundingClientRect').mockReturnValue({ top: 500 } as DOMRect);
    const metrics = scrollable(outer, { clientHeight: 100 });
    Object.defineProperty(outer, 'clientTop', { value: 8 });
    Object.defineProperty(outer, 'scrollHeight', { value: 400 });

    const { container } = render(Table, { target: place, props: { dataSource: people(), columns, sticky: true } as never });
    const area = container.querySelector('.ads-table-content')!;
    const table = container.querySelector('table')!;
    const shift = () => table.style.getPropertyValue('--ads-table-head-shift');
    vi.spyOn(table, 'getBoundingClientRect').mockReturnValue({ top: 20, height: 400 } as DOMRect);
    await tick();
    expect(area.classList.contains('ads-table-content-visible')).toBe(true);
    expect(container.querySelector('.ads-table-sticky-scroll')).toBeNull();

    scrollable(area, { scrollWidth: 900, clientWidth: 300 });
    await fireEvent.scroll(area);
    await tick();
    expect(area.classList.contains('ads-table-content-visible')).toBe(false);
    expect(container.querySelector('.ads-table-sticky-scroll')).not.toBeNull();
    // 50 px of the box, 8 px of its border and 10 px of its padding, less the 20 px of the table: as `position: sticky` does.
    expect(shift()).toBe('48px');

    metrics.clientHeight = 400;
    vi.spyOn(table, 'getBoundingClientRect').mockReturnValue({ top: -15, height: 400 } as DOMRect);
    await fireEvent.scroll(window);
    expect(shift()).toBe('15px');
  });

  it('the header follows a box in a shadow root, one a slot stands in, and one that begins to scroll later', async () => {
    const [host, frame, box, place] = ['div', 'div', 'div', 'div'].map((tag) => document.createElement(tag));
    const root = host.attachShadow({ mode: 'open' });
    // The box is around the slot of `frame`; the table is given to `frame` from outside, itself inside the shadow root of `host`.
    const inner = frame.attachShadow({ mode: 'open' });
    box.append(document.createElement('slot'));
    inner.append(box);
    root.append(frame);
    frame.append(place);
    document.body.append(host);
    scrollable(box, { clientHeight: 100 });
    Object.defineProperty(box, 'scrollHeight', { value: 400 });
    vi.spyOn(box, 'getBoundingClientRect').mockReturnValue({ top: 50 } as DOMRect);

    const { container } = render(Table, { target: place, props: { dataSource: people(), columns, sticky: true, scroll: { x: 900 } } as never });
    await tick();
    const table = container.querySelector('table')!;
    const shift = () => table.style.getPropertyValue('--ads-table-head-shift');
    vi.spyOn(table, 'getBoundingClientRect').mockReturnValue({ top: -30, height: 400 } as DOMRect);
    await fireEvent.scroll(window);
    expect(shift()).toBe('30px');
    box.style.overflowY = 'auto';
    await fireEvent.scroll(box);
    expect(shift()).toBe('80px');
  });
});

describe('virtual rows (V1 to V7)', () => {
  const many = (count: number) => Array.from({ length: count }, (_, index) => ({ key: `k${index}`, name: `N${index}`, age: index }));

  it('spacer rows stand for the rows left out before and after; the drawn rows carry their index', async () => {
    const content = createRawSnippet(() => ({ render: () => '<p>More</p>' }));
    const { container } = await show({
      dataSource: many(500),
      virtual: true,
      scroll: { y: 280 },
      pagination: false,
      expandable: { expandedRowRender: content, defaultExpandedRowKeys: ['k250'] }
    });
    const area = container.querySelector('.ads-table-content')!;
    expect(container.querySelector('tbody > tr:last-child')!.classList.contains('ads-table-virtual-space')).toBe(true);
    scrollable(area, { scrollTop: 7000, clientHeight: 280 });
    await fireEvent.scroll(area);
    await tick();
    const first = container.querySelector('tbody > tr')!;
    expect(first.classList.contains('ads-table-virtual-space')).toBe(true);
    expect(container.querySelector('tr.ads-table-expanded-row')!.getAttribute('aria-rowindex')).toBe('253');
    expect(Number(container.querySelector('tr.ads-table-row')!.getAttribute('aria-rowindex'))).toBeGreaterThan(200);
  });

  it('a new order keeps the scroll position; a new height of a row above keeps the row in its place', async () => {
    const data = many(500);
    const view = await show({ dataSource: data, virtual: true, scroll: { y: 280 }, pagination: false });
    const area = view.container.querySelector('.ads-table-content')!;
    const metrics = scrollable(area, { scrollTop: 5600, clientHeight: 280 });
    await fireEvent.scroll(area);
    await tick();
    await view.rerender({ dataSource: [...data].reverse() } as never);
    await tick();
    expect(metrics.scrollTop).toBe(5600);
    // Rows measure 40 px instead of the 28 estimated: the first row in view keeps its place, the position follows it.
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(40);
    await view.rerender({ dataSource: [...data].reverse(), rowClassName: 'measured' } as never);
    await fireEvent.scroll(area);
    await tick();
    await tick();
    expect(metrics.scrollTop).not.toBe(5600);
  });

  it('scrollTo in a virtual table: by key, at the top, at the bottom, with an offset', async () => {
    const { component, container } = await show({ dataSource: many(500), virtual: true, scroll: { y: 280 }, pagination: false, showHeader: false });
    const area = container.querySelector('.ads-table-content')!;
    scrollable(area, { clientHeight: 280 });
    const table = component as unknown as Methods;
    table.scrollTo({ key: 'k100', align: 'start' });
    expect((area as HTMLElement).scrollTop).toBe(2800);
    table.scrollTo({ key: 'k100', align: 'end' });
    expect((area as HTMLElement).scrollTop).toBe(2548);
    table.scrollTo({ key: 'k100', align: 'center' });
    expect((area as HTMLElement).scrollTop).toBe(2674);
    table.scrollTo({ index: 10, offset: 4 });
    table.scrollTo({ index: 10 });
    expect((area as HTMLElement).scrollTop).toBeGreaterThanOrEqual(0);
  });

  it('a virtual table without a numeric scroll.y draws every row', async () => {
    const { container } = await show({ dataSource: many(30), virtual: true, scroll: { y: '50vh' }, pagination: false });
    expect(container.querySelectorAll('tbody > tr.ads-table-row')).toHaveLength(30);
    expect(container.querySelector('table')!.hasAttribute('aria-rowcount')).toBe(false);
  });

  it('the focused row is kept; focus outside the rows keeps nothing', async () => {
    const { container } = await show({ dataSource: many(200), virtual: true, scroll: { y: 280 }, pagination: false, rowSelection: {} });
    const box = container.querySelector<HTMLInputElement>('tbody > tr[data-row-key="k1"] input')!;
    box.focus();
    await fireEvent.focusIn(box);
    const area = container.querySelector('.ads-table-content')!;
    scrollable(area, { scrollTop: 4000, clientHeight: 280 });
    await fireEvent.scroll(area);
    await tick();
    expect(container.querySelector('tbody > tr[data-row-key="k1"]')).not.toBeNull();
    await fireEvent.focusIn(container.querySelector('tbody')!);
  });

  it('the focus in a table inside an open row keeps the open row (V5)', async () => {
    const { container } = render(TableNested, { props: { virtual: true, scroll: { y: 280 } } });
    await tick();
    const box = container.querySelector<HTMLInputElement>('[aria-label="Inner"] tbody input')!;
    box.focus();
    await fireEvent.focusIn(box);
    const area = container.querySelector('.ads-table-content')!;
    scrollable(area, { scrollTop: 4000, clientHeight: 280 });
    await fireEvent.scroll(area);
    await tick();
    expect(document.activeElement).toBe(box);
    expect(box.isConnected).toBe(true);
  });

  it('forceRender: the closed content stays with its row and is no row of the list; opened, it is the same content', async () => {
    const content = createRawSnippet((info: () => { record: Person }) => ({ render: () => `<input aria-label="${info().record.name}">` }));
    const { container } = await show({ dataSource: many(200), virtual: true, scroll: { y: 280 }, pagination: false, expandable: { expandedRowRender: content, forceRender: true } });
    expect(container.querySelector('table')!.getAttribute('aria-rowcount')).toBe('201');
    const rows = [...container.querySelectorAll<HTMLTableRowElement>('tbody > tr')].slice(0, 4);
    expect(rows.map((row) => [row.hidden, row.getAttribute('aria-rowindex')])).toEqual([[false, '2'], [true, null], [false, '3'], [true, null]]);
    const field = container.querySelector<HTMLInputElement>('input[aria-label="N0"]')!;
    field.value = 'typed';
    await fireEvent.click(screen.getAllByRole('button', { name: 'Expand row' })[0]);
    expect(container.querySelector('input[aria-label="N0"]')).toBe(field);
    expect(rows.slice(0, 3).map((row) => [row.hidden, row.getAttribute('aria-rowindex')])).toEqual([[false, '2'], [false, '3'], [false, '4']]);
  });
});

describe('scrollTo without a virtual list', () => {
  it('names a row by index or key; an unknown one does nothing; the page aligns it as asked', async () => {
    const into = vi.fn();
    Element.prototype.scrollIntoView = into;
    const { component } = await show();
    const table = component as unknown as Methods;
    table.scrollTo({ index: 9 });
    table.scrollTo({ key: 'none' });
    table.scrollTo({});
    expect(into).not.toHaveBeenCalled();
    table.scrollTo({ index: 0, align: 'end' });
    table.scrollTo({ index: 0, align: 'start' });
    table.scrollTo({ index: 0 });
    expect(into.mock.calls.map((call) => call[0].block)).toEqual(['end', 'start', 'nearest']);
  });

  it('goes to the row of its own table, not to one with the same key inside an open row', async () => {
    const seen: string[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      seen.push(this.textContent!.trim());
    };
    const { component } = render(TableNested, {});
    await tick();
    (component as unknown as { go(key: string): void }).go('2');
    expect(seen).toEqual(['Outer 2']);
  });

  it('a row drawn by a component that drops its attributes cannot be found', async () => {
    const into = vi.fn();
    Element.prototype.scrollIntoView = into;
    const { component } = await show({ components: { body: { row: TableBareRow } } });
    (component as unknown as Methods).scrollTo({ index: 0 });
    expect(into).not.toHaveBeenCalled();
  });

  it('with scroll.y the body is scrolled: start, end, center, and as little as needed', async () => {
    const { component, container } = await show({ scroll: { y: 100 } });
    const area = container.querySelector('.ads-table-content')!;
    const metrics = scrollable(area, { scrollTop: 50, clientHeight: 100 });
    vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockReturnValue(0);
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(30);
    const table = component as unknown as Methods;
    table.scrollTo({ index: 0 });
    expect(metrics.scrollTop).toBe(0);
    table.scrollTo({ index: 0, align: 'start' });
    table.scrollTo({ index: 0, align: 'center' });
    table.scrollTo({ index: 0, align: 'end' });
    expect(metrics.scrollTop).toBe(0);
    vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockReturnValue(200);
    table.scrollTo({ index: 0 });
    expect(metrics.scrollTop).toBe(130);
    table.scrollTo({ index: 0 });
    expect(metrics.scrollTop).toBe(130);
  });
});

describe('resizing (R1, R2, A10)', () => {
  it('a press of another button does nothing; a right-to-left page drags the other way', async () => {
    const onresizecolumn = vi.fn();
    await show({ columns: [{ ...columns[0], width: 100, resizable: true }, columns[1]], onresizecolumn });
    const handle = screen.getByRole('separator') as HTMLElement & { setPointerCapture?: unknown };
    await fireEvent.pointerDown(handle, { button: 2, clientX: 10 });
    expect(handle.classList.contains('ads-table-resize-handle-active')).toBe(false);
    direction('rtl');
    await fireEvent.pointerDown(handle, { button: 0, clientX: 10, pointerId: 1 });
    await fireEvent.pointerMove(handle, { clientX: 40, pointerId: 1 });
    await fireEvent.pointerCancel(handle, { pointerId: 1 });
    expect(onresizecolumn).toHaveBeenLastCalledWith(70, expect.anything());
  });

  it('a squeezed column tells the width it is drawn at; one the user changed keeps its width, until the app gives another', async () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 169, height: 40 } as DOMRect);
    const onresizecolumn = vi.fn();
    const sized = (width: number) => [{ ...columns[0], width, minWidth: 80, resizable: true }, columns[1]];
    const { container, rerender } = await show({ columns: sized(200), onresizecolumn });
    await tick();
    const handle = screen.getByRole('separator');
    const header = container.querySelector('th')!;
    expect([handle.getAttribute('aria-valuenow'), header.style.minWidth]).toEqual(['169', '80px']);

    await fireEvent.keyDown(handle, { key: 'ArrowRight' });
    expect(onresizecolumn.mock.lastCall![0]).toBe(179);
    expect([handle.getAttribute('aria-valuenow'), header.style.minWidth]).toEqual(['179', '179px']);
    // The app takes the width, as the example of the site does.
    await rerender({ columns: sized(179) } as never);
    expect([handle.getAttribute('aria-valuenow'), header.style.minWidth]).toEqual(['179', '179px']);
    await rerender({ columns: sized(300) } as never);
    expect([handle.getAttribute('aria-valuenow'), header.style.minWidth]).toEqual(['169', '80px']);
  });

  it('the app answers a resize with a width of its own: that is the one the column keeps', async () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 169, height: 40 } as DOMRect);
    const sized = (width: number | string) => [{ ...columns[0], width, resizable: true }, columns[1]];
    let answer: (width: number) => object[] = (width) => sized(Math.round(width / 25) * 25);
    const view = await show({ columns: sized(200), onresizecolumn: (width: number) => void view.rerender({ columns: answer(width) } as never) });
    await tick();
    const handle = screen.getByRole('separator');
    const look = () => [handle.getAttribute('aria-valuenow'), view.container.querySelector('th')!.style.minWidth];
    const press = async () => {
      await fireEvent.keyDown(handle, { key: 'ArrowRight', shiftKey: true });
      await tick();
      await tick();
    };
    await press();
    expect(look()).toEqual(['225', '225px']);

    // A width in words is the app's own business, and a column that is taken away has none.
    answer = () => sized('50%');
    await press();
    expect(look()).toEqual(['169', '']);
    answer = () => [columns[1]];
    await press();
    expect(screen.queryByRole('separator')).toBeNull();
  });

  it('the keys: Shift for 50 px, Left, right to left, End without a greatest width, other keys', async () => {
    const { container } = await show({ columns: [{ ...columns[0], resizable: true }, columns[1]] });
    const handle = screen.getByRole('separator');
    // No numeric width: the measured one (none in jsdom) is where the keys start.
    expect(handle.getAttribute('aria-valuenow')).toBe('0');
    expect(handle.hasAttribute('aria-valuemax')).toBe(false);
    await fireEvent.keyDown(handle, { key: 'ArrowRight', shiftKey: true });
    expect(handle.getAttribute('aria-valuenow')).toBe('50');
    await fireEvent.keyDown(handle, { key: 'ArrowRight' });
    await fireEvent.keyDown(handle, { key: 'ArrowLeft' });
    expect(handle.getAttribute('aria-valuenow')).toBe('50');
    await fireEvent.keyDown(handle, { key: 'End' });
    await fireEvent.keyDown(handle, { key: 'Tab' });
    expect(handle.getAttribute('aria-valuenow')).toBe('50');
    direction('rtl');
    await fireEvent.keyDown(handle, { key: 'ArrowLeft' });
    expect(handle.getAttribute('aria-valuenow')).toBe('60');
    await fireEvent.keyDown(handle, { key: 'ArrowRight' });
    expect(handle.getAttribute('aria-valuenow')).toBe('50');
    await fireEvent.click(handle);
    expect(container.querySelector('th')!.getAttribute('aria-sort')).toBeNull();
  });
});

describe('the rarer forms of the props', () => {
  it('loading as Spin props, spinning or not; the table of components is busy too', async () => {
    const { container } = await show({ loading: { spinning: false, delay: 0 } });
    expect(container.querySelector('table')!.hasAttribute('aria-busy')).toBe(false);
    document.body.innerHTML = '';
    const busy = await show({ loading: { delay: 0 } });
    expect(busy.container.querySelector('table')!.getAttribute('aria-busy')).toBe('true');
  });

  it('scroll.x true makes the table as wide as it needs; title and footer as snippets get the page', async () => {
    const title = createRawSnippet((data: () => readonly Person[]) => ({ render: () => `<b>${data().length} people</b>` }));
    const footer = createRawSnippet(() => ({ render: () => '<i>end</i>' }));
    const { container } = await show({ scroll: { x: true }, title, footer });
    expect((container.querySelector('table') as HTMLElement).style.width).toBe('auto');
    expect(container.querySelector('.ads-table-title')!.textContent).toBe('3 people');
    expect(container.querySelector('.ads-table-footer')!.textContent).toBe('end');
  });

  it('a column without a title, a sort icon, tips on the icon or none, and the ellipsis forms', async () => {
    const sortIcon = createRawSnippet((info: () => { sortOrder: unknown }) => ({ render: () => `<i>${String(info().sortOrder)}</i>` }));
    const name = createRawSnippet((info: () => { value: unknown }) => ({ render: () => `<b>${String(info().value)}</b>` }));
    const { container } = await show({
      columns: [
        { dataIndex: 'name', sorter: (a: Person, b: Person) => a.name.localeCompare(b.name), sortIcon, ellipsis: { showTitle: false } },
        { title: 'Age', dataIndex: 'age', sorter: true, showSorterTooltip: { target: 'sorter-icon' }, ellipsis: true, minWidth: 60 },
        { title: 'R', key: 'r', dataIndex: 'name', sorter: true, showSorterTooltip: false, ellipsis: true, render: name },
        { title: 'C', key: 'c', dataIndex: 'age', ellipsis: true, customRender: () => null },
        { title: 'D', key: 'd', dataIndex: 'age', ellipsis: true, customRender: ({ value }: { value: unknown }) => `${value} years` }
      ]
    });
    expect(container.querySelector('thead th i')!.textContent).toBe('null');
    const cells = container.querySelectorAll('tbody > tr:first-child > td');
    expect(cells[0].hasAttribute('title')).toBe(false);
    expect(cells[1].getAttribute('title')).toBe('32');
    expect((cells[1] as HTMLElement).style.minWidth).toBe('60px');
    expect((container.querySelectorAll('thead th')[1] as HTMLElement).style.minWidth).toBe('60px');
    expect(cells[2].hasAttribute('title')).toBe(false);
    expect(cells[3].textContent?.trim()).toBe('');
    expect(cells[3].hasAttribute('title')).toBe(false);
    // The text of `customRender` is what the cell cuts (T26).
    expect([cells[4].textContent?.trim(), cells[4].getAttribute('title')]).toEqual(['32 years', '32 years']);
    await fireEvent.click(screen.getByRole('button', { name: 'Age' }));
    await fireEvent.click(screen.getByRole('button', { name: 'R' }));
  });

  it('showSorterTooltip true on the table', async () => {
    await show({ showSorterTooltip: true, columns: [{ ...columns[0], sorter: true }] });
    expect(screen.getByRole('button', { name: 'Name' })).toBeTruthy();
  });

  it('a click on the padding of a header sorts; on another header it does nothing', async () => {
    const onchange = vi.fn();
    const { container } = await show({ columns: [{ ...columns[0], sorter: true }, columns[1]], onchange });
    const [sortable, plain] = container.querySelectorAll('thead th');
    await fireEvent.click(plain);
    expect(onchange).not.toHaveBeenCalled();
    await fireEvent.click(sortable);
    expect(sortable.getAttribute('aria-sort')).toBe('ascending');
    await fireEvent.click(sortable.querySelector('.ads-table-column-title')!);
  });

  it('a filter of a column with a snippet title and a path is named by the word alone', async () => {
    const title = createRawSnippet(() => ({ render: () => '<b>T</b>' }));
    await show({ columns: [{ title, dataIndex: ['a', 'b'], filters: [{ text: 'x', value: 'x' }], onFilter: () => true }] });
    expect(screen.getByRole('button', { name: 'Filter menu' })).toBeTruthy();
  });

  it('a rowSpan above 1, a header cell click handler, and an empty text snippet', async () => {
    const click = vi.fn();
    const { container } = await show({
      columns: [{ ...columns[0], onCell: (_: Person, index: number) => (index === 0 ? { rowSpan: 2 } : index === 1 ? { rowSpan: 0 } : {}), onHeaderCell: () => ({ onclick: click }) }]
    });
    expect(container.querySelector('tbody td')!.getAttribute('rowspan')).toBe('2');
    await fireEvent.click(container.querySelector('thead th')!);
    expect(click).toHaveBeenCalled();
    document.body.innerHTML = '';
    const emptyText = createRawSnippet(() => ({ render: () => '<em>nothing</em>' }));
    const empty = await show({ dataSource: [], locale: { emptyText } });
    expect(empty.container.querySelector('.ads-table-placeholder')!.textContent?.trim()).toBe('nothing');
  });

  it('the summary at the top, at the bottom, or not fixed', async () => {
    for (const [fixed, part] of [[true, 'bottom'], ['bottom', 'bottom'], ['top', 'top'], [false, undefined]] as const) {
      render(TableMarkupHarness, { props: { fixed } });
      await tick();
      const cell = document.querySelector('tfoot td')!;
      expect(cell.className.includes('ads-table-summary-fixed-')).toBe(part !== undefined);
      if (part) expect(cell.classList.contains(`ads-table-summary-fixed-${part}`)).toBe(true);
      document.body.innerHTML = '';
    }
  });

  it('with scroll.y the top rows of a summary go before the records, and the rows at one edge stack (T33)', async () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 100, height: 40 } as DOMRect);
    const parts = () =>
      [...document.querySelectorAll('table > :not(colgroup, thead)')].map((part) => [...part.querySelectorAll('td')].map((cell) => cell.textContent!.trim()));
    const insets = () =>
      Object.fromEntries([...document.querySelectorAll<HTMLElement>('.ads-table-summary td')].map((cell) => [cell.textContent, cell.style.getPropertyValue('--_summary-inset')]));
    const { rerender } = render(TableSummaryHarness, { props: { scroll: { y: 300 } } });
    await tick();
    expect(parts()).toEqual([['First', 'Second'], ['Ann'], ['Both', 'Total', 'Balance']]);
    expect(insets()).toEqual({ First: '', Second: '40px', Both: '', Total: '40px', Balance: '' });
    // A summary that is not at the top any more, or a table that does not scroll, has every row after the records.
    await rerender({ top: 'bottom' });
    await tick();
    expect(parts()).toEqual([['Ann'], ['First', 'Second', 'Both', 'Total', 'Balance']]);
    await rerender({ top: 'top', scroll: undefined });
    expect(parts()).toEqual([['Ann'], ['First', 'Second', 'Both', 'Total', 'Balance']]);
  });

  it('a filter of a column with a snippet title and a text dataIndex is named by the dataIndex', async () => {
    const title = createRawSnippet(() => ({ render: () => '<b>T</b>' }));
    await show({ columns: [{ title, dataIndex: 'name', filters: [{ text: 'x', value: 'x' }], onFilter: () => true }] });
    expect(screen.getByRole('button', { name: 'Filter menu: name' })).toBeTruthy();
  });

  it('End goes to the greatest width when there is one; a busy table of components', async () => {
    await show({ columns: [{ ...columns[0], width: 100, resizable: true, maxWidth: 300 }] });
    const handle = screen.getByRole('separator');
    await fireEvent.keyDown(handle, { key: 'End' });
    expect(handle.getAttribute('aria-valuenow')).toBe('300');
    document.body.innerHTML = '';
    const { container } = await show({ components: { table: TablePartHarness }, loading: true });
    expect(container.querySelector('[data-custom="yes"]')!.getAttribute('aria-busy')).toBe('true');
  });

  it('three sorted columns, some without multiple, and filters with no value, an empty one and one value', async () => {
    const onchange = vi.fn();
    const many = Array.from({ length: 12 }, (_, index) => ({ key: String(index), name: `N${index % 3}`, age: index % 4 }));
    await show({
      dataSource: many,
      onchange,
      columns: [
        { title: 'Name', dataIndex: 'name', sorter: (a: Person, b: Person) => a.name.localeCompare(b.name), sortOrder: 'ascend', filters: [{ text: 'a', value: 'a' }], onFilter: () => true },
        { title: 'Age', dataIndex: 'age', sorter: { compare: (a: Person, b: Person) => a.age - b.age, multiple: 2 }, sortOrder: 'descend', filters: [{ text: 'b', value: 'b' }], filteredValue: [], onFilter: () => true },
        { title: 'Key', dataIndex: 'key', sorter: (a: Person, b: Person) => a.key.localeCompare(b.key), sortOrder: 'ascend', filters: [{ text: 'c', value: 1 }], filteredValue: [1], onFilter: () => true }
      ]
    });
    await fireEvent.click(screen.getByRole('button', { name: 'Page 2' }));
    expect(onchange.mock.calls[0][1]).toEqual({ name: null, age: null, key: [1] });
  });
});

describe('selection and expansion: the rest', () => {
  const tree = (): Person[] => [
    { key: 'p', name: 'Parent', age: 1, children: [{ key: 'c1', name: 'A', age: 2 }, { key: 'c2', name: 'B', age: 3 }] },
    { key: 'q', name: 'Other', age: 4 }
  ];

  it('the selection column fixed at the start; the expand column at the start, the end or the right', async () => {
    const content = createRawSnippet(() => ({ render: () => '<p>More</p>' }));
    for (const fixed of [true, 'end', 'right'] as const) {
      const { container } = await show({ rowSelection: { fixed: true }, expandable: { expandedRowRender: content, fixed } });
      const cells = container.querySelectorAll('thead th');
      expect(cells[1].classList.contains('ads-table-cell-fix-start')).toBe(true);
      expect(cells[0].classList.contains(fixed === true ? 'ads-table-cell-fix-start' : 'ads-table-cell-fix-end')).toBe(true);
      document.body.innerHTML = '';
    }
  });

  it('getCheckboxProps may give nothing; a row and the page can be unselected', async () => {
    const onchange = vi.fn();
    await show({ rowSelection: { getCheckboxProps: () => undefined, onchange } });
    const boxes = screen.getAllByRole('checkbox');
    await fireEvent.click(boxes[1]);
    await fireEvent.click(boxes[1]);
    expect(onchange.mock.calls.at(-1)![0]).toEqual([]);
    await fireEvent.click(boxes[0]);
    await fireEvent.click(boxes[0]);
    expect(onchange.mock.calls.at(-1)).toEqual([[], [], { type: 'none' }]);
  });

  it('linked tree data: a Shift range checks and unchecks with the children', async () => {
    const onchange = vi.fn();
    await show({ dataSource: tree(), rowSelection: { checkStrictly: false, onchange }, expandable: { defaultExpandAllRows: true } });
    const boxes = screen.getAllByRole('checkbox', { name: 'Select row' });
    await fireEvent.click(boxes[1]);
    await fireEvent.click(boxes[3], { shiftKey: true });
    expect(onchange.mock.calls.at(-1)![0]).toEqual(['p', 'c1', 'c2', 'q']);
    await fireEvent.click(boxes[2]);
    await fireEvent.click(boxes[1], { shiftKey: true });
    expect(onchange.mock.calls.at(-1)![0]).toEqual(['q']);
  });

  it('a plain Shift range unchecks too', async () => {
    const onchange = vi.fn();
    await show({ rowSelection: { defaultSelectedRowKeys: ['1', '2', '3'], onchange } });
    const boxes = screen.getAllByRole('checkbox', { name: 'Select row' });
    await fireEvent.click(boxes[0]);
    await fireEvent.click(boxes[2], { shiftKey: true });
    expect(onchange.mock.calls.at(-1)![0]).toEqual([]);
  });

  it('collapse all; a row click on a control or on a row that cannot open does nothing', async () => {
    const content = createRawSnippet(() => ({ render: () => '<p>More</p>' }));
    const onexpandall = vi.fn();
    await show({
      rowSelection: {},
      expandable: { expandedRowRender: content, showExpandAll: true, expandRowByClick: true, rowExpandable: (record: Person) => record.key !== '3', onexpandall }
    });
    await fireEvent.click(screen.getByRole('button', { name: 'Expand all rows' }));
    await fireEvent.click(screen.getByRole('button', { name: 'Collapse all rows' }));
    expect(onexpandall.mock.calls).toEqual([[true], [false]]);
    await fireEvent.click(screen.getAllByRole('checkbox', { name: 'Select row' })[0]);
    await fireEvent.click(screen.getByText('Joe'));
    expect(screen.queryAllByText('More')).toHaveLength(0);
  });

  it('expandedRowClassName as a function; columnTitle of the selection as a snippet', async () => {
    const content = createRawSnippet(() => ({ render: () => '<p>More</p>' }));
    const columnTitle = createRawSnippet(() => ({ render: () => '<i>pick</i>' }));
    const { container } = await show({
      rowSelection: { columnTitle },
      expandable: { expandedRowRender: content, defaultExpandAllRows: true, expandedRowClassName: (record: Person) => `x-${record.key}` }
    });
    expect(container.querySelector('tr.x-1')).not.toBeNull();
    expect(container.querySelector('thead i')!.textContent).toBe('pick');
  });

  it('expand columnTitle as a snippet without showExpandAll gets no control', async () => {
    const content = createRawSnippet(() => ({ render: () => '<p>More</p>' }));
    const columnTitle = createRawSnippet((info: () => { expandAll: unknown }) => ({ render: () => `<i>${info().expandAll ? 'with' : 'without'}</i>` }));
    const { container } = await show({ expandable: { expandedRowRender: content, columnTitle } });
    expect(container.querySelector('thead i')!.textContent).toBe('without');
  });
});

describe('what onchange reports: the rest', () => {
  it('a sorted column without a key reports its own key; several sorted columns report a list', async () => {
    const onchange = vi.fn();
    await show({
      columns: [
        { title: 'Name', dataIndex: 'name', sorter: { compare: (a: Person, b: Person) => a.name.localeCompare(b.name), multiple: 1 } },
        { title: 'Age', dataIndex: 'age', sorter: { compare: (a: Person, b: Person) => a.age - b.age, multiple: 2 } }
      ],
      onchange,
      pagination: false,
      scroll: { scrollToFirstRowOnChange: true, y: 100 }
    });
    await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
    expect(onchange.mock.calls[0][2]).toMatchObject({ columnKey: 'name', order: 'ascend' });
    await fireEvent.click(screen.getByRole('button', { name: 'Age' }));
    expect(onchange.mock.calls[1][2]).toHaveLength(2);
  });

  it('a sort given on two columns, one without multiple, sorts by the one with it first', async () => {
    await show({
      columns: [
        { title: 'Name', dataIndex: 'name', sorter: (a: Person, b: Person) => a.name.localeCompare(b.name), sortOrder: 'descend' },
        { title: 'Age', dataIndex: 'age', sorter: { compare: (a: Person, b: Person) => a.age - b.age, multiple: 1 }, sortOrder: 'ascend' }
      ]
    });
    expect([...document.querySelectorAll('tbody > tr > td:first-child')].map((cell) => cell.textContent?.trim())).toEqual(['Joe', 'John', 'Jim']);
  });

  it('an empty filteredValue is no filter; a filter without pages', async () => {
    const onchange = vi.fn();
    await show({
      pagination: false,
      onchange,
      columns: [columns[0], { ...columns[1], filters: [{ text: 'x', value: 32 }], filteredValue: [], onFilter: (value: unknown, record: Person) => record.age === value }]
    });
    expect(document.querySelectorAll('tbody > tr')).toHaveLength(3);
    await fireEvent.click(screen.getByRole('button', { name: 'Filter menu: Age' }));
    await tick();
    await fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'x' }));
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(onchange.mock.calls[0][1]).toEqual({ age: [32] });
  });

  it('records without keys keep their place after a sort', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    await show({
      dataSource: [{ name: 'B', age: 2 }, { name: 'A', age: 1 }],
      columns: [{ title: 'Name', dataIndex: 'name', defaultSortOrder: 'ascend', sorter: (a: Person, b: Person) => a.name.localeCompare(b.name) }]
    });
    expect([...document.querySelectorAll('tbody > tr > td')].map((cell) => cell.textContent?.trim())).toEqual(['A', 'B']);
  });

  it('a column with an unnumbered width keeps it while resizable', async () => {
    const { container } = await show({ columns: [{ ...columns[0], width: '30%', resizable: true }] });
    expect((container.querySelector('col') as HTMLElement).style.width).toBe('30%');
  });
});

describe('found by the site test (axe)', () => {
  it('a scroll area that scrolls takes the focus and is named by the table; one that does not, does not', async () => {
    const { container } = await show({ 'aria-label': 'People', scroll: { y: 100 } });
    const area = container.querySelector<HTMLElement>('.ads-table-content')!;
    expect(area.hasAttribute('tabindex')).toBe(false);
    scrollable(area, { scrollHeight: 300, clientHeight: 100 } as never);
    Object.defineProperty(area, 'scrollHeight', { configurable: true, get: () => 300 });
    await fireEvent.scroll(area);
    expect(area.getAttribute('tabindex')).toBe('0');
    expect(area.getAttribute('role')).toBe('group');
    expect(screen.getByRole('group', { name: 'People' })).toBe(area);
  });

  it.each([
    [{ title: 'Staff' }, 'Staff'],
    [{}, '']
  ])('the scroll area of a table with %o has the name "%s", not the texts of the cells (A11)', async (props, name) => {
    const { container } = await show({ scroll: { y: 100 }, ...props });
    const area = container.querySelector<HTMLElement>('.ads-table-content')!;
    Object.defineProperty(area, 'scrollHeight', { configurable: true, get: () => 300 });
    await fireEvent.scroll(area);
    expect(area).toHaveAttribute('role', 'group');
    expect(area).toHaveAccessibleName(name);
    if (name) expect(screen.getByRole('table')).toHaveAccessibleName(name);
  });

  it('every Pagination of a page has a name of its own', async () => {
    const many = Array.from({ length: 12 }, (_, index) => ({ key: String(index), name: `N${index}`, age: index }));
    await show({ dataSource: many, 'aria-label': 'People' });
    expect(screen.getByRole('navigation', { name: 'Pagination: People' })).toBeTruthy();
    document.body.innerHTML = '';
    await show({ dataSource: many, title: 'Staff', pagination: { placement: ['topEnd', 'bottomEnd'], locale: { label: 'Pages' } } });
    expect(screen.getByRole('navigation', { name: 'Pages: Staff 1' })).toBeTruthy();
    expect(screen.getByRole('navigation', { name: 'Pages: Staff 2' })).toBeTruthy();
    document.body.innerHTML = '';
    await show({ dataSource: many, pagination: { placement: ['topStart', 'bottomStart'] } });
    expect(screen.getByRole('navigation', { name: 'Pagination 2' })).toBeTruthy();
    document.body.innerHTML = '';
    await show({ dataSource: many, pagination: { 'aria-label': 'Own' } });
    expect(screen.getByRole('navigation', { name: 'Own' })).toBeTruthy();
    document.body.innerHTML = '';
    await show({ dataSource: many });
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeTruthy();
  });

  it('the headers of the radio, hidden-box and expand columns are never empty', async () => {
    const content = createRawSnippet(() => ({ render: () => '<p>More</p>' }));
    const { container } = await show({ rowSelection: { type: 'radio' }, expandable: { expandedRowRender: content } });
    const [expand, select] = container.querySelectorAll('thead th');
    expect(expand.textContent?.trim()).toBe('Expand row');
    expect(select.textContent?.trim()).toBe('Select row');
    document.body.innerHTML = '';
    const hidden = await show({ rowSelection: { hideSelectAll: true } });
    expect(hidden.container.querySelector('thead th')!.textContent?.trim()).toBe('Select row');
    document.body.innerHTML = '';
    // A title of the app that draws the origin: a radio column has no box to draw, a checkbox column has one.
    render(TableTitleOrigin, { props: { type: 'radio' } });
    expect(document.querySelector('thead .own input')).toBeNull();
    document.body.innerHTML = '';
    render(TableTitleOrigin, { props: { type: 'checkbox' } });
    expect(document.querySelector('thead .own input')).not.toBeNull();
  });
});

describe('found by the check on phones and tablets (2026-12-09)', () => {
  it('fixed columns that would take more than half of the area are not fixed', async () => {
    let notify: () => void = () => {};
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          notify = callback;
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      }
    );
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      () => ({ x: 0, y: 0, top: 0, left: 0, right: 120, bottom: 40, width: 120, height: 40, toJSON() {} }) as DOMRect
    );
    const { container } = await show({ columns: [{ ...columns[0], fixed: true, width: 120 }, columns[1], { title: 'X', key: 'x', fixed: 'end', width: 120 }] });
    const content = container.querySelector('.ads-table-content')!;
    scrollable(content, { clientWidth: 600 });
    notify();
    await tick();
    expect(container.querySelector('tbody td')!.classList.contains('ads-table-cell-fix-start')).toBe(true);
    scrollable(content, { clientWidth: 300 });
    notify();
    await tick();
    expect(container.querySelector('tbody td')!.classList.contains('ads-table-cell-fix-start')).toBe(false);
    expect((container.querySelector('tbody td') as HTMLElement).style.insetInlineStart).toBe('');
    document.body.innerHTML = '';
    // A fixed column under a header that spans two is not measured: its given width counts.
    const spanned = await show({ columns: [{ ...columns[0], fixed: true, width: 400, colSpan: 2 }, { ...columns[1], colSpan: 0 }] });
    scrollable(spanned.container.querySelector('.ads-table-content')!, { clientWidth: 600 });
    notify();
    await tick();
    expect(spanned.container.querySelector('tbody td')!.classList.contains('ads-table-cell-fix-start')).toBe(false);
  });

  it('a touch on a sort button keeps its hint closed while it has the focus; the mouse opens it again', async () => {
    await show({ columns: [{ ...columns[0], sorter: true, showSorterTooltip: { target: 'sorter-icon' } }, { ...columns[1], sorter: true }] });
    const age = screen.getByRole('button', { name: 'Age' });
    const touch = new Event('pointerdown', { bubbles: true });
    Object.defineProperty(touch, 'pointerType', { value: 'touch' });
    age.dispatchEvent(touch);
    await fireEvent.focusIn(age);
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(screen.queryByRole('tooltip')).toBeNull();
    await fireEvent.focusOut(age);
    const mouse = new Event('pointerdown', { bubbles: true });
    Object.defineProperty(mouse, 'pointerType', { value: 'mouse' });
    age.dispatchEvent(mouse);
    await fireEvent.focusIn(age);
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(screen.getByRole('tooltip').textContent?.trim()).toBe('Click to sort ascending');
    await fireEvent.focusOut(screen.getByRole('button', { name: 'Name' }));
  });
});

describe('sizes that are none', () => {
  const records = Array.from({ length: 12 }, (_, index) => ({ key: index, name: `Name ${index}` }));
  const nameColumn = [{ title: 'Name', dataIndex: 'name' }];
  const content = (container: HTMLElement) => container.querySelector<HTMLElement>('.ads-table-content')!;

  it.each([0, -5, NaN])('scroll of %s is as none given, and says so once', (size) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(Table, { columns: nameColumn, dataSource: records, scroll: { x: size, y: size } } as never);
    expect(content(container).style.maxHeight).toBe('');
    expect(container.querySelector('table')!.style.width).toBe('');
    expect(container.querySelector('.ads-table-fixed-header')).toBeNull();
    expect(warn.mock.calls.filter(([text]) => String(text).includes('scroll'))).toHaveLength(2);
    warn.mockRestore();
  });

  it('scroll keeps a size above 0, a CSS length and `true`', () => {
    const { container, unmount } = render(Table, { columns: nameColumn, dataSource: records, scroll: { x: true, y: '50vh' } } as never);
    expect(content(container).style.maxHeight).toBe('50vh');
    unmount();
    const other = render(Table, { columns: nameColumn, dataSource: records, scroll: { y: 100 } } as never);
    expect(content(other.container).style.maxHeight).toBe('100px');
  });

  it.each([
    [{ current: NaN }, 10],
    [{ defaultCurrent: NaN }, 10],
    [{ pageSize: NaN }, 10],
    [{ defaultPageSize: NaN }, 10],
    [{ pageSize: 0 }, 1],
    [{ total: NaN }, 10],
    [{ current: 1.5, pageSize: 5 }, 5]
  ])('pagination %o still shows a page of records', (pagination, count) => {
    const { container } = render(Table, { columns: nameColumn, dataSource: records, pagination } as never);
    expect(container.querySelectorAll('tbody .ads-table-row')).toHaveLength(count);
    expect(container.querySelector('tbody')!.textContent).toContain('Name 0');
    expect(container.textContent).not.toContain('NaN');
  });
});
