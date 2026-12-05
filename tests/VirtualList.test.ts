// The virtual list (specs/vlist.md). jsdom has no layout: heights, widths and the scroll position are given to the elements,
// and the observer and the frames are driven by hand. The real layout is in e2e/vlist.spec.ts.
import { fireEvent, render } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import VirtualList from '../src/lib/internal/vlist/VirtualList.svelte';
import VirtualListHarness from './fixtures/VirtualListHarness.svelte';

interface Item {
  id: string;
}

const items = (count: number, from = 0): Item[] => Array.from({ length: count }, (_, index) => ({ id: `r${from + index}` }));

const row = createRawSnippet<[Item, number]>((item) => ({
  render: () => `<div class="cell">${item().id}</div>`
}));

const getKey = (item: Item) => item.id;

/** The heights the "layout" gives to rows by their text; a row not named is `rowHeight` high. */
let heights: Record<string, number> = {};
let rowHeight = 0;
let widths: Record<string, number> = {};
let observers: FakeResizeObserver[] = [];
let frames = new Map<number, FrameRequestCallback>();
let frameCount = 0;

class FakeResizeObserver {
  observed = new Set<Element>();
  disconnected = false;
  constructor(private callback: () => void) {
    observers.push(this);
  }
  observe(element: Element) {
    this.observed.add(element);
  }
  unobserve(element: Element) {
    this.observed.delete(element);
  }
  disconnect() {
    this.disconnected = true;
  }
  fire() {
    this.callback();
  }
}

const text = (element: Element) => element.textContent?.trim() ?? '';
const isRow = (element: Element) => element.classList.contains('ads-vlist-row');

const originals = new Map<string, PropertyDescriptor | undefined>();

function layout(name: string, get: (this: HTMLElement) => number) {
  originals.set(name, Object.getOwnPropertyDescriptor(HTMLElement.prototype, name));
  Object.defineProperty(HTMLElement.prototype, name, { configurable: true, get });
}

beforeEach(() => {
  heights = {};
  widths = {};
  rowHeight = 0;
  observers = [];
  frames = new Map();
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    frames.set(++frameCount, callback);
    return frameCount;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
  layout('offsetHeight', function () {
    return isRow(this) ? (heights[text(this)] ?? rowHeight) : 0;
  });
  layout('scrollWidth', function () {
    return isRow(this) ? (widths[text(this)] ?? 100) : 0;
  });
  layout('clientWidth', function () {
    return isRow(this) ? 100 : 0;
  });
  // The rows of a list that draws them all stand one under another, 20 px each.
  layout('offsetTop', function () {
    return Number(this.dataset.vlistIndex) * 20;
  });
});

afterEach(() => {
  for (const [name, descriptor] of originals) {
    if (descriptor) Object.defineProperty(HTMLElement.prototype, name, descriptor);
    else delete (HTMLElement.prototype as unknown as Record<string, unknown>)[name];
  }
  originals.clear();
  vi.unstubAllGlobals();
});

async function runFrames() {
  const due = [...frames.values()];
  frames.clear();
  for (const callback of due) callback(0);
  await tick();
}

/** A list in jsdom with a scroll position of its own. */
async function setup(props: Record<string, unknown> = {}) {
  const view = render(VirtualList<Item>, { props: { items: items(1000), getKey, row, height: 200, itemHeight: 20, ...props } });
  const scroller = view.container.querySelector<HTMLDivElement>('.ads-vlist')!;
  let position = 0;
  let farthest = Number.POSITIVE_INFINITY;
  Object.defineProperty(scroller, 'scrollTop', {
    configurable: true,
    get: () => position,
    set: (next: number) => {
      position = Math.max(0, Math.min(next, farthest));
    }
  });
  await tick();
  const list = view.component as unknown as {
    scrollTo(options: Record<string, unknown>): void;
    element(): HTMLDivElement | undefined;
  };
  return {
    ...view,
    list,
    scroller,
    position: () => position,
    clamp: (max: number) => (farthest = max),
    /** The user scrolls. */
    async scroll(to: number) {
      position = to;
      await fireEvent.scroll(scroller);
    },
    drawn: () => Array.from(view.container.querySelectorAll('.cell'), (cell) => cell.textContent),
    margins: () => Array.from(view.container.querySelectorAll<HTMLElement>('.ads-vlist-row'), (element) => element.style.marginTop),
    after: () => view.container.querySelector<HTMLElement>('.ads-vlist-space')?.style.height ?? '',
    content: () => view.container.querySelector<HTMLElement>('.ads-vlist-content')!,
    /** Something changed its size: the observer says so and the next frame reads. */
    async resize() {
      observers[0].fire();
      await runFrames();
    }
  };
}

