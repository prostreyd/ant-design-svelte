// @vitest-environment jsdom
/* Popconfirm (specs/popconfirm.md). What it takes from Popover unchanged is tested in Popover.test.ts; the real Tab order,
   the look and the layout are in e2e/popconfirm.spec.ts. */
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import axe from 'axe-core';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import PopconfirmHarness from './fixtures/PopconfirmHarness.svelte';
import { panelRect, type Place } from './popupHelpers';

const originalWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth');
const originalHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight');
const origin: Place = { left: 0, top: 0 };

beforeEach(() => {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    const isTrigger = this.getAttribute('data-testid') === 'trigger';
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
  vi.useRealTimers();
  if (originalWidth) Object.defineProperty(HTMLElement.prototype, 'offsetWidth', originalWidth);
  if (originalHeight) Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalHeight);
  delete (document.documentElement as unknown as Record<string, unknown>).clientWidth;
  delete (document.documentElement as unknown as Record<string, unknown>).clientHeight;
  document.body.innerHTML = '';
});

const panelOf = () => document.querySelector<HTMLElement>('.ads-popup');
const cardOf = () => document.querySelector<HTMLElement>('.ads-popover');
const shown = () => panelOf() !== null && !panelOf()!.hidden;
const trigger = () => screen.getByTestId('trigger');
const parentOpen = () => screen.getByTestId('parent-open').textContent;
const okButton = () => document.querySelector<HTMLButtonElement>('[data-ads-popconfirm-ok]')!;
const cancelButton = () => document.querySelector<HTMLButtonElement>('[data-ads-popconfirm-cancel]');
const key = (target: Element, name: string, init: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
};
const settle = async () => {
  await tick();
  await tick();
  await new Promise((resolve) => setTimeout(resolve, 0));
};

async function mount(props: Record<string, unknown> = {}) {
  const view = render(PopconfirmHarness, { props });
  await tick();
  return view;
}

async function mountOpen(props: Record<string, unknown> = {}) {
  const view = await mount({ open: true, ...props });
  await settle();
  return view;
}

async function clickOpen(props: Record<string, unknown> = {}) {
  const view = await mount(props);
  await fireEvent.click(trigger());
  await settle();
  return view;
}

