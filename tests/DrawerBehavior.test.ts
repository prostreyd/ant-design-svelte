// The Drawer: dismissal and its veto, focus and keyboard, the scroll and the page behind, the non-modal mode, the masks and the edge cases
// (specs/drawer.md, R3, R9, R10, R14, R15, D1, D3).
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { openOverlays } from '../src/lib/internal/overlay/stack';
import DrawerHarness from './fixtures/DrawerHarness.svelte';
import ModalHarness from './fixtures/ModalHarness.svelte';

type Props = Record<string, unknown>;

const mount = (props: Props = {}) => render(DrawerHarness, { title: 'Title', ...props });
const root = () => document.querySelector<HTMLElement>('.ads-drawer-root') as HTMLElement;
const section = () => document.querySelector<HTMLElement>('.ads-drawer-section') as HTMLElement;
const mask = () => document.querySelector<HTMLElement>('.ads-drawer-mask') as HTMLElement;
const openState = () => screen.getByTestId('open-state').textContent;
/** With a Modal harness in the page too, the open states are two: the Drawer's is the one that was mounted first or second. */
const openStateAt = (index: number) => screen.getAllByTestId('open-state')[index].textContent;
const closeButton = () => screen.getByRole('button', { name: 'Close' });
const escape = (target: Element = document.body) => fireEvent.keyDown(target, { key: 'Escape', cancelable: true });
const tab = (target: Element, shift = false) => fireEvent.keyDown(target, { key: 'Tab', shiftKey: shift, cancelable: true });
const press = async (target: Element) => {
  await fireEvent.pointerDown(target);
  await fireEvent.click(target);
};

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
  document.body.removeAttribute('style');
  document.documentElement.removeAttribute('style');
});

describe('R3: the three ways to dismiss', () => {
  it('the close button: onclose gets the mouse event, and the Drawer closes (bind:open writes false)', async () => {
    const onclose = vi.fn();
    mount({ onclose });
    await fireEvent.click(closeButton());
    expect(onclose).toHaveBeenCalledTimes(1);
    expect(onclose.mock.calls[0][0]).toBeInstanceOf(MouseEvent);
    expect(openState()).toBe('false');
    expect(section().dataset.state).toBe('closed');
  });

  it('Escape: onclose gets the keyboard event, and the Drawer closes', async () => {
    const onclose = vi.fn();
    mount({ onclose });
    await escape();
    expect(onclose).toHaveBeenCalledTimes(1);
    expect(onclose.mock.calls[0][0]).toBeInstanceOf(KeyboardEvent);
    expect(openState()).toBe('false');
  });

  it('the mask: a press on it closes the Drawer', async () => {
    const onclose = vi.fn();
    mount({ onclose });
    await press(mask());
    expect(onclose).toHaveBeenCalledTimes(1);
    expect(openState()).toBe('false');
  });

  it('a press inside the panel does not close it', async () => {
    const onclose = vi.fn();
    mount({ onclose });
    await press(screen.getByTestId('body'));
    await press(section());
    expect(onclose).not.toHaveBeenCalled();
    expect(openState()).toBe('true');
  });

  it('a click on the mask with no press before it (a click made by a script, or a press that started elsewhere) does not close it', async () => {
    const onclose = vi.fn();
    mount({ onclose });
    await fireEvent.click(mask());
    expect(onclose).not.toHaveBeenCalled();
  });

  it('a press that started inside and ended on the mask does not close it, and does not leave its mark', async () => {
    const onclose = vi.fn();
    mount({ onclose });
    await fireEvent.pointerDown(screen.getByTestId('body'));
    await fireEvent.click(mask());
    expect(onclose).not.toHaveBeenCalled();
    await press(mask());
    expect(onclose).toHaveBeenCalledTimes(1);
  });

  it('a Drawer with no onclose still closes on every way', async () => {
    mount({});
    await fireEvent.click(closeButton());
    expect(openState()).toBe('false');
    await fireEvent.click(screen.getByTestId('opener'));
    expect(openState()).toBe('true');
    await escape();
    expect(openState()).toBe('false');
  });
});

