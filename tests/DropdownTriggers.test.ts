// Dropdown (specs/dropdown.md, "Behavior"): hover, click and context menu, the delays and the popups opened from inside
// the panel. Real pointers, geometry and touch are in e2e/dropdown.spec.ts.
import { fireEvent, screen } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { click, frame, item, keydown, mount, panel, pressOutside, settle, trigger, visible, wrapper } from './dropdownHelpers';
import { panelRect } from './popupHelpers';

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  document.body.innerHTML = '';
});

/** Advances the fake clock and lets the effects run. */
async function pass(ms: number): Promise<void> {
  await vi.advanceTimersByTimeAsync(ms);
  await settleFake();
}
async function settleFake(): Promise<void> {
  for (let step = 0; step < 4; step++) await vi.advanceTimersByTimeAsync(16);
}

describe('Dropdown: hover (the default trigger, P6)', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
  });

  const hoverMount = async (props: Record<string, unknown> = {}) => {
    const log: string[] = [];
    const { render } = await import('@testing-library/svelte');
    const { default: Harness } = await import('./fixtures/DropdownHarness.svelte');
    const view = render(Harness, { props: { log, ...props } });
    await settleFake();
    return { ...view, log };
  };

  it('opens 0.15 s after the pointer entered the trigger, and not sooner', async () => {
    const { log } = await hoverMount();
    await fireEvent.mouseEnter(wrapper());
    await vi.advanceTimersByTimeAsync(149);
    expect(panel()).toBeNull();
    await pass(1);
    expect(visible()).toBe(true);
    expect(log).toEqual(['open:trigger']);
  });

  it('closes 0.1 s after the pointer left, and not sooner', async () => {
    await hoverMount();
    await fireEvent.mouseEnter(wrapper());
    await pass(150);
    await fireEvent.mouseLeave(wrapper());
    await vi.advanceTimersByTimeAsync(99);
    expect(visible()).toBe(true);
    await pass(1);
    expect(visible()).toBe(false);
  });

  it('mouseEnterDelay and mouseLeaveDelay set the delays', async () => {
    await hoverMount({ mouseEnterDelay: 0.5, mouseLeaveDelay: 0.3 });
    await fireEvent.mouseEnter(wrapper());
    await vi.advanceTimersByTimeAsync(499);
    expect(panel()).toBeNull();
    await pass(1);
    await fireEvent.mouseLeave(wrapper());
    await vi.advanceTimersByTimeAsync(299);
    expect(visible()).toBe(true);
    await pass(1);
    expect(visible()).toBe(false);
  });

  it('opening by hover leaves the focus where it was', async () => {
    await hoverMount();
    screen.getByTestId('before').focus();
    await fireEvent.mouseEnter(wrapper());
    await pass(150);
    expect(document.activeElement).toBe(screen.getByTestId('before'));
  });

  it('the pointer may cross to the panel', async () => {
    await hoverMount();
    await fireEvent.mouseEnter(wrapper());
    await pass(150);
    await fireEvent.mouseLeave(wrapper());
    await vi.advanceTimersByTimeAsync(50);
    await fireEvent.mouseEnter(frame()!.parentElement!);
    await pass(500);
    expect(visible()).toBe(true);
  });

  it('the pointer on the popup of a submenu keeps the panel open; leaving it closes', async () => {
    await hoverMount({ form: 'snippet', menuProps: { subMenuOpenDelay: 0 } });
    await fireEvent.mouseEnter(wrapper());
    await pass(150);
    await fireEvent.mouseEnter(item('more'));
    await pass(50);
    const popup = document.querySelector<HTMLElement>('ul.ads-menu-popup-list')!;
    expect(popup).not.toBeNull();
    await fireEvent.mouseLeave(wrapper());
    await fireEvent.mouseLeave(panel()!);
    await fireEvent.mouseOver(popup);
    await pass(500);
    expect(visible()).toBe(true);
    await fireEvent.mouseOver(document.body);
    await pass(100);
    expect(visible()).toBe(false);
  });

  it('leaving the window from the popup of a submenu closes the panel', async () => {
    await hoverMount({ form: 'snippet', menuProps: { subMenuOpenDelay: 0 } });
    await fireEvent.mouseEnter(wrapper());
    await pass(150);
    await fireEvent.mouseEnter(item('more'));
    await pass(50);
    const popup = document.querySelector<HTMLElement>('ul.ads-menu-popup-list')!;
    await fireEvent.mouseLeave(wrapper());
    await fireEvent.mouseLeave(panel()!);
    await fireEvent.mouseOver(popup);
    await fireEvent.mouseOut(popup, { relatedTarget: null });
    await pass(100);
    expect(visible()).toBe(false);
  });

  it('a choice closes, and a resting pointer does not open it again (P4)', async () => {
    const { log } = await hoverMount();
    await fireEvent.mouseEnter(wrapper());
    await pass(150);
    await fireEvent.mouseLeave(wrapper());
    await fireEvent.mouseEnter(panel()!);
    await fireEvent.click(item('a'), { detail: 1 });
    await settleFake();
    await fireEvent.mouseOver(panel()!);
    await pass(500);
    expect(visible()).toBe(false);
    expect(log).toEqual(['open:trigger', 'click:a', 'close:menu']);
  });

  it('a mouse click on the trigger of a hover Dropdown neither opens nor closes it', async () => {
    const { log } = await hoverMount();
    await fireEvent.click(trigger(), { detail: 1 });
    await settleFake();
    expect(panel()).toBeNull();
    expect(log).toEqual([]);
  });

  it('a panel the keyboard went into stays when the pointer leaves (P7)', async () => {
    await hoverMount();
    await fireEvent.mouseEnter(wrapper());
    await pass(150);
    await fireEvent.keyDown(trigger(), { key: 'ArrowDown' });
    await settleFake();
    expect(document.activeElement).toBe(item('a'));
    await fireEvent.mouseLeave(wrapper());
    await pass(500);
    expect(visible()).toBe(true);
  });

  it('trigger: an array combines hover and click', async () => {
    await hoverMount({ trigger: ['hover', 'click'] });
    await fireEvent.click(trigger(), { detail: 1 });
    await settleFake();
    expect(visible()).toBe(true);
    await fireEvent.click(trigger(), { detail: 1 });
    await settleFake();
    expect(visible()).toBe(false);
    await fireEvent.mouseEnter(wrapper());
    await pass(150);
    expect(visible()).toBe(true);
  });

  it('trigger: an empty array means only the parent opens it', async () => {
    const { log } = await hoverMount({ trigger: [] });
    await fireEvent.mouseEnter(wrapper());
    await fireEvent.click(trigger(), { detail: 1 });
    await pass(500);
    await fireEvent.keyDown(trigger(), { key: 'ArrowDown' });
    await settleFake();
    expect(panel()).toBeNull();
    expect(log).toEqual([]);
    await fireEvent.click(screen.getByTestId('parent-toggle'));
    await settleFake();
    expect(visible()).toBe(true);
    expect(trigger().hasAttribute('aria-haspopup')).toBe(false);
  });
});

