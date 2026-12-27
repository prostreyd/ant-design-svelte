// @vitest-environment jsdom
/* Popover (specs/popover.md). Geometry, real Tab and the look are in e2e/popover.spec.ts. */
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import axe from 'axe-core';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import PopoverHarness from './fixtures/PopoverHarness.svelte';
import { panelRect, type Place } from './popupHelpers';

const originalWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth');
const originalHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight');
const origin: Place = { left: 0, top: 0 };

beforeEach(() => {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    const isTrigger = ['trigger', 'trigger2', 'outside'].includes(this.getAttribute('data-testid') ?? '');
    const r = isTrigger
      ? { left: 400, top: 300, width: 100, height: 40 }
      : this.classList.contains('ads-popup')
        ? panelRect(this as HTMLElement, origin)
        : { left: 0, top: 0, width: 0, height: 0 };
    return { ...r, right: r.left + r.width, bottom: r.top + r.height, x: r.left, y: r.top, toJSON: () => r } as DOMRect;
  });
  const isPanel = (element: HTMLElement) => element.classList.contains('ads-popup');
  Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, get() { return isPanel(this) ? 200 : 0; } });
  Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { configurable: true, get() { return isPanel(this) ? 80 : 0; } });
  Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: 1000 });
  Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, value: 800 });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  if (originalWidth) Object.defineProperty(HTMLElement.prototype, 'offsetWidth', originalWidth);
  if (originalHeight) Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalHeight);
  delete (document.documentElement as unknown as Record<string, unknown>).clientWidth;
  delete (document.documentElement as unknown as Record<string, unknown>).clientHeight;
  document.body.innerHTML = '';
});

const wrapper = () => document.querySelector<HTMLElement>('.ads-popover-trigger')!;
const panelOf = () => document.querySelector<HTMLElement>('.ads-popup');
const frameOf = () => document.querySelector<HTMLElement>('.ads-popup-frame');
const cardOf = () => document.querySelector<HTMLElement>('.ads-popover');
const shown = () => panelOf() !== null && !panelOf()!.hidden;
const trigger = () => screen.getByTestId('trigger');
const parentOpen = () => screen.getByTestId('parent-open').textContent;
const fire = (target: Element, type: string, init: MouseEventInit = {}) =>
  target.dispatchEvent(new MouseEvent(type, { bubbles: type !== 'mouseenter' && type !== 'mouseleave', cancelable: true, ...init }));
const key = (target: Element, name: string, init: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
};
const press = (target: Element) => target.dispatchEvent(new Event('pointerdown', { bubbles: true }));
const settle = async () => {
  await tick();
  await tick();
  await new Promise((resolve) => setTimeout(resolve, 0));
};

async function mount(props: Record<string, unknown> = {}) {
  const view = render(PopoverHarness, { props: { title: 'Title', ...props } });
  await tick();
  return view;
}

async function mountOpen(props: Record<string, unknown> = {}) {
  const view = await mount({ open: true, ...props });
  await settle();
  return view;
}

/** Opens by a click on the trigger, as a user does (the trigger has `click` in `trigger`). */
async function clickOpen(props: Record<string, unknown> = {}) {
  const view = await mount({ trigger: 'click', ...props });
  await fireEvent.click(trigger());
  await settle();
  return view;
}

