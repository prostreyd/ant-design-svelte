// The Drawer: rendering, the lifecycle, the header, the footer, the size and customization (specs/drawer.md, R1, R2, R4, R5, R6, R8, R11, R12).
// Dismissal, focus, scroll, the non-modal mode and the rest are in tests/DrawerBehavior.test.ts; push in DrawerPush.test.ts; resizing in DrawerResize.test.ts.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DrawerHarness from './fixtures/DrawerHarness.svelte';

type Props = Record<string, unknown>;

const real = window.getComputedStyle.bind(window);

/** Every element reports an animation, so a leave has to wait for `animationend`. */
function stubAnimation(name = 'ads-drawer-out-right'): void {
  vi.spyOn(window, 'getComputedStyle').mockImplementation((element: Element, pseudo?: string | null) => {
    const style = real(element, pseudo);
    return new Proxy(style, {
      get: (target, key) => {
        if (key === 'animationName') return name;
        const value = Reflect.get(target, key);
        return typeof value === 'function' ? value.bind(target) : value;
      }
    });
  });
}

const root = () => document.querySelector<HTMLElement>('.ads-drawer-root');
const section = () => document.querySelector<HTMLElement>('.ads-drawer-section') as HTMLElement;
const wrapper = () => document.querySelector<HTMLElement>('.ads-drawer-wrapper') as HTMLElement;
const header = () => document.querySelector<HTMLElement>('.ads-drawer-header');
const mount = (props: Props = {}) => render(DrawerHarness, props);
/** The class names of an element without the scoping class that Svelte adds. */
const names = (element: Element) => element.className.replace(/\s*svelte-\S+/g, '');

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

describe('R1: rendering', () => {
  it('nothing is in the page until the first opening', () => {
    mount({ open: false });
    expect(root()).toBeNull();
  });

  it('opening puts the layer into the body, with the dialog role, aria-modal and the body', async () => {
    const { rerender } = mount({ open: false });
    await rerender({ open: true });
    expect(root()?.parentElement).toBe(document.body);
    const panel = screen.getByRole('dialog');
    expect(panel).toHaveAttribute('aria-modal', 'true');
    expect(panel).toHaveAttribute('tabindex', '-1');
    expect(screen.getByTestId('body')).toBeInTheDocument();
  });

  it('an open Drawer at mount shows at once', () => {
    mount({ open: true });
    expect(root()).not.toBeNull();
    expect(root()).not.toHaveAttribute('hidden');
  });

  it('closing keeps the layer in the page, hidden, and opening again shows it', async () => {
    const { rerender } = mount({ open: true });
    await rerender({ open: false });
    expect(root()).toHaveAttribute('hidden');
    await rerender({ open: true });
    expect(root()).not.toHaveAttribute('hidden');
  });

  it('destroyOnHidden removes the layer after a close, and a new one is made on the next opening', async () => {
    const { rerender } = mount({ open: true, destroyOnHidden: true });
    await rerender({ open: false });
    expect(root()).toBeNull();
    await rerender({ open: true });
    expect(root()).not.toBeNull();
  });

  it('forceRender puts the layer in the page, hidden, before the first opening', async () => {
    mount({ open: false, forceRender: true });
    await tick();
    expect(root()).toHaveAttribute('hidden');
    expect(document.querySelector('[data-testid="body"]')).toBeInTheDocument();
  });

  it('a parent that closes it in the flush that opened it leaves a hidden layer', async () => {
    mount({ open: false, closeRightAway: true, title: 'T' });
    await fireEvent.click(screen.getByTestId('opener'));
    await tick();
    expect(root()).toHaveAttribute('hidden');
  });

  it('the server renders nothing and does not touch the document (R12)', () => {
    const base = join(import.meta.dirname, '..');
    const output = execFileSync(
      process.execPath,
      [join(base, 'tests/helpers/renderOnServer.mjs'), JSON.stringify([{ file: 'tests/fixtures/DrawerHarness.svelte', props: { open: true, title: 'Hi' } }])],
      { cwd: base, encoding: 'utf8' }
    );
    const [html] = JSON.parse(output) as string[];
    expect(html).not.toContain('ads-drawer');
    expect(html).not.toContain('role="dialog"');
    expect(html).toContain('data-testid="opener"');
  }, 30_000);
});