describe('which rows are drawn', () => {
  it('VL1: with 10 000 rows only those near the view are in the page', async () => {
    const view = await setup({ items: items(10_000) });
    expect(view.drawn().length).toBeLessThan(50);
    expect(view.drawn()[0]).toBe('r0');
    expect(view.after()).toBe(`${(10_000 - view.drawn().length) * 20}px`);
  });

  it('VL1: a scroll draws the rows of the new view', async () => {
    const view = await setup({ items: items(10_000) });
    await view.scroll(100_000);
    expect(view.drawn()).toContain('r5000');
    expect(view.drawn()).not.toContain('r0');
    expect(view.drawn().length).toBeLessThan(50);
    // The first drawn row stands where all the rows before it would have put it.
    expect(view.margins()[0]).toBe(`${Number(view.drawn()[0]!.slice(1)) * 20}px`);
  });

  it('VL2: the height is the greatest height of the scroll area', async () => {
    const view = await setup();
    expect(view.scroller.style.maxHeight).toBe('200px');
    expect(view.scroller).toHaveClass('ads-vlist-scroll', 'ads-vlist-virtual');
  });

  it('VL2: without a height, or with 0, there is no scroll area and every row is drawn', async () => {
    for (const height of [undefined, 0]) {
      const view = await setup({ items: items(60), height });
      expect(view.drawn()).toHaveLength(60);
      expect(view.scroller.style.maxHeight).toBe('');
      expect(view.scroller).not.toHaveClass('ads-vlist-scroll');
      view.unmount();
    }
  });

  it('VL10: switched off, every row is drawn in the same scroll area', async () => {
    const view = await setup({ items: items(60), virtual: false });
    expect(view.drawn()).toHaveLength(60);
    expect(view.scroller).toHaveClass('ads-vlist-scroll');
    expect(view.scroller).not.toHaveClass('ads-vlist-virtual');
    expect(view.after()).toBe('');
    expect(view.margins().every((margin) => margin === '')).toBe(true);
  });

  it('VL6, VL7: a kept row stays in the page when the view has gone, in its place in the order', async () => {
    const view = await setup({ keep: ['r2', 'r900', 'gone'] });
    expect(view.drawn()).toContain('r900');
    expect(view.drawn()!.at(-1)).toBe('r900');
    await view.scroll(6000);
    expect(view.drawn()[0]).toBe('r2');
    expect(view.drawn()!.at(-1)).toBe('r900');
    const numbers = view.drawn().map((name) => Number(name!.slice(1)));
    expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
    expect(view.margins()[0]).toBe('40px');
  });

  it('VL13: what the list adds has no role', async () => {
    const view = await setup();
    expect(view.container.querySelector('[role]')).toBeNull();
  });

  it('two rows with one key are both drawn', async () => {
    const view = await setup({ items: [{ id: 'same' }, { id: 'same' }], height: undefined });
    expect(view.drawn()).toEqual(['same', 'same']);
  });

  it('no rows: an empty list', async () => {
    const view = await setup({ items: [] });
    expect(view.drawn()).toEqual([]);
    expect(view.after()).toBe('');
    view.unmount();
  });

  it('attributes, class, style and onscroll go to the scroll area', async () => {
    const onscroll = vi.fn();
    const view = await setup({ 'data-testid': 'area', class: 'mine', style: 'color: red', onscroll });
    expect(view.scroller).toHaveAttribute('data-testid', 'area');
    expect(view.scroller).toHaveClass('mine');
    expect(view.scroller.style.color).toBe('red');
    await view.scroll(40);
    expect(onscroll).toHaveBeenCalledTimes(1);
    expect(view.list.element()).toBe(view.scroller);
  });
});

