// What of the window a panel can be seen in (specs/popup.md, K1, K3 and K5). jsdom computes the styles but has no layout, so
// the boxes are given their rectangles here; the same in real engines is in e2e/popup-box.spec.ts.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { visibleArea } from '../src/lib/internal/popup/area';

const window1000 = { width: 1000, height: 800 };
type Shape = { style?: string; at?: [left: number, top: number, width: number, height: number]; border?: number; scroll?: [number, number]; computed?: Record<string, string> };

const computed = new Map<Element, Record<string, string>>();
const original = window.getComputedStyle.bind(window);

/** Builds the boxes from the outside in, with the panel in the last one. `computed`: properties jsdom does not know. */
function build(shapes: Shape[], panelStyle = 'position: absolute'): { boxes: HTMLElement[]; panel: HTMLElement } {
  vi.spyOn(window, 'getComputedStyle').mockImplementation((element) => {
    const { position, display, direction, overflowX, overflowY, transform } = original(element);
    return { position, display, direction, overflowX, overflowY, transform, ...computed.get(element) } as CSSStyleDeclaration;
  });
  let parent: HTMLElement = document.body;
  const boxes = shapes.map(({ style = '', at = [0, 0, 0, 0], border = 0, scroll = [0, 0], computed: extra }) => {
    const box = document.createElement('div');
    box.style.cssText = style;
    const [left, top, width, height] = at;
    box.getBoundingClientRect = () => ({ left, top, width, height }) as DOMRect;
    const values = { clientLeft: border, clientTop: border, clientWidth: width - 2 * border, clientHeight: height - 2 * border, scrollLeft: scroll[0], scrollTop: scroll[1] };
    for (const [name, value] of Object.entries(values)) Object.defineProperty(box, name, { value });
    if (extra) computed.set(box, extra);
    parent.appendChild(box);
    parent = box;
    return box;
  });
  const panel = document.createElement('div');
  panel.style.cssText = panelStyle;
  parent.appendChild(panel);
  return { boxes, panel };
}

const areaOf = (shapes: Shape[], panelStyle?: string) => {
  const { boxes, panel } = build(shapes, panelStyle);
  const result = visibleArea(panel, window1000);
  return { ...result, clipping: result.boxes.map((box) => boxes.indexOf(box as HTMLElement)) };
};

afterEach(() => {
  vi.restoreAllMocks();
  computed.clear();
  document.body.innerHTML = '';
  document.body.removeAttribute('style');
  document.documentElement.removeAttribute('style');
});

const WHOLE = { left: 0, top: 0, right: 1000, bottom: 800 };
const hidden = 'position: relative; overflow-x: hidden; overflow-y: hidden';

describe('visibleArea: the box that clips', () => {
  it('nothing clips: the window', () => {
    expect(areaOf([{ style: 'position: relative', at: [10, 10, 50, 50] }])).toEqual({ area: WHOLE, width: 1000, start: {}, boxes: [], clipping: [] });
  });

  it('the padding box, without the border', () => {
    const result = areaOf([{ style: hidden, at: [100, 200, 300, 150], border: 2 }]);
    expect(result.area).toEqual({ left: 102, top: 202, right: 398, bottom: 348 });
    expect(result.width).toBe(296);
  });

  it('nested boxes: the part all of them show, and the narrowest width', () => {
    const result = areaOf([
      { style: hidden, at: [100, 100, 200, 100] },
      { style: hidden, at: [150, 50, 300, 400] }
    ]);
    expect(result.area).toEqual({ left: 150, top: 100, right: 300, bottom: 200 });
    expect(result.width).toBe(200);
    expect(result.clipping).toEqual([1, 0]);
  });

  it('the width is that of the whole box, also past the edge of the window', () => {
    const result = areaOf([{ style: hidden, at: [-200, 0, 300, 100] }]);
    expect([result.area.left, result.area.right, result.width]).toEqual([0, 100, 300]);
  });

  it('one axis by itself', () => {
    const x = areaOf([{ style: 'position: relative; overflow-x: clip', at: [100, 100, 200, 100] }]);
    expect(x.area).toEqual({ left: 100, top: 0, right: 300, bottom: 800 });
    const y = areaOf([{ style: 'position: relative; overflow-y: clip', at: [100, 100, 200, 100] }]);
    expect(y.area).toEqual({ left: 0, top: 100, right: 1000, bottom: 200 });
    expect(y.width).toBe(1000);
  });

  it.each<Record<string, string>>([{ contain: 'paint' }, { contain: 'strict' }, { contain: 'content' }, { contentVisibility: 'auto' }])('contained paint clips with no overflow: %o', (style) => {
    expect(areaOf([{ style: 'position: relative', at: [100, 100, 200, 100], computed: style }]).area).toEqual({ left: 100, top: 100, right: 300, bottom: 200 });
  });

  it('an inline box and one with no box do not clip', () => {
    expect(areaOf([{ style: `${hidden}; display: inline`, at: [100, 100, 200, 100] }]).area).toEqual(WHOLE);
    expect(areaOf([{ style: `${hidden}; display: contents`, at: [100, 100, 200, 100] }]).area).toEqual(WHOLE);
  });
});