describe('R1, R8: the container', () => {
  it('an element, a function that returns one, a selector', async () => {
    const holder = document.createElement('section');
    holder.id = 'holder';
    document.body.append(holder);
    const first = mount({ open: true, container: holder });
    expect(root()?.parentElement).toBe(holder);
    first.unmount();

    const second = mount({ open: true, container: () => holder });
    expect(root()?.parentElement).toBe(holder);
    second.unmount();

    mount({ open: true, container: '#holder' });
    expect(root()?.parentElement).toBe(holder);
  });

  it('a selector that matches nothing falls back to the body', () => {
    mount({ open: true, container: '#nothing-here' });
    expect(root()?.parentElement).toBe(document.body);
  });

  it('a text that is no selector falls back to the body in production and is an error while developing', () => {
    expect(() => mount({ open: true, container: '  ' })).toThrow();
    cleanup();
    vi.stubEnv('NODE_ENV', 'production');
    mount({ open: true, container: '  ' });
    expect(root()?.parentElement).toBe(document.body);
    vi.unstubAllEnvs();
  });

  it('a function that returns nothing falls back to the body', () => {
    mount({ open: true, container: (() => undefined) as never });
    expect(root()?.parentElement).toBe(document.body);
  });

  it('false leaves the layer where the component is written, marked local', () => {
    const { container } = mount({ open: true, container: false });
    expect(root()?.parentElement).not.toBe(document.body);
    expect(container.contains(root())).toBe(true);
    expect(root()).toHaveAttribute('data-local');
  });

  it('a layer in the body is not local', () => {
    mount({ open: true });
    expect(root()).not.toHaveAttribute('data-local');
  });

  it('zIndex is set on the layer; with none the token decides', () => {
    mount({ open: true });
    expect(root()?.style.zIndex).toBe('');
    cleanup();
    mount({ open: true, zIndex: 1234 });
    expect(root()?.style.zIndex).toBe('1234');
  });
});

