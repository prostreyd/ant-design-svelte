import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { registerLayer } from '../src/lib/internal/popup/layers';
import { popupTriggers, type PopupTriggerOptions } from '../src/lib/internal/popup/triggers';

// Whether a DOM event arrives while Svelte runs an effect or a template (an `{#if}` taking the focused node out of the page).
const reaction = vi.hoisted(() => ({ inside: false }));
vi.mock('../src/lib/internal/popup/reaction.svelte.js', () => ({ insideReaction: () => reaction.inside }));

let cleanup: (() => void) | undefined;
let anchor: HTMLElement;
let panel: HTMLElement;
let isOpen: boolean;
let setOpen: ReturnType<typeof vi.fn>;

beforeEach(() => {
  vi.useFakeTimers();
  anchor = document.createElement('button');
  panel = document.createElement('div');
  document.body.append(anchor, panel);
  isOpen = false;
  setOpen = vi.fn((open: boolean) => {
    isOpen = open;
  });
});

afterEach(() => {
  reaction.inside = false;
  cleanup?.();
  cleanup = undefined;
  document.body.innerHTML = '';
  vi.useRealTimers();
});

function attach(options: Partial<PopupTriggerOptions> = {}): void {
  cleanup = popupTriggers({
    trigger: ['hover'],
    open: () => isOpen,
    setOpen: setOpen as PopupTriggerOptions['setOpen'],
    panel: () => panel,
    ...options
  })(anchor) as (() => void) | undefined;
}

const fire = (target: Element, type: string, init: MouseEventInit | FocusEventInit = {}) =>
  target.dispatchEvent(new MouseEvent(type, { bubbles: type !== 'mouseenter' && type !== 'mouseleave', cancelable: true, ...init }));

describe('popupTriggers: hover (R8)', () => {
  it('opens after the enter delay, 0.1 seconds by default', () => {
    attach();
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(99);
    expect(setOpen).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(setOpen).toHaveBeenCalledTimes(1);
    expect(setOpen).toHaveBeenCalledWith(true, { source: 'trigger' });
  });

  it('closes after the leave delay', () => {
    attach();
    isOpen = true;
    fire(anchor, 'mouseleave');
    vi.advanceTimersByTime(99);
    expect(setOpen).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(setOpen).toHaveBeenCalledWith(false, { source: 'trigger' });
  });

  it('the delays are in seconds and can differ', () => {
    attach({ mouseEnterDelay: 0.5, mouseLeaveDelay: 0.25 });
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(499);
    expect(setOpen).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(setOpen).toHaveBeenCalledTimes(1);
    fire(anchor, 'mouseleave');
    vi.advanceTimersByTime(250);
    expect(setOpen).toHaveBeenCalledTimes(2);
  });

  it('a delay of 0 acts at once', () => {
    attach({ mouseEnterDelay: 0, mouseLeaveDelay: 0 });
    fire(anchor, 'mouseenter');
    expect(setOpen).toHaveBeenCalledWith(true, { source: 'trigger' });
    fire(anchor, 'mouseleave');
    expect(setOpen).toHaveBeenCalledWith(false, { source: 'trigger' });
  });

  it('leaving before the enter delay passed cancels the opening', () => {
    attach();
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(50);
    fire(anchor, 'mouseleave');
    vi.advanceTimersByTime(500);
    expect(setOpen).not.toHaveBeenCalled();
  });

  it('coming back before the leave delay passed keeps it open', () => {
    attach();
    isOpen = true;
    fire(anchor, 'mouseleave');
    vi.advanceTimersByTime(50);
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(500);
    expect(setOpen).not.toHaveBeenCalled();
  });

  it('the pointer can cross the gap to the panel: it stays open while the pointer is on the panel', () => {
    attach();
    isOpen = true;
    fire(anchor, 'mouseleave');
    vi.advanceTimersByTime(50);
    fire(panel, 'mouseenter');
    vi.advanceTimersByTime(1000);
    expect(setOpen).not.toHaveBeenCalled();
    fire(panel, 'mouseleave');
    vi.advanceTimersByTime(100);
    expect(setOpen).toHaveBeenCalledWith(false, { source: 'trigger' });
  });

  it('does not ask for a state it already has', () => {
    attach();
    isOpen = true;
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(500);
    expect(setOpen).not.toHaveBeenCalled();
  });
});