describe('visibleArea: only what contains the panel', () => {
  const unplaced = { style: 'overflow-x: hidden; overflow-y: hidden', at: [100, 100, 200, 100] as [number, number, number, number] };

  it('a box with no position does not clip an absolute panel, the one that holds it does', () => {
    expect(areaOf([unplaced]).area).toEqual(WHOLE);
    expect(areaOf([{ style: hidden, at: [50, 50, 500, 500] }, unplaced]).clipping).toEqual([0]);
  });

  it('above the box that holds the panel, the position of that box counts', () => {
    expect(areaOf([unplaced, { style: 'position: relative' }]).clipping).toEqual([0]);
    expect(areaOf([unplaced, { style: 'position: absolute' }]).clipping).toEqual([]);
    expect(areaOf([{ style: hidden, at: [0, 0, 10, 10] }, { style: 'position: fixed' }]).clipping).toEqual([]);
  });

  it.each<Record<string, string>>([
    { transform: 'matrix(1, 0, 0, 1, 0, 0)' }, { translate: '1px' }, { rotate: '1deg' }, { scale: '1.1' }, { perspective: '10px' },
    { filter: 'blur(1px)' }, { backdropFilter: 'blur(1px)' }, { contain: 'layout' }, { willChange: 'transform' }
  ])('a box that holds fixed elements clips a fixed panel: %o', (style) => {
    expect(areaOf([{ ...unplaced, computed: style }], 'position: fixed').clipping).toEqual([0]);
  });

  it('any other box does not clip a fixed panel', () => {
    expect(areaOf([{ style: hidden, at: [100, 100, 200, 100] }], 'position: fixed').clipping).toEqual([]);
  });
});

describe('visibleArea: the body and the root', () => {
  const body = 'position: relative; overflow-x: hidden; overflow-y: hidden';

  it('the overflow of the body is the overflow of the window', () => {
    document.body.style.cssText = body;
    expect(areaOf([{ style: 'position: relative' }]).boxes).toEqual([]);
  });

  it('unless the root has one of its own', () => {
    document.body.style.cssText = body;
    document.documentElement.style.cssText = 'overflow-x: hidden; overflow-y: hidden';
    expect(areaOf([{ style: 'position: relative' }]).boxes).toEqual([document.body]);
  });
});

describe('visibleArea: where the scroll starts (K3)', () => {
  const scroll = (more = '') => `position: relative; overflow-x: auto; overflow-y: scroll; ${more}`;

  it('the start of the content, less what was scrolled', () => {
    expect(areaOf([{ style: scroll(), at: [100, 100, 200, 100], scroll: [30, 50] }]).start).toEqual({ left: 70, top: 50 });
  });

  it('from the right in a right-to-left box', () => {
    expect(areaOf([{ style: scroll('direction: rtl'), at: [100, 100, 200, 100], scroll: [-30, 0] }]).start).toEqual({ right: 330, top: 100 });
  });

  it('a hidden box does not scroll, and what scrolls around it does not help', () => {
    expect(areaOf([{ style: hidden, at: [100, 100, 200, 100] }]).start).toEqual({});
    expect(areaOf([{ style: scroll(), at: [0, 0, 500, 500] }, { style: hidden, at: [100, 100, 200, 100] }]).start).toEqual({});
  });
});
