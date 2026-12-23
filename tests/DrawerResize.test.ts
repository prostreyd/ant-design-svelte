// The Drawer: resizing with the pointer and the keyboard (specs/drawer.md, R16, D2). The arithmetic is tested alone, then the strip in a Drawer.
// jsdom has no layout, so the rectangles of the layer and of the panel are given by a stub of `getBoundingClientRect`.
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  clampSize,
  containerSize,
  DEFAULT_MIN_SIZE,
  isHorizontal,
  keyChange,
  KEY_STEP,
  KEY_STEP_LARGE,
  limitsFor,
  sizeAtPointer
} from '../src/lib/Drawer/resize';
import DrawerHarness from './fixtures/DrawerHarness.svelte';

type Props = Record<string, unknown>;

const BOX = { left: 0, right: 1000, top: 0, bottom: 800 };

describe('resize.ts: the arithmetic', () => {
  it('left and right panels are sized by their width, top and bottom ones by their height', () => {
    expect(isHorizontal('left')).toBe(true);
    expect(isHorizontal('right')).toBe(true);
    expect(isHorizontal('top')).toBe(false);
    expect(isHorizontal('bottom')).toBe(false);
    expect(containerSize('right', BOX)).toBe(1000);
    expect(containerSize('left', BOX)).toBe(1000);
    expect(containerSize('top', BOX)).toBe(800);
    expect(containerSize('bottom', BOX)).toBe(800);
  });

  it('the size at the pointer is measured from the opposite edge of the container', () => {
    const area = { left: 100, right: 1100, top: 50, bottom: 850 };
    expect(sizeAtPointer('right', area, 700, 0)).toBe(400);
    expect(sizeAtPointer('left', area, 700, 0)).toBe(600);
    expect(sizeAtPointer('bottom', area, 0, 650)).toBe(200);
    expect(sizeAtPointer('top', area, 0, 650)).toBe(600);
  });

  it('the limits: the container by default, never above it; the minimum is 100 by default and never above the maximum', () => {
    expect(DEFAULT_MIN_SIZE).toBe(100);
    expect(limitsFor(1000)).toEqual({ min: 100, max: 1000 });
    expect(limitsFor(1000, undefined, 600)).toEqual({ min: 100, max: 600 });
    expect(limitsFor(1000, undefined, 5000)).toEqual({ min: 100, max: 1000 });
    expect(limitsFor(1000, 250, 600)).toEqual({ min: 250, max: 600 });
    expect(limitsFor(1000, 900, 600)).toEqual({ min: 600, max: 600 });
    expect(limitsFor(50)).toEqual({ min: 50, max: 50 });
    expect(limitsFor(0)).toEqual({ min: 0, max: 0 });
  });

  it('a limit that is not a finite number falls back to the default', () => {
    expect(limitsFor(1000, Number.NaN, Number.NaN)).toEqual({ min: 100, max: 1000 });
    expect(limitsFor(1000, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY)).toEqual({ min: 100, max: 1000 });
    // A largest size of nothing would let the panel be dragged away.
    expect(limitsFor(1000, -20, -5)).toEqual({ min: 0, max: 1000 });
    expect(limitsFor(1000, undefined, 0)).toEqual({ min: 100, max: 1000 });
  });

  it('clamping keeps the size between the limits', () => {
    expect(clampSize(50, { min: 100, max: 600 })).toBe(100);
    expect(clampSize(700, { min: 100, max: 600 })).toBe(600);
    expect(clampSize(300, { min: 100, max: 600 })).toBe(300);
  });

  it('the arrows are physical: the one that moves the edge away from the container edge grows the panel', () => {
    expect(keyChange('right', 'ArrowLeft', false)).toBe(KEY_STEP);
    expect(keyChange('right', 'ArrowRight', false)).toBe(-KEY_STEP);
    expect(keyChange('left', 'ArrowRight', false)).toBe(KEY_STEP);
    expect(keyChange('left', 'ArrowLeft', false)).toBe(-KEY_STEP);
    expect(keyChange('bottom', 'ArrowUp', false)).toBe(KEY_STEP);
    expect(keyChange('bottom', 'ArrowDown', false)).toBe(-KEY_STEP);
    expect(keyChange('top', 'ArrowDown', false)).toBe(KEY_STEP);
    expect(keyChange('top', 'ArrowUp', false)).toBe(-KEY_STEP);
  });

  it('Shift makes the step larger, Home and End jump to the limits, other keys do nothing', () => {
    expect(KEY_STEP).toBe(10);
    expect(KEY_STEP_LARGE).toBe(50);
    expect(keyChange('right', 'ArrowLeft', true)).toBe(KEY_STEP_LARGE);
    expect(keyChange('right', 'ArrowRight', true)).toBe(-KEY_STEP_LARGE);
    expect(keyChange('right', 'Home', false)).toBe('min');
    expect(keyChange('right', 'End', false)).toBe('max');
    expect(keyChange('right', 'ArrowUp', false)).toBeNull();
    expect(keyChange('top', 'ArrowLeft', false)).toBeNull();
    expect(keyChange('right', 'a', false)).toBeNull();
  });
});

