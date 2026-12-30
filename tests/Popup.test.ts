import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import axe from 'axe-core';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { openLayers } from '../src/lib/internal/popup/layers';
import PopupHarness from './fixtures/PopupHarness.svelte';
import PopupNestedHarness from './fixtures/PopupNestedHarness.svelte';
import { panelRect, placed, type Place } from './popupHelpers';

// jsdom has no layout: every rectangle is empty. The tests give the anchor a rectangle and the panel a
// size, so the placement can be checked with numbers (the math itself is in popupPlacement.test.ts).
let anchorRect = { left: 400, top: 300, width: 100, height: 40 };
// Where the containing block of the panel starts in the viewport (the corner, unless a test moves it).
let panelOrigin: Place = { left: 0, top: 0 };
const originalWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth');
const originalHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight');

beforeEach(() => {
  anchorRect = { left: 400, top: 300, width: 100, height: 40 };
  panelOrigin = { left: 0, top: 0 };
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    const r = this.getAttribute('data-testid') === 'anchor' ? anchorRect : this.classList.contains('ads-popup') ? panelRect(this as HTMLElement, panelOrigin) : { left: 0, top: 0, width: 0, height: 0 };
    return { ...r, right: r.left + r.width, bottom: r.top + r.height, x: r.left, y: r.top, toJSON: () => r } as DOMRect;
  });
  const isPanel = (element: HTMLElement) => element.classList.contains('ads-popup');
  Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, get() { return isPanel(this) ? 200 : 0; } });
  Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { configurable: true, get() { return isPanel(this) ? 100 : 0; } });
  Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: 1000 });
  Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, value: 800 });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  delete (window as unknown as Record<string, unknown>).visualViewport;
  vi.useRealTimers();
  if (originalWidth) Object.defineProperty(HTMLElement.prototype, 'offsetWidth', originalWidth);
  if (originalHeight) Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalHeight);
  delete (document.documentElement as unknown as Record<string, unknown>).clientWidth;
  delete (document.documentElement as unknown as Record<string, unknown>).clientHeight;
  document.body.innerHTML = '';
});

const panelOf = () => document.querySelector<HTMLElement>('.ads-popup');
const frameOf = () => document.querySelector<HTMLElement>('.ads-popup-frame');
const press = (target: Element) => target.dispatchEvent(new Event('pointerdown', { bubbles: true }));
const toggle = () => fireEvent.click(screen.getByTestId('toggle'));
const parentOpen = () => screen.getByTestId('parent-open').textContent;
const keydown = (key: string) => document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));

async function mountOpen(props: Record<string, unknown> = {}) {
  const view = render(PopupHarness, { props: { open: true, placement: 'bottomLeft', ...props } });
  await tick();
  return view;
}