describe('heights', () => {
  it('VL3: a drawn row counts with its own height, the others with the estimate', async () => {
    rowHeight = 20;
    heights = { r0: 60, r1: 40 };
    const view = await setup({ items: items(100) });
    // 100 rows of 20 px, and 40 and 20 more for the first two.
    const drawnHeight = view.drawn().reduce((sum, name) => sum + (heights[name!] ?? 20), 0);
    expect(parseInt(view.after())).toBe(2060 - drawnHeight);
  });

  it('VL3: without an estimate the first measured row is it', async () => {
    rowHeight = 30;
    const view = await setup({ items: items(100), itemHeight: undefined });
    expect(parseInt(view.after())).toBe((100 - view.drawn().length) * 30);
  });

  it('VL3: before anything is measured a row counts 28 px', async () => {
    const view = await setup({ items: items(100), itemHeight: undefined });
    expect(parseInt(view.after())).toBe((100 - view.drawn().length) * 28);
  });

  it('a list that is not shown measures nothing', async () => {
    const view = await setup({ items: items(100) });
    await view.resize();
    expect(parseInt(view.after())).toBe((100 - view.drawn().length) * 20);
  });

  it('VL4: a row above the view that grows does not move what is in view', async () => {
    rowHeight = 20;
    const view = await setup();
    await view.scroll(2000);
    // r100 is first in view; r96 is drawn above it.
    heights = { r96: 50 };
    await view.resize();
    expect(view.position()).toBe(2030);
  });

  it('VL4: at the very top the view stays at the top', async () => {
    rowHeight = 20;
    const view = await setup();
    heights = { r0: 50 };
    await view.resize();
    expect(view.position()).toBe(0);
  });

  it('a row on its way out (inert) is not measured', async () => {
    rowHeight = 20;
    const view = await setup();
    await view.scroll(2000);
    heights = { r96: 50 };
    const leaving = Array.from(view.container.querySelectorAll<HTMLElement>('.cell')).find((cell) => cell.textContent === 'r96')!;
    leaving.inert = true;
    await view.resize();
    expect(view.position()).toBe(2000);
  });

  it('several changes before the next frame are read once', async () => {
    rowHeight = 20;
    const view = await setup();
    observers[0].fire();
    observers[0].fire();
    expect(frames.size).toBe(1);
    await runFrames();
    expect(view.position()).toBe(0);
  });

  it('with no ResizeObserver the list works and reads the rows when they change', async () => {
    vi.stubGlobal('ResizeObserver', undefined);
    rowHeight = 20;
    const view = await setup();
    expect(observers).toHaveLength(0);
    await view.scroll(6000);
    expect(view.drawn()).toContain('r300');
    view.unmount();
  });

  it('every drawn row is watched, and no longer when it is gone', async () => {
    const view = await setup();
    const observer = observers[0];
    expect(observers).toHaveLength(1);
    expect(observer.observed.size).toBe(view.drawn().length);
    await view.scroll(6000);
    expect(observer.observed.size).toBe(view.drawn().length);
    view.unmount();
    expect(observer.disconnected).toBe(true);
  });
});

describe('a change of the data', () => {
  it('VL5: rows added above leave the first row in view where it was', async () => {
    const view = await setup();
    await view.scroll(2010);
    await view.rerender({ items: [...items(5, 5000), ...items(1000)] });
    await tick();
    expect(view.position()).toBe(2110);
  });

  it('VL5: when the first row in view is gone, the next one takes the top', async () => {
    const view = await setup();
    await view.scroll(2010);
    await view.rerender({ items: items(1000).filter((item) => item.id !== 'r100' && item.id !== 'r0') });
    await tick();
    // r101 was 101st and is now 100th.
    expect(view.position()).toBe(1980);
  });

  it('VL5: when no row is left from before, the position is not touched', async () => {
    const view = await setup();
    await view.scroll(2000);
    await view.rerender({ items: items(1000, 9000) });
    await tick();
    expect(view.position()).toBe(2000);
  });

  it('VL5: at the very top, rows added at the top are seen', async () => {
    const view = await setup();
    await view.rerender({ items: [...items(5, 5000), ...items(1000)] });
    await tick();
    expect(view.position()).toBe(0);
    expect(view.drawn()[0]).toBe('r5000');
  });

  it('a list that stops being windowed and starts again keeps working', async () => {
    const view = await setup();
    await view.rerender({ virtual: false });
    await tick();
    expect(view.drawn()).toHaveLength(1000);
    await view.rerender({ virtual: true });
    await tick();
    expect(view.drawn().length).toBeLessThan(50);
  });
});