describe('popupTriggers: the compatibility mouse events of a tap', () => {
  const press = (pointerType: string) => {
    const event = new Event('pointerdown', { bubbles: true });
    Object.defineProperty(event, 'pointerType', { value: pointerType });
    anchor.dispatchEvent(event);
  };

  it('a mouseleave right after a touch does not close what the tap opened', () => {
    attach({ trigger: ['hover'] });
    press('touch');
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(100);
    expect(setOpen).toHaveBeenCalledTimes(1);
    fire(anchor, 'mouseleave');
    vi.advanceTimersByTime(1000);
    expect(setOpen).toHaveBeenCalledTimes(1);
  });

  it('a mouseleave a while after the touch is a real one and closes it', () => {
    attach({ trigger: ['hover'] });
    press('touch');
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(900);
    fire(anchor, 'mouseleave');
    vi.advanceTimersByTime(100);
    expect(setOpen).toHaveBeenLastCalledWith(false, { source: 'trigger' });
  });

  it('a mouse or a pen press does not hold the tip open', () => {
    for (const pointerType of ['mouse', 'pen']) {
      setOpen.mockClear();
      isOpen = false;
      attach({ trigger: ['hover'] });
      press(pointerType);
      fire(anchor, 'mouseenter');
      vi.advanceTimersByTime(100);
      fire(anchor, 'mouseleave');
      vi.advanceTimersByTime(100);
      expect(setOpen.mock.calls.map((call) => call[0]), pointerType).toEqual([true, false]);
      cleanup?.();
    }
  });
});

describe('popupTriggers: focus', () => {
  it('opens on focus and closes on blur, with no delay', () => {
    attach({ trigger: ['focus'] });
    fire(anchor, 'focusin');
    expect(setOpen).toHaveBeenCalledWith(true, { source: 'trigger' });
    fire(anchor, 'focusout');
    expect(setOpen).toHaveBeenLastCalledWith(false, { source: 'trigger' });
  });

  it('a focus lost during a teardown (inside a Svelte reaction) closes at the end of the task, not in the middle of it', async () => {
    attach({ trigger: ['focus'] });
    isOpen = true;
    reaction.inside = true;
    fire(anchor, 'focusout');
    expect(setOpen).not.toHaveBeenCalled();
    await Promise.resolve();
    expect(setOpen).toHaveBeenCalledWith(false, { source: 'trigger' });
  });

  it('a focus lost during a teardown changes nothing when the anchor has left the page', async () => {
    attach({ trigger: ['focus'] });
    isOpen = true;
    reaction.inside = true;
    fire(anchor, 'focusout');
    anchor.remove();
    await Promise.resolve();
    expect(setOpen).not.toHaveBeenCalled();
  });

  it('focus moving into the panel keeps it open', () => {
    attach({ trigger: ['focus'] });
    isOpen = true;
    const link = document.createElement('a');
    panel.append(link);
    anchor.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: link }));
    expect(setOpen).not.toHaveBeenCalled();
    anchor.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: document.body }));
    expect(setOpen).toHaveBeenCalledWith(false, { source: 'trigger' });
  });

  it('hover does not react to focus', () => {
    attach({ trigger: ['hover'] });
    fire(anchor, 'focusin');
    expect(setOpen).not.toHaveBeenCalled();
  });
});

describe('popupTriggers: click and context menu', () => {
  it('click toggles', () => {
    attach({ trigger: ['click'] });
    fire(anchor, 'click');
    expect(setOpen).toHaveBeenLastCalledWith(true, { source: 'trigger' });
    fire(anchor, 'click');
    expect(setOpen).toHaveBeenLastCalledWith(false, { source: 'trigger' });
    expect(setOpen).toHaveBeenCalledTimes(2);
  });

  it('the context menu opens at the pointer and cancels the browser menu', () => {
    const onpoint = vi.fn();
    attach({ trigger: ['contextMenu'], onpoint });
    const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 33, clientY: 44 });
    anchor.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(onpoint).toHaveBeenCalledWith({ x: 33, y: 44 });
    expect(setOpen).toHaveBeenCalledWith(true, { source: 'trigger' });
  });

  it('a second right click while open asks to place the popup again but keeps it open', () => {
    const onpoint = vi.fn();
    attach({ trigger: ['contextMenu'], onpoint });
    isOpen = true;
    anchor.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 5, clientY: 6 }));
    expect(onpoint).toHaveBeenCalledWith({ x: 5, y: 6 });
    expect(setOpen).not.toHaveBeenCalled();
  });

  it('triggers combine: hover and click', () => {
    attach({ trigger: ['hover', 'click'], mouseEnterDelay: 0 });
    fire(anchor, 'mouseenter');
    expect(setOpen).toHaveBeenCalledWith(true, { source: 'trigger' });
    fire(anchor, 'click');
    expect(setOpen).toHaveBeenLastCalledWith(false, { source: 'trigger' });
  });
});

