// Dropdown (specs/dropdown.md): the props, the two forms of the menu, choosing, the selection and the open state. The
// pointer triggers are in DropdownTriggers.test.ts, the keyboard, the focus and the ARIA wiring in DropdownA11y.test.ts,
// geometry and real pointers in e2e/dropdown.spec.ts.
import { fireEvent, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DROPDOWN_TRIGGERS } from '../src/lib/Dropdown/types';
import * as library from '../src/lib/index';
import {
  click,
  frame,
  item,
  keydown,
  menuRoot,
  mount,
  panel,
  parentOpen,
  pressOutside,
  settle,
  trigger,
  visible,
  wrapper
} from './dropdownHelpers';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  document.body.innerHTML = '';
});

const clickTrigger = { trigger: 'click' };

describe('Dropdown: the menu (D1)', () => {
  it('menu object: the items are a menu in the panel', async () => {
    await mount(clickTrigger);
    expect(panel()).toBeNull();
    await click(trigger());
    expect(visible()).toBe(true);
    expect(menuRoot()!.getAttribute('role')).toBe('menu');
    expect(menuRoot()!.textContent).toContain('Alpha');
  });

  it('menu snippet: a written Menu is the menu of the panel', async () => {
    await mount({ ...clickTrigger, form: 'snippet' });
    await click(trigger());
    expect(menuRoot()!.textContent).toContain('One');
    expect(menuRoot()!.classList.contains('ads-menu-hosted')).toBe(true);
  });

  it('menu: both forms are the same hosted, vertical menu', async () => {
    for (const form of ['object', 'snippet']) {
      const view = await mount({ ...clickTrigger, form });
      await click(trigger());
      expect(menuRoot()!.className).toContain('ads-menu-vertical');
      expect(menuRoot()!.className).toContain('ads-menu-hosted');
      view.unmount();
      document.body.innerHTML = '';
    }
  });

  it('menu snippet: another mode is ignored with a warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({ ...clickTrigger, form: 'snippet', menuProps: { mode: 'horizontal' } });
    await click(trigger());
    expect(menuRoot()!.getAttribute('role')).toBe('menu');
    expect(warn).toHaveBeenCalledWith('Menu: the menu of a Dropdown is vertical; mode="horizontal" is ignored.');
  });

  it('menu: the theme of the menu is the theme of the panel', async () => {
    await mount({ ...clickTrigger, menuProps: { items: [{ key: 'a', label: 'A' }], theme: 'dark' } });
    await click(trigger());
    expect(menuRoot()!.className).toContain('ads-menu-dark');
    expect(frame()!.getAttribute('style')).toContain('--ads-menu-dark-popup-bg');
  });
});

describe('Dropdown: children', () => {
  it('children: the wrapper has the trigger inside and no class of the consumer', async () => {
    await mount(clickTrigger);
    expect(wrapper().firstElementChild).toBe(trigger());
  });

  it('children: a text-only child cannot be a trigger and warns', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await mount({ ...clickTrigger, kind: 'text' });
    expect(warn).toHaveBeenCalledWith('Dropdown: the child must be one element; a text-only child cannot be a trigger.');
    await fireEvent.click(wrapper(), { detail: 1 });
    await settle();
    expect(panel()).toBeNull();
  });

  it('children: when the element is swapped the Dropdown follows the new one', async () => {
    await mount({ ...clickTrigger, kind: 'swap' });
    await click(screen.getByTestId('swap'));
    await settle();
    const second = screen.getByTestId('second');
    expect(second.getAttribute('aria-haspopup')).toBe('menu');
    await click(second);
    expect(visible()).toBe(true);
  });
});