describe('R2: opening and closing', () => {
  it('the layer, the mask and the panel carry data-state, open and then closed', async () => {
    const { rerender } = mount({ open: true });
    expect(root()?.dataset.state).toBe('open');
    expect(section().dataset.state).toBe('open');
    expect(document.querySelector('.ads-drawer-mask')).toHaveAttribute('data-state', 'open');
    await rerender({ open: false });
    expect(root()?.dataset.state).toBe('closed');
    expect(section().dataset.state).toBe('closed');
    expect(document.querySelector('.ads-drawer-mask')).toHaveAttribute('data-state', 'closed');
  });

  it('the enter animation is named while it plays and is gone after it, so nothing animates later', async () => {
    stubAnimation('ads-drawer-in-right');
    const onafteropenchange = vi.fn();
    mount({ open: true, onafteropenchange });
    expect(section().dataset.motion).toBe('enter');
    expect(onafteropenchange).not.toHaveBeenCalled();
    section().dispatchEvent(new Event('animationend'));
    await tick();
    expect(section().dataset.motion).toBeUndefined();
    expect(onafteropenchange).toHaveBeenCalledExactlyOnceWith(true);
  });

  it('waits for the leave animation of the panel, then hides the layer, and says so once each way', async () => {
    stubAnimation();
    const onafteropenchange = vi.fn();
    const { rerender } = mount({ open: true, onafteropenchange });
    section().dispatchEvent(new Event('animationend'));
    await tick();
    expect(onafteropenchange).toHaveBeenCalledExactlyOnceWith(true);

    await rerender({ open: false });
    expect(section().dataset.motion).toBe('leave');
    expect(root()).not.toHaveAttribute('hidden');
    expect(onafteropenchange).toHaveBeenCalledTimes(1);
    // The end of an animation of something inside the panel is not the end of the panel's own.
    screen.getByTestId('body').dispatchEvent(new Event('animationend', { bubbles: true }));
    expect(root()).not.toHaveAttribute('hidden');
    section().dispatchEvent(new Event('animationend'));
    await tick();
    expect(root()).toHaveAttribute('hidden');
    expect(onafteropenchange).toHaveBeenLastCalledWith(false);
    expect(onafteropenchange).toHaveBeenCalledTimes(2);
    expect(section().dataset.motion).toBeUndefined();
  });

  it('holds the scroll lock to the end of the leave animation, so the scrollbar does not come back and move the page', async () => {
    stubAnimation();
    const { rerender } = mount({ open: true });
    expect(document.body.style.overflow).toBe('hidden');
    await rerender({ open: false });
    expect(document.body.style.overflow).toBe('hidden');
    section().dispatchEvent(new Event('animationend'));
    await tick();
    expect(document.body.style.overflow).toBe('');
  });

  it('hides the layer after a second if the animation never ends, with no other wait', async () => {
    stubAnimation();
    const onafteropenchange = vi.fn();
    const { rerender } = mount({ open: true, onafteropenchange });
    await rerender({ open: false });
    vi.advanceTimersByTime(999);
    expect(onafteropenchange).not.toHaveBeenCalledWith(false);
    vi.advanceTimersByTime(1);
    expect(onafteropenchange).toHaveBeenCalledWith(false);
    await tick();
    expect(root()).toHaveAttribute('hidden');
  });

  it('opening again during the leave cancels the hiding', async () => {
    stubAnimation();
    const onafteropenchange = vi.fn();
    const { rerender } = mount({ open: true, onafteropenchange });
    await rerender({ open: false });
    await rerender({ open: true });
    vi.advanceTimersByTime(5000);
    expect(root()).not.toHaveAttribute('hidden');
    expect(onafteropenchange).not.toHaveBeenCalledWith(false);
  });

  it('closing before the enter animation ended says nothing about the enter', async () => {
    stubAnimation();
    const onafteropenchange = vi.fn();
    const { rerender } = mount({ open: true, onafteropenchange });
    await rerender({ open: false });
    vi.advanceTimersByTime(5000);
    expect(onafteropenchange).not.toHaveBeenCalledWith(true);
  });

  it('open, close and open again quickly leaves one lock and a layer that works', async () => {
    stubAnimation();
    const { rerender } = mount({ open: true });
    await rerender({ open: false });
    await rerender({ open: true });
    await rerender({ open: false });
    await rerender({ open: true });
    vi.advanceTimersByTime(5000);
    expect(root()).not.toHaveAttribute('hidden');
    expect(document.body.style.overflow).toBe('hidden');
    await rerender({ open: false });
    vi.advanceTimersByTime(5000);
    await tick();
    expect(document.body.style.overflow).toBe('');
  });

  it('without an animation (reduced motion) the layer is hidden at once, and the callbacks run', async () => {
    const onafteropenchange = vi.fn();
    const { rerender } = mount({ open: true, onafteropenchange });
    expect(onafteropenchange).toHaveBeenCalledWith(true);
    await rerender({ open: false });
    expect(root()).toHaveAttribute('hidden');
    expect(onafteropenchange).toHaveBeenLastCalledWith(false);
  });

  it('a change of placement while open is not an opening: nothing animates and no callback runs (R6)', async () => {
    stubAnimation('ads-drawer-in-right');
    const onafteropenchange = vi.fn();
    const { rerender } = mount({ open: true, onafteropenchange });
    section().dispatchEvent(new Event('animationend'));
    await tick();
    expect(onafteropenchange).toHaveBeenCalledTimes(1);
    await rerender({ placement: 'left' });
    expect(root()?.dataset.placement).toBe('left');
    expect(section().dataset.motion).toBeUndefined();
    expect(onafteropenchange).toHaveBeenCalledTimes(1);
  });
});