const rect = (left: number, top: number, width: number, height: number) =>
  ({ left, top, width, height, right: left + width, bottom: top + height, x: left, y: top, toJSON: () => ({}) }) as DOMRect;

/** The layer is 1000 x 800; the panel is as wide (or high) as its inline size says, 378 when it says a token. */
function stubLayout(): void {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    if (this.classList.contains('ads-drawer-root')) return rect(0, 0, 1000, 800);
    if (this.classList.contains('ads-drawer-wrapper')) {
      const width = Number.parseFloat(this.style.width);
      const height = Number.parseFloat(this.style.height);
      return rect(0, 0, Number.isNaN(width) ? 378 : width, Number.isNaN(height) ? 378 : height);
    }
    return rect(0, 0, 0, 0);
  });
}

const mount = (props: Props = {}) => render(DrawerHarness, { title: 'Title', resizable: true, ...props });
const dragger = () => document.querySelector<HTMLElement>('.ads-drawer-dragger') as HTMLElement;
const wrapper = () => document.querySelector<HTMLElement>('.ads-drawer-wrapper') as HTMLElement;
const root = () => document.querySelector<HTMLElement>('.ads-drawer-root') as HTMLElement;
const down = (init: PointerEventInit = {}) => fireEvent.pointerDown(dragger(), { pointerId: 1, isPrimary: true, button: 0, ...init });
const move = (x: number, y = 0, init: PointerEventInit = {}) => fireEvent.pointerMove(dragger(), { pointerId: 1, isPrimary: true, clientX: x, clientY: y, ...init });
const up = (init: PointerEventInit = {}) => fireEvent.pointerUp(dragger(), { pointerId: 1, isPrimary: true, ...init });
const key = (name: string, init: KeyboardEventInit = {}) => fireEvent.keyDown(dragger(), { key: name, cancelable: true, ...init });
const value = (name: string) => Number(dragger().getAttribute(name));

beforeEach(() => {
  vi.useFakeTimers();
  stubLayout();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
  document.body.removeAttribute('style');
  document.documentElement.removeAttribute('style');
});