describe('Dropdown: open and onopenchange (P5)', () => {
  it('open: the initial value of the parent shows the panel', async () => {
    await mount({ initial: true });
    expect(visible()).toBe(true);
  });

  it('open: a bound value follows the user', async () => {
    await mount(clickTrigger);
    await click(trigger());
    expect(parentOpen()).toBe('true');
    await click(trigger());
    expect(parentOpen()).toBe('false');
  });

  it('open: a change of the parent opens and closes without a callback', async () => {
    const { log } = await mount();
    await click(screen.getByTestId('parent-toggle'));
    expect(visible()).toBe(true);
    await fireEvent.click(screen.getByTestId('parent-toggle'));
    await settle();
    expect(visible()).toBe(false);
    expect(log).toEqual([]);
  });

  it('open: a parent that refuses keeps the panel closed', async () => {
    const { log } = await mount({ ...clickTrigger, refuse: true });
    await click(trigger());
    expect(visible()).toBe(false);
    expect(log).toEqual(['open:trigger']);
  });

  it('trigger={[]}: a press outside does not close it, so a button outside can open and close it', async () => {
    const { log } = await mount({ trigger: [] });
    const toggle = screen.getByTestId('parent-toggle');
    await click(toggle);
    expect(visible()).toBe(true);
    await pressOutside();
    expect(visible()).toBe(true);
    // The same button closes it: the press on it does not close the panel for the click to open it again.
    await click(toggle);
    expect(visible()).toBe(false);
    expect(parentOpen()).toBe('false');
    expect(log).toEqual([]);
  });

  it('trigger={[]}: Escape and a choice still close it', async () => {
    const { log } = await mount({ trigger: [] });
    await click(screen.getByTestId('parent-toggle'));
    await keydown(item('a'), 'Escape');
    expect(visible()).toBe(false);
    await click(screen.getByTestId('parent-toggle'));
    await click(item('b'));
    expect(visible()).toBe(false);
    expect(log).toEqual(['close:trigger', 'click:b', 'close:menu']);
  });

  it('onopenchange: the trigger, Escape and a press outside say "trigger", once each', async () => {
    const { log } = await mount(clickTrigger);
    await click(trigger());
    await click(trigger());
    await click(trigger());
    await keydown(item('a'), 'Escape');
    await click(trigger());
    await pressOutside();
    expect(log).toEqual(['open:trigger', 'close:trigger', 'open:trigger', 'close:trigger', 'open:trigger', 'close:trigger']);
  });

  it('onopenchange: a choice says "menu", after the callback of the item', async () => {
    const { log } = await mount(clickTrigger);
    await click(trigger());
    await click(item('b'));
    expect(log).toEqual(['open:trigger', 'click:b', 'close:menu']);
    expect(visible()).toBe(false);
  });

  it('a parent that opens it again on source "menu" keeps the panel and the focus on the item', async () => {
    const { log } = await mount({ ...clickTrigger, stay: true });
    await click(trigger());
    await keydown(item('a'), 'ArrowDown');
    await keydown(item('b'), 'Enter');
    expect(log).toEqual(['open:trigger', 'click:b', 'close:menu']);
    expect(visible()).toBe(true);
    expect(parentOpen()).toBe('true');
    expect(document.activeElement).toBe(item('b'));
  });
});

