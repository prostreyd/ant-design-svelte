// The link items of a Menu (`href`, `target`, `rel`: specs/menu.md, "Link items") and its `focus()` method.
import { fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Menu from '../src/lib/Menu/Menu.svelte';
import MenuHarness from './fixtures/MenuHarness.svelte';
import MenuLinkHarness from './fixtures/MenuLinkHarness.svelte';
import { byKey, keydown } from './menuHelpers';

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

const links = [
  { key: 'docs', label: 'Docs', href: '#docs', target: '_blank', rel: 'noreferrer' },
  { key: 'off', label: 'Off', href: '#off', disabled: true },
  { key: 'plain', label: 'Plain' }
];

/** Clicks on a link must not navigate in jsdom; the click is what is looked at. */
const swallow = () => document.addEventListener('click', (event) => event.preventDefault(), { once: true });

describe('Menu: link items', () => {
  it('an item with href is a link with its address, target and rel', () => {
    render(Menu, { props: { items: links } });
    const docs = byKey('docs');
    expect(docs.tagName).toBe('A');
    expect(docs.getAttribute('href')).toBe('#docs');
    expect(docs.getAttribute('target')).toBe('_blank');
    expect(docs.getAttribute('rel')).toBe('noreferrer');
    expect(byKey('plain').tagName).toBe('DIV');
    expect(byKey('plain').hasAttribute('target')).toBe(false);
  });

  it('a link item is a menuitem; the selected one is the current page, without aria-checked', async () => {
    render(MenuHarness, { props: { items: links } });
    swallow();
    await fireEvent.click(byKey('docs'));
    expect(byKey('docs').getAttribute('role')).toBe('menuitem');
    expect(byKey('docs').getAttribute('aria-current')).toBe('page');
    expect(byKey('docs').hasAttribute('aria-checked')).toBe(false);
    expect(byKey('plain').getAttribute('role')).toBe('menuitemradio');
    await fireEvent.click(byKey('plain'));
    expect(byKey('docs').hasAttribute('aria-current')).toBe(false);
  });

  it('a disabled link has no address and cannot be chosen', async () => {
    const onclick = vi.fn();
    render(Menu, { props: { items: links, onclick } });
    expect(byKey('off').tagName).toBe('A');
    expect(byKey('off').hasAttribute('href')).toBe(false);
    expect(byKey('off').getAttribute('aria-disabled')).toBe('true');
    await fireEvent.click(byKey('off'));
    await keydown(byKey('off'), 'Enter');
    expect(onclick).not.toHaveBeenCalled();
  });

  it('a click on a link calls onclick with the item', async () => {
    const onclick = vi.fn();
    render(Menu, { props: { items: links, onclick } });
    swallow();
    await fireEvent.click(byKey('docs'));
    expect(onclick).toHaveBeenCalledTimes(1);
    expect(onclick.mock.calls[0][0].itemData.href).toBe('#docs');
  });

  it('Enter on a link is left to the browser, which clicks it', async () => {
    const onclick = vi.fn();
    render(Menu, { props: { items: links, onclick } });
    expect(await fireEvent.keyDown(byKey('docs'), { key: 'Enter' })).toBe(true);
    expect(onclick).not.toHaveBeenCalled();
  });

  it('Space on a link clicks it', async () => {
    const onclick = vi.fn();
    render(Menu, { props: { items: links, onclick } });
    const clicked = vi.fn((event: Event) => event.preventDefault());
    byKey('docs').addEventListener('click', clicked);
    expect(await fireEvent.keyDown(byKey('docs'), { key: ' ' })).toBe(false);
    await tick();
    expect(clicked).toHaveBeenCalledTimes(1);
    expect(onclick).toHaveBeenCalledTimes(1);
  });

  it('the markup component takes href, target and rel too', () => {
    render(MenuLinkHarness);
    const link = byKey('docs');
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('#docs');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('help');
  });

  it('a link item is reached by the arrows like any item', async () => {
    render(Menu, { props: { items: links } });
    byKey('plain').focus();
    await keydown(byKey('plain'), 'ArrowDown');
    expect(document.activeElement).toBe(byKey('docs'));
  });
});

describe('Menu: focus()', () => {
  const items = [
    { key: 'off', label: 'Off', disabled: true },
    { key: 'a', label: 'Alpha' },
    { key: 'b', label: 'Beta' },
    { key: 'c', label: 'Gamma' }
  ];

  const mounted = async (props: Record<string, unknown> = {}) => {
    const view = render(MenuLinkHarness, { props: { items, ...props } });
    await tick();
    return view;
  };
  const call = async (name: string) => {
    await fireEvent.click(screen.getByTestId(name));
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    await tick();
  };

  it('focus() goes to the item that holds the tab stop: the selected one', async () => {
    await mounted({ selectedKeys: ['b'] });
    await call('focus');
    expect(document.activeElement).toBe(byKey('b'));
  });

  it('focus({ item: "first" }) and "last" skip the disabled items', async () => {
    await mounted();
    await call('focus-first');
    expect(document.activeElement).toBe(byKey('a'));
    await call('focus-last');
    expect(document.activeElement).toBe(byKey('c'));
  });

  it('preventScroll is passed to the item', async () => {
    await mounted();
    const focus = vi.spyOn(byKey('a'), 'focus');
    await call('focus-quiet');
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
  });

  it('focus() of a menu that is removed before it is done does nothing', async () => {
    const view = await mounted();
    screen.getByTestId('focus').click();
    view.unmount();
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    await tick();
    expect(document.activeElement).toBe(document.body);
  });

  it('a menu with nothing to choose keeps the focus where it is', async () => {
    await mounted({ items: [{ key: 'off', label: 'Off', disabled: true }] });
    screen.getByTestId('focus').focus();
    await call('focus');
    expect(document.activeElement).toBe(screen.getByTestId('focus'));
  });
});