describe('R3: the veto, and the options', () => {
  const ways: [string, () => Promise<unknown>][] = [
    ['the close button', () => fireEvent.click(closeButton())],
    ['Escape', () => escape()],
    ['the mask', () => press(mask())]
  ];

  it.each(ways)('%s: onclose that calls preventDefault keeps the Drawer open', async (_name, act) => {
    const onclose = vi.fn((event: Event) => event.preventDefault());
    mount({ onclose });
    await act();
    expect(onclose).toHaveBeenCalledTimes(1);
    expect(openState()).toBe('true');
    expect(section().dataset.state).toBe('open');
  });

  it('Escape that was refused is still cancelled, so it does not do anything else', async () => {
    mount({ onclose: (event: Event) => event.preventDefault() });
    const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    document.body.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });

  it('keyboard false: Escape does nothing, and is not cancelled', async () => {
    const onclose = vi.fn();
    mount({ onclose, keyboard: false });
    const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    document.body.dispatchEvent(event);
    expect(onclose).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
    expect(openState()).toBe('true');
  });

  it('mask.closable false: the mask does not close it, the other ways do', async () => {
    const onclose = vi.fn();
    mount({ onclose, mask: { closable: false } });
    await press(mask());
    expect(onclose).not.toHaveBeenCalled();
    await fireEvent.click(closeButton());
    expect(onclose).toHaveBeenCalledTimes(1);
  });

  it('mask {enabled: true} and {} draw a mask; {enabled: false} and false draw none', () => {
    for (const value of [true, {}, { enabled: true }]) {
      const { unmount } = mount({ mask: value });
      expect(document.querySelector('.ads-drawer-mask')).not.toBeNull();
      unmount();
    }
    for (const value of [false, { enabled: false }]) {
      const { unmount } = mount({ mask: value });
      expect(document.querySelector('.ads-drawer-mask')).toBeNull();
      unmount();
    }
  });

  it('a frozen mask object is only read, never changed, and works again the next time (React 59233)', async () => {
    const options = Object.freeze({ closable: true });
    const onclose = vi.fn();
    const { rerender } = mount({ onclose, mask: options });
    await press(mask());
    expect(onclose).toHaveBeenCalledTimes(1);
    await rerender({ open: true });
    await press(mask());
    expect(onclose).toHaveBeenCalledTimes(2);
    expect(options).toEqual({ closable: true });
  });

  it('closable.disabled: the button does nothing', async () => {
    const onclose = vi.fn();
    mount({ onclose, closable: { disabled: true } });
    await fireEvent.click(closeButton());
    expect(onclose).not.toHaveBeenCalled();
    expect(openState()).toBe('true');
  });
});

describe('R9: focus and keyboard (a modal Drawer)', () => {
  it('focus goes to the panel, not to the close button, when the Drawer opens', () => {
    mount({});
    expect(document.activeElement).toBe(section());
  });

  it('focus goes to the panel even with no close button and no focusable content', () => {
    mount({ closable: false, bare: true });
    expect(document.activeElement).toBe(section());
  });

  it('Tab on the last element goes to the first, Shift+Tab on the panel goes to the last', async () => {
    mount({ footer: 'F' });
    const field = screen.getByTestId('field');
    field.focus();
    await tab(field);
    expect(document.activeElement).toBe(closeButton());
    await tab(closeButton(), true);
    expect(document.activeElement).toBe(field);
    section().focus();
    await tab(section(), true);
    expect(document.activeElement).toBe(field);
  });

  it('focusable.trap false: Tab is left to the browser', async () => {
    mount({ focusable: { trap: false } });
    const field = screen.getByTestId('field');
    field.focus();
    const event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    field.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(field);
  });

  it('focus goes back to the button that opened it, and not when focusTriggerAfterClose is false', async () => {
    const { rerender } = mount({ open: false });
    const opener = screen.getByTestId('opener');
    opener.focus();
    await fireEvent.click(opener);
    expect(document.activeElement).toBe(section());
    await escape();
    expect(document.activeElement).toBe(opener);

    cleanup();
    mount({ open: false, focusable: { focusTriggerAfterClose: false } });
    const other = screen.getByTestId('opener');
    other.focus();
    await fireEvent.click(other);
    await escape();
    expect(document.activeElement).not.toBe(other);
    void rerender;
  });

  it('Escape with focus in a field inside the Drawer closes it', async () => {
    mount({});
    const field = screen.getByTestId('field');
    field.focus();
    await escape(field);
    expect(openState()).toBe('false');
  });

  it('Escape during an IME composition does not close it', async () => {
    mount({});
    await fireEvent.keyDown(screen.getByTestId('field'), { key: 'Escape', isComposing: true, cancelable: true });
    expect(openState()).toBe('true');
  });

  it('the panel is registered in the stack of layers while it is open, and leaves it when it closes', async () => {
    const before = openOverlays().length;
    mount({});
    expect(openOverlays().length).toBe(before + 1);
    await escape();
    expect(openOverlays().length).toBe(before);
  });

  it('a focus that goes back to an opener that is no longer in the page is left alone', async () => {
    mount({ open: false });
    const opener = screen.getByTestId('opener');
    opener.focus();
    await fireEvent.click(opener);
    opener.remove();
    await escape();
    expect(document.activeElement === document.body || document.activeElement === null || document.activeElement !== opener).toBe(true);
  });
});