describe('Dropdown: choosing', () => {
  it('onclick: called once for a click, and the panel closes (also for the written menu)', async () => {
    const { log } = await mount({ ...clickTrigger, form: 'snippet' });
    await click(trigger());
    await click(item('two'));
    expect(log.filter((entry) => entry.startsWith('click'))).toEqual(['click:two']);
    expect(visible()).toBe(false);
  });

  it('onclick: called once for Enter on an item, and the panel closes', async () => {
    const { log } = await mount(clickTrigger);
    await click(trigger());
    await keydown(item('a'), 'Enter');
    expect(log.filter((entry) => entry.startsWith('click'))).toEqual(['click:a']);
    expect(visible()).toBe(false);
  });

  it('a disabled item does nothing and the panel stays', async () => {
    const { log } = await mount({ ...clickTrigger, menuProps: { items: [{ key: 'a', label: 'A', disabled: true }] } });
    await click(trigger());
    await click(item('a'));
    expect(log).toEqual(['open:trigger']);
    expect(visible()).toBe(true);
  });

  it('the title of a submenu does not close the panel; an item of the submenu does', async () => {
    const { log } = await mount({ ...clickTrigger, form: 'snippet', menuProps: { triggerSubMenuAction: 'click' } });
    await click(trigger());
    await click(item('more'));
    expect(visible()).toBe(true);
    await click(item('deep'));
    expect(visible()).toBe(false);
    expect(log).toContain('click:deep');
  });

  it('a selectable multiple menu stays open (React 45513)', async () => {
    const { log } = await mount({
      ...clickTrigger,
      menuProps: { items: [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }], selectable: true, multiple: true }
    });
    await click(trigger());
    await click(item('a'));
    await click(item('b'));
    expect(visible()).toBe(true);
    expect(item('a').getAttribute('aria-checked')).toBe('true');
    expect(item('b').getAttribute('aria-checked')).toBe('true');
    expect(log).not.toContain('close:menu');
  });

  it('a selectable single menu closes', async () => {
    await mount({ ...clickTrigger, menuProps: { items: [{ key: 'a', label: 'A' }], selectable: true } });
    await click(trigger());
    await click(item('a'));
    expect(visible()).toBe(false);
  });
});

describe('Dropdown: the selection (P3)', () => {
  const items = [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }];

  it('the menu is not selectable unless it says so: object and snippet', async () => {
    for (const form of ['object', 'snippet']) {
      const view = await mount({ ...clickTrigger, form });
      await click(trigger());
      const roles = [...menuRoot()!.querySelectorAll('[data-ads-key]')].map((node) => node.getAttribute('role'));
      expect(roles.every((role) => role === 'menuitem')).toBe(true);
      view.unmount();
      document.body.innerHTML = '';
    }
  });

  it('menu.selectedKeys is shown', async () => {
    await mount({ ...clickTrigger, menuProps: { items, selectable: true, selectedKeys: ['b'] } });
    await click(trigger());
    expect(item('b').getAttribute('aria-checked')).toBe('true');
    expect(item('a').getAttribute('aria-checked')).toBe('false');
  });

  it('a choice changes it, and it stays when destroyOnHidden removes the menu', async () => {
    await mount({ ...clickTrigger, destroyOnHidden: true, menuProps: { items, selectable: true, selectedKeys: ['b'] } });
    await click(trigger());
    await click(item('a'));
    expect(panel()).toBeNull();
    await click(trigger());
    expect(item('a').getAttribute('aria-checked')).toBe('true');
    expect(item('b').getAttribute('aria-checked')).toBe('false');
  });

  it('other keys from the parent replace the choice; the same keys do not', async () => {
    const view = await mount({ ...clickTrigger, menuProps: { items, selectable: true, selectedKeys: ['b'] } });
    await click(trigger());
    await click(item('a'));
    await view.rerender({ menuProps: { items, selectable: true, selectedKeys: ['b'] } });
    await click(trigger());
    expect(item('a').getAttribute('aria-checked')).toBe('true');
    await view.rerender({ menuProps: { items, selectable: true, selectedKeys: ['a', 'b'] } });
    await settle();
    expect(item('b').getAttribute('aria-checked')).toBe('true');
  });

  it('menu.onselect gets the keys', async () => {
    const onselect = vi.fn();
    await mount({ ...clickTrigger, menuProps: { items, selectable: true, onselect } });
    await click(trigger());
    await click(item('b'));
    expect(onselect).toHaveBeenCalledTimes(1);
    expect(onselect.mock.calls[0][0].selectedKeys).toEqual(['b']);
  });

  it('a written menu keeps its own selection', async () => {
    await mount({ ...clickTrigger, form: 'snippet', menuProps: { selectable: true } });
    await click(trigger());
    await click(item('two'));
    await click(trigger());
    expect(item('two').getAttribute('aria-checked')).toBe('true');
  });
});

