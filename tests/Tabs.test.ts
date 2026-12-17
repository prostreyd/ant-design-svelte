// Tabs (specs/tabs.md). jsdom has no layout: what is measured is held by e2e/tabs.spec.ts, and the tests of the "…" button
// give the elements their sizes.
import { render, screen, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TabPane, Tabs, type TabItem, type TabsProps } from '../src/lib/index';
import TabsHarness from './fixtures/TabsHarness.svelte';

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const make = (count: number, each: (index: number) => Partial<TabItem> = () => ({})): TabItem[] =>
  Array.from({ length: count }, (_, index) => ({ key: `${index + 1}`, label: `Tab ${index + 1}`, children: `Content ${index + 1}`, ...each(index) }));
const draw = (props: TabsProps = {}) => render(Tabs, { props: { items: make(3), ...props } });
const tab = (name: string) => screen.getByRole('tab', { name });
const selected = () => screen.queryAllByRole('tab', { selected: true }).map((each) => each.textContent?.trim());
const panels = () => [...document.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
const shownPanel = () => panels().filter((panel) => !panel.hidden).map((panel) => panel.textContent?.trim());
const find = (selector: string) => document.querySelector<HTMLElement>(selector);
const settled = async () => {
  await tick();
  await tick();
};
let user: ReturnType<typeof userEvent.setup>;

beforeEach(() => {
  user = userEvent.setup();
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('Tabs: B1 the selected tab', () => {
  it('without activeKey: the first enabled tab', () => {
    draw({ items: make(3, (index) => ({ disabled: index === 0 })) });
    expect(selected()).toEqual(['Tab 2']);
    expect(shownPanel()).toEqual(['Content 2']);
  });

  it('activeKey names the tab, and a change of it selects another', async () => {
    const onchange = vi.fn();
    const view = draw({ activeKey: '2', onchange });
    expect(selected()).toEqual(['Tab 2']);
    await view.rerender({ activeKey: '3' });
    expect(selected()).toEqual(['Tab 3']);
    expect(onchange).not.toHaveBeenCalled();
  });

  it('a key that no tab has: nothing is selected, and the keyboard still gets in', async () => {
    draw({ activeKey: 'none' });
    expect(selected()).toEqual([]);
    expect(shownPanel()).toEqual([]);
    await user.tab();
    expect(tab('Tab 1')).toHaveFocus();
  });

  it('a tab that comes before it does not take the selection', async () => {
    const view = draw();
    await view.rerender({ items: [{ key: 'new', label: 'New' }, ...make(3)] });
    expect(selected()).toEqual(['Tab 1']);
  });

  it('no tabs; tabs that come later', async () => {
    const view = draw({ items: [] });
    expect(screen.queryAllByRole('tab')).toHaveLength(0);
    await view.rerender({ items: make(2) });
    expect(selected()).toEqual(['Tab 1']);
  });
});

describe('Tabs: B2, B3 a press', () => {
  it('ontabclick always, onchange only for another tab', async () => {
    const onchange = vi.fn();
    const ontabclick = vi.fn();
    draw({ onchange, ontabclick });
    await user.click(tab('Tab 1'));
    expect(ontabclick).toHaveBeenCalledWith('1', expect.any(MouseEvent));
    expect(onchange).not.toHaveBeenCalled();
    await user.click(tab('Tab 2'));
    expect(ontabclick).toHaveBeenLastCalledWith('2', expect.any(MouseEvent));
    expect(onchange.mock.calls).toEqual([['2']]);
    expect(shownPanel()).toEqual(['Content 2']);
  });

  it('a disabled tab does nothing', async () => {
    const onchange = vi.fn();
    const ontabclick = vi.fn();
    draw({ onchange, ontabclick, items: make(2, (index) => ({ disabled: index === 1 })) });
    await user.click(tab('Tab 2'));
    expect(tab('Tab 2')).toHaveAttribute('aria-disabled', 'true');
    expect(selected()).toEqual(['Tab 1']);
    expect(onchange).not.toHaveBeenCalled();
    expect(ontabclick).not.toHaveBeenCalled();
  });

  it('the page can refuse a change with a function binding', async () => {
    const view = render(TabsHarness, { props: { activeKey: 'a', refuse: true } });
    await user.click(tab('Tab b'));
    expect(selected()).toEqual(['Tab a']);
    await view.rerender({ refuse: false });
    await user.click(tab('Tab b'));
    expect(selected()).toEqual(['Tab b']);
    expect(screen.getByTestId('key')).toHaveTextContent('b');
  });
});

describe('Tabs: B4 the selected tab is taken away', () => {
  it.each([
    ['the next one', ['1', '3', '4'], '2', 'Tab 3'],
    ['the one before when it was the last', ['1', '2', '3'], '4', 'Tab 3'],
    ['past a disabled one', ['1', '5'], '2', 'Tab 1']
  ])('%s', async (_, left, activeKey, expected) => {
    const onchange = vi.fn();
    const all = make(5, (index) => ({ disabled: index === 4 })).slice(0, left.includes('5') ? 5 : 4);
    const view = draw({ items: all, activeKey, onchange });
    await view.rerender({ items: all.filter((item) => left.includes(item.key)) });
    expect(selected()).toEqual([expected]);
    expect(onchange).not.toHaveBeenCalled();
  });

  it('also when the page names no tab, and activeKey is written when it does', async () => {
    const view = draw();
    await view.rerender({ items: make(3).slice(1) });
    expect(selected()).toEqual(['Tab 2']);
    view.unmount();
    const bound = render(TabsHarness, { props: { activeKey: 'b' } });
    await bound.rerender({ panes: [{ key: 'a' }, { key: 'c' }] });
    expect(screen.getByTestId('key')).toHaveTextContent('c');
  });

  it('the last tab goes: nothing is left', async () => {
    const view = draw({ activeKey: '1', items: make(1) });
    await view.rerender({ items: [] });
    expect(panels()).toHaveLength(0);
  });
});

describe('Tabs: B5, B6 the panels', () => {
  it('a panel is mounted at its first showing and keeps its state', async () => {
    render(TabsHarness);
    expect(panels()).toHaveLength(1);
    await user.type(screen.getByLabelText('Field a'), 'kept');
    await user.click(tab('Tab b'));
    expect(panels().map((panel) => panel.hidden)).toEqual([true, false]);
    await user.click(tab('Tab a'));
    expect(screen.getByLabelText('Field a')).toHaveValue('kept');
  });

  it('destroyOnHidden removes it; the tab decides over the Tabs', async () => {
    draw({ destroyOnHidden: true, items: make(3, (index) => (index === 1 ? { destroyOnHidden: false } : {})) });
    await user.click(tab('Tab 2'));
    expect(panels().map((panel) => panel.textContent?.trim())).toEqual(['Content 2']);
    await user.click(tab('Tab 3'));
    expect(panels().map((panel) => panel.textContent?.trim())).toEqual(['Content 2', 'Content 3']);
  });

  it('forceRender mounts it at once, and wins over destroyOnHidden', async () => {
    draw({ destroyOnHidden: true, items: make(3, (index) => ({ forceRender: index === 2 })) });
    expect(panels().map((panel) => panel.hidden)).toEqual([false, true]);
    await user.click(tab('Tab 3'));
    await user.click(tab('Tab 1'));
    expect(panels()).toHaveLength(2);
  });

  it('a tab that was closed and comes back starts again', async () => {
    const view = draw({ activeKey: '2' });
    await view.rerender({ activeKey: '1' });
    expect(panels()).toHaveLength(2);
    await view.rerender({ items: make(1) });
    await view.rerender({ items: make(3) });
    expect(panels()).toHaveLength(1);
  });

  it('a tab without content has no panel and controls nothing', () => {
    draw({ items: make(2, () => ({ children: undefined })) });
    expect(panels()).toHaveLength(0);
    expect(find('.ads-tabs-body')).toBeNull();
    expect(tab('Tab 1')).not.toHaveAttribute('aria-controls');
  });
});

describe('Tabs: the keyboard', () => {
  const press = async (key: string) => {
    await user.keyboard(`{${key}}`);
    return document.activeElement?.textContent?.trim();
  };

  it('one Tab stop; arrows go in a circle past a disabled tab, Home and End; only Enter and Space select', async () => {
    const onchange = vi.fn();
    const ontabclick = vi.fn();
    draw({ items: make(4, (index) => ({ disabled: index === 1 })), onchange, ontabclick });
    await user.tab();
    expect(tab('Tab 1')).toHaveFocus();
    expect(await press('ArrowRight')).toBe('Tab 3');
    expect(await press('ArrowRight')).toBe('Tab 4');
    expect(await press('ArrowRight')).toBe('Tab 1');
    expect(await press('ArrowLeft')).toBe('Tab 4');
    expect(await press('Home')).toBe('Tab 1');
    expect(await press('End')).toBe('Tab 4');
    expect(await press('ArrowDown')).toBe('Tab 4');
    expect(selected()).toEqual(['Tab 1']);
    expect(onchange).not.toHaveBeenCalled();
    await press('Enter');
    expect(selected()).toEqual(['Tab 4']);
    expect(ontabclick).toHaveBeenCalledWith('4', expect.any(KeyboardEvent));
    await press('Home');
    await user.keyboard(' ');
    expect(onchange.mock.calls).toEqual([['4'], ['1']]);
    await user.tab();
    expect(panels()[0]).toHaveFocus();
  });

  it('the way back in is the selected tab', async () => {
    draw({ activeKey: '2' });
    await user.tab();
    await press('End');
    await user.tab();
    await user.tab({ shift: true });
    expect(tab('Tab 2')).toHaveFocus();
  });

  it('a column has the vertical arrows', async () => {
    draw({ tabPlacement: 'start' });
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
    await user.tab();
    expect(await press('ArrowRight')).toBe('Tab 1');
    expect(await press('ArrowDown')).toBe('Tab 2');
    expect(await press('ArrowUp')).toBe('Tab 1');
  });

  it('right-to-left mirrors the arrows', async () => {
    document.body.style.direction = 'rtl';
    draw();
    for (const element of document.querySelectorAll<HTMLElement>('.ads-tabs, .ads-tabs *')) element.style.direction = 'rtl';
    await user.tab();
    expect(await press('ArrowLeft')).toBe('Tab 2');
    expect(await press('ArrowRight')).toBe('Tab 1');
    document.body.style.direction = '';
  });

  it('shortcuts of the browser and the keys of a control in a label are left alone', async () => {
    draw({ items: [{ key: 'a', label: raw('<span><input aria-label="Rename" /></span>') }, { key: 'b', label: 'B' }] });
    await user.tab();
    const own = document.activeElement;
    await user.keyboard('{Alt>}{ArrowRight}{/Alt}');
    expect(own).toHaveFocus();
    const field = screen.getByLabelText('Rename');
    field.focus();
    await user.keyboard('a {ArrowLeft}');
    expect(field).toHaveFocus();
    expect(field).toHaveValue('a ');
  });
});

describe('Tabs: B12 editable-card', () => {
  const editable = (props: TabsProps = {}) => draw({ type: 'editable-card', ...props });
  const close = (name: string) => screen.getByRole('button', { name: `Close ${name}` });

  it('a cross asks to close its tab and does not select it', async () => {
    const onedit = vi.fn();
    const onchange = vi.fn();
    editable({ onedit, onchange });
    await user.click(close('Tab 2'));
    expect(onedit.mock.calls).toEqual([['2', 'remove']]);
    expect(selected()).toEqual(['Tab 1']);
    expect(onchange).not.toHaveBeenCalled();
  });

  it('the right button of the mouse closes nothing', async () => {
    const onedit = vi.fn();
    editable({ onedit });
    await user.pointer({ keys: '[MouseRight]', target: tab('Tab 3') });
    expect(onedit).not.toHaveBeenCalled();
  });

  it('so do the middle button, Delete and Backspace', async () => {
    const onedit = vi.fn();
    editable({ onedit });
    await user.pointer({ keys: '[MouseMiddle]', target: tab('Tab 3') });
    await user.tab();
    await user.keyboard('{Delete}{Backspace}');
    expect(onedit.mock.calls).toEqual([['3', 'remove'], ['1', 'remove'], ['1', 'remove']]);
  });

  it('closable, closeIcon null and false, and a disabled tab have no cross', async () => {
    const onedit = vi.fn();
    editable({ onedit, items: make(5, (index) => [{ closable: false }, { closeIcon: null }, { closeIcon: false as const }, { disabled: true }, {}][index]!) });
    expect(document.querySelectorAll('.ads-tabs-remove')).toHaveLength(1);
    await user.tab();
    await user.keyboard('{Delete}');
    await user.pointer({ keys: '[MouseMiddle]', target: tab('Tab 2') });
    expect(onedit).not.toHaveBeenCalled();
  });

  it('line and card have neither crosses nor the add button', async () => {
    const onedit = vi.fn();
    for (const type of ['line', 'card'] as const) {
      const view = draw({ type, onedit });
      await user.pointer({ keys: '[MouseMiddle]', target: tab('Tab 1') });
      expect(document.querySelectorAll('.ads-tabs-remove, .ads-tabs-add')).toHaveLength(0);
      view.unmount();
    }
    expect(onedit).not.toHaveBeenCalled();
  });

  it('the add button gives its event; hideAdd takes it away', async () => {
    const onedit = vi.fn();
    const view = editable({ onedit });
    await user.click(screen.getByRole('button', { name: 'Add tab' }));
    expect(onedit).toHaveBeenCalledWith(expect.any(MouseEvent), 'add');
    await view.rerender({ hideAdd: true });
    expect(screen.queryByRole('button', { name: 'Add tab' })).toBeNull();
  });

  it('the icons', () => {
    editable({ addIcon: 'plus!', removeIcon: 'x!', items: make(2, (index) => (index ? { closeIcon: 'own!' } : {})) });
    expect(find('.ads-tabs-add')).toHaveTextContent('plus!');
    expect([...document.querySelectorAll('.ads-tabs-remove')].map((each) => each.textContent?.trim())).toEqual(['x!', 'own!']);
  });

  it('after the closing the focus goes to the neighbor, and past the last one to the add button', async () => {
    render(TabsHarness, { props: { type: 'editable-card', closing: true } });
    await user.tab();
    await user.keyboard('{ArrowRight}{Delete}');
    await settled();
    expect(tab('Tab c')).toHaveFocus();
    await user.keyboard('{Delete}');
    await settled();
    expect(tab('Tab a')).toHaveFocus();
    await user.tab();
    expect(close('Tab a')).toHaveFocus();
    await user.keyboard('{Enter}');
    await settled();
    expect(screen.getByRole('button', { name: 'Add tab' })).toHaveFocus();
  });

  it('the page that put the focus somewhere else keeps it there', async () => {
    const view = editable({ tabBarExtraContent: raw('<button>Elsewhere</button>') });
    await user.tab();
    const closing = view.rerender({ items: make(3).slice(1) });
    screen.getByRole('button', { name: 'Elsewhere' }).focus();
    await closing;
    await settled();
    expect(screen.getByRole('button', { name: 'Elsewhere' })).toHaveFocus();
  });

  it('a closing elsewhere does not take the focus', async () => {
    const view = editable();
    await view.rerender({ items: make(2) });
    expect(document.body).toHaveFocus();
  });

  it('only the cross of the Tab stop is on the way of Tab', async () => {
    editable({ activeKey: '2' });
    expect(close('Tab 2')).toHaveAttribute('tabindex', '0');
    expect(close('Tab 1')).toHaveAttribute('tabindex', '-1');
  });
});

describe('Tabs: the parts and the looks', () => {
  it('labels, numbers, icons and snippets', () => {
    draw({ items: [{ key: 'a', label: 0, icon: raw('<i class="own-icon"></i>') }, { key: 'b', label: raw('<b>Bold</b>') }] });
    expect(tab('0').querySelector('[aria-hidden="true"] .own-icon')).not.toBeNull();
    expect(tab('Bold')).toBeInTheDocument();
  });

  it('size aliases, types, placements', async () => {
    const view = draw({ size: 'middle' });
    expect(find('.ads-tabs')).toHaveClass('ads-tabs-medium', 'ads-tabs-line', 'ads-tabs-top');
    await view.rerender({ size: 'default' });
    expect(find('.ads-tabs')).toHaveClass('ads-tabs-medium');
    await view.rerender({ size: 'large', type: 'card', tabPlacement: 'end', centered: true });
    expect(find('.ads-tabs')).toHaveClass('ads-tabs-large', 'ads-tabs-card', 'ads-tabs-end', 'ads-tabs-vertical');
    expect(find('.ads-tabs-track')).toHaveClass('ads-tabs-track-centered');
    expect(find('.ads-tabs-indicator')).toBeNull();
  });

  it('tabBarStyle: a string or an object, over styles.header', async () => {
    const view = draw({ tabBarStyle: 'padding-top: 11px', styles: { header: { 'padding-top': '22px' } } });
    expect(find('.ads-tabs-header')!.style.paddingTop).toBe('11px');
    await view.rerender({ tabBarStyle: { 'padding-top': '33px' } });
    expect(find('.ads-tabs-header')!.style.paddingTop).toBe('33px');
  });

  it('tabBarGutter', () => {
    draw({ tabBarGutter: 0 });
    expect(find('.ads-tabs-header')!.style.getPropertyValue('--_gutter')).toBe('0px');
  });

  it('extra content: alone at the end, or at both ends; never in the tablist', async () => {
    const view = draw({ tabBarExtraContent: 'More' });
    expect(find('.ads-tabs-extra-end')).toHaveTextContent('More');
    expect(find('.ads-tabs-extra-start')).toBeNull();
    await view.rerender({ tabBarExtraContent: { left: raw('<button>L</button>'), right: 'R' } });
    expect(find('.ads-tabs-extra-start')).toHaveTextContent('L');
    expect(within(screen.getByRole('tablist')).queryByRole('button')).toBeNull();
  });

  it('the strip is in the selected tab, with its size and place', async () => {
    const view = draw({ indicator: { size: 20, align: 'start' } });
    const strip = () => find('.ads-tabs-indicator')!;
    expect(tab('Tab 1')).toContainElement(strip());
    expect(strip().style.width).toBe('20px');
    expect(strip()).toHaveClass('ads-tabs-indicator-start');
    await view.rerender({ tabPlacement: 'start' });
    expect(strip().style.height).toBe('20px');
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(80);
    await view.rerender({ tabPlacement: 'top', indicator: { size: (origin: number) => origin - 30 } });
    await settled();
    expect(strip().style.width).toBe('50px');
    expect(strip()).toHaveClass('ads-tabs-indicator-center');
  });

  it('animated: the panel fades only when asked, and never at the first paint', async () => {
    const view = draw({ animated: true });
    expect(find('.ads-tabs-content-fades')).toBeNull();
    await user.click(tab('Tab 2'));
    expect(find('.ads-tabs-content-fades')).not.toBeNull();
    await view.rerender({ animated: { inkBar: true } });
    expect(find('.ads-tabs-content-fades')).toBeNull();
    await view.rerender({ animated: { tabPane: true } });
    expect(find('.ads-tabs-content-fades')).not.toBeNull();
    await view.rerender({ animated: undefined });
    expect(find('.ads-tabs-content-fades')).toBeNull();
  });

  it('null for an object prop is the default (found in the check in three views)', () => {
    draw({ animated: null, indicator: null, more: null, locale: null, tabBarExtraContent: null } as never);
    expect(selected()).toEqual(['Tab 1']);
  });

  it('renderTabBar draws around the bar', () => {
    const seen = vi.fn();
    draw({
      renderTabBar: createRawSnippet((info) => {
        seen(Object.keys(info()));
        return { render: () => '<div class="around"></div>' };
      })
    });
    expect(seen).toHaveBeenCalledWith(['tabBar']);
    expect(find('.around')).not.toBeNull();
    expect(screen.queryByRole('tablist')).toBeNull();
  });

  it('the class and the style of an item are those of its panel', () => {
    draw({ items: make(1, () => ({ class: 'mine', style: 'color: red' })) });
    expect(panels()[0]).toHaveClass('mine');
    expect(panels()[0]!.style.color).toBe('red');
  });
});

describe('Tabs: B14 wrong values', () => {
  it.each([
    ['type', { type: 'x' }],
    ['size', { size: 'x' }],
    ['tabPlacement', { tabPlacement: 'left' }],
    ['indicator.align', { indicator: { align: 'x' } }],
    ['more.trigger', { more: { trigger: 'x' } }]
  ])('%s throws, and in production the default is used', (name, props) => {
    expect(() => draw(props as TabsProps)).toThrow(name);
    vi.stubEnv('NODE_ENV', 'production');
    draw(props as TabsProps);
    expect(find('.ads-tabs')).toHaveClass('ads-tabs-line', 'ads-tabs-medium', 'ads-tabs-top');
  });

  it('two tabs with one key throw; in production the first one is drawn', () => {
    const items = [{ key: 'a', label: 'One' }, { key: 'a', label: 'Two' }];
    expect(() => draw({ items })).toThrow('two tabs have the key "a"');
    vi.stubEnv('NODE_ENV', 'production');
    draw({ items });
    expect(screen.getAllByRole('tab').map((each) => each.textContent?.trim())).toEqual(['One']);
  });

  it('a TabPane outside of Tabs throws, and draws nothing in production', () => {
    expect(() => render(TabPane, { props: { key: 'a' } })).toThrow('inside Tabs');
    vi.stubEnv('NODE_ENV', 'production');
    expect(() => render(TabPane, { props: { key: 'a' } })).not.toThrow();
  });
});

describe('Tabs: TabPane', () => {
  it('is drawn in the order of the markup, also after an insertion, and follows its props', async () => {
    const view = render(TabsHarness);
    await view.rerender({ panes: [{ key: 'a' }, { key: 'x', label: 'New' }, { key: 'b', disabled: true }] });
    await vi.waitFor(() => expect(screen.getAllByRole('tab').map((each) => each.textContent?.trim())).toEqual(['Tab a', 'New', 'Tab b']));
    expect(tab('Tab b')).toHaveAttribute('aria-disabled', 'true');
  });

  it('is ignored with a warning beside items', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const view = render(TabsHarness, { props: { items: make(1) } });
    expect(screen.getAllByRole('tab')).toHaveLength(1);
    expect(warn.mock.calls).toEqual([['Tabs: `items` and `TabPane` markup are both given; the markup is ignored.']]);
    view.unmount();
    warn.mockClear();
    vi.stubEnv('NODE_ENV', 'production');
    render(TabsHarness, { props: { items: make(1) } }).unmount();
    vi.unstubAllEnvs();
    draw();
    render(TabsHarness);
    await settled();
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('Tabs: accessibility', () => {
  it('names: the tablist takes aria-label, a panel the name of its tab, the buttons the locale', () => {
    draw({ type: 'editable-card', 'aria-label': 'Files', locale: { add: 'Neu', remove: 'Schließen' } });
    expect(screen.getByRole('tablist', { name: 'Files' })).toBeInTheDocument();
    expect(screen.getByRole('tabpanel', { name: 'Tab 1' })).toHaveAttribute('tabindex', '0');
    expect(tab('Tab 1')).toHaveAttribute('aria-controls', panels()[0]!.id);
    expect(tab('Tab 2')).not.toHaveAttribute('aria-controls');
    expect(screen.getByRole('button', { name: 'Neu' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Schließen Tab 1' })).toBeInTheDocument();
  });

  it.each([
    ['line', { tabBarExtraContent: raw('<button>Extra</button>') }],
    ['card in a column', { type: 'card', tabPlacement: 'start' }],
    ['editable', { type: 'editable-card', items: make(3, (index) => ({ disabled: index === 1 })) }]
  ])('axe: %s', async (_, props) => {
    const { container } = draw({ 'aria-label': 'Files', ...(props as TabsProps) });
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
    expect(result.violations.map((violation) => violation.id)).toEqual([]);
  });
});

describe('Tabs: B11 the list of the hidden tabs', () => {
  // Each tab is 100 wide in a bar that shows `room` pixels, scrolled by `scrolled`.
  let scrolled = 0;
  const room = 250;
  beforeEach(() => {
    scrolled = 0;
    const sheet = document.head.appendChild(document.createElement('style'));
    sheet.id = 'sizes';
    sheet.textContent =
      '.ads-tabs-tab { width: 100px !important } .ads-tabs-more { width: 50px !important } .ads-tabs-tab, .ads-tabs-more { box-sizing: border-box !important; margin: 0 !important }';
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockImplementation(function (this: Element) {
      return this.classList.contains('ads-tabs-track') ? room + 50 : 0;
    });
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      if (this.classList.contains('ads-tabs-scroller')) return new DOMRect(0, 0, room + 8, 46);
      if (this.classList.contains('ads-tabs-tab')) {
        const at = [...this.parentElement!.children].indexOf(this);
        return new DOMRect(4 + at * 100 - scrolled, 0, 100, 46);
      }
      return new DOMRect(0, 0, 0, 0);
    });
  });

  afterEach(() => document.getElementById('sizes')!.remove());

  const button = () => screen.getByRole('button', { name: 'More tabs' });
  const names = () => screen.queryAllByRole('menuitem').map((each) => each.textContent?.trim());

  it('is there only while the tabs do not fit', async () => {
    const view = draw({ items: make(3) });
    expect(find('.ads-tabs-more')).toHaveClass('ads-tabs-more-unused');
    await view.rerender({ items: make(5) });
    expect(find('.ads-tabs-more')).not.toHaveClass('ads-tabs-more-unused');
  });

  it('has the tabs that are not fully visible, and a choice selects one and focuses its tab', async () => {
    const onchange = vi.fn();
    const ontabclick = vi.fn();
    draw({ items: make(5, (index) => ({ disabled: index === 3 })), onchange, ontabclick });
    button().focus();
    expect(button()).toHaveAttribute('aria-expanded', 'false');
    await user.keyboard('{Enter}');
    await settled();
    expect(button()).toHaveAttribute('aria-expanded', 'true');
    expect(button()).toHaveAttribute('aria-controls', screen.getByRole('menu').id);
    expect(names()).toEqual(['Tab 3', 'Tab 4', 'Tab 5']);
    expect(screen.getByRole('menuitem', { name: 'Tab 3' })).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Tab 5' })).toHaveFocus();
    await user.keyboard('{ArrowDown}{ArrowUp}{Home}{End}');
    expect(screen.getByRole('menuitem', { name: 'Tab 5' })).toHaveFocus();
    await user.click(screen.getByRole('menuitem', { name: 'Tab 4' }));
    expect(onchange).not.toHaveBeenCalled();
    screen.getByRole('menuitem', { name: 'Tab 5' }).focus();
    await user.keyboard('{Enter}');
    await settled();
    expect(onchange.mock.calls).toEqual([['5']]);
    expect(ontabclick).toHaveBeenCalledWith('5', expect.any(KeyboardEvent));
    expect(tab('Tab 5')).toHaveFocus();
    expect(button()).toHaveAttribute('aria-expanded', 'false');
  });

  it('at both ends when the bar is scrolled, and follows it while open', async () => {
    draw({ items: make(5) });
    scrolled = 120;
    button().focus();
    await user.keyboard('{ArrowUp}');
    await settled();
    expect(names()).toEqual(['Tab 1', 'Tab 2', 'Tab 4', 'Tab 5']);
    expect(screen.getByRole('menuitem', { name: 'Tab 5' })).toHaveFocus();
    scrolled = 250;
    find('.ads-tabs-scroller')!.dispatchEvent(new Event('scroll'));
    await settled();
    expect(names()).toEqual(['Tab 1', 'Tab 2', 'Tab 3']);
  });

  it('Escape closes it and gives the focus back; Tab leaves it', async () => {
    draw({ items: make(5) });
    button().focus();
    await user.keyboard('{ArrowDown}');
    await settled();
    await user.keyboard('{Escape}');
    expect(button()).toHaveFocus();
    expect(button()).toHaveAttribute('aria-expanded', 'false');
    await user.keyboard('{ArrowDown}');
    await settled();
    await user.tab();
    expect(button()).toHaveAttribute('aria-expanded', 'false');
    expect(panels()[0]).toHaveFocus();
  });

  it('opens on hover; with the trigger click only on a press, and a second press closes it', async () => {
    const view = draw({ items: make(5) });
    await user.hover(button());
    await vi.waitFor(() => expect(button()).toHaveAttribute('aria-expanded', 'true'));
    expect(document.body).toHaveFocus();
    view.unmount();
    draw({ items: make(5), more: { trigger: 'click', icon: 'all' } });
    expect(button()).toHaveTextContent('all');
    await user.hover(button());
    await new Promise((resolve) => setTimeout(resolve, 250));
    expect(button()).toHaveAttribute('aria-expanded', 'false');
    await user.click(button());
    expect(button()).toHaveAttribute('aria-expanded', 'true');
    await user.click(button());
    expect(button()).toHaveAttribute('aria-expanded', 'false');
  });

  it('a tab can be closed from it with its cross and with Delete', async () => {
    const onedit = vi.fn();
    const view = draw({ type: 'editable-card', hideAdd: true, items: make(5), onedit });
    button().focus();
    await user.keyboard('{ArrowDown}');
    await settled();
    await user.keyboard('{Delete}');
    await user.click(find('.ads-tabs-menu-remove')!);
    expect(onedit.mock.calls).toEqual([['3', 'remove'], ['3', 'remove']]);
    expect(selected()).toEqual(['Tab 1']);
    // The bar has room again: the list goes, and the focus is in the bar.
    await view.rerender({ items: make(5).slice(0, 2) });
    await settled();
    expect(find('.ads-tabs-more')).toHaveAttribute('aria-expanded', 'false');
    expect(tab('Tab 1')).toHaveFocus();
  });

  it('shows the icons of the tabs; a shortcut and a key it does not know are left alone', async () => {
    draw({ items: make(5, (index) => ({ icon: index === 2 ? raw('<i class="own-icon"></i>') : undefined })) });
    button().focus();
    await user.keyboard('{ArrowDown}');
    await settled();
    const first = screen.getByRole('menuitem', { name: 'Tab 3' });
    expect(first.querySelector('[aria-hidden="true"] .own-icon')).not.toBeNull();
    await user.keyboard('{Control>}{ArrowDown}{/Control}x{Delete}');
    expect(first).toHaveFocus();
    expect(selected()).toEqual(['Tab 1']);
  });

  it('Shift+Tab leaves it to what is before the button', async () => {
    draw({ items: make(5) });
    button().focus();
    await user.keyboard('{ArrowDown}');
    await settled();
    await user.tab({ shift: true });
    expect(button()).toHaveAttribute('aria-expanded', 'false');
    expect(tab('Tab 1')).toHaveFocus();
  });

  it('only disabled tabs are hidden: the list opens, and there is nothing to focus in it', async () => {
    draw({ items: make(5, (index) => ({ disabled: index > 1 })) });
    button().focus();
    await user.keyboard('{Enter}');
    await settled();
    expect(names()).toEqual(['Tab 3', 'Tab 4', 'Tab 5']);
    expect(button()).toHaveFocus();
  });

  it('Tab goes through what popupRender drew before it leaves', async () => {
    draw({ items: make(5), more: { popupRender: raw('<div><input aria-label="Search" /><button type="button">All</button></div>') } });
    button().focus();
    await user.keyboard('{Enter}');
    await settled();
    await user.tab();
    expect(screen.getByRole('button', { name: 'All' })).toHaveFocus();
    expect(button()).toHaveAttribute('aria-expanded', 'true');
    await user.tab();
    expect(button()).toHaveAttribute('aria-expanded', 'false');
  });

  it('more.popupRender gets the menu, the hidden tabs and a way to close', async () => {
    let info: { restTabs: TabItem[]; close: () => void; menu: unknown } | undefined;
    draw({
      items: make(5),
      more: {
        popupRender: createRawSnippet((read) => {
          info = read() as never;
          return { render: () => '<div><input aria-label="Search" /></div>' };
        })
      }
    });
    expect(button()).toHaveAttribute('aria-haspopup', 'dialog');
    button().focus();
    await user.keyboard('{Enter}');
    await settled();
    expect(screen.getByLabelText('Search')).toHaveFocus();
    expect(info!.restTabs.map((item) => item.key)).toEqual(['3', '4', '5']);
    expect(info!.menu).toBeTypeOf('function');
    info!.close();
    await settled();
    expect(button()).toHaveAttribute('aria-expanded', 'false');
  });

  it('axe: an open list', async () => {
    draw({ 'aria-label': 'Files', type: 'editable-card', items: make(5) });
    button().focus();
    await user.keyboard('{Enter}');
    await settled();
    const result = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
    expect(result.violations.map((violation) => violation.id)).toEqual([]);
  });
});
