// Dropdown (specs/dropdown.md, "A11y"): the menu button pattern of the WAI-ARIA Authoring Practices: the attributes of
// the trigger, the keys, where the focus goes, the names, and axe. Real focus rings and Tab order are in
// e2e/dropdown.spec.ts.
import { fireEvent, screen } from '@testing-library/svelte';
import axe from 'axe-core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { click, item, keyClick, keydown, menuRoot, mount, panel, settle, trigger, visible } from './dropdownHelpers';

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

const clickTrigger = { trigger: 'click' };
const violations = async () => {
  const result = await axe.run(document.body, { rules: { region: { enabled: false } } });
  return result.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.html).join(' ')}`);
};

describe('Dropdown: the attributes of the trigger', () => {
  it('says it opens a menu and whether it is open (React 58980, 48132)', async () => {
    await mount(clickTrigger);
    expect(trigger().getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
    expect(trigger().hasAttribute('aria-controls')).toBe(false);
    await click(trigger());
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
    expect(trigger().getAttribute('aria-controls')).toBe(menuRoot()!.id);
    await click(trigger());
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
    expect(trigger().hasAttribute('aria-controls')).toBe(false);
  });

  it('hover is a menu button too', async () => {
    await mount();
    expect(trigger().getAttribute('aria-haspopup')).toBe('menu');
  });

  it('an id is added when there is none, and the menu is named by it', async () => {
    await mount(clickTrigger);
    expect(trigger().id).toMatch(/^ads-dropdown-.+-trigger$/);
    await click(trigger());
    expect(menuRoot()!.getAttribute('aria-labelledby')).toBe(trigger().id);
  });

  it('values the consumer set are kept', async () => {
    await mount({ ...clickTrigger, triggerAttributes: { id: 'mine', 'aria-haspopup': 'true' } });
    expect(trigger().id).toBe('mine');
    expect(trigger().getAttribute('aria-haspopup')).toBe('true');
    await click(trigger());
    expect(menuRoot()!.getAttribute('aria-labelledby')).toBe('mine');
  });

  it('a name of the menu itself wins over the trigger', async () => {
    await mount({ ...clickTrigger, menuProps: { 'aria-label': 'Actions', items: [{ key: 'a', label: 'A' }] } });
    await click(trigger());
    expect(menuRoot()!.getAttribute('aria-label')).toBe('Actions');
    expect(menuRoot()!.hasAttribute('aria-labelledby')).toBe(false);
  });

  it('an id of the menu itself is kept and named by aria-controls', async () => {
    await mount({ ...clickTrigger, menuProps: { id: 'file-menu', items: [{ key: 'a', label: 'A' }] } });
    await click(trigger());
    expect(trigger().getAttribute('aria-controls')).toBe('file-menu');
  });

  it('go to the element that can take focus inside the trigger', async () => {
    await mount({ ...clickTrigger, kind: 'nested' });
    expect(screen.getByTestId('inner').getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger().hasAttribute('aria-haspopup')).toBe(false);
  });

  it('an empty id is filled in', async () => {
    await mount({ ...clickTrigger, triggerAttributes: { id: '' } });
    expect(trigger().id).toMatch(/^ads-dropdown-.+-trigger$/);
  });

  it('a value the consumer writes over one of ours is not removed when the Dropdown is disabled', async () => {
    const view = await mount(clickTrigger);
    trigger().setAttribute('aria-haspopup', 'listbox');
    await view.rerender({ disabled: true });
    await settle();
    expect(trigger().getAttribute('aria-haspopup')).toBe('listbox');
  });

  it('a production build does not warn about a context menu without a name', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({ trigger: 'contextMenu', kind: 'area', form: 'snippet', menuProps: { mode: 'inline' } });
    await fireEvent.contextMenu(trigger(), { clientX: 1, clientY: 1 });
    await settle();
    expect(warn).not.toHaveBeenCalled();
    expect(menuRoot()!.getAttribute('role')).toBe('menu');
    vi.unstubAllEnvs();
  });

  it('are taken away while disabled', async () => {
    const view = await mount(clickTrigger);
    await view.rerender({ disabled: true });
    await settle();
    expect(trigger().hasAttribute('aria-haspopup')).toBe(false);
    expect(trigger().hasAttribute('aria-expanded')).toBe(false);
    expect(trigger().hasAttribute('id')).toBe(false);
  });

  it('are written again if the markup of the consumer removes them', async () => {
    await mount(clickTrigger);
    trigger().removeAttribute('aria-expanded');
    await settle();
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
  });

  it('a context menu trigger is not a menu button: no attributes', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({ trigger: 'contextMenu', kind: 'area' });
    for (const name of ['aria-haspopup', 'aria-expanded', 'id']) expect(trigger().hasAttribute(name)).toBe(false);
  });

  it('a context menu without a name warns, with a name it does not', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const view = await mount({ trigger: 'contextMenu', kind: 'area' });
    await fireEvent.contextMenu(trigger(), { clientX: 1, clientY: 1 });
    await settle();
    expect(warn).toHaveBeenCalledWith('Dropdown: a context menu has no name; give the menu an `aria-label`.');
    view.unmount();
    document.body.innerHTML = '';
    warn.mockClear();
    await mount({ trigger: 'contextMenu', kind: 'area', menuProps: { 'aria-label': 'Row', items: [{ key: 'a', label: 'A' }] } });
    await fireEvent.contextMenu(trigger(), { clientX: 1, clientY: 1 });
    await settle();
    expect(warn).not.toHaveBeenCalled();
  });

  it('a trigger that cannot take focus warns and is not changed (P12)', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({ ...clickTrigger, kind: 'span' });
    expect(warn).toHaveBeenCalledWith(
      'Dropdown: the trigger cannot take focus, so the keyboard cannot open the menu. Use a button or a link.'
    );
    expect(trigger().hasAttribute('tabindex')).toBe(false);
    expect(trigger().hasAttribute('aria-haspopup')).toBe(false);
  });
});

describe('Dropdown: opening by keyboard (D2)', () => {
  for (const mode of ['click', 'hover']) {
    it(`Enter or Space on a button opens a ${mode} Dropdown and focuses the first item`, async () => {
      await mount({ trigger: mode });
      trigger().focus();
      await keyClick(trigger());
      expect(visible()).toBe(true);
      expect(document.activeElement).toBe(item('a'));
    });

    it(`ArrowDown focuses the first item and ArrowUp the last, on a ${mode} Dropdown`, async () => {
      await mount({ trigger: mode });
      trigger().focus();
      expect(await keydown(trigger(), 'ArrowDown')).toBe(false);
      expect(document.activeElement).toBe(item('a'));
      await keydown(item('a'), 'Escape');
      expect(await keydown(trigger(), 'ArrowUp')).toBe(false);
      expect(document.activeElement).toBe(item('b'));
    });
  }

  it('Enter on an open Dropdown keeps it open and moves into it', async () => {
    await mount();
    await fireEvent.mouseEnter(trigger().parentElement!);
    await new Promise((resolve) => setTimeout(resolve, 200));
    await settle();
    expect(visible()).toBe(true);
    await keyClick(trigger());
    expect(visible()).toBe(true);
    expect(document.activeElement).toBe(item('a'));
  });

  it('Enter on a link follows it; the arrows open (P13)', async () => {
    await mount({ ...clickTrigger, kind: 'link' });
    await keyClick(trigger());
    expect(panel()).toBeNull();
    await keydown(trigger(), 'ArrowDown');
    expect(visible()).toBe(true);
  });

  it('Enter and Space open an element with role="button", which the browser does not click', async () => {
    for (const key of ['Enter', ' ']) {
      const view = await mount({ ...clickTrigger, kind: 'role' });
      expect(await keydown(trigger(), key)).toBe(false);
      expect(visible()).toBe(true);
      view.unmount();
      document.body.innerHTML = '';
    }
  });

  it('Enter on a button is left to its click', async () => {
    await mount(clickTrigger);
    expect(await keydown(trigger(), 'Enter')).toBe(true);
    expect(panel()).toBeNull();
  });

  it('the arrows move the caret of a text field', async () => {
    await mount({ ...clickTrigger, kind: 'input' });
    expect(await keydown(trigger(), 'ArrowDown')).toBe(true);
    expect(panel()).toBeNull();
  });

  it('a key with Ctrl, Alt or Meta, or during a composition, opens nothing', async () => {
    await mount(clickTrigger);
    for (const init of [{ ctrlKey: true }, { altKey: true }, { metaKey: true }, { isComposing: true }]) {
      await keydown(trigger(), 'ArrowDown', init);
    }
    expect(panel()).toBeNull();
  });

  it('a context menu does not open on Enter or the arrows', async () => {
    await mount({ trigger: 'contextMenu', kind: 'area' });
    await keydown(trigger(), 'Enter');
    await keydown(trigger(), 'ArrowDown');
    expect(panel()).toBeNull();
  });

  it('a disabled trigger opens nothing', async () => {
    await mount({ ...clickTrigger, kind: 'disabled' });
    await keydown(trigger(), 'ArrowDown');
    await keyClick(trigger());
    expect(panel()).toBeNull();
  });
});

describe('Dropdown: focus', () => {
  it('a click opening focuses the first item', async () => {
    await mount(clickTrigger);
    await click(trigger());
    expect(document.activeElement).toBe(item('a'));
  });

  it('an opening by the parent leaves the focus', async () => {
    await mount();
    screen.getByTestId('before').focus();
    await fireEvent.click(screen.getByTestId('parent-toggle'));
    await settle();
    expect(visible()).toBe(true);
    expect(document.activeElement).toBe(screen.getByTestId('before'));
  });

  it('a panel closed before its menu could take the focus does not give it away', async () => {
    await mount(clickTrigger);
    await fireEvent.click(trigger(), { detail: 1 });
    await fireEvent.click(screen.getByTestId('parent-toggle'));
    screen.getByTestId('after').focus();
    await settle();
    expect(document.activeElement).toBe(screen.getByTestId('after'));
  });

  it('a refused opening does not move the focus later', async () => {
    const view = await mount({ ...clickTrigger, refuse: true });
    await click(trigger());
    screen.getByTestId('before').focus();
    await view.rerender({ refuse: false });
    await fireEvent.click(screen.getByTestId('parent-toggle'));
    await settle();
    expect(document.activeElement).toBe(screen.getByTestId('before'));
  });

  for (const [name, items] of [
    ['a group', [{ type: 'group', label: 'G', children: [{ key: 'first', label: 'First' }] }]],
    ['a divider', [{ type: 'divider' }, { key: 'first', label: 'First' }]],
    ['a disabled item', [{ key: 'off', label: 'Off', disabled: true }, { key: 'first', label: 'First' }]]
  ] as const) {
    it(`the first item that can be chosen is focused behind ${name} (React 45367)`, async () => {
      await mount({ ...clickTrigger, menuProps: { items } });
      await click(trigger());
      expect(document.activeElement).toBe(item('first'));
    });
  }

  it('focusing the menu does not scroll the page (React 59786)', async () => {
    const focus = vi.spyOn(HTMLElement.prototype, 'focus');
    await mount(clickTrigger);
    await click(trigger());
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
  });

  it('Escape closes and returns the focus to the trigger', async () => {
    await mount(clickTrigger);
    await click(trigger());
    await keydown(item('a'), 'Escape');
    expect(visible()).toBe(false);
    expect(document.activeElement).toBe(trigger());
  });

  it('with a trigger that cannot take focus, closing moves no focus', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({ ...clickTrigger, kind: 'span' });
    await click(trigger());
    await keydown(item('a'), 'Escape');
    expect(visible()).toBe(false);
    expect(document.activeElement).not.toBe(trigger());
  });

  it('closing by the parent returns the focus from the panel', async () => {
    await mount(clickTrigger);
    await click(trigger());
    await fireEvent.click(screen.getByTestId('parent-toggle'));
    await settle();
    expect(document.activeElement).toBe(trigger());
  });

  it('closing by the parent does not take the focus from elsewhere', async () => {
    await mount(clickTrigger);
    await click(trigger());
    screen.getByTestId('after').focus();
    await fireEvent.click(screen.getByTestId('parent-toggle'));
    await settle();
    expect(document.activeElement).toBe(screen.getByTestId('after'));
  });

  it('the focus is on the trigger before the callback of the item runs (P10)', async () => {
    let seen: Element | null = null;
    await mount({
      ...clickTrigger,
      menuProps: { items: [{ key: 'a', label: 'A' }], onclick: () => (seen = document.activeElement) }
    });
    await click(trigger());
    await keydown(item('a'), 'Enter');
    expect(seen).toBe(trigger());
    expect(document.activeElement).toBe(trigger());
  });

  it('a callback that moves the focus keeps it there (Vue 5139, a dialog from an item)', async () => {
    await mount({
      ...clickTrigger,
      menuProps: { items: [{ key: 'a', label: 'A' }], onclick: () => screen.getByTestId('after').focus() }
    });
    await click(trigger());
    await keydown(item('a'), 'Enter');
    expect(document.activeElement).toBe(screen.getByTestId('after'));
  });
});

describe('Dropdown: Tab', () => {
  it('Tab from the menu closes it and goes on from the trigger (React 56141)', async () => {
    await mount(clickTrigger);
    await click(trigger());
    // The key is not prevented: the browser moves on from where the focus now is.
    expect(await keydown(item('a'), 'Tab')).toBe(true);
    expect(visible()).toBe(false);
    expect(document.activeElement).toBe(trigger());
  });

  it('Tab from the trigger of a closed Dropdown does nothing', async () => {
    const { log } = await mount(clickTrigger);
    expect(await keydown(trigger(), 'Tab')).toBe(true);
    expect(log).toEqual([]);
  });

  it('Tab from the trigger of an open Dropdown closes it and hides the panel at once', async () => {
    await mount(clickTrigger);
    await click(trigger());
    trigger().focus();
    await keydown(trigger(), 'Tab');
    expect(visible()).toBe(false);
  });

  it('the panel is visible again after it was hidden at once', async () => {
    await mount(clickTrigger);
    await click(trigger());
    await keydown(item('a'), 'Tab');
    await click(trigger());
    expect(panel()!.style.visibility).toBe('');
  });

  it('Tab walks through the controls of popupRender before it closes (P11)', async () => {
    await mount({ ...clickTrigger, wrap: 'extra' });
    await click(trigger());
    await keydown(item('a'), 'Tab');
    expect(visible()).toBe(true);
    const extra = screen.getByTestId('extra2');
    extra.focus();
    await keydown(extra, 'Tab');
    expect(visible()).toBe(false);
    expect(document.activeElement).toBe(trigger());
  });

  it('Shift+Tab walks back to the menu, and from the menu leaves', async () => {
    await mount({ ...clickTrigger, wrap: 'extra' });
    await click(trigger());
    const extra = screen.getByTestId('extra');
    extra.focus();
    await keydown(extra, 'Tab', { shiftKey: true });
    expect(visible()).toBe(true);
    item('a').focus();
    await keydown(item('a'), 'Tab', { shiftKey: true });
    expect(visible()).toBe(false);
  });

  it('Tab in the popup of a submenu closes the whole Dropdown', async () => {
    await mount({ ...clickTrigger, form: 'snippet', menuProps: { triggerSubMenuAction: 'click' } });
    await click(trigger());
    await keydown(item('more'), 'ArrowRight');
    await keydown(item('deep'), 'Tab');
    expect(visible()).toBe(false);
    expect(document.activeElement).toBe(trigger());
  });
});

describe('Dropdown: axe', () => {
  for (const [name, props] of [
    ['an object menu', clickTrigger],
    ['a written menu with a submenu', { ...clickTrigger, form: 'snippet' }],
    ['popupRender', { ...clickTrigger, wrap: 'extra' }],
    ['links and a selection', {
      ...clickTrigger,
      menuProps: { selectable: true, selectedKeys: ['b'], items: [{ key: 'a', label: 'Docs', href: '#docs' }, { key: 'b', label: 'B' }] }
    }]
  ] as const) {
    it(`finds nothing in ${name}, closed and open`, async () => {
      await mount(props);
      expect(await violations()).toEqual([]);
      await click(trigger());
      expect(await violations()).toEqual([]);
    });
  }

  it('finds nothing in an open context menu', async () => {
    await mount({ trigger: 'contextMenu', kind: 'area', menuProps: { 'aria-label': 'Row', items: [{ key: 'a', label: 'A' }] } });
    await fireEvent.contextMenu(trigger(), { clientX: 1, clientY: 1 });
    await settle();
    expect(await violations()).toEqual([]);
  });
});