describe('popupTriggers: focus and click together', () => {
  /** What a browser sends for a press on a button: the focus comes between the press and the click. */
  const pressOn = (focuses: boolean) => {
    fire(anchor, 'pointerdown');
    if (focuses) fire(anchor, 'focusin');
    fire(anchor, 'click', { detail: 1 });
  };

  it('the press that opens it by the focus does not close it by its click; the next press does', () => {
    attach({ trigger: ['focus', 'click'] });
    pressOn(true);
    expect(setOpen.mock.calls.map((call) => call[0])).toEqual([true]);
    pressOn(false);
    expect(setOpen.mock.calls.map((call) => call[0])).toEqual([true, false]);
    pressOn(false);
    expect(isOpen).toBe(true);
  });

  it('a press on a trigger that Tab has opened closes it, and so does Enter', () => {
    attach({ trigger: ['focus', 'click'] });
    fire(anchor, 'focusin');
    pressOn(false);
    expect(isOpen).toBe(false);
    fire(anchor, 'focusin');
    fire(anchor, 'click', { detail: 0 });
    expect(isOpen).toBe(false);
  });

  it('a browser that does not focus a pressed button (Safari): the click opens and closes', () => {
    attach({ trigger: ['focus', 'click'] });
    pressOn(false);
    expect(isOpen).toBe(true);
    pressOn(false);
    expect(isOpen).toBe(false);
  });

  it('the application refused the focus: the click asks once more', () => {
    setOpen = vi.fn();
    attach({ trigger: ['focus', 'click'] });
    pressOn(true);
    expect(setOpen.mock.calls.map((call) => call[0])).toEqual([true, true]);
  });
});

describe('popupTriggers: no triggers, disabled and cleanup', () => {
  it('an empty list means the popup is only controlled', () => {
    attach({ trigger: [] });
    for (const type of ['mouseenter', 'focusin', 'click', 'contextmenu']) fire(anchor, type);
    vi.advanceTimersByTime(1000);
    expect(setOpen).not.toHaveBeenCalled();
  });

  it('disabled does nothing', () => {
    attach({ trigger: ['hover', 'click', 'focus', 'contextMenu'], disabled: true });
    for (const type of ['mouseenter', 'focusin', 'click', 'contextmenu']) fire(anchor, type);
    vi.advanceTimersByTime(1000);
    expect(setOpen).not.toHaveBeenCalled();
  });

  it('cleanup removes the listeners and cancels a pending delay', () => {
    attach({ trigger: ['hover', 'click'] });
    fire(anchor, 'mouseenter');
    cleanup?.();
    cleanup = undefined;
    vi.advanceTimersByTime(1000);
    fire(anchor, 'click');
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(1000);
    expect(setOpen).not.toHaveBeenCalled();
  });

  it('cleanup also removes the listeners it added to the panel', () => {
    attach();
    isOpen = true;
    fire(anchor, 'mouseleave');
    cleanup?.();
    cleanup = undefined;
    fire(panel, 'mouseleave');
    vi.advanceTimersByTime(1000);
    expect(setOpen).not.toHaveBeenCalled();
  });
});