describe('Dropdown: an empty menu (P8)', () => {
  it('no menu: nothing opens and the trigger has no menu attributes', async () => {
    const { log } = await mount({ ...clickTrigger, form: 'none' });
    await click(trigger());
    expect(panel()).toBeNull();
    expect(log).toEqual([]);
    expect(trigger().hasAttribute('aria-haspopup')).toBe(false);
  });

  it('an object with no items opens nothing', async () => {
    await mount({ ...clickTrigger, menuProps: { items: [] } });
    await click(trigger());
    expect(panel()).toBeNull();
    expect(trigger().hasAttribute('aria-expanded')).toBe(false);
  });

  it('a menu that becomes empty closes the panel', async () => {
    const view = await mount(clickTrigger);
    await click(trigger());
    await view.rerender({ menuProps: { items: [] } });
    await settle();
    expect(visible()).toBe(false);
  });

  it('popupRender without a menu opens', async () => {
    await mount({ ...clickTrigger, form: 'none', wrap: 'only' });
    await click(trigger());
    expect(screen.getByTestId('extra')).toBeTruthy();
  });

  it('popupRender that draws the menu of a Dropdown without one draws nothing for it', async () => {
    await mount({ ...clickTrigger, form: 'none', wrap: 'extra' });
    await click(trigger());
    expect(document.querySelector('[role="menu"]')).toBeNull();
    expect(screen.getByTestId('extra')).toBeTruthy();
  });

  it('an object whose items are markup (`menu.children`) is not empty', async () => {
    await mount({ ...clickTrigger, form: 'markupChildren' });
    await click(trigger());
    expect(menuRoot()!.textContent).toContain('Markup');
  });
});

describe('Dropdown: disabled', () => {
  it('disabled: nothing opens, with a click or a hover', async () => {
    const { log } = await mount({ trigger: ['click', 'hover'], disabled: true });
    await click(trigger());
    await fireEvent.mouseEnter(wrapper());
    await settle();
    expect(panel()).toBeNull();
    expect(log).toEqual([]);
  });

  it('disabled while open: the panel closes, the bound value follows, and it stays closed when enabled again', async () => {
    const view = await mount(clickTrigger);
    await click(trigger());
    await view.rerender({ disabled: true });
    await settle();
    expect(visible()).toBe(false);
    expect(parentOpen()).toBe('false');
    await view.rerender({ disabled: false });
    await settle();
    expect(visible()).toBe(false);
  });

  it('a disabled button as a trigger opens nothing (React 5.19.0)', async () => {
    await mount({ trigger: ['click', 'hover'], kind: 'disabled' });
    await fireEvent.click(trigger(), { detail: 1 });
    await fireEvent.mouseEnter(wrapper());
    await new Promise((resolve) => setTimeout(resolve, 200));
    await settle();
    expect(panel()).toBeNull();
  });
});