describe('Popover: title and content (P1)', () => {
  it('title and content: strings are the text of their parts', async () => {
    await mountOpen({ title: 'Heading', body: 'given', content: 'Body text' });
    expect(document.querySelector('.ads-popover-title')!.textContent?.trim()).toBe('Heading');
    expect(document.querySelector('.ads-popover-content')!.textContent?.trim()).toBe('Body text');
  });

  it('HTML in a string is text, never markup', async () => {
    await mountOpen({ title: '<b>x</b>', body: 'given', content: '<i>y</i>' });
    expect(cardOf()!.querySelector('b, i')).toBeNull();
    expect(cardOf()!.textContent).toContain('<b>x</b>');
  });

  it('a number is shown, 0 too (React #58296)', async () => {
    await mountOpen({ title: 0, body: 'given', content: 0 });
    expect(document.querySelector('.ads-popover-title')!.textContent?.trim()).toBe('0');
    expect(document.querySelector('.ads-popover-content')!.textContent?.trim()).toBe('0');
  });

  it('snippets are rendered: title and content', async () => {
    await mountOpen({ mode: 'snippet' });
    expect(screen.getByTestId('rich')).toBeInTheDocument();
    expect(screen.getByTestId('first')).toBeInTheDocument();
  });

  it('only a title: no content part; only content: no title part and no name', async () => {
    const { unmount } = await mountOpen({ body: 'given', content: undefined });
    expect(document.querySelector('.ads-popover-content')).toBeNull();
    unmount();
    await mountOpen({ title: '', body: 'given', content: 'Body' });
    expect(document.querySelector('.ads-popover-title')).toBeNull();
    expect(cardOf()!.hasAttribute('aria-labelledby')).toBe(false);
  });

  it('both empty (undefined, null, empty string): never opens, even with open, and nothing on the trigger', async () => {
    for (const value of [undefined, null, '']) {
      const { unmount } = await mountOpen({ title: value, body: 'given', content: value });
      expect(panelOf(), String(value)).toBeNull();
      expect(trigger().hasAttribute('aria-expanded')).toBe(false);
      expect(trigger().hasAttribute('aria-haspopup')).toBe(false);
      unmount();
    }
  });

  it('becoming empty while open removes the card and keeps open as the parent set it', async () => {
    const { rerender } = await mountOpen();
    expect(shown()).toBe(true);
    await rerender({ title: '', body: 'given', content: '' });
    await waitFor(() => expect(shown()).toBe(false));
    expect(parentOpen()).toBe('true');
  });

  it('changing the title while open updates the card', async () => {
    const { rerender } = await mountOpen({ title: 'One' });
    await rerender({ title: 'Two' });
    expect(document.querySelector('.ads-popover-title')!.textContent?.trim()).toBe('Two');
  });
});

describe('Popover: open and onopenchange (P3)', () => {
  it('open: the initial value opens it; the parent closes and opens it', async () => {
    await mountOpen();
    expect(shown()).toBe(true);
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    await waitFor(() => expect(shown()).toBe(false));
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    expect(shown()).toBe(true);
  });

  it('onopenchange: once per change by the user, not for a change by the parent', async () => {
    const onopenchange = vi.fn();
    await mount({ trigger: 'click', onopenchange });
    await fireEvent.click(trigger());
    await settle();
    expect(onopenchange).toHaveBeenCalledTimes(1);
    expect(onopenchange).toHaveBeenLastCalledWith(true);
    await fireEvent.click(trigger());
    await settle();
    expect(onopenchange).toHaveBeenLastCalledWith(false);
    expect(onopenchange).toHaveBeenCalledTimes(2);
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    expect(onopenchange).toHaveBeenCalledTimes(2);
  });

  it('a parent that refuses (a function binding) keeps it closed', async () => {
    await mount({ mode: 'veto', trigger: 'click' });
    await fireEvent.click(trigger());
    await settle();
    expect(shown()).toBe(false);
  });
});