describe('popupTriggers: hover over a popup opened from the panel', () => {
  let child: HTMLElement;
  let elsewhere: HTMLElement;
  let removeLayer: () => void;
  afterEach(() => removeLayer());

  const attachWithin = () => {
    child = document.createElement('div');
    elsewhere = document.createElement('div');
    document.body.append(child, elsewhere);
    const inner = document.createElement('button');
    panel.append(inner);
    removeLayer = registerLayer({ id: 'child', panel: () => child, anchor: () => inner, outsidePress: () => true, escape: () => true, dismiss: () => {} });
    attach();
    isOpen = true;
    fire(anchor, 'mouseenter');
    fire(anchor, 'mouseleave');
  };

  it('the pointer on it keeps the popup open', () => {
    attachWithin();
    fire(child, 'mouseover');
    vi.advanceTimersByTime(1000);
    expect(isOpen).toBe(true);
  });

  it('going from it to the rest of the page closes after the leave delay, once', () => {
    attachWithin();
    fire(child, 'mouseover');
    fire(elsewhere, 'mouseover');
    vi.advanceTimersByTime(60);
    fire(document.body, 'mouseover');
    vi.advanceTimersByTime(40);
    expect(isOpen).toBe(false);
  });

  it('going from it out of the window closes too', () => {
    attachWithin();
    fire(child, 'mouseover');
    fire(child, 'mouseout', { relatedTarget: null });
    vi.advanceTimersByTime(100);
    expect(isOpen).toBe(false);
  });

  it('a `mouseout` towards another element does not count', () => {
    attachWithin();
    fire(child, 'mouseover');
    fire(child, 'mouseout', { relatedTarget: panel });
    vi.advanceTimersByTime(1000);
    expect(isOpen).toBe(true);
  });

  it('the page is not watched once the popup is closed', () => {
    attachWithin();
    vi.advanceTimersByTime(100);
    expect(isOpen).toBe(false);
    setOpen.mockClear();
    fire(elsewhere, 'mouseover');
    fire(elsewhere, 'mouseover');
    vi.advanceTimersByTime(1000);
    expect(setOpen).not.toHaveBeenCalled();
  });

  it('an owner that gives no panel: the pointer and the focus that go elsewhere close the popup', () => {
    attachWithin();
    cleanup!();
    attach({ trigger: ['hover', 'focus'], panel: undefined });
    fire(anchor, 'mouseleave');
    fire(child, 'mouseover');
    vi.advanceTimersByTime(100);
    expect(isOpen).toBe(false);
    isOpen = true;
    anchor.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: child }));
    expect(isOpen).toBe(false);
  });

  it('`within` names one more place', () => {
    attachWithin();
    cleanup!();
    attach({ within: (node) => node === elsewhere });
    fire(anchor, 'mouseleave');
    fire(elsewhere, 'mouseover');
    vi.advanceTimersByTime(1000);
    expect(isOpen).toBe(true);
    fire(document.body, 'mouseover');
    vi.advanceTimersByTime(100);
    expect(isOpen).toBe(false);
  });

  it('focus moving into it keeps a `focus` popup open', () => {
    attachWithin();
    cleanup!();
    attach({ trigger: ['focus'] });
    anchor.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: child }));
    expect(isOpen).toBe(true);
    anchor.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: elsewhere }));
    expect(isOpen).toBe(false);
  });

  it('after a tap on it, the events of the mouse close nothing; a while later the pointer leaving does', () => {
    child = document.createElement('div');
    attachWithin();
    vi.advanceTimersByTime(50);
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(200);
    const tap = new Event('pointerdown', { bubbles: true });
    Object.defineProperty(tap, 'pointerType', { value: 'touch' });
    child.dispatchEvent(tap);
    fire(panel, 'mouseleave');
    fire(elsewhere, 'mouseover');
    vi.advanceTimersByTime(700);
    expect(isOpen).toBe(true);
    vi.advanceTimersByTime(200);
    fire(panel, 'mouseleave');
    vi.advanceTimersByTime(100);
    expect(isOpen).toBe(false);
  });

  it('the taps of the page are followed only while the popup is open', () => {
    const removed = vi.spyOn(document, 'removeEventListener');
    attachWithin();
    vi.advanceTimersByTime(50);
    fire(anchor, 'mouseenter');
    vi.advanceTimersByTime(200);
    isOpen = false;
    fire(elsewhere, 'pointerdown');
    expect(removed.mock.calls.map((call) => call[0])).toEqual(['pointerdown']);
    removed.mockRestore();
  });

  it('cleaning up stops the watching', () => {
    attachWithin();
    fire(child, 'mouseover');
    cleanup!();
    cleanup = undefined;
    setOpen.mockClear();
    fire(elsewhere, 'mouseover');
    vi.advanceTimersByTime(1000);
    expect(setOpen).not.toHaveBeenCalled();
  });
});