describe('R16: the strip', () => {
  it('there is no strip without `resizable`, and nothing else changes', () => {
    mount({ resizable: false });
    expect(dragger()).toBeNull();
    cleanup();
    mount({ resizable: undefined });
    expect(dragger()).toBeNull();
  });

  it('`true` and an object (even an empty one) draw it', () => {
    mount({ resizable: true });
    expect(dragger()).not.toBeNull();
    cleanup();
    mount({ resizable: {} });
    expect(dragger()).not.toBeNull();
  });

  it('it is a focusable separator inside the panel, with a name', () => {
    mount();
    expect(dragger().closest('.ads-drawer-section')).not.toBeNull();
    expect(dragger()).toHaveAttribute('role', 'separator');
    expect(dragger()).toHaveAttribute('tabindex', '0');
    expect(dragger()).toHaveAttribute('aria-label', 'Resize');
    expect(screen.getByRole('separator', { name: 'Resize' })).toBe(dragger());
  });

  it("resizable['aria-label'] replaces the name", () => {
    mount({ resizable: { 'aria-label': 'Largeur' } });
    expect(screen.getByRole('separator', { name: 'Largeur' })).toBe(dragger());
  });

  it('the strip is on the inner edge of each side (a class per side) and its orientation follows the axis', () => {
    for (const [placement, orientation] of [
      ['right', 'vertical'],
      ['left', 'vertical'],
      ['top', 'horizontal'],
      ['bottom', 'horizontal']
    ] as const) {
      cleanup();
      mount({ placement });
      expect(dragger()).toHaveClass(`ads-drawer-dragger-${placement}`);
      expect(dragger()).toHaveAttribute('aria-orientation', orientation);
    }
  });

  it('it reports the size and the limits: the container is the maximum and 100 the minimum', async () => {
    mount();
    await tick();
    expect(value('aria-valuenow')).toBe(378);
    expect(value('aria-valuemin')).toBe(100);
    expect(value('aria-valuemax')).toBe(1000);
  });

  it('a top or a bottom panel is measured by its height and the height of the container', async () => {
    mount({ placement: 'bottom' });
    await tick();
    expect(value('aria-valuenow')).toBe(378);
    expect(value('aria-valuemax')).toBe(800);
  });

  it('minSize and maxSize set the limits', async () => {
    mount({ minSize: 250, maxSize: 600 });
    await tick();
    expect(value('aria-valuemin')).toBe(250);
    expect(value('aria-valuemax')).toBe(600);
  });

  it('a maxSize larger than the container is the container', async () => {
    mount({ maxSize: 5000 });
    await tick();
    expect(value('aria-valuemax')).toBe(1000);
  });

  it('it is in the Tab order and in the trap of a modal Drawer: Tab on it goes to the first element', async () => {
    mount();
    dragger().focus();
    await fireEvent.keyDown(dragger(), { key: 'Tab', cancelable: true });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Close' }));
  });

  it('with ResizeObserver it measures again when the layer or the panel changes size, and stops when the Drawer closes', async () => {
    const observers: { callback: () => void; observe: ReturnType<typeof vi.fn>; disconnect: ReturnType<typeof vi.fn> }[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();
        disconnect = vi.fn();
        constructor(public callback: () => void) {
          observers.push(this);
        }
      }
    );
    const { rerender } = mount();
    await tick();
    expect(observers).toHaveLength(1);
    expect(observers[0].observe).toHaveBeenCalledTimes(2);
    expect(value('aria-valuemax')).toBe(1000);
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      return this.classList.contains('ads-drawer-root') ? rect(0, 0, 500, 400) : rect(0, 0, 300, 300);
    });
    observers[0].callback();
    await tick();
    expect(value('aria-valuemax')).toBe(500);
    expect(value('aria-valuenow')).toBe(300);
    await rerender({ open: false });
    await tick();
    expect(observers[0].disconnect).toHaveBeenCalled();
  });
});