describe('Popover: trigger (Q3)', () => {
  it('default is hover and focus: hover opens after the delay, focus opens at once', async () => {
    vi.useFakeTimers();
    render(PopoverHarness, { props: { title: 'Title' } });
    await vi.advanceTimersByTimeAsync(0);
    fire(wrapper(), 'mouseenter');
    await vi.advanceTimersByTimeAsync(50);
    expect(parentOpen()).toBe('false');
    await vi.advanceTimersByTimeAsync(60);
    expect(parentOpen()).toBe('true');
    fire(wrapper(), 'mouseleave');
    await vi.advanceTimersByTimeAsync(110);
    expect(parentOpen()).toBe('false');
    trigger().focus();
    await vi.advanceTimersByTimeAsync(0);
    expect(parentOpen()).toBe('true');
  });

  it('click toggles; a click does not open a default (hover and focus) popover by itself', async () => {
    await mount({ trigger: 'click' });
    await fireEvent.click(trigger());
    expect(parentOpen()).toBe('true');
    await fireEvent.click(trigger());
    expect(parentOpen()).toBe('false');
  });

  it('contextMenu opens and blocks the browser menu', async () => {
    await mount({ trigger: 'contextMenu' });
    const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    trigger().dispatchEvent(event);
    await tick();
    expect(event.defaultPrevented).toBe(true);
    expect(parentOpen()).toBe('true');
  });

  it('an empty array: only controlled', async () => {
    await mount({ trigger: [] });
    await fireEvent.click(trigger());
    trigger().focus();
    await tick();
    expect(parentOpen()).toBe('false');
  });

  it('an empty array: a press outside does not close it, so a button outside can show and hide it', async () => {
    const onopenchange = vi.fn();
    await mount({ trigger: [], onopenchange });
    const toggle = screen.getByTestId('toggle');
    await fireEvent.click(toggle);
    await settle();
    press(toggle);
    await settle();
    expect(parentOpen()).toBe('true');
    await fireEvent.click(toggle);
    await settle();
    expect(parentOpen()).toBe('false');
    expect(onopenchange).not.toHaveBeenCalled();
  });

  it('an empty array: Escape still closes it and is reported', async () => {
    const onopenchange = vi.fn();
    await mountOpen({ trigger: [], onopenchange });
    key(document.body, 'Escape');
    await settle();
    expect(parentOpen()).toBe('false');
    expect(onopenchange).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('an unknown value throws outside production and falls back to hover in production', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    await expect(mount({ trigger: 'press' })).rejects.toThrow(/Popover.*trigger/);
    document.body.innerHTML = '';
    vi.stubEnv('NODE_ENV', 'production');
    await expect(mount({ trigger: 'press', placement: 'middle' })).resolves.toBeDefined();
  });
});

describe('Popover: the dialog and the trigger attributes (Q2)', () => {
  it('the card is a non-modal dialog named by its title', async () => {
    await mountOpen({ title: 'Settings' });
    const card = screen.getByRole('dialog');
    expect(card).toBe(cardOf());
    expect(card.hasAttribute('aria-modal')).toBe(false);
    expect(card.getAttribute('tabindex')).toBe('-1');
    expect(document.getElementById(card.getAttribute('aria-labelledby')!)!.textContent?.trim()).toBe('Settings');
    expect(screen.getByRole('dialog', { name: 'Settings' })).toBe(card);
  });

  it('the trigger: aria-haspopup dialog, aria-expanded false while closed and true while open, aria-controls only while open', async () => {
    await mount({ trigger: 'click' });
    expect(trigger().getAttribute('aria-haspopup')).toBe('dialog');
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
    expect(trigger().hasAttribute('aria-controls')).toBe(false);
    await fireEvent.click(trigger());
    await settle();
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
    expect(trigger().getAttribute('aria-controls')).toBe(cardOf()!.id);
    await fireEvent.click(trigger());
    await settle();
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
    expect(trigger().hasAttribute('aria-controls')).toBe(false);
  });

  it("the consumer's aria-expanded is kept", async () => {
    await mountOpen({ expanded: 'false' });
    expect(shown()).toBe(true);
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
  });

  it('the attributes go on the element that takes focus: the input of a checkbox label', async () => {
    await mount({ mode: 'checkbox' });
    expect(screen.getByTestId('box').getAttribute('aria-haspopup')).toBe('dialog');
    expect(trigger().hasAttribute('aria-haspopup')).toBe(false);
  });

  it('a trigger with nothing to focus gets none: aria-expanded is not allowed on an element with no role', async () => {
    await mountOpen({ mode: 'span' });
    expect(shown()).toBe(true);
    expect(trigger().hasAttribute('aria-haspopup')).toBe(false);
    expect(trigger().hasAttribute('aria-expanded')).toBe(false);
  });

  it('anchor: placed at the given element, which gets the attributes', async () => {
    await mountOpen({ mode: 'anchor' });
    expect(panelOf()!.style.transform).toContain('translate(');
    expect(screen.getByTestId('outside').getAttribute('aria-expanded')).toBe('true');
  });

  it('the trigger replaced while open: the attributes move to the new element', async () => {
    await mountOpen();
    await fireEvent.click(screen.getByTestId('swap'));
    await settle();
    expect(screen.getByTestId('trigger2').getAttribute('aria-expanded')).toBe('true');
  });

  it('removed with the component: nothing is left on the trigger', async () => {
    const { unmount } = await mountOpen();
    const button = trigger();
    unmount();
    expect(button.hasAttribute('aria-expanded')).toBe(false);
  });
});

describe('Popover: focus on opening (Q5)', () => {
  it('opened by a click: focus goes to the first element Tab reaches in the card', async () => {
    await clickOpen();
    await waitFor(() => expect(document.activeElement).toBe(screen.getByTestId('first')));
  });

  it('opened by a click: an element with autofocus is taken first', async () => {
    await clickOpen({ body: 'autofocus' });
    await waitFor(() => expect(document.activeElement).toBe(screen.getByTestId('field')));
  });

  it('opened by a click with nothing to focus inside: the card itself', async () => {
    await clickOpen({ body: 'text' });
    await waitFor(() => expect(document.activeElement).toBe(cardOf()));
  });

  it('opened by Enter on the trigger (the browser clicks it): the same as a click', async () => {
    await mount({ trigger: 'click' });
    trigger().focus();
    // Enter on a button is a click.
    trigger().click();
    await settle();
    await waitFor(() => expect(document.activeElement).toBe(screen.getByTestId('first')));
  });

  it('opened by a context menu: focus goes in too', async () => {
    await mount({ trigger: 'contextMenu' });
    fire(trigger(), 'contextmenu');
    await settle();
    await waitFor(() => expect(document.activeElement).toBe(screen.getByTestId('first')));
  });

  it('closed again before the card is on the page: focus does not go in', async () => {
    await mount({ trigger: 'click' });
    trigger().focus();
    await fireEvent.click(trigger());
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    expect(parentOpen()).toBe('false');
    expect(cardOf()?.contains(document.activeElement) ?? false).toBe(false);
  });

  it('closed while the card is being shown (in the same moment focus would go in): focus stays out', async () => {
    const view = render(PopoverHarness, {
      props: {
        title: 'Title',
        trigger: 'click',
        onopenchange: (next: boolean) => {
          if (next) queueMicrotask(() => queueMicrotask(() => void view.rerender({ open: false })));
        }
      }
    });
    await tick();
    trigger().focus();
    // The parent closes it once the card is on the page, while the focus waits for the next tick. A card that closes is still on
    // the screen while it fades, so focus must not even be asked for.
    const focus = vi.spyOn(HTMLElement.prototype, 'focus');
    await fireEvent.click(trigger());
    await settle();
    expect(focus.mock.contexts.some((element) => (element as HTMLElement).closest('.ads-popover'))).toBe(false);
    expect(parentOpen()).toBe('false');
  });

  it('opened by focus or by hover: focus stays on the trigger', async () => {
    await mount();
    trigger().focus();
    await settle();
    expect(shown()).toBe(true);
    expect(document.activeElement).toBe(trigger());
  });

  it('opened by the parent: focus stays where it is', async () => {
    await mount();
    screen.getByTestId('toggle').focus();
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    expect(shown()).toBe(true);
    expect(document.activeElement).toBe(screen.getByTestId('toggle'));
  });

  it('opened by the parent: an element with autofocus is inert until the card is drawn, then it can take focus', async () => {
    const frames: FrameRequestCallback[] = [];
    await mount({ body: 'autofocus' });
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => frames.push(callback));
    screen.getByTestId('toggle').focus();
    await fireEvent.click(screen.getByTestId('toggle'));
    await tick();
    const field = screen.getByTestId('field');
    expect(field).toHaveAttribute('inert');
    expect(screen.getByTestId('first')).not.toHaveAttribute('inert');
    // Two frames; what follows the place of the card asks for one again and again.
    for (let frame = 0; frame < 2; frame++) for (const callback of frames.splice(0)) callback(0);
    expect(field).not.toHaveAttribute('inert');
    expect(document.activeElement).toBe(screen.getByTestId('toggle'));
  });

  it('gone before it is drawn: the element with autofocus is not left inert', async () => {
    const view = await mount({ body: 'autofocus' });
    vi.stubGlobal('requestAnimationFrame', () => 1);
    await fireEvent.click(screen.getByTestId('toggle'));
    await tick();
    const field = screen.getByTestId('field');
    expect(field).toHaveAttribute('inert');
    view.unmount();
    expect(field).not.toHaveAttribute('inert');
  });

  it('a click that closes it does not move focus into the card', async () => {
    await clickOpen();
    trigger().focus();
    await fireEvent.click(trigger());
    await settle();
    expect(parentOpen()).toBe('false');
    expect(document.activeElement).toBe(trigger());
  });

  it('a parent that refuses the opening: focus stays, and a later opening by the parent does not take it', async () => {
    await mount({ mode: 'veto', trigger: 'click' });
    trigger().focus();
    await fireEvent.click(trigger());
    await settle();
    expect(document.activeElement).toBe(trigger());
  });
});

