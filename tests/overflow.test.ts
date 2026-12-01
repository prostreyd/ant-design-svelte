// The overflow primitive (specs/overflow.md, O1 to O7): how many leading items of a row fit. jsdom has no layout, so the widths
// are given to the elements; the real measuring is in the "overflow of a bar" tests of e2e/menu.spec.ts.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fitCount, watchOverflow } from '../src/lib/internal/overflow/overflow';

class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  observed: Element[] = [];
  disconnected = false;
  constructor(public callback: () => void) {
    FakeResizeObserver.instances.push(this);
  }
  observe(element: Element) {
    this.observed.push(element);
  }
  disconnect() {
    this.disconnected = true;
  }
}

beforeEach(() => {
  FakeResizeObserver.instances = [];
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

const setWidth = (element: HTMLElement, width: number) => {
  element.style.width = `${width}px`;
};

/** A row with items of the given widths and an item for the rest, as wide as `rest`, in `room` pixels. */
function row(widths: number[], rest: number, room: number) {
  const container = document.createElement('ul');
  // jsdom gives a list 40px of padding of its own.
  container.style.padding = '0';
  let available = room;
  Object.defineProperty(container, 'clientWidth', { configurable: true, get: () => available });
  const items = widths.map((width) => {
    const item = document.createElement('li');
    item.dataset.item = '';
    setWidth(item, width);
    return item;
  });
  const more = document.createElement('li');
  more.dataset.rest = '';
  setWidth(more, rest);
  container.append(...items, more);
  document.body.append(container);
  return { container, items, more, resize: (next: number) => (available = next) };
}

const selectors = { items: ':scope > li[data-item]', rest: ':scope > li[data-rest]' };

describe('fitCount (O1)', () => {
  it('everything fits: null, also when the widths are exactly the room', () => {
    expect(fitCount([50, 50], 200, 40)).toBeNull();
    expect(fitCount([100, 100], 200, 40)).toBeNull();
  });

  it('one pixel too narrow: the item for the rest takes its room from the items', () => {
    expect(fitCount([100, 100, 100], 299, 40)).toBe(2);
    expect(fitCount([100, 100, 100], 240, 40)).toBe(2);
    expect(fitCount([100, 100, 100], 239, 40)).toBe(1);
  });

  it('none fits, also when the item for the rest alone is wider than the room', () => {
    expect(fitCount([100, 100], 120, 40)).toBe(0);
    expect(fitCount([100, 100], 30, 40)).toBe(0);
  });

  it('no items: everything fits', () => {
    expect(fitCount([], 0, 40)).toBeNull();
  });

  it('the count is of leading items: it stops at the first that does not fit, though a later one would', () => {
    expect(fitCount([50, 300, 10], 200, 40)).toBe(1);
  });

  it('a gap lies between two items, none before the first: exactly the room is still everything', () => {
    expect(fitCount([100, 100], 210, 40, 10)).toBeNull();
    expect(fitCount([100, 100], 209, 40, 10)).toBe(1);
  });

  it('a gap lies between the last shown item and the item for the rest', () => {
    // Two items, the item for the rest and two gaps need 260.
    expect(fitCount([100, 100, 100], 260, 40, 10)).toBe(2);
    expect(fitCount([100, 100, 100], 259, 40, 10)).toBe(1);
  });

  it('no items and a gap: everything fits', () => {
    expect(fitCount([], 0, 40, 10)).toBeNull();
  });
});

describe('watchOverflow', () => {
  it('O2: measures at once and tells the count', () => {
    // Two items alone would fit 230; with the item for the rest only one does.
    const { container } = row([100, 100, 100], 40, 230);
    const onchange = vi.fn();
    watchOverflow(container, { ...selectors, onchange });
    expect(onchange.mock.calls).toEqual([[1]]);
  });

  /** Items and an item for the rest that are 100 and 40 wide only with their margins. */
  function withMargins(room: number) {
    const parts = row([90, 90, 90], 30, room);
    for (const item of parts.items) {
      item.style.marginLeft = '4px';
      item.style.marginRight = '6px';
    }
    parts.more.style.marginLeft = '5px';
    parts.more.style.marginRight = '5px';
    return parts;
  }

  it('O3: the two margins of an item are part of its width', () => {
    // 300 with the margins, 288 or 282 without one of them: only with both does 299 overflow.
    const onchange = vi.fn();
    watchOverflow(withMargins(299).container, { ...selectors, onchange });
    expect(onchange).toHaveBeenLastCalledWith(2);
  });

  it('O3: the margins of the item for the rest are part of its width', () => {
    // Two items and the item for the rest need 240 with its margins, 230 without them.
    const onchange = vi.fn();
    watchOverflow(withMargins(239).container, { ...selectors, onchange });
    expect(onchange).toHaveBeenLastCalledWith(1);
  });

  /** The count a first measuring tells, after `prepare` changed the row. */
  function measured(parts: ReturnType<typeof row>, prepare: (parts: ReturnType<typeof row>) => void) {
    prepare(parts);
    const onchange = vi.fn();
    watchOverflow(parts.container, { ...selectors, onchange });
    return onchange.mock.calls[0][0] as number | null;
  }

  it('O3: the padding of the container at both sides is not room for the items', () => {
    // 330 take the three items exactly; 25 and 5 of padding leave 300, one less than they need.
    const count = measured(row([100, 100, 101], 40, 330), ({ container }) => {
      container.style.paddingLeft = '25px';
      container.style.paddingRight = '5px';
    });
    expect(count).toBe(2);
    // Without one of the two sides they would fit.
    expect(measured(row([100, 100, 101], 40, 330), ({ container }) => (container.style.paddingLeft = '25px'))).toBeNull();
    expect(measured(row([100, 100, 101], 40, 330), ({ container }) => (container.style.paddingRight = '5px'))).toBeNull();
  });

  it('O3: without a layout the padding does not make the room negative, so items without a width all fit', () => {
    // A row that is not shown, and every row in jsdom: no width of the container, none of the items.
    const count = measured(row([0, 0], 0, 0), ({ container }) => (container.style.paddingLeft = '40px'));
    expect(count).toBeNull();
  });

  it('O3: the column gap of the container is counted between the items', () => {
    const gap = ({ container }: ReturnType<typeof row>) => container.style.setProperty('column-gap', '10px');
    expect(measured(row([100, 100, 100], 40, 320), gap)).toBeNull();
    expect(measured(row([100, 100, 100], 40, 319), gap)).toBe(2);
  });

  it('O3: a column gap in percent is a part of the room inside the padding', () => {
    // 12% of the 400 inside the padding is 48: three items of 100 and two gaps need 396 and fit; 15% make 420. Of the
    // 500 with the padding, 12% would already be too much.
    const percent = (value: string) => ({ container }: ReturnType<typeof row>) => {
      container.style.paddingLeft = '50px';
      container.style.paddingRight = '50px';
      container.style.setProperty('column-gap', value);
    };
    expect(measured(row([100, 100, 100], 40, 500), percent('12%'))).toBeNull();
    expect(measured(row([100, 100, 100], 40, 500), percent('15%'))).toBe(2);
  });

  it('O3: the box on the screen is not read, so a transform changes nothing', () => {
    const count = measured(row([100, 100, 100], 40, 250), ({ items, more }) => {
      for (const element of [...items, more]) element.getBoundingClientRect = () => ({ width: 10 }) as DOMRect;
    });
    expect(count).toBe(2);
  });

  /** Gives every item 4 and 6 of padding and borders of 3 and 7: 20 more than its width with `content-box`. */
  const withEdges = (boxSizing: string) => ({ items }: ReturnType<typeof row>) => {
    for (const item of items) {
      item.style.boxSizing = boxSizing;
      item.style.paddingLeft = '4px';
      item.style.paddingRight = '6px';
      item.style.borderLeft = '3px solid';
      item.style.borderRight = '7px solid';
    }
  };

  it('O3: with content-box the padding and the border of an item are added to its width', () => {
    // Two items of 80 with their 20 of edges need 200.
    expect(measured(row([80, 80], 40, 200), withEdges('content-box'))).toBeNull();
    expect(measured(row([80, 80], 40, 199), withEdges('content-box'))).toBe(1);
  });

  it('O3: with border-box the width of an item already holds its padding and border', () => {
    expect(measured(row([100, 100], 40, 200), withEdges('border-box'))).toBeNull();
    expect(measured(row([100, 100], 40, 199), withEdges('border-box'))).toBe(1);
  });

  it('O3: an item with display none takes no room, whatever its width says', () => {
    expect(measured(row([100, 100, 100], 40, 200), ({ items }) => (items[1].style.display = 'none'))).toBeNull();
  });

  it('O4: only the elements of the selectors count as items', () => {
    const { container } = row([100, 100], 40, 200);
    const other = document.createElement('li');
    setWidth(other, 500);
    container.append(other);
    const onchange = vi.fn();
    watchOverflow(container, { ...selectors, onchange });
    expect(onchange).toHaveBeenLastCalledWith(null);
  });

  it('O5: watches the container, every item and the item for the rest', () => {
    const { container, items, more } = row([100, 100], 40, 200);
    watchOverflow(container, { ...selectors, onchange: () => {} });
    expect(FakeResizeObserver.instances).toHaveLength(1);
    expect(FakeResizeObserver.instances[0].observed).toEqual([container, ...items, more]);
  });

  it('O5: each call of the observer measures again, inside the call', () => {
    const { container, resize } = row([100, 100, 100], 40, 300);
    const onchange = vi.fn();
    watchOverflow(container, { ...selectors, onchange });
    expect(onchange).toHaveBeenLastCalledWith(null);
    resize(150);
    FakeResizeObserver.instances[0].callback();
    expect(onchange.mock.calls).toEqual([[null], [1]]);
  });

  it('O6: without ResizeObserver it measures once, and stopping does nothing', () => {
    vi.stubGlobal('ResizeObserver', undefined);
    const { container } = row([100, 100], 40, 150);
    const onchange = vi.fn();
    const stop = watchOverflow(container, { ...selectors, onchange });
    expect(onchange.mock.calls).toEqual([[1]]);
    expect(() => stop()).not.toThrow();
  });

  it('O7: the function returned stops the watching', () => {
    const { container } = row([100], 40, 200);
    const stop = watchOverflow(container, { ...selectors, onchange: () => {} });
    expect(FakeResizeObserver.instances[0].disconnected).toBe(false);
    stop();
    expect(FakeResizeObserver.instances[0].disconnected).toBe(true);
  });
});