describe('scrollTo', () => {
  it('VL8: by key or index, at the top, the bottom, or as little as needed', async () => {
    const view = await setup();
    view.list.scrollTo({ key: 'r500', align: 'top' });
    await tick();
    expect(view.position()).toBe(10_000);
    expect(view.drawn()).toContain('r500');
    view.list.scrollTo({ index: 600, align: 'bottom' });
    await tick();
    expect(view.position()).toBe(11_820);
    view.list.scrollTo({ key: 'r100' });
    await tick();
    expect(view.position()).toBe(2000);
    view.list.scrollTo({ key: 'r200' });
    await tick();
    expect(view.position()).toBe(3820);
  });

  it('VL8: the offset stays between the row and the edge', async () => {
    const view = await setup();
    view.list.scrollTo({ key: 'r500', align: 'top', offset: 8 });
    await tick();
    expect(view.position()).toBe(9992);
  });

  it('VL8: a row in view does not move the list; a key not in the data, or none, does nothing', async () => {
    const view = await setup();
    view.list.scrollTo({ key: 'r2' });
    view.list.scrollTo({ key: 'nothing' });
    view.list.scrollTo({ index: 5000 });
    view.list.scrollTo({});
    expect(view.position()).toBe(0);
  });

  it('a list with no scroll area does not scroll', async () => {
    const view = await setup({ height: undefined });
    view.list.scrollTo({ key: 'r500', align: 'top' });
    expect(view.position()).toBe(0);
  });

  it('VL10: switched off, the place of a row is read from the page', async () => {
    const view = await setup({ items: items(100), virtual: false });
    view.list.scrollTo({ key: 'r50', align: 'top' });
    expect(view.position()).toBe(1000);
  });

  it('VL8: the heights found on the way are followed to the row', async () => {
    rowHeight = 20;
    const view = await setup();
    // The rows above r500 that come into the page with it are higher than the estimate.
    heights = { r496: 60 };
    view.list.scrollTo({ key: 'r500', align: 'top' });
    await tick();
    await tick();
    expect(view.position()).toBe(10_040);
  });

  it('the area shows the height it has, when it has a layout', async () => {
    const view = await setup();
    Object.defineProperty(view.scroller, 'clientHeight', { configurable: true, get: () => 100 });
    view.list.scrollTo({ key: 'r500', align: 'bottom' });
    expect(view.position()).toBe(9920);
  });

  it('a scroll that did not move is not followed later', async () => {
    const view = await setup();
    await view.scroll(100);
    view.clamp(100);
    view.list.scrollTo({ key: 'r500', align: 'top' });
    view.clamp(Number.POSITIVE_INFINITY);
    await view.rerender({ items: [...items(5, 5000), ...items(1000)] });
    await tick();
    // The first row in view is kept; r500 is not scrolled to.
    expect(view.position()).toBe(200);
  });

  it.each(['wheel', 'touchstart', 'pointerdown', 'keydown'])('%s ends a scroll that was still settling', async (type) => {
    rowHeight = 20;
    const view = await setup();
    view.list.scrollTo({ key: 'r500', align: 'top' });
    await fireEvent(view.scroller, new Event(type));
    heights = { r496: 60 };
    await view.resize();
    // The place is kept like any other: the row first in view stays, here r500.
    expect(view.position()).toBe(10_040);
  });

  it('while it settles, a change of the data is followed to the row', async () => {
    rowHeight = 20;
    const view = await setup();
    view.list.scrollTo({ key: 'r500', align: 'top' });
    await view.rerender({ items: [...items(5, 5000), ...items(1000)] });
    await tick();
    expect(view.position()).toBe(10_100);
  });

  it('while it settles, the row that was asked for may be removed', async () => {
    rowHeight = 20;
    const view = render(VirtualListHarness);
    const scroller = view.container.querySelector<HTMLDivElement>('.ads-vlist')!;
    let position = 0;
    Object.defineProperty(scroller, 'scrollTop', { configurable: true, get: () => position, set: (next: number) => (position = next) });
    (view.component as unknown as { scrollThenRemove(key: string): void }).scrollThenRemove('r500');
    await tick();
    expect(position).toBe(10_000);
    expect(view.queryByText('r500')).toBeNull();
    expect(view.getByText('r501')).toBeInTheDocument();
  });
});

describe('width', () => {
  it('VL9: the content keeps the widest width it has seen', async () => {
    rowHeight = 20;
    widths = { r1: 260 };
    const view = await setup();
    expect(view.content().style.minWidth).toBe('260px');
    await view.scroll(6000);
    expect(view.content().style.minWidth).toBe('260px');
  });

  it('VL9: a least width may be given', async () => {
    const view = await setup({ minWidth: 320 });
    expect(view.content().style.minWidth).toBe('320px');
  });

  it('rows that fit need no width, and a list that is not windowed takes only the given one', async () => {
    rowHeight = 20;
    const view = await setup();
    expect(view.content().style.minWidth).toBe('');
    await view.rerender({ virtual: false, minWidth: 150 });
    await tick();
    expect(view.content().style.minWidth).toBe('150px');
  });
});