/** A Promise the test settles by hand. */
function deferred() {
  let resolve!: () => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<void>((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

describe('Popconfirm: content', () => {
  it('title and description are the text of their parts; HTML in a string is text', async () => {
    await mountOpen({ title: '<b>Delete?</b>', description: 'It cannot be undone.' });
    expect(document.querySelector('.ads-popconfirm-title')!.textContent?.trim()).toBe('<b>Delete?</b>');
    expect(document.querySelector('.ads-popconfirm-description')!.textContent?.trim()).toBe('It cannot be undone.');
    expect(cardOf()!.querySelector('b')).toBeNull();
  });

  it('a number is shown, 0 too (React #58296)', async () => {
    await mountOpen({ title: 0, description: 0 });
    expect(document.querySelector('.ads-popconfirm-title')!.textContent?.trim()).toBe('0');
    expect(document.querySelector('.ads-popconfirm-description')!.textContent?.trim()).toBe('0');
  });

  it('snippets: title, description and the texts of both buttons', async () => {
    await mountOpen({ snippets: true });
    for (const id of ['rich-title', 'rich-description', 'rich-ok', 'rich-cancel']) expect(screen.getByTestId(id)).toBeInTheDocument();
  });

  it('no description: no description part; empty title and description: no text block, and it still opens with its buttons', async () => {
    const { unmount } = await mountOpen();
    expect(document.querySelector('.ads-popconfirm-description')).toBeNull();
    unmount();
    // `undefined` is what the first view already showed for the description; the harness gives a title by default.
    for (const value of [null, '']) {
      const view = await mountOpen({ title: value, description: value });
      expect(shown(), String(value)).toBe(true);
      expect(document.querySelector('.ads-popconfirm-text'), String(value)).toBeNull();
      expect(okButton()).not.toBeNull();
      view.unmount();
    }
  });

  it('the texts of the buttons: OK and Cancel by default, or the given ones', async () => {
    const { unmount } = await mountOpen();
    expect(okButton().textContent?.trim()).toBe('OK');
    expect(cancelButton()!.textContent?.trim()).toBe('Cancel');
    unmount();
    await mountOpen({ okText: 'Yes', cancelText: 'No' });
    expect(okButton().textContent?.trim()).toBe('Yes');
    expect(cancelButton()!.textContent?.trim()).toBe('No');
  });

  it('showCancel false hides Cancel', async () => {
    await mountOpen({ showCancel: false });
    expect(cancelButton()).toBeNull();
    expect(okButton()).not.toBeNull();
  });

  it('icon: the warning mark by default, a snippet in its place, none with null', async () => {
    let view = await mountOpen();
    expect(document.querySelector('.ads-popconfirm-icon .ads-icon-warning')).not.toBeNull();
    view.unmount();
    view = await mountOpen({ iconMode: 'custom' });
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    expect(document.querySelector('.ads-icon-warning')).toBeNull();
    view.unmount();
    await mountOpen({ iconMode: 'none' });
    expect(document.querySelector('.ads-popconfirm-icon')).toBeNull();
  });

  it('a change of the title while open updates the card', async () => {
    const { rerender } = await mountOpen({ title: 'One' });
    await rerender({ title: 'Two' });
    expect(document.querySelector('.ads-popconfirm-title')!.textContent?.trim()).toBe('Two');
  });
});

describe('Popconfirm: buttons', () => {
  it('okType: primary by default, or the given type; buttons are small', async () => {
    const { unmount } = await mountOpen();
    expect(okButton().className).toContain('ads-btn-primary');
    expect(okButton().className).toContain('ads-btn-small');
    expect(cancelButton()!.className).toContain('ads-btn-small');
    unmount();
    await mountOpen({ okType: 'dashed' });
    expect(okButton().className).toContain('ads-btn-dashed');
  });

  it('okButtonProps and cancelButtonProps reach the buttons (danger, disabled, a class)', async () => {
    await mountOpen({ okButtonProps: { danger: true, class: 'mine-ok' }, cancelButtonProps: { disabled: true } });
    expect(okButton().className).toContain('ads-btn-danger');
    expect(okButton().className).toContain('mine-ok');
    expect(cancelButton()!.disabled).toBe(true);
  });

  it('okButtonProps.loading shows OK loading without a Promise', async () => {
    await mountOpen({ okButtonProps: { loading: true } });
    expect(okButton().className).toContain('ads-btn-loading');
  });
});

describe('Popconfirm: OK and Cancel', () => {
  it('OK calls onconfirm with the event, closes it and reports the close once', async () => {
    const onconfirm = vi.fn();
    const onopenchange = vi.fn();
    await mountOpen({ onconfirm, onopenchange });
    await fireEvent.click(okButton());
    await settle();
    expect(onconfirm).toHaveBeenCalledTimes(1);
    expect(onconfirm.mock.calls[0][0]).toBeInstanceOf(MouseEvent);
    expect(parentOpen()).toBe('false');
    expect(onopenchange.mock.calls).toEqual([[false]]);
  });

  it('Cancel calls oncancel, closes it and does not call onconfirm', async () => {
    const onconfirm = vi.fn();
    const oncancel = vi.fn();
    await mountOpen({ onconfirm, oncancel });
    await fireEvent.click(cancelButton()!);
    await settle();
    expect(oncancel).toHaveBeenCalledTimes(1);
    expect(onconfirm).not.toHaveBeenCalled();
    expect(parentOpen()).toBe('false');
  });

  it("the button's own onclick runs first and does not stop the answer (React #59294)", async () => {
    const order: string[] = [];
    await mountOpen({
      okButtonProps: { onclick: (event: MouseEvent) => (event.preventDefault(), order.push('ok click')) },
      cancelButtonProps: { onclick: () => order.push('cancel click') },
      onconfirm: () => order.push('confirm'),
      oncancel: () => order.push('cancel')
    });
    await fireEvent.click(okButton());
    await settle();
    expect(order).toEqual(['ok click', 'confirm']);
    expect(parentOpen()).toBe('false');
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    await fireEvent.click(cancelButton()!);
    expect(order).toEqual(['ok click', 'confirm', 'cancel click', 'cancel']);
  });

  it('Escape and a press outside close it without oncancel (Q3); onopenchange reports it', async () => {
    const oncancel = vi.fn();
    const onopenchange = vi.fn();
    await clickOpen({ oncancel, onopenchange });
    await waitFor(() => expect(document.activeElement).toBe(cancelButton()));
    key(cancelButton()!, 'Escape');
    await settle();
    expect(parentOpen()).toBe('false');
    await fireEvent.click(trigger());
    await settle();
    expect(parentOpen()).toBe('true');
    screen.getByTestId('before').dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await settle();
    expect(parentOpen()).toBe('false');
    expect(oncancel).not.toHaveBeenCalled();
    expect(onopenchange.mock.calls).toEqual([[true], [false], [true], [false]]);
  });

  it('trigger={[]}: a press outside does not close it; Escape and the buttons do', async () => {
    const onopenchange = vi.fn();
    await mountOpen({ trigger: [], onopenchange });
    screen.getByTestId('before').dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await settle();
    expect(parentOpen()).toBe('true');
    expect(onopenchange).not.toHaveBeenCalled();
    key(document.body, 'Escape');
    await settle();
    expect(parentOpen()).toBe('false');
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    await fireEvent.click(cancelButton()!);
    await settle();
    expect(parentOpen()).toBe('false');
    expect(onopenchange.mock.calls).toEqual([[false], [false]]);
  });
});

describe('Popconfirm: a Promise from onconfirm (Q2)', () => {
  it('OK loads while it waits; a resolve closes it', async () => {
    const wait = deferred();
    const onopenchange = vi.fn();
    await mountOpen({ onconfirm: () => wait.promise, onopenchange });
    await fireEvent.click(okButton());
    await settle();
    expect(okButton().className).toContain('ads-btn-loading');
    expect(parentOpen()).toBe('true');
    expect(cancelButton()!.disabled).toBe(false);
    wait.resolve();
    await settle();
    expect(parentOpen()).toBe('false');
    expect(onopenchange.mock.calls).toEqual([[false]]);
  });

  it('a second press while waiting does not call onconfirm again', async () => {
    const wait = deferred();
    const onconfirm = vi.fn(() => wait.promise);
    await mountOpen({ onconfirm });
    await fireEvent.click(okButton());
    await settle();
    await fireEvent.click(okButton());
    expect(onconfirm).toHaveBeenCalledTimes(1);
  });

  it('a reject keeps it open and OK stops loading', async () => {
    const wait = deferred();
    await mountOpen({ onconfirm: () => wait.promise });
    await fireEvent.click(okButton());
    await settle();
    wait.reject(new Error('no'));
    await settle();
    expect(parentOpen()).toBe('true');
    expect(okButton().className).not.toContain('ads-btn-loading');
  });

  it('closed by Escape while waiting: closes at once; a later resolve does not close the next opening', async () => {
    const wait = deferred();
    await clickOpen({ onconfirm: () => wait.promise });
    await fireEvent.click(okButton());
    await settle();
    key(okButton(), 'Escape');
    await settle();
    expect(parentOpen()).toBe('false');
    await fireEvent.click(trigger());
    await settle();
    expect(parentOpen()).toBe('true');
    expect(okButton().className).not.toContain('ads-btn-loading');
    wait.resolve();
    await settle();
    expect(parentOpen()).toBe('true');
  });
});

describe('Popconfirm: closeWhilePending', () => {
  it('false: while OK waits, Escape, a press outside, the trigger and Tab out do not close it, and nothing is reported', async () => {
    const wait = deferred();
    const onopenchange = vi.fn();
    await clickOpen({ onconfirm: () => wait.promise, closeWhilePending: false, onopenchange });
    onopenchange.mockClear();
    await fireEvent.click(okButton());
    await settle();
    key(okButton(), 'Escape');
    await settle();
    screen.getByTestId('before').dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await settle();
    await fireEvent.click(trigger());
    await settle();
    okButton().focus();
    key(okButton(), 'Tab');
    await settle();
    expect(parentOpen()).toBe('true');
    expect(shown()).toBe(true);
    expect(onopenchange).not.toHaveBeenCalled();
    wait.resolve();
    await settle();
    expect(parentOpen()).toBe('false');
    expect(onopenchange.mock.calls).toEqual([[false]]);
  });

  it('false: Cancel still closes it while OK waits', async () => {
    const wait = deferred();
    const oncancel = vi.fn();
    await mountOpen({ onconfirm: () => wait.promise, closeWhilePending: false, oncancel });
    await fireEvent.click(okButton());
    await settle();
    await fireEvent.click(cancelButton()!);
    await settle();
    expect(oncancel).toHaveBeenCalledTimes(1);
    expect(parentOpen()).toBe('false');
  });

  it('false: after a reject, and with nothing to wait for, Escape closes it as usual', async () => {
    const wait = deferred();
    await clickOpen({ onconfirm: () => wait.promise, closeWhilePending: false });
    await fireEvent.click(okButton());
    await settle();
    wait.reject(new Error('no'));
    await settle();
    key(okButton(), 'Escape');
    await settle();
    expect(parentOpen()).toBe('false');
    await fireEvent.click(trigger());
    await settle();
    key(cancelButton()!, 'Escape');
    await settle();
    expect(parentOpen()).toBe('false');
  });

  it('true by default: a press outside closes it while OK waits (Ant Design)', async () => {
    const wait = deferred();
    await clickOpen({ onconfirm: () => wait.promise });
    await fireEvent.click(okButton());
    await settle();
    screen.getByTestId('before').dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await settle();
    expect(parentOpen()).toBe('false');
  });
});

describe('Popconfirm: answers after the question closed', () => {
  it('oncancel that already closed it (the parent): no second report of the close', async () => {
    const onopenchange = vi.fn();
    await mountOpen({ onopenchange, oncancel: () => screen.getByTestId('toggle').click() });
    await fireEvent.click(cancelButton()!);
    await settle();
    expect(parentOpen()).toBe('false');
    expect(onopenchange).not.toHaveBeenCalled();
  });

  it('a reject that comes after the question was closed changes nothing on the next opening', async () => {
    const wait = deferred();
    await clickOpen({ onconfirm: () => wait.promise, okButtonProps: {} });
    await fireEvent.click(okButton());
    await settle();
    key(okButton(), 'Escape');
    await settle();
    await fireEvent.click(trigger());
    await settle();
    wait.reject(new Error('late'));
    await settle();
    expect(parentOpen()).toBe('true');
    expect(okButton().className).not.toContain('ads-btn-loading');
  });
});

describe('Popconfirm: opening and disabled', () => {
  it('the default trigger is click: hover and focus do not open it, a click toggles it', async () => {
    vi.useFakeTimers();
    await mount();
    trigger().dispatchEvent(new MouseEvent('mouseenter'));
    trigger().focus();
    await vi.advanceTimersByTimeAsync(500);
    expect(parentOpen()).toBe('false');
    vi.useRealTimers();
    await fireEvent.click(trigger());
    await settle();
    expect(parentOpen()).toBe('true');
    await fireEvent.click(trigger());
    await settle();
    expect(parentOpen()).toBe('false');
  });

  it('another trigger is passed to the Popover', async () => {
    await mount({ trigger: 'focus' });
    trigger().focus();
    await settle();
    expect(parentOpen()).toBe('true');
  });

  it('disabled: a click does not open it and the trigger gets no state; the parent still can open it', async () => {
    await mount({ disabled: true });
    await fireEvent.click(trigger());
    await settle();
    expect(parentOpen()).toBe('false');
    expect(trigger().hasAttribute('aria-expanded')).toBe(false);
    expect(trigger().hasAttribute('aria-haspopup')).toBe(false);
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    expect(shown()).toBe(true);
  });

  it('disabled turned off: the trigger works again', async () => {
    const { rerender } = await mount({ disabled: true });
    await rerender({ disabled: false });
    await fireEvent.click(trigger());
    await settle();
    expect(parentOpen()).toBe('true');
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
  });
});

describe('Popconfirm: the alert dialog (Q1)', () => {
  it('the card is a non-modal alert dialog named by the title and described by the description', async () => {
    await mountOpen({ description: 'It cannot be undone.' });
    const card = cardOf()!;
    expect(card.getAttribute('role')).toBe('alertdialog');
    expect(card.hasAttribute('aria-modal')).toBe(false);
    const title = document.getElementById(card.getAttribute('aria-labelledby')!)!;
    expect(title.textContent?.trim()).toBe('Delete the row?');
    const description = document.getElementById(card.getAttribute('aria-describedby')!)!;
    expect(description.textContent?.trim()).toBe('It cannot be undone.');
  });

  it('without a title or a description: no aria-labelledby, no aria-describedby', async () => {
    await mountOpen({ title: '' });
    expect(cardOf()!.hasAttribute('aria-labelledby')).toBe(false);
    expect(cardOf()!.hasAttribute('aria-describedby')).toBe(false);
  });

  it('a description without a title: no title part and no name, the description still describes it', async () => {
    await mountOpen({ title: null, description: 'Only this.' });
    expect(document.querySelector('.ads-popconfirm-title')).toBeNull();
    expect(cardOf()!.hasAttribute('aria-labelledby')).toBe(false);
    expect(document.getElementById(cardOf()!.getAttribute('aria-describedby')!)!.textContent?.trim()).toBe('Only this.');
  });

  it('the trigger: aria-haspopup dialog and aria-expanded', async () => {
    await mount();
    expect(trigger().getAttribute('aria-haspopup')).toBe('dialog');
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
    await fireEvent.click(trigger());
    await settle();
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
    expect(trigger().getAttribute('aria-controls')).toBe(cardOf()!.id);
  });

  it('the icon is hidden from assistive technology', async () => {
    await mountOpen();
    expect(document.querySelector('.ads-popconfirm-icon')!.getAttribute('aria-hidden')).toBe('true');
  });

  it('a Popover inside the content stays a plain dialog', async () => {
    await mountOpen({ nested: true });
    await settle();
    const cards = [...document.querySelectorAll<HTMLElement>('.ads-popover')];
    expect(cards.map((card) => card.getAttribute('role')).sort()).toEqual(['alertdialog', 'dialog']);
    const inner = cards.find((card) => card.getAttribute('role') === 'dialog')!;
    expect(inner.hasAttribute('aria-describedby')).toBe(false);
  });
});

describe('Popconfirm: focus (P2)', () => {
  it('opened by a click: focus goes to Cancel', async () => {
    await clickOpen();
    await waitFor(() => expect(document.activeElement).toBe(cancelButton()));
  });

  it('without Cancel: focus goes to OK', async () => {
    await clickOpen({ showCancel: false });
    await waitFor(() => expect(document.activeElement).toBe(okButton()));
  });

  it('okButtonProps autofocus: focus goes to OK', async () => {
    await clickOpen({ okButtonProps: { autofocus: true } });
    await waitFor(() => expect(document.activeElement).toBe(okButton()));
  });

  it('after OK, after Cancel and after Escape inside, focus goes back to the trigger', async () => {
    await clickOpen();
    await waitFor(() => expect(document.activeElement).toBe(cancelButton()));
    okButton().focus();
    await fireEvent.click(okButton());
    await settle();
    expect(document.activeElement).toBe(trigger());
    await fireEvent.click(trigger());
    await settle();
    await waitFor(() => expect(document.activeElement).toBe(cancelButton()));
    await fireEvent.click(cancelButton()!);
    await settle();
    expect(document.activeElement).toBe(trigger());
    await fireEvent.click(trigger());
    await settle();
    await waitFor(() => expect(document.activeElement).toBe(cancelButton()));
    key(cancelButton()!, 'Escape');
    await settle();
    expect(document.activeElement).toBe(trigger());
  });

  it('Tab past OK closes it (a click card) and focus is on the trigger', async () => {
    await clickOpen();
    await waitFor(() => expect(document.activeElement).toBe(cancelButton()));
    okButton().focus();
    key(okButton(), 'Tab');
    await settle();
    expect(document.activeElement).toBe(trigger());
    expect(parentOpen()).toBe('false');
  });
});

describe('Popconfirm: look and parts', () => {
  it('the root carries ads-popconfirm and reads the popconfirm z-index token', async () => {
    await mountOpen();
    expect(panelOf()!.classList.contains('ads-popconfirm')).toBe(true);
    expect(panelOf()!.style.getPropertyValue('--ads-popover-z-index')).toBe('var(--ads-popconfirm-z-index)');
  });

  it('zIndex overrides the layer', async () => {
    await mountOpen({ zIndex: 5000 });
    expect(panelOf()!.style.zIndex).toBe('5000');
  });

  it('classNames and styles reach the seven parts', async () => {
    const parts = ['root', 'container', 'icon', 'title', 'content', 'buttons', 'arrow'] as const;
    const classNames = Object.fromEntries(parts.map((part) => [part, `my-${part}`]));
    const styles = Object.fromEntries(parts.map((part) => [part, { 'outline-offset': `${parts.indexOf(part) + 1}px` }]));
    await mountOpen({ description: 'More', classNames, styles });
    const where = {
      root: panelOf()!,
      container: cardOf()!,
      icon: document.querySelector<HTMLElement>('.ads-popconfirm-icon')!,
      title: document.querySelector<HTMLElement>('.ads-popconfirm-title')!,
      content: document.querySelector<HTMLElement>('.ads-popconfirm-description')!,
      buttons: document.querySelector<HTMLElement>('.ads-popconfirm-buttons')!,
      arrow: document.querySelector<HTMLElement>('.ads-popup-arrow > span')!
    };
    for (const part of parts) {
      expect(where[part].classList.contains(`my-${part}`), part).toBe(true);
      expect(where[part].style.outlineOffset, part).toBe(`${parts.indexOf(part) + 1}px`);
    }
  });

  it('styles.root keeps the popconfirm layer unless it sets the variable itself', async () => {
    await mountOpen({ styles: { root: { '--ads-popover-z-index': '7' } } });
    expect(panelOf()!.style.getPropertyValue('--ads-popover-z-index')).toBe('7');
  });

  it('color, placement and arrow are passed to the Popover', async () => {
    await mountOpen({ color: 'blue', placement: 'bottom', arrow: false });
    expect(document.querySelector('.ads-popup-frame')!.getAttribute('style')).toContain('--ads-tooltip-preset-blue');
    expect(document.querySelector('.ads-popup-frame')!.getAttribute('data-placement')).toBe('bottom');
    expect(document.querySelector('.ads-popup-arrow')).toBeNull();
  });
});

describe('Popconfirm: a11y (axe)', () => {
  it('no violations, closed and open', async () => {
    await mount({ description: 'It cannot be undone.' });
    let result = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(result.violations).toEqual([]);
    await fireEvent.click(screen.getByTestId('toggle'));
    await settle();
    result = await axe.run(document.body, { rules: { region: { enabled: false }, 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
});

describe('Popconfirm: server rendering', () => {
  it('the wrapper and the trigger render; no card, no attributes (NG-ZORRO #8512)', () => {
    const root = join(__dirname, '..');
    const output = execFileSync(
      'node',
      [join(root, 'tests/helpers/renderOnServer.mjs'), JSON.stringify([{ file: 'tests/fixtures/PopconfirmHarness.svelte', props: { open: true } }])],
      { cwd: root, encoding: 'utf8' }
    );
    const [html] = JSON.parse(output) as string[];
    expect(html).toContain('ads-popover-trigger');
    expect(html).toContain('data-testid="trigger"');
    expect(html).not.toContain('alertdialog');
    expect(html).not.toContain('aria-haspopup');
  }, 30_000);
});