describe('Dropdown: click', () => {
  it('a click opens and a second one closes (Angular 6353, Vue 4198)', async () => {
    await mount({ trigger: 'click' });
    await click(trigger());
    expect(visible()).toBe(true);
    await click(trigger());
    expect(visible()).toBe(false);
  });

  it('the pointer leaving a click Dropdown does not close it', async () => {
    await mount({ trigger: 'click' });
    await click(trigger());
    await fireEvent.mouseLeave(wrapper());
    await new Promise((resolve) => setTimeout(resolve, 150));
    await settle();
    expect(visible()).toBe(true);
  });

  it('a press outside closes; a press in the panel does not', async () => {
    await mount({ trigger: 'click' });
    await click(trigger());
    item('a').dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await settle();
    expect(visible()).toBe(true);
    await pressOutside();
    expect(visible()).toBe(false);
  });

  it('a click on an element inside the trigger works too', async () => {
    await mount({ trigger: 'click', kind: 'nested' });
    await click(screen.getByTestId('inner'));
    expect(visible()).toBe(true);
  });
});

describe('Dropdown: context menu (R4, P9)', () => {
  const rightClick = async (target: Element, x: number, y: number) => {
    await fireEvent.pointerDown(target, { button: 2 });
    const passed = await fireEvent.contextMenu(target, { clientX: x, clientY: y, button: 2 });
    await settle();
    return passed;
  };

  beforeEach(() => {
    vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(800);
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(1000);
    // The panel is moved by `transform`, and a browser says where it ended up.
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      const r = this.classList.contains('ads-popup')
        ? panelRect(this as HTMLElement, { left: 0, top: 0 })
        : { left: 0, top: 0, width: 0, height: 0 };
      return { ...r, right: r.left + r.width, bottom: r.top + r.height, x: r.left, y: r.top, toJSON: () => r } as DOMRect;
    });
  });

  it('opens at the pointer and stops the menu of the browser', async () => {
    const { log } = await mount({ trigger: 'contextMenu', kind: 'area' });
    const passed = await rightClick(trigger(), 200, 100);
    expect(passed).toBe(false);
    expect(visible()).toBe(true);
    expect(panel()!.style.transform).toBe('translate(200px, 104px)');
    expect(log).toEqual(['open:trigger']);
  });

  it('focuses the first item', async () => {
    await mount({ trigger: 'contextMenu', kind: 'area' });
    await rightClick(trigger(), 200, 100);
    expect(document.activeElement).toBe(item('a'));
  });

  it('a second right click moves the panel, with one panel on the page and no callback for it', async () => {
    const { log } = await mount({ trigger: 'contextMenu', kind: 'area', menuProps: { 'aria-label': 'Actions', items: [{ key: 'a', label: 'A' }] } });
    await rightClick(trigger(), 200, 100);
    await rightClick(trigger(), 300, 150);
    expect(document.querySelectorAll('.ads-dropdown')).toHaveLength(1);
    expect(panel()!.style.transform).toBe('translate(300px, 154px)');
    expect(log).toEqual(['open:trigger']);
  });

  it('a click in the area closes it; Escape closes it (Angular 7915)', async () => {
    await mount({ trigger: 'contextMenu', kind: 'area' });
    await rightClick(trigger(), 200, 100);
    await click(trigger());
    expect(visible()).toBe(false);
    await rightClick(trigger(), 200, 100);
    await keydown(item('a'), 'Escape');
    expect(visible()).toBe(false);
  });

  it('a click in the area does nothing while it is closed', async () => {
    const { log } = await mount({ trigger: 'contextMenu', kind: 'area' });
    await click(trigger());
    expect(panel()).toBeNull();
    expect(log).toEqual([]);
  });

  it('the pointer leaving a context menu does not close it, also with hover as a second trigger', async () => {
    await mount({ trigger: ['hover', 'contextMenu'], kind: 'area' });
    await rightClick(trigger(), 200, 100);
    await fireEvent.mouseLeave(wrapper());
    await new Promise((resolve) => setTimeout(resolve, 150));
    await settle();
    expect(visible()).toBe(true);
  });

  it('after a context menu a click Dropdown opens at the trigger again', async () => {
    await mount({ trigger: ['click', 'contextMenu'] });
    await rightClick(trigger(), 200, 100);
    await keydown(item('a'), 'Escape');
    await click(trigger());
    expect(panel()!.style.transform).not.toBe('translate(200px, 104px)');
  });

  it('Shift+F10 and the menu key open it at the element', async () => {
    for (const key of [{ key: 'F10', shiftKey: true }, { key: 'ContextMenu' }]) {
      const view = await mount({ trigger: 'contextMenu', kind: 'area' });
      trigger().focus();
      await fireEvent.keyDown(trigger(), key);
      await fireEvent.contextMenu(trigger(), { clientX: 500, clientY: 90 });
      await settle();
      expect(visible()).toBe(true);
      // At the element (jsdom: its corner, 0 by 0, and the gap below it), not at the point of the event; 8 px from the edge
      // of the viewport (EDGE_GAP of the placement).
      expect(panel()!.style.transform).toBe('translate(8px, 4px)');
      expect(document.activeElement).toBe(item('a'));
      view.unmount();
      document.body.innerHTML = '';
    }
  });

  it('a disabled button as the area opens nothing', async () => {
    await mount({ trigger: 'contextMenu', kind: 'disabled' });
    await rightClick(trigger(), 200, 100);
    expect(panel()).toBeNull();
  });

  it('disabled: the menu of the browser is left alone', async () => {
    await mount({ trigger: 'contextMenu', kind: 'area', disabled: true });
    expect(await rightClick(trigger(), 200, 100)).toBe(true);
    expect(panel()).toBeNull();
  });
});