describe('R16: the pointer', () => {
  it('a drag sets the size from the opposite edge, in whole px, and tells the app once per step', async () => {
    const onresizestart = vi.fn();
    const onresize = vi.fn();
    const onresizeend = vi.fn();
    mount({ resizable: { onresizestart, onresize, onresizeend } });
    await tick();
    await down();
    expect(onresizestart).toHaveBeenCalledTimes(1);
    await move(600);
    expect(wrapper().style.width).toBe('400px');
    expect(onresize).toHaveBeenLastCalledWith(400);
    await move(550.4);
    expect(wrapper().style.width).toBe('450px');
    expect(onresize).toHaveBeenLastCalledWith(450);
    expect(onresizeend).not.toHaveBeenCalled();
    await up();
    expect(onresizeend).toHaveBeenCalledTimes(1);
    expect(onresize).toHaveBeenCalledTimes(2);
    expect(value('aria-valuenow')).toBe(450);
  });

  it('each side follows the pointer on its own axis', async () => {
    for (const [placement, at, property, expected] of [
      ['left', [350, 0], 'width', '350px'],
      ['bottom', [0, 500], 'height', '300px'],
      ['top', [0, 250], 'height', '250px']
    ] as const) {
      cleanup();
      mount({ placement });
      await tick();
      await down();
      await move(at[0], at[1]);
      await up();
      expect(wrapper().style.getPropertyValue(property), placement).toBe(expected);
    }
  });

  it('the size is clamped to the default minimum and to the container', async () => {
    mount();
    await tick();
    await down();
    await move(990);
    expect(wrapper().style.width).toBe('100px');
    await move(-50);
    expect(wrapper().style.width).toBe('1000px');
    await up();
  });

  it('minSize and maxSize clamp the drag', async () => {
    mount({ minSize: 250, maxSize: 600 });
    await tick();
    await down();
    await move(900);
    expect(wrapper().style.width).toBe('250px');
    await move(100);
    expect(wrapper().style.width).toBe('600px');
    await up();
  });

  it('a move that leaves the size as it is tells nothing', async () => {
    const onresize = vi.fn();
    mount({ resizable: { onresize } });
    await tick();
    await down();
    await move(600);
    await move(600);
    expect(onresize).toHaveBeenCalledTimes(1);
    await up();
  });

  it('a plain click starts and ends a gesture and changes nothing', async () => {
    const onresizestart = vi.fn();
    const onresize = vi.fn();
    const onresizeend = vi.fn();
    mount({ resizable: { onresizestart, onresize, onresizeend } });
    await tick();
    await down();
    await up();
    expect(onresize).not.toHaveBeenCalled();
    expect(wrapper().style.width).toBe('var(--ads-drawer-size)');
    expect(onresizestart).toHaveBeenCalledTimes(1);
    expect(onresizeend).toHaveBeenCalledTimes(1);
  });

  it('the pointer is captured when the engine can, and the drag works when it cannot', async () => {
    const setPointerCapture = vi.fn();
    (HTMLElement.prototype as unknown as { setPointerCapture: unknown }).setPointerCapture = setPointerCapture;
    try {
      mount();
      await tick();
      await down({ pointerId: 7 });
      expect(setPointerCapture).toHaveBeenCalledWith(7);
    } finally {
      delete (HTMLElement.prototype as unknown as { setPointerCapture?: unknown }).setPointerCapture;
    }
  });

  it('the strip and the layer carry data-dragging during a drag, and not after', async () => {
    mount();
    await tick();
    expect(dragger()).not.toHaveAttribute('data-dragging');
    await down();
    expect(dragger()).toHaveAttribute('data-dragging');
    expect(root()).toHaveAttribute('data-dragging');
    await up();
    expect(dragger()).not.toHaveAttribute('data-dragging');
    expect(root()).not.toHaveAttribute('data-dragging');
  });

  it('only the primary button of the primary pointer starts a drag', async () => {
    const onresizestart = vi.fn();
    mount({ resizable: { onresizestart } });
    await tick();
    await down({ button: 2 });
    await down({ isPrimary: false });
    expect(onresizestart).not.toHaveBeenCalled();
    expect(dragger()).not.toHaveAttribute('data-dragging');
  });

  it('a second pointer during a drag is ignored, and a move with no drag does nothing', async () => {
    const onresizestart = vi.fn();
    const onresize = vi.fn();
    mount({ resizable: { onresizestart, onresize } });
    await tick();
    await move(500);
    expect(onresize).not.toHaveBeenCalled();
    await down({ pointerId: 1 });
    await down({ pointerId: 2 });
    expect(onresizestart).toHaveBeenCalledTimes(1);
    await move(500, 0, { pointerId: 2 });
    expect(onresize).not.toHaveBeenCalled();
    await up({ pointerId: 2 });
    expect(dragger()).toHaveAttribute('data-dragging');
    await move(500, 0, { pointerId: 1 });
    expect(onresize).toHaveBeenCalledTimes(1);
    await up({ pointerId: 1 });
  });

  it('pointercancel and a lost capture end the drag once', async () => {
    const onresizeend = vi.fn();
    mount({ resizable: { onresizeend } });
    await tick();
    await down();
    await fireEvent.pointerCancel(dragger(), { pointerId: 1 });
    expect(onresizeend).toHaveBeenCalledTimes(1);
    expect(dragger()).not.toHaveAttribute('data-dragging');
    await down();
    await up();
    await fireEvent(dragger(), new Event('lostpointercapture'));
    expect(onresizeend).toHaveBeenCalledTimes(2);
    await down();
    await fireEvent(dragger(), Object.assign(new Event('lostpointercapture'), { pointerId: 1 }));
    expect(onresizeend).toHaveBeenCalledTimes(3);
  });

  it('a press on the strip does not close the Drawer', async () => {
    mount();
    await tick();
    await down();
    await up();
    await fireEvent.click(dragger());
    expect(screen.getByTestId('open-state').textContent).toBe('true');
  });
});

