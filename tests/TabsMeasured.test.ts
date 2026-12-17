// What Tabs measures (specs/tabs.md, B8 to B13): the strip that slides, the bar that scrolls, the wheel, the list of the hidden
// tabs. jsdom has no layout, so the sizes are given here: every tab is 100 long, the bar shows `room` pixels. The same in a real
// browser is held by e2e/tabs.spec.ts.
import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Tabs, type TabItem, type TabsProps } from '../src/lib/index';

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const make = (count: number, each: (index: number) => Partial<TabItem> = () => ({})): TabItem[] =>
  Array.from({ length: count }, (_, index) => ({ key: `${index + 1}`, label: `Tab ${index + 1}`, children: `Content ${index + 1}`, ...each(index) }));
const draw = (props: TabsProps = {}) => render(Tabs, { props: { items: make(8), ...props } });
const tab = (name: string) => screen.getByRole('tab', { name });
const find = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const bar = () => find('.ads-tabs-scroller');
const more = () => find('.ads-tabs-more');
const names = () => screen.queryAllByRole('menuitem').map((each) => each.textContent?.trim());
const settled = async () => {
  for (let turn = 0; turn < 4; turn++) await tick();
};
const later = (time: number) => new Promise((resolve) => setTimeout(resolve, time));

/** What the stand measures. `room`: the bar; `track`: the bar with "…"; `at`: how far it is scrolled, below 0 in right-to-left. */
let size: { room: number; track: number; at: number; vertical: boolean; rtl: boolean; ratio: number };
let observers: Array<() => void>;
let scrolls: ScrollToOptions[];
let animations: Array<{ frames: Keyframe[]; options: KeyframeAnimationOptions }>;
let reduced: boolean;
let user: ReturnType<typeof userEvent.setup>;

/** Where a tab starts, from the start of the bar. */
const startOf = (element: Element) => [...element.parentElement!.children].indexOf(element) * 100;

beforeEach(() => {
  user = userEvent.setup();
  size = { room: 300, track: 350, at: 0, vertical: false, rtl: false, ratio: 1 };
  observers = [];
  scrolls = [];
  animations = [];
  reduced = false;
  vi.stubGlobal('ResizeObserver', class {
    constructor(callback: () => void) { observers.push(callback); }
    observe() {}
    unobserve() {}
    disconnect() {}
  });
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: reduced && query.includes('reduce'), media: query, addEventListener() {}, removeEventListener() {} }));
  const sheet = document.head.appendChild(document.createElement('style'));
  sheet.id = 'sizes';
  sheet.textContent =
    '.ads-tabs-tab { width: 100px !important; height: 100px !important } .ads-tabs-more { width: 50px !important; height: 50px !important } .ads-tabs-tab, .ads-tabs-more { box-sizing: border-box !important; margin: 0 !important }';
  const is = (element: Element, name: string) => element.classList.contains(`ads-tabs-${name}`);
  const total = () => document.querySelectorAll('[role="tab"]').length * 100;
  for (const [client, scroll, offset] of [['clientWidth', 'scrollWidth', 'offsetWidth'], ['clientHeight', 'scrollHeight', 'offsetHeight']] as const) {
    vi.spyOn(Element.prototype, client, 'get').mockImplementation(function (this: Element) {
      return is(this, 'track') ? size.track : is(this, 'scroller') ? size.room : 0;
    });
    vi.spyOn(Element.prototype, scroll, 'get').mockImplementation(function (this: Element) {
      return is(this, 'scroller') ? total() : 0;
    });
    vi.spyOn(HTMLElement.prototype, offset, 'get').mockImplementation(function (this: HTMLElement) {
      return is(this, 'list') ? total() : is(this, 'tab') ? 100 : 0;
    });
  }
  const along = (start: number, length: number) =>
    size.vertical
      ? new DOMRect(0, start * size.ratio, 100 * size.ratio, length * size.ratio)
      : new DOMRect(start * size.ratio, 0, length * size.ratio, 46 * size.ratio);
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    // A bar of line tabs has 4 pixels at both ends for the focus ring; a column has none.
    const ring = size.vertical ? 0 : 4;
    if (is(this, 'scroller')) return along(-ring, size.room + 2 * ring);
    if (is(this, 'list')) return along(-size.at, total());
    const own = this.closest('.ads-tabs-tab');
    if (!own || (own !== this && !is(this, 'indicator'))) return new DOMRect(0, 0, 0, 0);
    return along(size.rtl ? size.room - 100 - startOf(own) - size.at : startOf(own) - size.at, 100);
  });
  Object.defineProperty(Element.prototype, 'scrollBy', {
    configurable: true,
    value(options: ScrollToOptions) {
      scrolls.push(options);
      size.at += options.left ?? options.top ?? 0;
    }
  });
  Object.defineProperty(Element.prototype, 'animate', {
    configurable: true,
    value(frames: Keyframe[], options: KeyframeAnimationOptions) { animations.push({ frames, options }); }
  });
});