describe('R4: the title, the extra and the close button', () => {
  it('a text title names the panel', () => {
    mount({ title: 'Delete the file' });
    const panel = screen.getByRole('dialog', { name: 'Delete the file' });
    expect(panel).toHaveAttribute('aria-labelledby', document.querySelector('.ads-drawer-title')?.id);
  });

  it('a number title is shown, and 0 is shown', () => {
    mount({ title: 0 });
    expect(document.querySelector('.ads-drawer-title')?.textContent?.trim()).toBe('0');
  });

  it('a snippet title is shown and names the panel', () => {
    mount({ titleAs: 'snippet' });
    expect(screen.getByTestId('title-snippet')).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Rich title' })).toBeInTheDocument();
  });

  it('no title, null or an empty text: no title element, and no aria-labelledby', () => {
    for (const title of [undefined, null, '']) {
      const { unmount } = mount({ title, 'aria-label': 'Named by the app' });
      expect(document.querySelector('.ads-drawer-title')).toBeNull();
      expect(section()).not.toHaveAttribute('aria-labelledby');
      unmount();
    }
  });

  it('the header exists with a title, with an extra alone, and with the close button alone', () => {
    mount({ title: 'T', closable: false });
    expect(header()).not.toBeNull();
    cleanup();
    mount({ extra: 'Extra', closable: false, 'aria-label': 'x' });
    expect(header()).not.toBeNull();
    expect(document.querySelector('.ads-drawer-extra')?.textContent).toBe('Extra');
    cleanup();
    mount({ 'aria-label': 'x' });
    expect(header()).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  it('with closable false and nothing else there is no header', () => {
    mount({ closable: false, 'aria-label': 'x' });
    expect(header()).toBeNull();
  });

  it('an extra is a text, a number (0 shown) or a snippet', () => {
    mount({ extra: 0 });
    expect(document.querySelector('.ads-drawer-extra')?.textContent).toBe('0');
    cleanup();
    mount({ extraAs: 'snippet' });
    expect(screen.getByTestId('extra-button')).toBeInTheDocument();
  });

  it('the close button comes first, then the title, then the extra (start)', () => {
    mount({ title: 'T', extra: 'E' });
    const parts = Array.from(header()?.querySelectorAll('.ads-drawer-close, .ads-drawer-title, .ads-drawer-extra') ?? []).map(names);
    expect(parts).toEqual(['ads-drawer-close', 'ads-drawer-title', 'ads-drawer-extra']);
  });

  it("with closable.placement 'end' the close button is the last one, and marked", () => {
    mount({ title: 'T', extra: 'E', closable: { placement: 'end' } });
    const parts = Array.from(header()?.querySelectorAll('.ads-drawer-close, .ads-drawer-title, .ads-drawer-extra') ?? []).map(names);
    expect(parts).toEqual(['ads-drawer-title', 'ads-drawer-extra', 'ads-drawer-close ads-drawer-close-end']);
  });

  it("closable.placement 'start' is the default", () => {
    mount({ title: 'T', closable: { placement: 'start' } });
    expect(document.querySelector('.ads-drawer-close')).not.toHaveClass('ads-drawer-close-end');
    expect(header()?.firstElementChild?.firstElementChild).toBe(document.querySelector('.ads-drawer-close'));
  });

  it('the close button has the name Close, an icon hidden from assistive technology, and closable.aria-label replaces the name', () => {
    mount({ title: 'T' });
    const button = screen.getByRole('button', { name: 'Close' });
    expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    cleanup();
    mount({ title: 'T', closable: { 'aria-label': 'Fermer' } });
    expect(screen.getByRole('button', { name: 'Fermer' })).toBeInTheDocument();
  });

  it('closeIcon and closable.closeIcon replace the cross; closable false removes the button', () => {
    mount({ title: 'T', closeIconAs: true });
    expect(screen.getByTestId('custom-close')).toBeInTheDocument();
    cleanup();
    mount({ title: 'T', closable: false });
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
  });

  it('closable.disabled shows the button, disabled', () => {
    mount({ title: 'T', closable: { disabled: true } });
    expect(screen.getByRole('button', { name: 'Close' })).toBeDisabled();
  });
});

describe('R5: the body and the footer', () => {
  it('there is no footer without `footer`', () => {
    mount({ title: 'T' });
    expect(document.querySelector('.ads-drawer-footer')).toBeNull();
    expect(document.querySelector('.ads-drawer-body')).not.toBeNull();
  });

  it('a footer is a text, a number (0 shown) or a snippet, in the footer part', () => {
    mount({ footer: 'Done' });
    expect(document.querySelector('.ads-drawer-footer')?.textContent).toBe('Done');
    cleanup();
    mount({ footer: 0 });
    expect(document.querySelector('.ads-drawer-footer')?.textContent).toBe('0');
    cleanup();
    mount({ footerAs: 'snippet' });
    expect(document.querySelector('.ads-drawer-footer')).toContainElement(screen.getByTestId('footer-snippet'));
  });

  it('null and an empty text give no footer', () => {
    mount({ footer: null });
    expect(document.querySelector('.ads-drawer-footer')).toBeNull();
    cleanup();
    mount({ footer: '' });
    expect(document.querySelector('.ads-drawer-footer')).toBeNull();
  });

  it('the body, the header and the footer are in the panel in that order', () => {
    mount({ title: 'T', footer: 'F' });
    const parts = Array.from(section().children).map(names);
    expect(parts).toEqual(['ads-drawer-header', 'ads-drawer-body', 'ads-drawer-footer']);
  });
});

describe('R6: placement and size', () => {
  it('the side is right by default, and each side is on the layer', () => {
    mount({ title: 'T' });
    expect(root()?.dataset.placement).toBe('right');
    for (const placement of ['top', 'bottom', 'left', 'right']) {
      cleanup();
      mount({ title: 'T', placement });
      expect(root()?.dataset.placement).toBe(placement);
    }
  });

  it('the size is the token by default, large is its own token, a number is px, a string is a CSS length', () => {
    mount({ title: 'T' });
    expect(wrapper().style.width).toBe('var(--ads-drawer-size)');
    for (const [size, expected] of [
      ['default', 'var(--ads-drawer-size)'],
      ['large', 'var(--ads-drawer-size-lg)'],
      [500, '500px'],
      ['50%', '50%'],
      ['20vw', '20vw'],
      ['30rem', '30rem']
    ] as const) {
      cleanup();
      mount({ title: 'T', size });
      expect(wrapper().style.width).toBe(expected);
    }
  });

  it('a number that is not above 0 is a mistake: told while developing, the default size in production', () => {
    for (const size of [0, -5, NaN]) {
      vi.stubEnv('NODE_ENV', 'production');
      mount({ title: 'T', size });
      expect(wrapper().style.width).toBe('var(--ads-drawer-size)');
      cleanup();
      vi.unstubAllEnvs();
      expect(() => mount({ title: 'T', size })).toThrow('Drawer size must be a number above 0');
      cleanup();
    }
  });

  it('a top or a bottom panel is sized by its height, a left or a right one by its width', () => {
    mount({ title: 'T', placement: 'top', size: 200 });
    expect(wrapper().style.height).toBe('200px');
    expect(wrapper().style.width).toBe('');
    cleanup();
    mount({ title: 'T', placement: 'bottom', size: 'large' });
    expect(wrapper().style.height).toBe('var(--ads-drawer-size-lg)');
    cleanup();
    mount({ title: 'T', placement: 'left', size: 200 });
    expect(wrapper().style.width).toBe('200px');
    expect(wrapper().style.height).toBe('');
  });
});

describe('R11: customization', () => {
  it('class and style go on the panel, rootClassName and rootStyle on the layer', () => {
    mount({ title: 'T', class: 'my-panel', style: 'color: red', rootClassName: 'my-root', rootStyle: 'opacity: 0.9' });
    expect(section()).toHaveClass('my-panel');
    expect(section().style.color).toBe('red');
    expect(root()).toHaveClass('my-root');
    expect(root()?.style.opacity).toBe('0.9');
  });

  it('classNames and styles reach each of the eleven parts', () => {
    const parts = ['root', 'mask', 'wrapper', 'section', 'header', 'title', 'close', 'extra', 'body', 'footer', 'dragger'] as const;
    const classNames = Object.fromEntries(parts.map((part) => [part, `c-${part}`]));
    const styles = Object.fromEntries(parts.map((part) => [part, { '--probe': part }]));
    mount({ title: 'T', extra: 'E', footer: 'F', resizable: true, classNames, styles });
    const find: Record<string, string> = {
      root: '.ads-drawer-root',
      mask: '.ads-drawer-mask',
      wrapper: '.ads-drawer-wrapper',
      section: '.ads-drawer-section',
      header: '.ads-drawer-header',
      title: '.ads-drawer-title',
      close: '.ads-drawer-close',
      extra: '.ads-drawer-extra',
      body: '.ads-drawer-body',
      footer: '.ads-drawer-footer',
      dragger: '.ads-drawer-dragger'
    };
    for (const part of parts) {
      const element = document.querySelector<HTMLElement>(find[part]);
      expect(element, part).toHaveClass(`c-${part}`);
      expect(element?.style.getPropertyValue('--probe'), part).toBe(part);
    }
  });

  it('drawerRender gets the content of the panel and may wrap it', () => {
    mount({ title: 'T', footer: 'F', renderAs: true });
    const wrapped = screen.getByTestId('wrapped');
    expect(wrapped).toContainElement(document.querySelector<HTMLElement>('.ads-drawer-header'));
    expect(wrapped).toContainElement(screen.getByTestId('body'));
    expect(wrapped).toContainElement(document.querySelector<HTMLElement>('.ads-drawer-footer'));
  });

  it('the rest of the attributes go on the panel', () => {
    mount({ title: 'T', id: 'my-drawer', 'data-probe': 'yes' });
    expect(section()).toHaveAttribute('id', 'my-drawer');
    expect(section()).toHaveAttribute('data-probe', 'yes');
  });

  it('a role or aria-modal of the app wins over ours', () => {
    mount({ title: 'T', role: 'alertdialog' });
    expect(screen.getByRole('alertdialog')).toBe(section());
  });
});

describe('a development warning for a Drawer nobody can name', () => {
  it('warns once when there is no title, no aria-label and no aria-labelledby', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount({ open: true });
    await tick();
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0][0])).toContain('Drawer');
  });

  it('warns once for one Drawer, however many times it opens', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { rerender } = mount({ open: true });
    await tick();
    await rerender({ open: false });
    await rerender({ open: true });
    await rerender({ open: false });
    await rerender({ open: true });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('is silent while it is closed, and in production', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount({ open: false });
    await tick();
    expect(warn).not.toHaveBeenCalled();
    cleanup();
    vi.stubEnv('NODE_ENV', 'production');
    mount({ open: true });
    await tick();
    expect(warn).not.toHaveBeenCalled();
    vi.unstubAllEnvs();
  });

  it('is silent with a title, an aria-label or an aria-labelledby', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    mount({ open: true, title: 'T' });
    cleanup();
    mount({ open: true, 'aria-label': 'x' });
    cleanup();
    mount({ open: true, 'aria-labelledby': 'somewhere' });
    await tick();
    expect(warn).not.toHaveBeenCalled();
  });
});