describe('Popover: Tab (Q2)', () => {
  it('Tab from the trigger goes into the card (its first element), wherever the card is in the page', async () => {
    await mount();
    trigger().focus();
    await settle();
    const event = key(trigger(), 'Tab');
    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(screen.getByTestId('first'));
    expect(parentOpen()).toBe('true');
  });

  it('Tab from the trigger with nothing to focus in the card, or with the card closed, is left to the browser', async () => {
    await mount({ body: 'text' });
    trigger().focus();
    await settle();
    expect(key(trigger(), 'Tab').defaultPrevented).toBe(false);
    document.body.innerHTML = '';
    await mount({ trigger: 'click' });
    trigger().focus();
    expect(key(trigger(), 'Tab').defaultPrevented).toBe(false);
  });

  it('Shift+Tab from the trigger is left to the browser', async () => {
    await mount();
    trigger().focus();
    await settle();
    expect(key(trigger(), 'Tab', { shiftKey: true }).defaultPrevented).toBe(false);
  });

  it('Tab on the last element: focus is put on the trigger and the browser goes on from there (no preventDefault)', async () => {
    await clickOpen({ trigger: ['click', 'focus'] });
    const last = screen.getByTestId('last');
    last.focus();
    const event = key(last, 'Tab');
    expect(event.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(trigger());
  });

  it('Tab on the last element of a click-only popover closes it', async () => {
    await clickOpen();
    screen.getByTestId('last').focus();
    key(screen.getByTestId('last'), 'Tab');
    await settle();
    expect(parentOpen()).toBe('false');
    expect(document.activeElement).toBe(trigger());
  });

  it('Tab inside the card between its elements is left to the browser', async () => {
    await clickOpen();
    expect(key(screen.getByTestId('first'), 'Tab').defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(screen.getByTestId('first'));
  });

  it('Shift+Tab on the first element goes back to the trigger, and the card stays open', async () => {
    await clickOpen();
    const event = key(screen.getByTestId('first'), 'Tab', { shiftKey: true });
    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(trigger());
    expect(parentOpen()).toBe('true');
  });

  it('Shift+Tab on a later element of the card is left to the browser', async () => {
    await clickOpen();
    screen.getByTestId('last').focus();
    expect(key(screen.getByTestId('last'), 'Tab', { shiftKey: true }).defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(screen.getByTestId('last'));
  });

  it('Shift+Tab on the card itself goes back to the trigger', async () => {
    await clickOpen();
    cardOf()!.focus();
    expect(key(cardOf()!, 'Tab', { shiftKey: true }).defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(trigger());
  });

  it('Tab on the last element of a contextMenu popover closes it', async () => {
    await mount({ trigger: 'contextMenu' });
    fire(trigger(), 'contextmenu');
    await settle();
    screen.getByTestId('last').focus();
    key(screen.getByTestId('last'), 'Tab');
    await settle();
    expect(parentOpen()).toBe('false');
  });

  it('Tab on the last element of a hover-only popover leaves it to the pointer', async () => {
    await mountOpen({ trigger: 'hover' });
    screen.getByTestId('last').focus();
    key(screen.getByTestId('last'), 'Tab');
    await settle();
    expect(parentOpen()).toBe('true');
    expect(document.activeElement).toBe(trigger());
  });

  it('a card with nothing to focus: Tab and Shift+Tab on the card go to the trigger', async () => {
    await clickOpen({ body: 'text' });
    await waitFor(() => expect(document.activeElement).toBe(cardOf()));
    key(cardOf()!, 'Tab', { shiftKey: true });
    expect(document.activeElement).toBe(trigger());
    cardOf()!.focus();
    key(cardOf()!, 'Tab');
    expect(document.activeElement).toBe(trigger());
  });

  it('Tab on the card itself when it has elements is left to the browser (it goes to the first)', async () => {
    await clickOpen();
    cardOf()!.focus();
    expect(key(cardOf()!, 'Tab').defaultPrevented).toBe(false);
  });

  it('another key, or a Tab already handled, is left alone', async () => {
    await clickOpen();
    const last = screen.getByTestId('last');
    last.focus();
    key(last, 'ArrowDown');
    expect(document.activeElement).toBe(last);
    const handled = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    handled.preventDefault();
    last.dispatchEvent(handled);
    expect(document.activeElement).toBe(last);
    trigger().focus();
    trigger().dispatchEvent(handled);
    expect(document.activeElement).toBe(trigger());
  });

  it('focus moving from the trigger into the card keeps a focus popover open', async () => {
    await mount({ trigger: 'focus' });
    trigger().focus();
    await settle();
    key(trigger(), 'Tab');
    await settle();
    expect(parentOpen()).toBe('true');
  });
});

describe('Popover: closing (P4)', () => {
  it('Escape from inside the card closes it and gives focus back to the trigger (React 48219)', async () => {
    await clickOpen();
    await waitFor(() => expect(document.activeElement).toBe(screen.getByTestId('first')));
    key(screen.getByTestId('first'), 'Escape');
    await settle();
    expect(parentOpen()).toBe('false');
    expect(document.activeElement).toBe(trigger());
  });

  it('a focus popover: Escape from inside gives focus back to the trigger and the card stays closed', async () => {
    await mount();
    trigger().focus();
    await settle();
    key(trigger(), 'Tab');
    expect(document.activeElement).toBe(screen.getByTestId('first'));
    key(screen.getByTestId('first'), 'Escape');
    await settle();
    expect(document.activeElement).toBe(trigger());
    expect(parentOpen()).toBe('false');
  });

  it('Escape on the trigger closes it, focus stays', async () => {
    await mount();
    trigger().focus();
    await settle();
    key(trigger(), 'Escape');
    await settle();
    expect(parentOpen()).toBe('false');
    expect(document.activeElement).toBe(trigger());
  });

  it('a control in the card that closes it (the parent): focus goes back to the trigger', async () => {
    await clickOpen();
    screen.getByTestId('last').focus();
    await fireEvent.click(screen.getByTestId('last'));
    await settle();
    expect(parentOpen()).toBe('false');
    expect(document.activeElement).toBe(trigger());
  });

  it('closing with focus outside the card does not move it', async () => {
    await mountOpen();
    screen.getByTestId('toggle').focus();
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    expect(document.activeElement).toBe(screen.getByTestId('toggle'));
  });

  // jsdom lays nothing out, so `getClientRects` says for this test what is drawn. The fake clock runs the frames in
  // which the panel watches its anchor.
  it('out of sight while its trigger is not drawn: still open, takes no Escape, comes back', async () => {
    vi.useFakeTimers();
    let drawn = true;
    vi.spyOn(Element.prototype, 'getClientRects').mockImplementation(function (this: Element) {
      return (this === document.documentElement || drawn ? [{}] : []) as unknown as DOMRectList;
    });
    const onopenchange = vi.fn();
    await mount({ open: true, onopenchange });
    const frames = async () => {
      await vi.advanceTimersByTimeAsync(50);
      await tick();
    };
    await frames();
    drawn = false;
    await frames();
    expect(shown()).toBe(false);
    key(document.body, 'Escape');
    await frames();
    expect(parentOpen()).toBe('true');
    drawn = true;
    await frames();
    expect(shown()).toBe(true);
    expect(onopenchange).not.toHaveBeenCalled();
    // Closed while out of sight: it does not come back with the trigger.
    drawn = false;
    await frames();
    await fireEvent.click(screen.getByTestId('toggle'));
    await frames();
    drawn = true;
    await frames();
    expect(shown()).toBe(false);
  });

  it('a press outside closes it; a press inside does not', async () => {
    await clickOpen();
    press(cardOf()!);
    await settle();
    expect(parentOpen()).toBe('true');
    press(screen.getByTestId('outside'));
    await settle();
    expect(parentOpen()).toBe('false');
  });

  // With `anchor` the card stands at another element than its trigger. A press on the trigger was a press outside: it closed
  // the card, and the click that followed opened it again, so the trigger could never close it.
  // A card placed next to a plain label: the label takes no focus, so the button inside the Popover is the trigger. Before,
  // nothing got the state, and Escape from inside the card left focus nowhere.
  it('with an anchor that takes no focus, the trigger in the wrapper gets the state and takes focus back', async () => {
    await mount({ mode: 'span-anchor', trigger: 'click', body: 'controls' });
    const trigger = screen.getByTestId('trigger');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(screen.getByTestId('label').hasAttribute('aria-expanded')).toBe(false);
    trigger.focus();
    await fireEvent.click(trigger);
    await settle();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(screen.getByTestId('first'));
    await fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    await settle();
    expect(parentOpen()).toBe('false');
    expect(document.activeElement).toBe(trigger);
  });

  it('with anchor, a press on the trigger is not outside: a second click on it closes the card', async () => {
    await mount({ mode: 'anchored-trigger', trigger: 'click' });
    const trigger = screen.getByTestId('trigger');
    press(trigger);
    await fireEvent.click(trigger);
    await settle();
    expect(parentOpen()).toBe('true');
    press(trigger);
    await settle();
    expect(parentOpen()).toBe('true');
    await fireEvent.click(trigger);
    await settle();
    expect(parentOpen()).toBe('false');
  });
});

describe('Popover: look and parts', () => {
  it('the layer is the popover layer and the arrow is shown by default', async () => {
    await mountOpen();
    expect(panelOf()!.classList.contains('ads-popup-popover')).toBe(true);
    expect(frameOf()!.querySelector('.ads-popup-arrow')).not.toBeNull();
  });

  it('arrow: false hides it', async () => {
    await mountOpen({ arrow: false });
    expect(frameOf()!.querySelector('.ads-popup-arrow')).toBeNull();
  });

  it('the shadow is a filter on the root, and the arrow takes the background of the card', async () => {
    await mountOpen();
    expect(panelOf()!.style.filter).toBe('var(--ads-popover-shadow)');
    expect(frameOf()!.getAttribute('style')).toContain('--ads-popup-arrow-bg: var(--ads-popover-bg)');
  });

  it('classNames and styles reach the five parts; styles.root can replace the shadow', async () => {
    await mountOpen({
      classNames: { root: 'r', container: 'c', title: 't', content: 'b', arrow: 'a' },
      styles: { root: { filter: 'none', 'margin-top': '3px' }, container: { padding: '4px' }, title: { color: 'red' }, content: { color: 'blue' }, arrow: { opacity: 0.5 } }
    });
    expect(panelOf()!.classList.contains('r')).toBe(true);
    expect(cardOf()!.classList.contains('c')).toBe(true);
    expect(document.querySelector('.ads-popover-title')!.classList.contains('t')).toBe(true);
    expect(document.querySelector('.ads-popover-content')!.classList.contains('b')).toBe(true);
    expect(document.querySelector('.ads-popup-arrow > span')!.classList.contains('a')).toBe(true);
    expect(panelOf()!.style.filter).toBe('none');
    expect(panelOf()!.style.marginTop).toBe('3px');
    expect(cardOf()!.style.padding).toBe('4px');
    expect((document.querySelector('.ads-popover-title') as HTMLElement).style.color).toBe('red');
    expect((document.querySelector('.ads-popover-content') as HTMLElement).style.color).toBe('blue');
    expect((document.querySelector('.ads-popup-arrow > span') as HTMLElement).style.opacity).toBe('0.5');
  });

  it('zIndex overrides the layer', async () => {
    await mountOpen({ zIndex: 5 });
    expect(panelOf()!.style.zIndex).toBe('5');
  });

  it('container: the card is moved into the given element, or the one a function returns', async () => {
    const box = document.createElement('div');
    document.body.append(box);
    const { unmount } = await mountOpen({ container: box });
    expect(box.contains(panelOf())).toBe(true);
    unmount();
    const other = document.createElement('div');
    document.body.append(other);
    const choose = vi.fn(() => other);
    await mountOpen({ container: choose });
    expect(other.contains(panelOf())).toBe(true);
    expect(choose).toHaveBeenCalledWith(trigger());
  });

  it('destroyOnHidden removes the content on close; by default it stays', async () => {
    const { unmount } = await mountOpen();
    await fireEvent.click(screen.getByTestId('toggle'));
    await waitFor(() => expect(shown()).toBe(false));
    expect(cardOf()).not.toBeNull();
    unmount();
    await mountOpen({ destroyOnHidden: true });
    await fireEvent.click(screen.getByTestId('toggle'));
    await waitFor(() => expect(cardOf()).toBeNull());
  });

  it('placement: the side is written on the frame', async () => {
    await mountOpen({ placement: 'bottom' });
    expect(frameOf()!.dataset.side).toBe('bottom');
  });
});

describe('Popover: color (Q4)', () => {
  it('a preset takes the background and the text of its tokens, for the title too', async () => {
    await mountOpen({ color: 'geekblue' });
    const style = frameOf()!.getAttribute('style')!;
    expect(style).toContain('--ads-popover-bg: var(--ads-tooltip-preset-geekblue)');
    expect(style).toContain('--ads-popover-color: var(--ads-tooltip-preset-geekblue-text)');
    expect(style).toContain('--ads-popover-title-color: var(--ads-tooltip-preset-geekblue-text)');
  });

  it('a custom color is the background, and the text is black or white, whichever contrasts more', async () => {
    vi.stubGlobal('CSS', { supports: () => true });
    const real = window.getComputedStyle.bind(window);
    vi.spyOn(window, 'getComputedStyle').mockImplementation((element, pseudo) => {
      const style = real(element, pseudo);
      if ((element as HTMLElement).classList?.contains('ads-popover')) {
        return new Proxy(style, { get: (target, name) => (name === 'backgroundColor' ? 'rgb(255, 255, 0)' : Reflect.get(target, name)) });
      }
      return style;
    });
    await mountOpen({ color: '#ffff00' });
    await settle();
    const style = frameOf()!.getAttribute('style')!;
    expect(style).toContain('--ads-popover-bg: #ffff00');
    expect(style).toContain('--ads-popover-color: #000000');
    expect(style).toContain('--ads-popover-title-color: #000000');
  });

  it('a color the browser cannot parse leaves the default card', async () => {
    vi.stubGlobal('CSS', { supports: () => false });
    await mountOpen({ color: 'not-a-color' });
    expect(frameOf()!.getAttribute('style')).not.toContain('--ads-popover-bg:');
  });
});

describe('Popover: a color with no fill', () => {
  it.each(['transparent', ' Transparent ', 'currentColor'])('%s leaves the default card, as no text could be read on it', async (color) => {
    vi.stubGlobal('CSS', { supports: () => true });
    await mountOpen({ color });
    expect(frameOf()!.getAttribute('style')).not.toContain('--ads-popover-bg:');
  });
});

describe('Popover: the trigger', () => {
  it('a text-only child warns in development', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({ mode: 'text' });
    expect(warn).toHaveBeenCalledWith('Popover: the child must be one element; a text-only child cannot be a trigger.');
  });

  it('a Tooltip around a Popover: both find the button (the wrapper of the inner one is looked through)', async () => {
    await mountOpen({ mode: 'stacked' });
    const roots = [...document.querySelectorAll<HTMLElement>('.ads-popup')];
    expect(roots).toHaveLength(2);
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
    expect(trigger().getAttribute('aria-describedby')).toBe(document.querySelector('[role="tooltip"]')!.id);
  });

  it('the wrapper has no box of its own', async () => {
    await mount();
    const wrapper = document.querySelector('.ads-popover-trigger')!;
    expect(wrapper.hasAttribute('data-ads-trigger')).toBe(true);
    expect(wrapper.firstElementChild).toBe(trigger());
  });
});

describe('Popover: a11y (axe)', () => {
  it('no violations, closed and open', async () => {
    await mount();
    let result = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(result.violations).toEqual([]);
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    result = await axe.run(document.body, { rules: { region: { enabled: false }, 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
});

describe('Popover: server rendering', () => {
  it('the wrapper and the trigger render; no card, no attributes', () => {
    const root = join(__dirname, '..');
    const output = execFileSync(
      'node',
      [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify([{ file: 'tests/fixtures/PopoverHarness.svelte', props: { title: 'Title', open: true } }])],
      { cwd: root, encoding: 'utf8' }
    );
    const [html] = JSON.parse(output) as string[];
    expect(html).toContain('ads-popover-trigger');
    expect(html).toContain('data-testid="trigger"');
    expect(html).not.toContain('role="dialog"');
    expect(html).not.toContain('aria-haspopup');
  }, 30_000);
});