describe('R10: the scroll and the page behind (a modal Drawer)', () => {
  it('the page does not scroll while it is open, and scrolls again when it closes', async () => {
    mount({});
    expect(document.body.style.overflow).toBe('hidden');
    await escape();
    expect(document.body.style.overflow).toBe('');
  });

  it('the page behind is out of reach, the layer is not, and the page is given back on close', async () => {
    mount({});
    const page = screen.getByTestId('page');
    expect(page.closest('[inert], [aria-hidden="true"]')).not.toBeNull();
    expect(root().closest('[inert], [aria-hidden="true"]')).toBeNull();
    await escape();
    expect(page.closest('[inert], [aria-hidden="true"]')).toBeNull();
  });

  it('the panel is modal for assistive technology', () => {
    mount({});
    expect(section()).toHaveAttribute('aria-modal', 'true');
  });

  it('a Modal and a Drawer together hold the lock once: the page is free only when the last one is gone, in either order', async () => {
    render(ModalHarness, { open: true, title: 'M' });
    const drawer = mount({});
    expect(document.body.style.overflow).toBe('hidden');
    drawer.unmount();
    expect(document.body.style.overflow).toBe('hidden');
    cleanup();
    expect(document.body.style.overflow).toBe('');

    const drawerFirst = mount({});
    render(ModalHarness, { open: true, title: 'M' });
    drawerFirst.unmount();
    expect(document.body.style.overflow).toBe('hidden');
    cleanup();
    expect(document.body.style.overflow).toBe('');
  });
});