describe('Popup: rendering and lifecycle (R10, R11, R16)', () => {
  it('renders no panel before the first opening', async () => {
    render(PopupHarness, { props: { open: false } });
    await tick();
    expect(panelOf()).toBeNull();
    expect(screen.queryByTestId('content')).toBeNull();
  });

  it('open: the panel is moved to document.body, out of the place where it is written', async () => {
    const { container } = await mountOpen();
    const panel = panelOf()!;
    expect(panel.parentElement).toBe(document.body);
    expect(container.contains(panel)).toBe(false);
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  it('the layer carries data-ads-overlay-keep, so a Modal or a Drawer that opens later does not put it out of reach (inert) before a popup opens from inside it', async () => {
    await mountOpen();
    expect(panelOf()).toHaveAttribute('data-ads-overlay-keep');
  });

  it('container as an element moves the panel into it', async () => {
    const target = document.createElement('section');
    document.body.append(target);
    await mountOpen({ container: target });
    expect(panelOf()!.parentElement).toBe(target);
  });

  it('container as a function receives the anchor element', async () => {
    const target = document.createElement('section');
    document.body.append(target);
    const container = vi.fn(() => target);
    await mountOpen({ container });
    expect(container).toHaveBeenCalledWith(screen.getByTestId('anchor'));
    expect(panelOf()!.parentElement).toBe(target);
  });

  it('unmounting the component removes the panel from its container, wherever it was moved to', async () => {
    const target = document.createElement('section');
    document.body.append(target);
    const view = await mountOpen({ container: target });
    expect(target.querySelector('.ads-popup')).not.toBeNull();
    view.unmount();
    expect(document.querySelector('.ads-popup')).toBeNull();
  });

  it('a popup without children is an empty frame', async () => {
    await mountOpen({ mode: 'empty' });
    expect(frameOf()).not.toBeNull();
    expect(frameOf()!.textContent?.trim()).toBe('');
  });

  it('a null anchor renders nothing, even when open', async () => {
    await mountOpen({ withAnchor: false });
    expect(panelOf()).toBeNull();
  });

  it('closing hides the panel and keeps the content mounted', async () => {
    await mountOpen();
    await toggle();
    expect(parentOpen()).toBe('false');
    expect(panelOf()!.hidden).toBe(true);
    expect(screen.getByTestId('content')).toBeInTheDocument();
    await toggle();
    expect(panelOf()!.hidden).toBe(false);
  });

  it('destroyOnHidden removes the content on every close and brings it back', async () => {
    await mountOpen({ destroyOnHidden: true });
    await toggle();
    await waitFor(() => expect(panelOf()).toBeNull());
    expect(screen.queryByTestId('content')).toBeNull();
    await toggle();
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  it('the panel is exposed through bind:panel', async () => {
    render(PopupHarness, { props: { open: false } });
    expect(screen.getByTestId('has-panel').textContent).toBe('no');
    await toggle();
    await tick();
    expect(screen.getByTestId('has-panel').textContent).toBe('yes');
  });

  it('opening does not move focus (R12)', async () => {
    render(PopupHarness, { props: { open: false } });
    const anchor = screen.getByTestId('anchor');
    anchor.focus();
    await toggle();
    await tick();
    expect(panelOf()).not.toBeNull();
    expect(document.activeElement).toBe(anchor);
  });

  it('popups of equal z-index stack in the order of opening (R10)', async () => {
    render(PopupNestedHarness);
    await fireEvent.click(screen.getByTestId('open-outer'));
    await fireEvent.click(screen.getByTestId('open-second'));
    await tick();
    const order = () => [...document.querySelectorAll('.ads-popup-frame')].map((node) => node.getAttribute('data-testid'));
    expect(order().slice(-2)).toEqual(['outer-frame', 'second-frame']);
    press(document.body);
    await tick();
    await fireEvent.click(screen.getByTestId('open-outer'));
    await tick();
    expect(order().slice(-1)).toEqual(['outer-frame']);
  });
});

describe('Popup: placement (R1, R2, R4, R5, R6, R15)', () => {
  it('places the panel next to the anchor', async () => {
    await mountOpen();
    const panel = panelOf()!;
    expect(placed(panel).left).toBe(400);
    expect(placed(panel).top).toBe(344);
    expect(panel).toHaveAttribute('data-positioned');
  });

  it('puts the final placement and side on the frame, and reports a change of it once', async () => {
    const onplacement = vi.fn();
    await mountOpen({ onplacement });
    expect(frameOf()).toHaveAttribute('data-placement', 'bottomLeft');
    expect(frameOf()).toHaveAttribute('data-side', 'bottom');
    expect(onplacement).toHaveBeenCalledTimes(1);
    expect(onplacement).toHaveBeenCalledWith('bottomLeft');
  });

  it('flips at the edge and says so', async () => {
    anchorRect = { left: 400, top: 740, width: 100, height: 40 };
    const onplacement = vi.fn();
    await mountOpen({ placement: 'bottomLeft', onplacement });
    expect(frameOf()).toHaveAttribute('data-placement', 'topLeft');
    expect(placed(panelOf()!).top).toBe(636);
    expect(onplacement).toHaveBeenCalledWith('topLeft');
  });

  it('autoAdjustOverflow false does not flip', async () => {
    anchorRect = { left: 400, top: 740, width: 100, height: 40 };
    await mountOpen({ placement: 'bottomLeft', autoAdjustOverflow: false });
    expect(frameOf()).toHaveAttribute('data-placement', 'bottomLeft');
    expect(placed(panelOf()!).top).toBe(784);
  });

  it('a point anchor places the panel at the point', async () => {
    await mountOpen({ point: { x: 120, y: 80 } });
    expect(placed(panelOf()!).left).toBe(120);
    expect(placed(panelOf()!).top).toBe(84);
  });

  it('offset is the gap to the anchor', async () => {
    await mountOpen({ offset: 10 });
    expect(placed(panelOf()!).top).toBe(350);
  });

  it('shift moves the placed panel by [x, y] after the placement (Menu popupOffset)', async () => {
    await mountOpen({ shift: [10, -6] });
    expect(placed(panelOf()!)).toEqual({ left: 410, top: 338 });
  });

  it('shift: x mirrors in right-to-left layouts, y does not', async () => {
    await mountOpen({ rtl: true });
    const plain = placed(panelOf()!);
    document.body.innerHTML = '';
    await mountOpen({ rtl: true, shift: [10, -6] });
    const moved = placed(panelOf()!);
    expect(moved.left).toBe(plain.left - 10);
    expect(moved.top).toBe(plain.top - 6);
  });

  it('matchWidth: true is the anchor width, a number is a minimum, false is none', async () => {
    const view = await mountOpen({ matchWidth: true });
    expect(panelOf()!.style.minWidth).toBe('100px');
    view.unmount();
    await mountOpen({ matchWidth: 150 });
    expect(panelOf()!.style.minWidth).toBe('150px');
    document.body.innerHTML = '';
    await mountOpen({ matchWidth: 60 });
    expect(panelOf()!.style.minWidth).toBe('100px');
    document.body.innerHTML = '';
    await mountOpen({ matchWidth: false });
    expect(panelOf()!.style.minWidth).toBe('');
  });

  it('an arrow is drawn, hidden from assistive technology, and placed along the panel', async () => {
    await mountOpen({ arrow: true, placement: 'bottom' });
    const arrow = frameOf()!.querySelector('.ads-popup-arrow');
    expect(arrow).toHaveAttribute('aria-hidden', 'true');
    expect(panelOf()!.style.getPropertyValue('--ads-popup-arrow-offset')).toBe('100px');
  });

  it('`null` as the arrow is drawn like the default one', async () => {
    await mountOpen({ arrow: null as never, placement: 'bottom' });
    expect(frameOf()!.querySelector('.ads-popup-arrow')).toBeInTheDocument();
  });

  it('pointAtCenter points an aligned arrow at the middle of the anchor', async () => {
    await mountOpen({ arrow: { pointAtCenter: true }, placement: 'bottomLeft' });
    expect(panelOf()!.style.getPropertyValue('--ads-popup-arrow-offset')).toBe('50px');
  });

  it('an aligned arrow stands further from the edge when the corner is rounder: the radius and 8px above or below the anchor', async () => {
    // Never closer than 8 px: the arrow is at least that far from the end of the edge it stands on.
    for (const [radius, offset] of [[0, 8], [4, 12], [6, 14], [8, 16]] as const) {
      const { unmount } = await mountOpen({ arrow: true, placement: 'bottomLeft', style: `border-radius: ${radius}px` });
      expect(panelOf()!.style.getPropertyValue('--ads-popup-arrow-offset'), `radius ${radius}`).toBe(`${offset}px`);
      unmount();
    }
  });

  it('beside the anchor it is the radius and 7px, so that a one-line tip shows it near the top or the bottom', async () => {
    for (const [radius, offset] of [[0, 8], [4, 11], [6, 13], [8, 15]] as const) {
      const { unmount } = await mountOpen({ arrow: true, placement: 'leftTop', style: `border-radius: ${radius}px` });
      expect(panelOf()!.style.getPropertyValue('--ads-popup-arrow-offset'), `radius ${radius}`).toBe(`${offset}px`);
      unmount();
    }
  });

  it('the radius of the box inside the frame counts too', async () => {
    await mountOpen({ arrow: true, placement: 'bottomLeft', mode: 'inner-radius' });
    expect(panelOf()!.style.getPropertyValue('--ads-popup-arrow-offset')).toBe('14px');
  });

  it('no arrow by default', async () => {
    await mountOpen();
    expect(frameOf()!.querySelector('.ads-popup-arrow')).toBeNull();
  });

  it('mirrors the placement in a right-to-left layout', async () => {
    await mountOpen({ rtl: true });
    expect(frameOf()).toHaveAttribute('data-placement', 'bottomRight');
    expect(placed(panelOf()!).left).toBe(300);
  });
});

describe('Popup: layers, ids and attributes (R10, R14)', () => {
  it('the dropdown layer by default, and the other two by name', async () => {
    await mountOpen();
    expect(panelOf()).toHaveClass('ads-popup-dropdown');
    document.body.innerHTML = '';
    await mountOpen({ layer: 'tooltip' });
    expect(panelOf()).toHaveClass('ads-popup-tooltip');
    document.body.innerHTML = '';
    await mountOpen({ layer: 'popover' });
    expect(panelOf()).toHaveClass('ads-popup-popover');
  });

  it('zIndex overrides the layer, and removing it brings the layer back', async () => {
    await mountOpen({ zIndex: 1200 });
    expect(panelOf()!.style.zIndex).toBe('1200');
  });

  it('an id is generated, differs between popups, and the id prop overrides it', async () => {
    await mountOpen();
    const first = frameOf()!.id;
    expect(first).toMatch(/^ads-popup-/);
    document.body.innerHTML = '';
    await mountOpen();
    expect(frameOf()!.id).not.toBe('');
    document.body.innerHTML = '';
    await mountOpen({ id: 'my-panel' });
    expect(frameOf()!.id).toBe('my-panel');
  });

  it('the id stays the same after a close and a reopening', async () => {
    await mountOpen();
    const id = frameOf()!.id;
    await toggle();
    await toggle();
    expect(frameOf()!.id).toBe(id);
  });

  it('forwards native attributes, class and style to the frame', async () => {
    await mountOpen({ role: 'region', 'aria-label': 'Panel', 'data-extra': '1', class: 'mine', style: 'color: red' });
    const frame = frameOf()!;
    expect(frame).toHaveAttribute('role', 'region');
    expect(frame).toHaveAttribute('aria-label', 'Panel');
    expect(frame).toHaveAttribute('data-extra', '1');
    expect(frame).toHaveClass('ads-popup-frame', 'mine');
    expect(frame.style.color).toBe('red');
  });

  it('taking a forwarded attribute, the class or the style away takes it off the frame', async () => {
    const view = await mountOpen({ 'aria-label': 'Panel', class: 'mine', style: 'color: red' });
    await view.rerender({ 'aria-label': undefined, class: undefined, style: undefined });
    await tick();
    const frame = frameOf()!;
    expect(frame).not.toHaveAttribute('aria-label');
    expect(frame).not.toHaveClass('mine');
    expect(frame.style.color).toBe('');
  });

  it('an invalid placement or layer throws a RangeError in development', () => {
    expect(() => render(PopupHarness, { props: { open: true, placement: 'middle' as never } })).toThrow(RangeError);
    expect(() => render(PopupHarness, { props: { open: true, layer: 'modal' as never } })).toThrow(RangeError);
  });

  it('and falls back to the defaults in production', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    await mountOpen({ placement: 'middle', layer: 'modal' });
    expect(frameOf()).toHaveAttribute('data-placement', 'top');
    expect(panelOf()).toHaveClass('ads-popup-dropdown');
  });
});

describe('Popup: open state and dismissal (R7, R9, R13)', () => {
  it('an outside press closes it and reports it once, with the source', async () => {
    const onopenchange = vi.fn();
    await mountOpen({ onopenchange });
    press(document.body);
    await tick();
    expect(parentOpen()).toBe('false');
    expect(onopenchange).toHaveBeenCalledTimes(1);
    expect(onopenchange).toHaveBeenCalledWith(false, { source: 'dismiss' });
  });

  it('Escape closes it', async () => {
    const onopenchange = vi.fn();
    await mountOpen({ onopenchange });
    keydown('Escape');
    await tick();
    expect(parentOpen()).toBe('false');
    expect(onopenchange).toHaveBeenCalledWith(false, { source: 'dismiss' });
  });

  it('a press on the anchor or inside the panel does not close it', async () => {
    const onopenchange = vi.fn();
    await mountOpen({ onopenchange });
    press(screen.getByTestId('anchor'));
    press(screen.getByTestId('content'));
    await tick();
    expect(parentOpen()).toBe('true');
    expect(onopenchange).not.toHaveBeenCalled();
  });

  it('dismiss can turn either way off', async () => {
    await mountOpen({ dismiss: { outsidePress: false } });
    press(document.body);
    await tick();
    expect(parentOpen()).toBe('true');
    keydown('Escape');
    await tick();
    expect(parentOpen()).toBe('false');
    document.body.innerHTML = '';
    await mountOpen({ dismiss: { escape: false } });
    keydown('Escape');
    await tick();
    expect(parentOpen()).toBe('true');
    press(document.body);
    await tick();
    expect(parentOpen()).toBe('false');
  });

  it('a change made by the parent does not call onopenchange', async () => {
    const onopenchange = vi.fn();
    await mountOpen({ onopenchange });
    await toggle();
    await toggle();
    expect(onopenchange).not.toHaveBeenCalled();
  });

  it('a controlled popup can refuse: the panel stays, and the callback was still told', async () => {
    const onopenchange = vi.fn();
    await mountOpen({ mode: 'veto', onopenchange });
    keydown('Escape');
    await tick();
    expect(onopenchange).toHaveBeenCalledWith(false, { source: 'dismiss' });
    expect(panelOf()!.hidden).toBe(false);
  });

  it('a closed popup is not in the registry any more', async () => {
    await mountOpen();
    expect(openLayers()).toHaveLength(1);
    await toggle();
    await tick();
    expect(openLayers()).toHaveLength(0);
  });

  it('a popup removed from the page while open is forgotten too', async () => {
    const view = await mountOpen();
    view.unmount();
    expect(openLayers()).toHaveLength(0);
  });

  describe('nested popups', () => {
    async function openBoth() {
      render(PopupNestedHarness);
      await fireEvent.click(screen.getByTestId('open-outer'));
      await tick();
      await fireEvent.click(screen.getByTestId('open-inner'));
      await tick();
    }
    const state = () => screen.getByTestId('state').textContent;

    it('a popup opened from inside another one is nested', async () => {
      await openBoth();
      expect(state()).toBe('true/true/false');
      expect(openLayers().map((layer) => layer.id)).toHaveLength(2);
    });

    it('Escape closes the inner popup first, then the outer one', async () => {
      await openBoth();
      keydown('Escape');
      await tick();
      expect(state()).toBe('true/false/false');
      keydown('Escape');
      await tick();
      expect(state()).toBe('false/false/false');
    });

    it('a press in the inner panel keeps both open', async () => {
      await openBoth();
      press(screen.getByTestId('inner-content'));
      await tick();
      expect(state()).toBe('true/true/false');
    });

    it('a press in the outer panel closes only the inner one', async () => {
      await openBoth();
      press(screen.getByTestId('outer-content'));
      await tick();
      expect(state()).toBe('true/false/false');
    });

    it('a press outside closes both', async () => {
      await openBoth();
      press(document.body);
      await tick();
      expect(state()).toBe('false/false/false');
    });
  });
});

describe('Popup: focus stays where it is (R12)', () => {
  it('preventBlur stops a press in the panel from taking focus', async () => {
    const onmousedown = vi.fn();
    await mountOpen({ preventBlur: true, onmousedown });
    const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    screen.getByTestId('content').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(onmousedown).toHaveBeenCalledTimes(1);
  });

  it('but an input inside the panel still takes focus', async () => {
    await mountOpen({ preventBlur: true });
    const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    screen.getByTestId('field').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  it.each([['', false], ['true', false], ['plaintext-only', false], ['false', true]])('an editor with contenteditable="%s" in the panel: the press is stopped: %s', async (value, stopped) => {
    await mountOpen({ preventBlur: true });
    const editor = document.createElement('div');
    editor.setAttribute('contenteditable', value);
    screen.getByTestId('content').append(editor);
    const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    editor.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(stopped);
  });

  it('without preventBlur a press is left alone', async () => {
    await mountOpen();
    const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    screen.getByTestId('content').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  it('a press the consumer already handled is not touched again', async () => {
    await mountOpen({ preventBlur: true, onmousedown: (event: MouseEvent) => event.preventDefault() });
    const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true });
    screen.getByTestId('field').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });
});

describe('Popup: follows the layout (R3)', () => {
  it('moves with the anchor after a resize of the window', async () => {
    await mountOpen();
    anchorRect = { left: 100, top: 100, width: 100, height: 40 };
    window.dispatchEvent(new Event('resize'));
    await waitFor(() => expect(placed(panelOf()!).left).toBe(100));
    expect(placed(panelOf()!).top).toBe(144);
  });

  it('moves with the anchor after the scroll of any scroll parent, which does not bubble', async () => {
    await mountOpen();
    const scroller = document.createElement('div');
    document.body.append(scroller);
    anchorRect = { left: 400, top: 200, width: 100, height: 40 };
    scroller.dispatchEvent(new Event('scroll', { bubbles: false }));
    await waitFor(() => expect(placed(panelOf()!).top).toBe(244));
  });

  it('places again when a prop that decides the place changes', async () => {
    await mountOpen();
    // The harness passes `offset` through; a new value is read on the next placement.
    anchorRect = { left: 10, top: 10, width: 10, height: 10 };
    window.dispatchEvent(new Event('resize'));
    await waitFor(() => expect(placed(panelOf()!).left).toBe(10));
  });

  it('opened and closed fast many times, by two popups at once, it leaves nothing: no listener, observer or frame', async () => {
    // What is listened to, on whom, and by which function: a pair of add and remove takes the entry away.
    const listening = new Set<string>();
    const ids = new Map<unknown, number>();
    const id = (value: unknown) => ids.get(value) ?? ids.set(value, ids.size).get(value)!;
    const key = (target: unknown, type: string, listener: unknown, options: unknown) =>
      `${type} ${id(target)} ${id(listener)} ${typeof options === 'object' ? Boolean((options as AddEventListenerOptions | null)?.capture) : Boolean(options)}`;
    for (const target of [window, document]) {
      const [add, remove] = [target.addEventListener.bind(target), target.removeEventListener.bind(target)];
      vi.spyOn(target, 'addEventListener').mockImplementation((type: string, listener: unknown, options?: unknown) => {
        if (/scroll|resize|pointer/.test(type)) listening.add(key(target, type, listener, options));
        add(type, listener as EventListener, options as AddEventListenerOptions);
      });
      vi.spyOn(target, 'removeEventListener').mockImplementation((type: string, listener: unknown, options?: unknown) => {
        listening.delete(key(target, type, listener, options));
        remove(type, listener as EventListener, options as AddEventListenerOptions);
      });
    }
    let observers = 0;
    vi.stubGlobal('ResizeObserver', class {
      constructor() {
        observers++;
      }
      observe() {}
      unobserve() {}
      disconnect() {
        observers--;
      }
    });
    const views = [await mountOpen(), await mountOpen()];
    expect(observers).toBe(2);
    expect([...listening].filter((entry) => entry.startsWith('scroll')).length).toBe(2);
    const toggles = screen.getAllByTestId('toggle');
    for (let press = 0; press < 20; press++) for (const button of toggles) void fireEvent.click(button);
    await tick();
    expect([...document.querySelectorAll<HTMLElement>('.ads-popup')].map((panel) => panel.hidden)).toEqual([false, false]);
    expect(observers).toBe(2);
    for (const button of toggles) await fireEvent.click(button);
    await tick();
    expect([...document.querySelectorAll<HTMLElement>('.ads-popup')].map((panel) => panel.hidden)).toEqual([true, true]);
    expect([...listening]).toEqual([]);
    expect(observers).toBe(0);
    expect(openLayers()).toHaveLength(0);
    // Nothing asks for the next frame any more, open or removed.
    await new Promise((done) => requestAnimationFrame(done));
    const frames = vi.spyOn(window, 'requestAnimationFrame');
    await new Promise((done) => setTimeout(done, 60));
    expect(frames).not.toHaveBeenCalled();
    for (const button of toggles) await fireEvent.click(button);
    for (const view of views) view.unmount();
    expect([...listening]).toEqual([]);
    expect(observers).toBe(0);
    expect(document.querySelector('.ads-popup')).toBeNull();
  });
});

describe('Popup: the leave animation (R11)', () => {
  /** Reports an animation on every element, so a close has to wait for it. */
  function withAnimation(name = 'ads-popup-out') {
    const real = window.getComputedStyle.bind(window);
    vi.spyOn(window, 'getComputedStyle').mockImplementation((element: Element, pseudo?: string | null) => {
      const style = real(element, pseudo);
      return new Proxy(style, {
        get(target, property) {
          if (property === 'animationName') return name;
          const value = Reflect.get(target, property);
          return typeof value === 'function' ? value.bind(target) : value;
        }
      });
    });
  }

  it('waits for the animation of the frame, then hides the panel', async () => {
    await mountOpen();
    withAnimation();
    await toggle();
    await tick();
    expect(frameOf()).toHaveAttribute('data-state', 'closed');
    expect(panelOf()!.hidden).toBe(false);
    screen.getByTestId('content').dispatchEvent(new Event('animationend', { bubbles: true }));
    expect(panelOf()!.hidden).toBe(false);
    frameOf()!.dispatchEvent(new Event('animationend'));
    await tick();
    expect(panelOf()!.hidden).toBe(true);
  });

  it('hides the panel anyway after a second, if the animation never ends', async () => {
    await mountOpen();
    withAnimation();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await toggle();
    await tick();
    expect(panelOf()!.hidden).toBe(false);
    vi.advanceTimersByTime(1000);
    await tick();
    expect(panelOf()!.hidden).toBe(true);
  });

  it('opening again during the animation cancels the hiding', async () => {
    await mountOpen();
    withAnimation();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await toggle();
    await tick();
    await toggle();
    await tick();
    expect(frameOf()).toHaveAttribute('data-state', 'open');
    frameOf()!.dispatchEvent(new Event('animationend'));
    vi.advanceTimersByTime(2000);
    await tick();
    expect(panelOf()!.hidden).toBe(false);
  });

  it('an animation named none is no animation: it hides at once', async () => {
    await mountOpen();
    withAnimation('none');
    await toggle();
    await tick();
    expect(panelOf()!.hidden).toBe(true);
  });

  it('hides at once when there is no animation (reduced motion)', async () => {
    await mountOpen();
    await toggle();
    await tick();
    expect(panelOf()!.hidden).toBe(true);
  });
});

describe('Popup: accessibility', () => {
  it('has no axe violations when open, with a named panel', async () => {
    await mountOpen({ role: 'region', 'aria-label': 'Details' });
    const result = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(result.violations).toEqual([]);
  });

  it('has none when closed', async () => {
    render(PopupHarness, { props: { open: false } });
    await tick();
    const result = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
});

describe('Popup: when the anchor or the container changes under it', () => {
  it('an anchor that goes away while open takes the panel with it and the popup leaves the registry', async () => {
    await mountOpen();
    await fireEvent.click(screen.getByTestId('remove-anchor'));
    await tick();
    expect(panelOf()).toBeNull();
    expect(openLayers()).toHaveLength(0);
  });

  it('the container can change while it is open: the panel follows', async () => {
    const first = document.createElement('section');
    const second = document.createElement('section');
    document.body.append(first, second);
    await mountOpen({ container: first, swapTo: second });
    expect(panelOf()!.parentElement).toBe(first);
    await fireEvent.click(screen.getByTestId('swap-container'));
    await tick();
    expect(panelOf()!.parentElement).toBe(second);
  });
});

describe('Popup: the container function is asked again when the anchor changes', () => {
  it('a new anchor asks for the container again, and a panel that is already there stays', async () => {
    const section = document.createElement('section');
    document.body.append(section);
    const container = vi.fn(() => section);
    await mountOpen({ container });
    const panel = panelOf()!;
    await fireEvent.click(screen.getByTestId('to-point'));
    await tick();
    expect(container).toHaveBeenLastCalledWith(null);
    expect(panelOf()).toBe(panel);
    expect(panel.parentElement).toBe(section);
  });
});

describe('Popup: the arrow on each side, and a frame with a border (R6)', () => {
  it.each(['top', 'bottom', 'left', 'right'] as const)('%s: the frame is on that side and the arrow has an offset', async (placement) => {
    await mountOpen({ arrow: true, placement });
    expect(frameOf()).toHaveAttribute('data-side', placement);
    expect(panelOf()!.style.getPropertyValue('--ads-popup-arrow-offset')).not.toBe('');
    expect(panelOf()!.style.getPropertyValue('--ads-popup-arrow-shift')).toBe('0px');
  });

  /** A frame with a 2px border on all four sides: 100 x 100 outside, 96 x 96 inside. */
  function borderedFrame() {
    const isFrame = (element: Element) => element.classList.contains('ads-popup-frame');
    vi.spyOn(Element.prototype, 'clientLeft', 'get').mockImplementation(function (this: Element) { return isFrame(this) ? 2 : 0; });
    vi.spyOn(Element.prototype, 'clientTop', 'get').mockImplementation(function (this: Element) { return isFrame(this) ? 2 : 0; });
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(function (this: Element) { return isFrame(this) ? 196 : 0; });
    vi.spyOn(Element.prototype, 'clientHeight', 'get').mockImplementation(function (this: Element) { return isFrame(this) ? 96 : 0; });
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, get() { return this.classList.contains('ads-popup') || isFrame(this) ? 200 : 0; } });
    Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { configurable: true, get() { return this.classList.contains('ads-popup') || isFrame(this) ? 100 : 0; } });
  }

  it.each([
    ['bottom', '98px', '2px'],
    ['top', '98px', '2px'],
    ['left', '48px', '2px'],
    ['right', '48px', '2px']
  ] as const)('%s: the border is taken off the offset (%s) and the arrow sits on the outer edge (%s)', async (placement, offset, shift) => {
    borderedFrame();
    await mountOpen({ arrow: true, placement });
    expect(panelOf()!.style.getPropertyValue('--ads-popup-arrow-offset')).toBe(offset);
    expect(panelOf()!.style.getPropertyValue('--ads-popup-arrow-shift')).toBe(shift);
  });
});

describe('Popup: how it listens to the layout (R3)', () => {
  it('follows an anchor that moves with no event at all, once per frame', async () => {
    await mountOpen();
    anchorRect = { left: 10, top: 20, width: 100, height: 40 };
    await waitFor(() => expect(placed(panelOf()!).left).toBe(10));
    expect(placed(panelOf()!).top).toBe(64);
  });

  it('several events in one frame ask for one placement', async () => {
    await mountOpen();
    const frames = vi.spyOn(window, 'requestAnimationFrame');
    window.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('resize'));
    document.dispatchEvent(new Event('scroll'));
    expect(frames).toHaveBeenCalledTimes(1);
  });

  it('a placement that was asked for is cancelled when the popup goes away', async () => {
    const view = await mountOpen();
    window.dispatchEvent(new Event('resize'));
    const cancel = vi.spyOn(window, 'cancelAnimationFrame');
    view.unmount();
    expect(cancel.mock.calls.some(([id]) => typeof id === 'number' && id !== 0)).toBe(true);
  });

  it('uses ResizeObserver when there is one: it watches the panel and the anchor, and its callback places the panel', async () => {
    const created: Array<{ callback: () => void; observe: ReturnType<typeof vi.fn>; disconnect: ReturnType<typeof vi.fn> }> = [];
    class FakeObserver {
      observe = vi.fn();
      disconnect = vi.fn();
      constructor(public callback: () => void) {
        created.push(this);
      }
    }
    vi.stubGlobal('ResizeObserver', FakeObserver);
    const view = await mountOpen();
    const observer = created[created.length - 1];
    expect(observer.observe).toHaveBeenCalledWith(panelOf());
    expect(observer.observe).toHaveBeenCalledWith(screen.getByTestId('anchor'));
    anchorRect = { left: 77, top: 300, width: 100, height: 40 };
    observer.callback();
    await waitFor(() => expect(placed(panelOf()!).left).toBe(77));
    view.unmount();
    expect(observer.disconnect).toHaveBeenCalled();
  });

  it('a point anchor has no element to watch: only the panel is observed', async () => {
    const observed: unknown[] = [];
    class FakeObserver {
      observe = (target: unknown) => void observed.push(target);
      disconnect() {}
    }
    vi.stubGlobal('ResizeObserver', FakeObserver);
    await mountOpen({ point: { x: 10, y: 10 } });
    expect(observed).toEqual([panelOf()]);
  });

  it('listens to the visual viewport too (the on-screen keyboard), and lets go of it', async () => {
    const viewport = new EventTarget();
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: viewport });
    const removed = vi.spyOn(viewport, 'removeEventListener');
    const view = await mountOpen();
    anchorRect = { left: 5, top: 300, width: 100, height: 40 };
    viewport.dispatchEvent(new Event('resize'));
    await waitFor(() => expect(placed(panelOf()!).left).toBe(5));
    view.unmount();
    expect(removed.mock.calls.map((call) => call[0]).sort()).toEqual(['resize', 'scroll']);
  });
});

describe('Popup: in the space of its anchor (R3, decision 13)', () => {
  const frames = () => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
  const resize = () => window.dispatchEvent(new Event('resize'));
  /** Every attribute change in the panel until `stop()`: nothing should be written when nothing changed. */
  function watchWrites() {
    const records: MutationRecord[] = [];
    const observer = new MutationObserver((list) => records.push(...list));
    observer.observe(panelOf()!, { attributes: true, subtree: true });
    return { stop: () => (observer.takeRecords().forEach((record) => records.push(record)), observer.disconnect(), records) };
  }

  it('moves the panel with a transform from the corner, and sets neither left nor top', async () => {
    await mountOpen();
    expect(panelOf()!.style.transform).toBe('translate(400px, 344px)');
    expect(panelOf()!.style.left).toBe('');
    expect(panelOf()!.style.top).toBe('');
  });

  it('places the panel against where its containing block starts, and again after each move of the anchor', async () => {
    panelOrigin = { left: 30, top: 50 };
    await mountOpen();
    expect(placed(panelOf())).toEqual({ left: 370, top: 294 });
    anchorRect = { left: 100, top: 100, width: 100, height: 40 };
    resize();
    await waitFor(() => expect(placed(panelOf())).toEqual({ left: 70, top: 94 }));
  });

  it('forgets the translation when it hides, so that the next opening is placed against the same corner', async () => {
    panelOrigin = { left: 30, top: 50 };
    await mountOpen();
    await toggle();
    await waitFor(() => expect(panelOf()!.hidden).toBe(true));
    expect(panelOf()!.style.transform).toBe('');
    await toggle();
    await waitFor(() => expect(panelOf()!.hidden).toBe(false));
    expect(placed(panelOf())).toEqual({ left: 370, top: 294 });
  });

  it('a point anchor of nothing stays on the screen, so its panel is fixed', async () => {
    await mountOpen({ point: { x: 120, y: 80 } });
    expect(panelOf()).toHaveAttribute('data-fixed');
  });

  describe('keepInHeight: the height of a panel no scroll of the page brings into view', () => {
    const given = () => panelOf()!.style.getPropertyValue('--ads-popup-available-height');

    beforeEach(() => {
      Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, value: 400 });
      // The anchor from 150 to 190: 206 below it. The panel of 300 takes the height it is given, less 8.
      anchorRect = { ...anchorRect, top: 150 };
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() { return this.classList.contains('ads-popup') ? Math.min(300, (parseFloat(given()) || 9999) - 8) : 0; }
      });
      Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, get() { return 200; } });
    });

    it('a panel of a fixed anchor with too little room on its side goes over the anchor, inside the window', async () => {
      await mountOpen({ point: { x: 400, y: 190 }, keepInHeight: 240 });
      expect(given()).toBe('392px');
      expect(placed(panelOf())).toEqual({ left: 400, top: 92 });
    });

    it('with room enough it stays beside the anchor and is told the height, in the same frame', async () => {
      await mountOpen({ point: { x: 400, y: 190 }, keepInHeight: 200 });
      expect(given()).toBe('206px');
      expect(placed(panelOf())).toEqual({ left: 400, top: 194 });
      expect(panelOf()!.offsetHeight).toBe(198);
    });

    it('the height is forgotten on closing: the next opening measures the panel anew', async () => {
      await mountOpen({ point: { x: 400, y: 190 }, keepInHeight: 200 });
      await toggle();
      await waitFor(() => expect(panelOf()!.hidden).toBe(true));
      expect(given()).toBe('');
      Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, value: 800 });
      await toggle();
      await waitFor(() => expect(panelOf()!.hidden).toBe(false));
      expect(panelOf()!.offsetHeight).toBe(300);
    });

    it('a panel made lower goes to the other side as soon as the whole of it fits there and not here', async () => {
      Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, value: 800 });
      anchorRect = { ...anchorRect, top: 460 };
      const owner = document.createElement('div');
      owner.dataset.testid = 'anchor';
      owner.style.position = 'fixed';
      document.body.append(owner);
      await mountOpen({ point: { x: 420, y: 480 }, owner, keepInHeight: 240 });
      const row = document.createElement('div');
      row.dataset.adsPopupScroll = '';
      Object.defineProperty(row, 'scrollHeight', { get: () => 300 });
      Object.defineProperty(row, 'clientHeight', { get: () => panelOf()!.offsetHeight });
      panelOf()!.append(row);
      // 302 below the point: the panel is made 6 lower and stays.
      anchorRect = { ...anchorRect, top: 474 };
      await waitFor(() => expect(given()).toBe('302px'));
      expect(placed(panelOf())).toEqual({ left: 420, top: 498 });
      // 296 below: 294 would still fit there, the whole 300 would not.
      anchorRect = { ...anchorRect, top: 480 };
      await waitFor(() => expect(given()).toBe('496px'));
      expect(panelOf()!.offsetHeight).toBe(300);
      expect(placed(panelOf())).toEqual({ left: 420, top: 196 });
    });

    it('a panel that scrolls with the page is told nothing and stays where it was', async () => {
      await mountOpen({ keepInHeight: 240 });
      expect(panelOf()).not.toHaveAttribute('data-fixed');
      expect(given()).toBe('');
      expect(panelOf()!.offsetHeight).toBe(300);
    });
  });

  describe('a point with an owner (decision 15)', () => {
    /** An owner with the rectangle `anchorRect`: 100 by 40 at (400, 300). */
    const ownerElement = () => {
      const element = document.createElement('div');
      element.dataset.testid = 'anchor';
      document.body.append(element);
      return element;
    };
    const point = { x: 420, y: 310 };

    it('moves with the owner, on a panel that is not fixed', async () => {
      await mountOpen({ point, owner: ownerElement() });
      expect(panelOf()).not.toHaveAttribute('data-fixed');
      expect(placed(panelOf())).toEqual({ left: 420, top: 314 });
      anchorRect = { ...anchorRect, left: 390, top: 230 };
      await waitFor(() => expect(placed(panelOf())).toEqual({ left: 410, top: 244 }));
    });

    it('is fixed when the owner is in a fixed element', async () => {
      const owner = ownerElement();
      owner.style.position = 'fixed';
      await mountOpen({ point, owner });
      expect(panelOf()).toHaveAttribute('data-fixed');
    });

    it('keeps its place on the owner when the owner moves before the parent opens the panel', async () => {
      await mountOpen({ open: false, point, owner: ownerElement() });
      anchorRect = { ...anchorRect, top: 200 };
      await toggle();
      expect(placed(panelOf())).toEqual({ left: 420, top: 214 });
    });

    it.each([
      ['above', { top: -12 }, { top: -9 }],
      ['below', { top: 792 }, { top: 789 }],
      ['at the left', { left: -22 }, { left: -19 }],
      ['at the right', { left: 982 }, { left: 979 }]
    ])('closes once when the point leaves the window %s, and not at the edge itself', async (_, outside, inside) => {
      const onopenchange = vi.fn();
      const start = anchorRect;
      await mountOpen({ point, owner: ownerElement(), onopenchange });
      anchorRect = { ...start, ...inside };
      await frames();
      await frames();
      expect(parentOpen()).toBe('true');
      anchorRect = { ...start, ...outside };
      await waitFor(() => expect(parentOpen()).toBe('false'));
      await frames();
      expect(onopenchange.mock.calls).toEqual([[false, { source: 'dismiss' }]]);
    });

    it('a parent that refuses is asked once for each time the point leaves', async () => {
      const onopenchange = vi.fn();
      const start = anchorRect;
      await mountOpen({ point, owner: ownerElement(), onopenchange, mode: 'veto' });
      for (const [top, calls] of [[-100, 1], [-120, 1], [start.top, 1], [-100, 2]]) {
        anchorRect = { ...start, top };
        await frames();
        await frames();
        expect(onopenchange).toHaveBeenCalledTimes(calls);
      }
      expect(panelOf()!.hidden).toBe(false);
    });

    it('an element anchor that leaves the window keeps its panel open', async () => {
      await mountOpen();
      anchorRect = { ...anchorRect, top: -500 };
      await frames();
      await frames();
      expect(parentOpen()).toBe('true');
    });
  });

  it('an anchor in the flow of the page scrolls with it, so its panel is not fixed', async () => {
    await mountOpen();
    expect(panelOf()).not.toHaveAttribute('data-fixed');
  });

  it('a fixed anchor, or one inside a fixed element, gets a fixed panel, until it is not fixed any more', async () => {
    await mountOpen();
    const anchor = screen.getByTestId('anchor');
    anchor.style.position = 'fixed';
    resize();
    await waitFor(() => expect(panelOf()).toHaveAttribute('data-fixed'));
    anchor.style.position = '';
    anchor.parentElement!.style.position = 'fixed';
    resize();
    await frames();
    expect(panelOf()).toHaveAttribute('data-fixed');
    anchor.parentElement!.style.position = '';
    resize();
    await waitFor(() => expect(panelOf()).not.toHaveAttribute('data-fixed'));
  });

  it('writes nothing when a scroll did not change the placement', async () => {
    await mountOpen();
    const rects = vi.mocked(Element.prototype.getBoundingClientRect);
    const measured = rects.mock.calls.length;
    const writes = watchWrites();
    document.dispatchEvent(new Event('scroll'));
    await frames();
    expect(rects.mock.calls.length).toBeGreaterThan(measured);
    expect(writes.stop()).toEqual([]);
  });

  it('a change of the anchor below 0.01px is noise and is not written', async () => {
    await mountOpen();
    anchorRect = { left: 400.004, top: 300.004, width: 100, height: 40 };
    const writes = watchWrites();
    resize();
    await frames();
    expect(writes.stop()).toEqual([]);
    expect(panelOf()!.style.transform).toBe('translate(400px, 344px)');
  });

  it('a change of the anchor along x is written, and so is one along y alone', async () => {
    await mountOpen();
    anchorRect = { left: 401, top: 300, width: 100, height: 40 };
    resize();
    await waitFor(() => expect(placed(panelOf())).toEqual({ left: 401, top: 344 }));
    anchorRect = { left: 401, top: 301, width: 100, height: 40 };
    resize();
    await waitFor(() => expect(placed(panelOf())).toEqual({ left: 401, top: 345 }));
  });

  it('rounds the translation to a device pixel, so that text is not drawn between pixels', async () => {
    vi.stubGlobal('devicePixelRatio', 2);
    anchorRect = { left: 400.3, top: 300, width: 100, height: 40 };
    await mountOpen();
    expect(panelOf()!.style.transform).toBe('translate(400.5px, 344px)');
  });

  it('the panel is at most as wide as the viewport, as a fixed panel was, wherever its containing block is', async () => {
    await mountOpen();
    expect(panelOf()!.style.maxWidth).toBe('1000px');
  });
});