describe('Dropdown: popups opened from the panel', () => {
  it('a press in the popup of a submenu is not outside', async () => {
    await mount({ trigger: 'click', form: 'snippet', menuProps: { triggerSubMenuAction: 'click' } });
    await click(trigger());
    await click(item('more'));
    item('deep').dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await settle();
    expect(visible()).toBe(true);
  });

  it('Escape closes the submenu first, then the panel', async () => {
    await mount({ trigger: 'click', form: 'snippet', menuProps: { triggerSubMenuAction: 'click' } });
    await click(trigger());
    await keydown(item('more'), 'ArrowRight');
    expect(document.activeElement).toBe(item('deep'));
    await keydown(item('deep'), 'Escape');
    expect(visible()).toBe(true);
    expect(document.activeElement).toBe(item('more'));
    await keydown(item('more'), 'Escape');
    expect(visible()).toBe(false);
    expect(document.activeElement).toBe(trigger());
  });

  it('the submenus close with the panel, and the next opening starts closed', async () => {
    await mount({ trigger: 'click', form: 'snippet', menuProps: { triggerSubMenuAction: 'click' } });
    await click(trigger());
    await click(item('more'));
    expect(item('more').getAttribute('aria-expanded')).toBe('true');
    await click(trigger());
    await click(trigger());
    expect(item('more').getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(item('one'));
  });
});