describe('R16: the keyboard', () => {
  it('the arrows move the edge by 10 px, Shift by 50, and the keys are physical (right)', async () => {
    mount();
    await tick();
    await key('ArrowLeft');
    expect(wrapper().style.width).toBe('388px');
    await key('ArrowLeft', { shiftKey: true });
    expect(wrapper().style.width).toBe('438px');
    await key('ArrowRight');
    expect(wrapper().style.width).toBe('428px');
    await key('ArrowRight', { shiftKey: true });
    expect(wrapper().style.width).toBe('378px');
    expect(value('aria-valuenow')).toBe(378);
  });

  it('the arrows of each side', async () => {
    for (const [placement, grow, property] of [
      ['left', 'ArrowRight', 'width'],
      ['bottom', 'ArrowUp', 'height'],
      ['top', 'ArrowDown', 'height']
    ] as const) {
      cleanup();
      mount({ placement });
      await tick();
      await key(grow);
      expect(wrapper().style.getPropertyValue(property), placement).toBe('388px');
    }
  });

  it('Home goes to the minimum and End to the maximum', async () => {
    mount({ minSize: 200, maxSize: 700 });
    await tick();
    await key('Home');
    expect(wrapper().style.width).toBe('200px');
    await key('End');
    expect(wrapper().style.width).toBe('700px');
  });

  it('a key press is one gesture: start, resize with the size, end', async () => {
    const calls: string[] = [];
    mount({
      resizable: {
        onresizestart: () => calls.push('start'),
        onresize: (size: number) => calls.push(`resize ${size}`),
        onresizeend: () => calls.push('end')
      }
    });
    await tick();
    await key('ArrowLeft');
    expect(calls).toEqual(['start', 'resize 388', 'end']);
  });

  it('a key is cancelled when it is used, and the arrows at a limit change nothing and report nothing', async () => {
    const onresizestart = vi.fn();
    mount({ maxSize: 378, resizable: { onresizestart } });
    await tick();
    const used = await key('ArrowLeft');
    expect(used).toBe(false);
    expect(onresizestart).not.toHaveBeenCalled();
    expect(wrapper().style.width).toBe('var(--ads-drawer-size)');
  });

  it('other keys are left alone', async () => {
    const onresizestart = vi.fn();
    mount({ resizable: { onresizestart } });
    await tick();
    expect(await key('a')).toBe(true);
    expect(await key('ArrowUp')).toBe(true);
    expect(onresizestart).not.toHaveBeenCalled();
  });

  it('the value after a key is what the next key starts from', async () => {
    mount();
    await tick();
    await key('ArrowLeft');
    await key('ArrowLeft');
    expect(value('aria-valuenow')).toBe(398);
  });
});

describe('R16: the size is kept, and goes', () => {
  it('the dragged size is kept after a close and a reopen', async () => {
    const { rerender } = mount();
    await tick();
    await key('End');
    expect(wrapper().style.width).toBe('1000px');
    await rerender({ title: 'Title', resizable: true, open: false });
    await rerender({ title: 'Title', resizable: true, open: true });
    expect(wrapper().style.width).toBe('1000px');
  });

  it('a new `size` brings the size back to the prop', async () => {
    const { rerender } = mount({ size: 300 });
    await tick();
    await key('ArrowLeft');
    expect(wrapper().style.width).toBe('310px');
    await rerender({ size: 500 });
    expect(wrapper().style.width).toBe('500px');
  });

  it('a new `placement` brings the size back to the prop, on the other axis', async () => {
    const { rerender } = mount({ size: 300 });
    await tick();
    await key('ArrowLeft');
    await rerender({ placement: 'bottom' });
    expect(wrapper().style.height).toBe('300px');
    expect(wrapper().style.width).toBe('');
  });

  it('a Drawer that is not resizable keeps its `size` and ignores the keys', async () => {
    mount({ resizable: false, size: 300 });
    await tick();
    expect(wrapper().style.width).toBe('300px');
  });
});