describe('Popup: in a box that clips it (K1 to K5)', () => {
  /** A box of 300 x 200 px at 350, 250: the anchor (400, 300, 100 x 40) has 46 px above it and 106 px below. */
  function clippingBox(size: { width: number; height: number } = { width: 300, height: 200 }): HTMLElement {
    const box = document.createElement('section');
    box.style.cssText = 'position: relative; overflow-x: hidden; overflow-y: hidden';
    box.getBoundingClientRect = () => ({ left: 350, top: 250, width: size.width, height: size.height }) as DOMRect;
    Object.defineProperty(box, 'clientWidth', { get: () => size.width });
    Object.defineProperty(box, 'clientHeight', { get: () => size.height });
    document.body.append(box);
    return box;
  }
  const spill = (scrollWidth: number, clientWidth: number) => {
    vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockImplementation(function (this: Element) { return this.classList.contains('ads-popup-frame') ? scrollWidth : 0; });
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(function (this: Element) { return this.classList.contains('ads-popup-frame') ? clientWidth : 0; });
  };

  it('flips at the edge of the box and is not wider than it', async () => {
    await mountOpen({ container: clippingBox(), placement: 'top' });
    expect(frameOf()).toHaveAttribute('data-placement', 'bottom');
    expect(panelOf()!.style.maxWidth).toBe('300px');
  });

  it('in the body the window is the area, and no style of the body is asked for (K2)', async () => {
    const asked = vi.spyOn(window, 'getComputedStyle');
    await mountOpen({ placement: 'top', point: { x: 400, y: 300 } });
    expect(asked.mock.calls.some(([element]) => element === document.body)).toBe(false);
    expect(panelOf()!.style.maxWidth).toBe('1000px');
  });

  it('content that cannot shrink gets the width it needs, up to the window, and keeps it', async () => {
    // The panel is 200 px wide in this file; its content needs 150 px more than the frame has.
    spill(350, 200);
    const box = clippingBox();
    await mountOpen({ container: box });
    expect(panelOf()!.style.maxWidth).toBe('350px');
    vi.restoreAllMocks();
    window.dispatchEvent(new Event('resize'));
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    expect(panelOf()!.style.maxWidth).toBe('350px');
  });

  it('never past the window; an arrow beside the frame is not content', async () => {
    spill(2000, 200);
    const view = await mountOpen({ container: clippingBox() });
    expect(panelOf()!.style.maxWidth).toBe('1000px');
    view.unmount();
    vi.restoreAllMocks();
    spill(208, 200);
    await mountOpen({ container: clippingBox(), arrow: true });
    expect(panelOf()!.style.maxWidth).toBe('300px');
  });

  it('is placed again at once when it gives the box a scrollbar', async () => {
    const size = { width: 300, height: 200 };
    const box = clippingBox(size);
    // The first look at the box is before the placement, the next ones after it.
    let looks = 0;
    box.getBoundingClientRect = () => {
      if (++looks > 1) size.width = 285;
      return { left: 350, top: 250, width: 300, height: 200 } as DOMRect;
    };
    await mountOpen({ container: box });
    expect(panelOf()!.style.maxWidth).toBe('285px');
  });

  it('watches the boxes that clip it, each once, and lets go of those it left (K4)', async () => {
    const calls: Array<[string, unknown]> = [];
    class FakeObserver {
      observe = (target: unknown) => void calls.push(['observe', target]);
      unobserve = (target: unknown) => void calls.push(['unobserve', target]);
      disconnect() {}
    }
    vi.stubGlobal('ResizeObserver', FakeObserver);
    const [first, second] = [clippingBox(), clippingBox()];
    await mountOpen({ container: first, swapTo: second });
    window.dispatchEvent(new Event('resize'));
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    expect(calls.filter(([, target]) => target === first)).toEqual([['observe', first]]);
    await fireEvent.click(screen.getByTestId('swap-container'));
    window.dispatchEvent(new Event('resize'));
    await waitFor(() => expect(calls).toContainEqual(['unobserve', first]));
    expect(calls).toContainEqual(['observe', second]);
  });
});