describe('Dropdown: the panel', () => {
  it('placement: bottomLeft by default, and what is asked for', async () => {
    const view = await mount(clickTrigger);
    await click(trigger());
    expect(frame()!.dataset.placement).toBe('bottomLeft');
    await view.rerender({ placement: 'topRight', autoAdjustOverflow: false });
    await settle();
    expect(frame()!.dataset.placement).toBe('topRight');
  });

  it('placement: a value outside the contract throws while developing', async () => {
    await expect(mount({ placement: 'middle' })).rejects.toThrow(/Dropdown placement must be one of/);
  });

  it('trigger: a value outside the contract throws while developing', async () => {
    await expect(mount({ trigger: 'focus' })).rejects.toThrow(/Dropdown trigger must be one of/);
  });

  it('autoAdjustOverflow: with no room above the panel goes below, unless it is false', async () => {
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      const trigger = this.getAttribute('data-testid') === 'trigger';
      const r = trigger ? { left: 100, top: 5, width: 80, height: 30 } : { left: 0, top: 0, width: 0, height: 0 };
      return { ...r, right: r.left + r.width, bottom: r.top + r.height, x: r.left, y: r.top, toJSON: () => r } as DOMRect;
    });
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(100);
    vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(800);
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(1000);
    const view = await mount({ ...clickTrigger, placement: 'top' });
    await click(trigger());
    expect(frame()!.dataset.side).toBe('bottom');
    // The room below: from the bottom of the trigger and the gap to the edge of the window.
    expect(panel()!.style.getPropertyValue('--ads-popup-available-height')).toBe('761px');
    await view.rerender({ placement: 'top', autoAdjustOverflow: false });
    await settle();
    expect(frame()!.dataset.side).toBe('top');
  });

  it('arrow: the panel stands further from the trigger', async () => {
    vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(800);
    const view = await mount(clickTrigger);
    await click(trigger());
    expect(panel()!.style.getPropertyValue('--ads-popup-available-height')).toBe('796px');
    await view.rerender({ arrow: true });
    await settle();
    expect(panel()!.style.getPropertyValue('--ads-popup-available-height')).toBe('788px');
  });

  it('arrow: drawn only when asked for', async () => {
    const view = await mount(clickTrigger);
    await click(trigger());
    expect(panel()!.querySelector('.ads-popup-arrow')).toBeNull();
    await view.rerender({ arrow: { pointAtCenter: true } });
    await settle();
    expect(panel()!.querySelector('.ads-popup-arrow')).not.toBeNull();
  });

  it('fit: the panel learns the room for it', async () => {
    await mount(clickTrigger);
    await click(trigger());
    expect(panel()!.style.getPropertyValue('--ads-popup-available-height')).toMatch(/^\d+px$/);
  });

  it('the panel is on the dropdown layer, at least as wide as the trigger', async () => {
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      const width = this.getAttribute('data-testid') === 'trigger' ? 150 : 0;
      return { left: 0, top: 0, width, height: 0, right: width, bottom: 0, x: 0, y: 0, toJSON: () => null } as DOMRect;
    });
    await mount(clickTrigger);
    await click(trigger());
    expect(panel()!.className).toContain('ads-popup-dropdown');
    expect(panel()!.style.minWidth).toBe('150px');
  });

  it('container: the panel is moved into it', async () => {
    const box = document.createElement('div');
    document.body.appendChild(box);
    await mount({ ...clickTrigger, container: box });
    await click(trigger());
    expect(box.contains(panel())).toBe(true);
  });

  it('destroyOnHidden: removed after closing; kept and hidden without it', async () => {
    const view = await mount(clickTrigger);
    await click(trigger());
    await click(trigger());
    expect(panel()).not.toBeNull();
    expect(panel()!.hidden).toBe(true);
    view.unmount();
    document.body.innerHTML = '';
    await mount({ ...clickTrigger, destroyOnHidden: true });
    await click(trigger());
    await click(trigger());
    expect(panel()).toBeNull();
  });
});

describe('Dropdown: popupRender (D4)', () => {
  it('stands around the menu of either form', async () => {
    for (const form of ['object', 'snippet']) {
      const view = await mount({ ...clickTrigger, form, wrap: 'extra' });
      await click(trigger());
      const around = screen.getByTestId('around');
      expect(around.querySelector('[role="menu"]')).not.toBeNull();
      expect(around.querySelector('[data-testid="extra"]')).not.toBeNull();
      expect(document.querySelector('.ads-dropdown-surface')).not.toBeNull();
      expect(menuRoot()!.className).toContain('ads-menu-framed');
      view.unmount();
      document.body.innerHTML = '';
    }
  });

  it('without it the menu draws the surface', async () => {
    await mount(clickTrigger);
    await click(trigger());
    expect(document.querySelector('.ads-dropdown-surface')).toBeNull();
    expect(menuRoot()!.className).not.toContain('ads-menu-framed');
  });

  it('a dark menu inside: the surface is dark', async () => {
    await mount({ ...clickTrigger, wrap: 'extra', menuProps: { items: [{ key: 'a', label: 'A' }], theme: 'dark' } });
    await click(trigger());
    expect(document.querySelector('.ads-dropdown-surface-dark')).not.toBeNull();
  });
});