afterEach(() => {
  document.getElementById('sizes')!.remove();
  document.body.removeAttribute('style');
  Reflect.deleteProperty(Element.prototype, 'scrollBy');
  Reflect.deleteProperty(Element.prototype, 'animate');
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/** The bar was scrolled to `at`, by whatever means. */
async function scrollTo(at: number) {
  size.at = at;
  const element = bar();
  if (size.vertical) element.scrollTop = at;
  else element.scrollLeft = at;
  element.dispatchEvent(new Event('scroll'));
  await settled();
}

describe('Tabs: B8 the strip slides', () => {
  it('from the tab before, in 0.3 s; the length of another tab is a scale', async () => {
    draw({ items: make(3) });
    expect(animations).toEqual([]);
    document.documentElement.style.setProperty('--ads-motion-duration-slow', '0.3s');
    await user.click(tab('Tab 3'));
    expect(animations).toHaveLength(1);
    expect(animations[0]!.frames[0]).toEqual({ transform: 'translateX(-200px) scaleX(1)' });
    expect(animations[0]!.frames[1]).toEqual({ transform: 'none' });
    expect(animations[0]!.options.duration).toBe(300);
    document.documentElement.style.setProperty('--ads-motion-duration-slow', '150ms');
    await user.click(tab('Tab 2'));
    expect(animations[1]!.options.duration).toBe(150);
    document.documentElement.removeAttribute('style');
    await user.click(tab('Tab 1'));
    expect(animations[2]!.options.duration).toBe(0);
  });

  it('down a column, and under a scaled ancestor by the pixels of the layout', async () => {
    size.vertical = true;
    size.ratio = 0.5;
    draw({ items: make(3), tabPlacement: 'start', animated: { tabPane: true } });
    await user.click(tab('Tab 2'));
    expect(animations[0]!.frames[0]).toEqual({ transform: 'translateY(-100px) scaleY(1)' });
  });

  it('not with animated false, with inkBar false and with reduced motion', async () => {
    const view = draw({ items: make(3), animated: false });
    await user.click(tab('Tab 2'));
    await view.rerender({ animated: { inkBar: false } });
    await user.click(tab('Tab 3'));
    reduced = true;
    await view.rerender({ animated: true });
    await user.click(tab('Tab 1'));
    expect(animations).toEqual([]);
  });

  it('an indicator.size that is a function follows the length of the tab', async () => {
    draw({ items: make(3), indicator: { size: (origin) => origin / 4 } });
    await settled();
    expect(find('.ads-tabs-indicator').style.width).toBe('25px');
    observers.forEach((read) => read());
    await settled();
    expect(find('.ads-tabs-indicator').style.width).toBe('25px');
  });
});

describe('Tabs: B10 the selected tab is brought into view', () => {
  it('at the first paint at once, to another tab with a slide, without one with reduced motion', async () => {
    const view = draw({ activeKey: '5' });
    await settled();
    expect(scrolls[0]).toEqual({ left: 200, behavior: 'auto' });
    size.at = 0;
    scrolls = [];
    await view.rerender({ activeKey: '6' });
    expect(scrolls[0]).toEqual({ left: 300, behavior: 'smooth' });
    size.at = 0;
    scrolls = [];
    reduced = true;
    await view.rerender({ activeKey: '7' });
    expect(scrolls[0]).toEqual({ left: 400, behavior: 'auto' });
  });

  it('back to the start, and along a column', async () => {
    size.vertical = true;
    const view = draw({ activeKey: '5', tabPlacement: 'start' });
    await settled();
    expect(scrolls[0]).toEqual({ top: 200, behavior: 'auto' });
    scrolls = [];
    await view.rerender({ activeKey: '1' });
    expect(scrolls[0]).toEqual({ top: -200, behavior: 'smooth' });
  });

  it('again when the bar gets another size', async () => {
    draw({ activeKey: '3' });
    await settled();
    scrolls = [];
    size.room = 150;
    size.at = 0;
    observers.forEach((measure) => measure());
    expect(scrolls[0]).toEqual({ left: 150, behavior: 'auto' });
  });
});

describe('Tabs: B9 the bar scrolls', () => {
  it('ontabscroll names the side of the screen, once for each scroll', async () => {
    const ontabscroll = vi.fn();
    draw({ ontabscroll });
    for (const at of [200, 200, 100]) await scrollTo(at);
    expect(ontabscroll.mock.calls).toEqual([[{ direction: 'right' }], [{ direction: 'left' }]]);
  });

  it('and in a column', async () => {
    size.vertical = true;
    const ontabscroll = vi.fn();
    draw({ ontabscroll, tabPlacement: 'end' });
    for (const at of [200, 100]) await scrollTo(at);
    expect(ontabscroll.mock.calls).toEqual([[{ direction: 'bottom' }], [{ direction: 'top' }]]);
    expect(find('.ads-tabs-view')).toHaveClass('ads-tabs-hidden-before', 'ads-tabs-hidden-after');
  });

  it('a bounce past an end is not a scroll; right-to-left counts down from 0', async () => {
    const ontabscroll = vi.fn();
    draw({ ontabscroll });
    await scrollTo(500);
    await scrollTo(560);
    expect(ontabscroll).toHaveBeenCalledTimes(1);
    await scrollTo(-200);
    expect(ontabscroll).toHaveBeenLastCalledWith({ direction: 'left' });
    await scrollTo(-560);
    await scrollTo(-590);
    expect(ontabscroll).toHaveBeenCalledTimes(3);
  });

  const wheel = (init: WheelEventInit) => {
    const event = new WheelEvent('wheel', { cancelable: true, bubbles: true, ...init });
    bar().dispatchEvent(event);
    return event.defaultPrevented;
  };

  it('a vertical wheel moves it until its end, in pixels, lines and pages', () => {
    draw();
    expect(wheel({ deltaY: 120 })).toBe(true);
    expect(bar().scrollLeft).toBe(120);
    expect(wheel({ deltaY: 3, deltaMode: 1 })).toBe(true);
    expect(bar().scrollLeft).toBe(168);
    expect(wheel({ deltaY: -1, deltaMode: 1 })).toBe(true);
    expect(bar().scrollLeft).toBe(152);
    expect(wheel({ deltaY: 1, deltaMode: 2 })).toBe(true);
    expect(bar().scrollLeft).toBe(452);
    bar().scrollLeft = 500;
    expect(wheel({ deltaY: 50 })).toBe(false);
    bar().scrollLeft = 0;
    expect(wheel({ deltaY: -50 })).toBe(false);
  });

  it('a zoom, Shift, a sideways wheel and a bar that fits are left to the browser', async () => {
    const view = draw();
    expect(wheel({ deltaY: 50, ctrlKey: true })).toBe(false);
    expect(wheel({ deltaY: 50, shiftKey: true })).toBe(false);
    expect(wheel({ deltaY: 10, deltaX: 50 })).toBe(false);
    await view.rerender({ items: make(2) });
    expect(wheel({ deltaY: 50 })).toBe(false);
  });

  it('towards the last tab in right-to-left, where the shadow is on the left', async () => {
    size.rtl = true;
    document.body.style.direction = 'rtl';
    draw();
    for (const element of document.querySelectorAll<HTMLElement>('.ads-tabs, .ads-tabs *')) element.style.direction = 'rtl';
    wheel({ deltaY: 120 });
    expect(bar().scrollLeft).toBe(-120);
    bar().scrollLeft = 0;
    bar().dispatchEvent(new Event('scroll'));
    await settled();
    expect(find('.ads-tabs-view')).toHaveClass('ads-tabs-hidden-before');
    expect(find('.ads-tabs-view')).not.toHaveClass('ads-tabs-hidden-after');
  });
});

describe('Tabs: B11 the list with a pointer', () => {
  const opened = () => more().getAttribute('aria-expanded');
  const hoverOpen = async () => {
    await user.hover(more());
    await vi.waitFor(() => expect(opened()).toBe('true'));
  };

  it('a click of the mouse leaves the list that the hover opened; Enter goes into it', async () => {
    draw();
    await hoverOpen();
    await user.click(more());
    expect(opened()).toBe('true');
    more().focus();
    await user.keyboard('{Enter}');
    await settled();
    expect(screen.getByRole('menuitem', { name: 'Tab 4' })).toHaveFocus();
  });

  it('a finger opens and closes it', async () => {
    draw();
    const tap = async () => {
      more().dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }));
      more().dispatchEvent(new MouseEvent('click', { detail: 1, bubbles: true }));
      await settled();
    };
    for (const wanted of ['true', 'false', 'true']) {
      await tap();
      expect(opened()).toBe(wanted);
    }
  });

  it('the pointer may go from the button to the list, and closes it when it leaves both', async () => {
    draw();
    await hoverOpen();
    await user.hover(screen.getByRole('menuitem', { name: 'Tab 5' }));
    await later(200);
    expect(opened()).toBe('true');
    await user.hover(tab('Tab 1'));
    await vi.waitFor(() => expect(opened()).toBe('false'));
  });

  it('the pointer that leaves does not take it from the keyboard', async () => {
    draw();
    await hoverOpen();
    screen.getByRole('menuitem', { name: 'Tab 4' }).focus();
    await user.hover(tab('Tab 1'));
    await later(200);
    expect(opened()).toBe('true');
  });

  it('Tab on the button closes a list that the hover opened', async () => {
    draw();
    await hoverOpen();
    more().focus();
    await user.keyboard('{Tab}');
    expect(opened()).toBe('false');
  });

  it('the tabs fit again: the list goes, and the focus stays where the user is', async () => {
    const view = draw();
    await hoverOpen();
    await view.rerender({ items: make(2) });
    await settled();
    expect(opened()).toBe('false');
    expect(document.body).toHaveFocus();
  });

  it('every tab goes while the focus is in the list', async () => {
    const view = draw();
    more().focus();
    await user.keyboard('{ArrowDown}');
    await settled();
    await view.rerender({ items: [] });
    await settled();
    expect(opened()).toBe('false');
    expect(names()).toEqual([]);
  });

  it('with nothing hidden at the moment it does not open', async () => {
    size.room = 800;
    draw();
    more().focus();
    await user.keyboard('{Enter}');
    await settled();
    expect(opened()).toBe('false');
    expect(more()).toHaveFocus();
  });

  it('the page may take the chosen tab away in its callback', async () => {
    const view = draw();
    const onchange = vi.fn(() => void view.rerender({ items: make(3) }));
    await view.rerender({ onchange });
    more().focus();
    await user.keyboard('{ArrowDown}{Enter}');
    await settled();
    expect(onchange).toHaveBeenCalledWith('4');
    expect(screen.queryByRole('tab', { name: 'Tab 4' })).toBeNull();
  });
});

describe('Tabs: the focus of a closed tab', () => {
  it('is not taken from what the closed tab gave it to', async () => {
    const giving = createRawSnippet(() => ({
      render: () => '<span>Draft</span>',
      setup: () => () => screen.getByRole('button', { name: 'Elsewhere' }).focus()
    }));
    const view = draw({ items: [...make(2), { key: '3', label: giving }], tabBarExtraContent: raw('<button>Elsewhere</button>') });
    tab('Draft').focus();
    await view.rerender({ items: make(2) });
    await settled();
    expect(screen.getByRole('button', { name: 'Elsewhere' })).toHaveFocus();
  });

  it('a tab with no label is still a tab', () => {
    draw({ items: [{ key: 'a' }, { key: 'b', label: '' }] });
    expect(screen.getAllByRole('tab')).toHaveLength(2);
  });
});