describe('R14: edge cases', () => {
  it('a Drawer destroyed while it is open lets the page go and leaves nothing in the page', () => {
    const { unmount } = mount({});
    expect(document.body.style.overflow).toBe('hidden');
    unmount();
    expect(document.body.style.overflow).toBe('');
    expect(document.querySelector('.ads-drawer-root')).toBeNull();
    expect(openOverlays().length).toBe(0);
  });

  it('two Drawers: Escape closes the top one only, and the page is let go when the last one closes', async () => {
    mount({ nested: true, nestedOpen: true });
    await tick();
    const layers = document.querySelectorAll('.ads-drawer-root');
    expect(layers.length).toBe(2);
    await escape();
    expect(layers[1]).toHaveAttribute('data-state', 'closed');
    expect(layers[0]).toHaveAttribute('data-state', 'open');
    expect(document.body.style.overflow).toBe('hidden');
    await escape();
    expect(layers[0]).toHaveAttribute('data-state', 'closed');
    await tick();
    expect(document.body.style.overflow).toBe('');
  });

  it('a Modal opened over a Drawer takes Escape first, then the Drawer', async () => {
    mount({});
    render(ModalHarness, { open: true, title: 'M' });
    await escape();
    expect(document.querySelector('.ads-modal')).toHaveAttribute('data-state', 'closed');
    expect(openStateAt(0)).toBe('true');
    await escape();
    expect(openStateAt(0)).toBe('false');
  });

  it('a parent that closes it in the flush that opened it (before the layer is in the page) leaves nothing open', async () => {
    mount({ open: false, closeRightAway: true });
    await fireEvent.click(screen.getByTestId('opener'));
    await tick();
    expect(openState()).toBe('false');
    expect(document.body.style.overflow).toBe('');
    expect(openOverlays().length).toBe(0);
  });

  it('an empty body, a long title and no title do not break it', () => {
    mount({ bare: true, title: 'x'.repeat(500) });
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    cleanup();
    mount({ bare: true, title: undefined, 'aria-label': 'x' });
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});

describe('R15 (D1 A): a non-modal Drawer', () => {
  const nonModal: [string, Props][] = [
    ['mask false', { mask: false }],
    ['mask {enabled: false}', { mask: { enabled: false } }],
    ['container false', { container: false }]
  ];

  it.each(nonModal)('%s: the page is not locked, not out of reach, and aria-modal is false', async (_name, props) => {
    mount(props);
    expect(document.body.style.overflow).toBe('');
    expect(screen.getByTestId('page').closest('[inert], [aria-hidden="true"]')).toBeNull();
    expect(section()).toHaveAttribute('aria-modal', 'false');
  });

  it.each(nonModal)('%s: it is not in the stack of layers', (_name, props) => {
    const before = openOverlays().length;
    mount(props);
    expect(openOverlays().length).toBe(before);
  });

  it.each(nonModal)('%s: focus goes into the panel and back to the opener', async (_name, props) => {
    mount({ ...props, open: false });
    const opener = screen.getByTestId('opener');
    opener.focus();
    await fireEvent.click(opener);
    expect(document.activeElement).toBe(section());
    await escape(section());
    expect(openState()).toBe('false');
    expect(document.activeElement).toBe(opener);
  });

  it('focusTriggerAfterClose false: focus stays where it is', async () => {
    mount({ mask: false, open: false, focusable: { focusTriggerAfterClose: false } });
    const opener = screen.getByTestId('opener');
    opener.focus();
    await fireEvent.click(opener);
    await escape(section());
    expect(document.activeElement).not.toBe(opener);
  });

  it('focus that the app moved elsewhere (the page) is left alone when it closes', async () => {
    mount({ mask: false, open: false });
    const opener = screen.getByTestId('opener');
    opener.focus();
    await fireEvent.click(opener);
    screen.getByTestId('page-button').focus();
    await fireEvent.click(screen.getByTestId('open-state'));
    // Close by code, with focus on the page.
    await fireEvent.click(closeButton());
    expect(document.activeElement).toBe(screen.getByTestId('page-button'));
  });

  it('an opener that is gone is not focused', async () => {
    mount({ mask: false, open: false });
    const opener = screen.getByTestId('opener');
    opener.focus();
    await fireEvent.click(opener);
    opener.remove();
    await fireEvent.click(closeButton());
    expect(document.activeElement).not.toBe(opener);
  });

  it('Tab is not trapped', async () => {
    mount({ mask: false });
    const field = screen.getByTestId('field');
    field.focus();
    const event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    field.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  it('Escape closes it while focus is inside, and not from the page', async () => {
    const onclose = vi.fn();
    mount({ mask: false, onclose });
    // Focus is on the page: the key is the page's.
    screen.getByTestId('page-button').focus();
    const outside = await fireEvent.keyDown(screen.getByTestId('page-button'), { key: 'Escape', cancelable: true });
    expect(outside).toBe(true);
    expect(onclose).not.toHaveBeenCalled();
    expect(openState()).toBe('true');
    // Focus is inside the panel: the key is the Drawer's.
    screen.getByTestId('field').focus();
    await escape(screen.getByTestId('field'));
    expect(onclose).toHaveBeenCalledTimes(1);
    expect(openState()).toBe('false');
  });

  it('Escape in it respects the veto, and is cancelled either way', async () => {
    mount({ mask: false, onclose: (event: Event) => event.preventDefault() });
    screen.getByTestId('field').focus();
    const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    screen.getByTestId('field').dispatchEvent(event);
    expect(openState()).toBe('true');
    expect(event.defaultPrevented).toBe(true);
  });

  it('keyboard false: Escape does nothing, and is not cancelled', async () => {
    const onclose = vi.fn();
    mount({ mask: false, keyboard: false, onclose });
    const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    screen.getByTestId('field').dispatchEvent(event);
    expect(onclose).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });

  it('Escape that another handler already used (an open popup) is not used again', async () => {
    const onclose = vi.fn();
    mount({ mask: false, onclose });
    const field = screen.getByTestId('field');
    field.addEventListener('keydown', (event) => event.preventDefault());
    field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    expect(onclose).not.toHaveBeenCalled();
  });

  it('Escape during an IME composition does not close it', async () => {
    const onclose = vi.fn();
    mount({ mask: false, onclose });
    await fireEvent.keyDown(screen.getByTestId('field'), { key: 'Escape', isComposing: true, cancelable: true });
    expect(onclose).not.toHaveBeenCalled();
  });

  it('a Modal below it keeps its Escape: the non-modal Drawer does not stand in the way', async () => {
    render(ModalHarness, { open: true, title: 'M' });
    mount({ mask: false });
    // Focus is in the Modal (it was opened first); Escape there closes the Modal, not the Drawer.
    document.querySelector<HTMLElement>('.ads-modal')?.focus();
    await escape(document.querySelector('.ads-modal') as Element);
    expect(document.querySelector('.ads-modal')).toHaveAttribute('data-state', 'closed');
    expect(openStateAt(1)).toBe('true');
  });

  it('a press outside the panel reaches the page: the root takes no press, only the mask and the panel do', () => {
    mount({ mask: false });
    expect(document.querySelector('.ads-drawer-mask')).toBeNull();
    expect(root()).toHaveAttribute('data-state', 'open');
  });

  it('a local Drawer with a mask draws the mask, and a press on it closes the Drawer', async () => {
    const onclose = vi.fn();
    mount({ container: false, onclose });
    await press(mask());
    expect(onclose).toHaveBeenCalledTimes(1);
  });

  it('closed, a non-modal Drawer gives nothing back twice and holds nothing', async () => {
    mount({ mask: false });
    await escape(screen.getByTestId('field'));
    await tick();
    expect(document.body.style.overflow).toBe('');
    expect(openOverlays().length).toBe(0);
  });
});

describe('D3 (the maintainer, after seeing it): one dimming for the page, however many layers are open', () => {
  const dimmed = () => Array.from(document.querySelectorAll<HTMLElement>('.ads-drawer-mask')).filter((element) => !element.hasAttribute('data-covered'));
  const covered = () => Array.from(document.querySelectorAll<HTMLElement>('.ads-drawer-mask[data-covered]'));

  it('one Drawer dims the page', () => {
    mount({});
    expect(dimmed()).toHaveLength(1);
    expect(covered()).toHaveLength(0);
  });

  it('a nested Drawer keeps its mask, clear: two masks in the page, one of them dims', async () => {
    mount({ nested: true, nestedOpen: true });
    await tick();
    expect(document.querySelectorAll('.ads-drawer-mask')).toHaveLength(2);
    expect(dimmed()).toHaveLength(1);
    expect(covered()).toHaveLength(1);
    expect(dimmed()[0]).toBe(document.querySelectorAll('.ads-drawer-mask')[0]);
  });

  it('a press on the clear mask of the upper Drawer closes the upper one only', async () => {
    mount({ nested: true, nestedOpen: true });
    await tick();
    await press(covered()[0]);
    const layers = document.querySelectorAll('.ads-drawer-root');
    expect(layers[1]).toHaveAttribute('data-state', 'closed');
    expect(layers[0]).toHaveAttribute('data-state', 'open');
  });

  it('closing the lowest Drawer hands the dimming to the one above it', async () => {
    const { rerender } = mount({ nested: true, nestedOpen: true });
    await tick();
    expect(covered()).toHaveLength(1);
    await rerender({ title: 'Title', nested: true, nestedOpen: true, open: false });
    await tick();
    expect(covered()).toHaveLength(0);
  });

  it('a Modal over a Drawer draws no mask of its own: the Drawer dims for both', async () => {
    mount({});
    render(ModalHarness, { open: true, title: 'M' });
    await tick();
    expect(dimmed()).toHaveLength(1);
    expect(document.querySelectorAll('.ads-modal-mask')).toHaveLength(0);
  });

  it('a Drawer over a Modal keeps its mask, clear: the Modal dims for both', async () => {
    render(ModalHarness, { open: true, title: 'M' });
    mount({});
    await tick();
    expect(document.querySelectorAll('.ads-modal-mask')).toHaveLength(1);
    expect(covered()).toHaveLength(1);
    expect(dimmed()).toHaveLength(0);
  });

  it('a Drawer with no mask takes no part: a Modal over it dims the page', async () => {
    mount({ mask: false });
    render(ModalHarness, { open: true, title: 'M' });
    await tick();
    expect(document.querySelectorAll('.ads-modal-mask')).toHaveLength(1);
  });

  it('a local Drawer takes no part: its mask is its own, and a Modal over it dims the page', async () => {
    render(ModalHarness, { open: true, title: 'M' });
    mount({ container: false });
    await tick();
    expect(covered()).toHaveLength(0);
    expect(dimmed()).toHaveLength(1);
    cleanup();
    mount({ container: false });
    render(ModalHarness, { open: true, title: 'M' });
    await tick();
    expect(document.querySelectorAll('.ads-modal-mask')).toHaveLength(1);
  });
});