describe('Dropdown: classNames and styles (D4)', () => {
  const items = [
    { key: 'a', label: 'A', icon: '*' },
    { key: 's', label: 'S', children: [{ key: 's1', label: 'S1' }] },
    { type: 'group', label: 'G', children: [{ key: 'g1', label: 'G1' }] }
  ];
  const classNames = { root: 'r', menu: 'm', item: 'i', itemTitle: 't', itemContent: 'c', itemIcon: 'ic' };
  const styles = {
    root: { 'z-index': 2000 },
    menu: { 'max-width': '300px' },
    item: { color: 'red' },
    itemTitle: { 'font-weight': 700 },
    itemContent: { 'letter-spacing': '1px' },
    itemIcon: { opacity: 0.5 }
  };

  it('every part gets its class and its style', async () => {
    await mount({ ...clickTrigger, menuProps: { items }, classNames, styles });
    await click(trigger());
    expect(panel()!.classList.contains('r')).toBe(true);
    expect(panel()!.style.zIndex).toBe('2000');
    expect(menuRoot()!.classList.contains('m')).toBe(true);
    expect(menuRoot()!.getAttribute('style')).toContain('max-width: 300px');
    expect(item('a').classList.contains('i')).toBe(true);
    expect(item('a').getAttribute('style')).toContain('color: red');
    expect(item('s').classList.contains('t')).toBe(true);
    expect(item('s').getAttribute('style')).toContain('font-weight: 700');
    const group = menuRoot()!.querySelector<HTMLElement>('.ads-menu-group-title')!;
    expect(group.classList.contains('t')).toBe(true);
    expect(group.getAttribute('style')).toContain('font-weight: 700');
    const content = item('a').querySelector<HTMLElement>('.ads-menu-item-content')!;
    expect(content.classList.contains('c')).toBe(true);
    expect(content.getAttribute('style')).toContain('letter-spacing: 1px');
    const icon = item('a').querySelector<HTMLElement>('.ads-menu-item-icon')!;
    expect(icon.classList.contains('ic')).toBe(true);
    expect(icon.getAttribute('style')).toContain('opacity: 0.5');
  });

  it('only some parts given: the others get no class', async () => {
    await mount({ ...clickTrigger, menuProps: { items }, classNames: { root: 'r' } });
    await click(trigger());
    expect(panel()!.classList.contains('r')).toBe(true);
    expect(item('a').className).not.toContain('undefined');
    expect(item('a').classList.contains('r')).toBe(false);
  });

  it('a class and a style of the menu itself stay, and its style wins', async () => {
    await mount({
      ...clickTrigger,
      menuProps: { items, classNames: { item: 'own' }, styles: { item: { color: 'blue' } } },
      classNames,
      styles
    });
    await click(trigger());
    expect(item('a').classList.contains('own')).toBe(true);
    expect(item('a').classList.contains('i')).toBe(true);
    expect(item('a').getAttribute('style')).toContain('color: blue');
  });
});

describe('Dropdown: the package', () => {
  it('is exported from the entry with its trigger names', () => {
    expect(library.Dropdown).toBeTruthy();
    expect(library.DROPDOWN_TRIGGERS).toEqual(DROPDOWN_TRIGGERS);
    expect(DROPDOWN_TRIGGERS).toEqual(['click', 'hover', 'contextMenu']);
  });
});
