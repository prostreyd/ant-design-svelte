import { fireEvent, render, screen } from '@testing-library/svelte';
import axe from 'axe-core';
import { createRawSnippet, type Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as library from '../src/lib/index';
import CardHarness from './fixtures/CardHarness.svelte';

const { Card, CardGrid, CardMeta } = library;

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const content = raw('<p data-testid="content">Content</p>');
const find = (selector: string) => document.querySelector(selector) as HTMLElement | null;
const part = (name: string) => find(`.ads-card-${name}`);
const root = () => find('.ads-card')!;
const draw = (component: unknown, props: Record<string, unknown> = {}) =>
  render(component as Component<Record<string, unknown>>, { props });
const card = (props: Record<string, unknown> = {}) => draw(Card, props);
const tabList = [
  { key: 'a', label: 'Article' },
  { key: 'b', label: 'App' },
  { key: 'c', label: 'Closed', disabled: true }
];
const tab = (name: string) => screen.getByRole('tab', { name });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('Card: B2 the header', () => {
  it.each([
    ['nothing', {}],
    ['empty strings', { title: '', extra: '' }],
    ['an empty list of tabs', { tabList: [] }]
  ])('%s: no header', (_, props) => {
    card({ ...props, children: content });
    expect(part('header')).toBeNull();
  });

  it('a title and a corner; 0 is shown', () => {
    card({ title: 0, extra: 'More' });
    expect(part('title')!.textContent!.trim()).toBe('0');
    expect(part('extra')!.textContent!.trim()).toBe('More');
  });

  it('only a corner: no title element', () => {
    card({ extra: 'More' });
    expect(part('header')).not.toBeNull();
    expect(part('title')).toBeNull();
  });

  it('only a title: no corner element', () => {
    card({ title: 'Title' });
    expect(part('extra')).toBeNull();
  });
});

describe('Card: B3 a long title', () => {
  it('a text is cut with an ellipsis, a snippet is not', async () => {
    const view = card({ title: 'Text' });
    expect(part('title')).toHaveClass('ads-card-title-text');
    await view.rerender({ title: raw('<h2>Heading</h2>') });
    expect(part('title')).not.toHaveClass('ads-card-title-text');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Heading');
  });
});

describe('Card: B4 and B5 the picture and the body', () => {
  it('without content there is no body', () => {
    card({ title: 'Title' });
    expect(part('body')).toBeNull();
  });

  it('a picture is cut at the corners it touches', async () => {
    const cover = raw('<img alt="A">');
    const view = card({ cover });
    expect(part('cover')).toHaveClass('ads-card-cover-first', 'ads-card-cover-last');
    await view.rerender({ cover, title: 'Title', children: content });
    expect(part('cover')).not.toHaveClass('ads-card-cover-first');
    expect(part('cover')).not.toHaveClass('ads-card-cover-last');
    await view.rerender({ cover, title: undefined, children: undefined, actions: ['Edit'] });
    expect(part('cover')).toHaveClass('ads-card-cover-first');
    expect(part('cover')).not.toHaveClass('ads-card-cover-last');
  });
});

describe('Card: B6 the actions', () => {
  it('a list: texts, numbers and snippets; empty entries are skipped', () => {
    card({ actions: ['Edit', null, 0, false, undefined, '', raw('<button>Go</button>')] });
    expect(screen.getAllByRole('listitem').map((item) => item.textContent!.trim())).toEqual(['Edit', '0', 'Go']);
  });

  it('a snippet gets the index of its entry, also after a skipped one', () => {
    const action = createRawSnippet<[number]>((index) => ({ render: () => `<button>Action ${index()}</button>` }));
    card({ actions: [action, null, action] });
    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual(['Action 0', 'Action 2']);
  });

  it.each([['an empty list', []], ['only empty entries', [null, false]]])('%s: no row', (_, actions) => {
    card({ actions });
    expect(part('actions')).toBeNull();
  });
});

describe('Card: B7 loading', () => {
  it('a skeleton of 4 lines in place of the content; the rest stays', async () => {
    const props = { title: 'Title', extra: 'More', cover: raw('<img alt="A">'), actions: ['Edit'], children: content };
    const view = card({ ...props, loading: true });
    expect(document.querySelectorAll('.ads-skeleton-line')).toHaveLength(4);
    expect(find('.ads-skeleton-title')).toBeNull();
    expect(find('.ads-skeleton-active')).not.toBeNull();
    expect(screen.queryByTestId('content')).toBeNull();
    expect(part('body')).toHaveAttribute('aria-busy', 'true');
    for (const name of ['title', 'extra', 'cover', 'actions']) expect(part(name)).not.toBeNull();
    await view.rerender({ ...props, loading: false });
    expect(screen.getByTestId('content')).toBeInTheDocument();
    expect(find('.ads-skeleton')).toBeNull();
    expect(part('body')).not.toHaveAttribute('aria-busy');
  });

  it('with no content yet', () => {
    card({ loading: true });
    expect(find('.ads-skeleton')).not.toBeNull();
  });
});

describe('Card: B8 the look', () => {
  it.each([
    ['borderless', { variant: 'borderless' }, 'ads-card-borderless'],
    ['outlined', {}, 'ads-card-outlined'],
    ['hoverable', { hoverable: true }, 'ads-card-hoverable'],
    ['inner', { type: 'inner' }, 'ads-card-inner'],
    ['small', { size: 'small' }, 'ads-card-small']
  ])('%s', (_, props, name) => {
    card(props);
    expect(root()).toHaveClass(name);
  });

  it('a hoverable card is no button', () => {
    card({ hoverable: true, children: content });
    expect(root()).not.toHaveAttribute('role');
    expect(root()).not.toHaveAttribute('tabindex');
  });
});

describe('Card: B9 the tabs', () => {
  it('the first enabled tab is selected; a press selects another one and calls ontabchange', async () => {
    const ontabchange = vi.fn();
    card({ tabList, ontabchange, children: content });
    expect(tab('Article')).toHaveAttribute('aria-selected', 'true');
    await fireEvent.click(tab('App'));
    expect(tab('App')).toHaveAttribute('aria-selected', 'true');
    expect(ontabchange.mock.calls).toEqual([['b']]);
    await fireEvent.click(tab('Closed'));
    expect(ontabchange).toHaveBeenCalledTimes(1);
  });

  it('activeTabKey is bindable, and the page can refuse a change', async () => {
    const view = draw(CardHarness, { tabList, activeTabKey: 'a' });
    await fireEvent.click(tab('App'));
    expect(screen.getByTestId('key')).toHaveTextContent('b');
    await view.rerender({ tabList, activeTabKey: 'a', refuse: true });
    await fireEvent.click(tab('App'));
    expect(tab('Article')).toHaveAttribute('aria-selected', 'true');
  });

  it('large tabs, small ones in a small card, and the size of tabProps', async () => {
    const view = card({ tabList });
    expect(find('.ads-tabs')).toHaveClass('ads-tabs-large');
    await view.rerender({ tabList, size: 'small' });
    expect(find('.ads-tabs')).toHaveClass('ads-tabs-small');
    await view.rerender({ tabList, size: 'small', tabProps: { size: 'medium' } });
    expect(find('.ads-tabs')).not.toHaveClass('ads-tabs-small');
  });

  it('the class, the styles and the handlers of tabProps work beside the ones of the card', async () => {
    const onchange = vi.fn();
    const ontabchange = vi.fn();
    card({ tabList, ontabchange, tabProps: { class: 'own', onchange, styles: { header: { color: 'red' }, root: { opacity: 0.5 } } } });
    expect(find('.ads-tabs')).toHaveClass('own');
    expect(find('.ads-tabs-header')!.style.color).toBe('red');
    expect(find('.ads-tabs')!.style.opacity).toBe('0.5');
    await fireEvent.click(tab('App'));
    expect(onchange).toHaveBeenCalledWith('b');
    expect(ontabchange).toHaveBeenCalledWith('b');
  });

  it('closable tabs: with no tab left the bar stays, for its "+"; without "+" it goes', async () => {
    const onedit = vi.fn();
    const view = card({ tabList: [], tabProps: { type: 'editable-card', onedit }, children: content });
    await fireEvent.click(screen.getByRole('button', { name: 'Add tab' }));
    expect(onedit.mock.calls[0]![1]).toBe('add');
    expect(part('body')).not.toHaveAttribute('role');
    await view.rerender({ tabList: [], tabProps: { type: 'editable-card', hideAdd: true }, children: content });
    expect(part('header')).toBeNull();
    await view.rerender({ tabList: undefined, tabProps: { type: 'editable-card' }, children: content });
    expect(part('header')).toBeNull();
  });

  it('tabBarExtraContent: the one of the card wins over the one of tabProps', async () => {
    const view = card({ tabList, tabProps: { tabBarExtraContent: 'From tabProps' } });
    expect(root()).toHaveTextContent('From tabProps');
    await view.rerender({ tabList, tabBarExtraContent: 'Own', tabProps: { tabBarExtraContent: 'From tabProps' } });
    expect(root()).toHaveTextContent('Own');
    expect(root()).not.toHaveTextContent('From tabProps');
  });

  it('what a card has no place for is not taken from JavaScript either', () => {
    card({
      tabList: [{ key: 'a', label: 'A', children: 'Wrong place' }],
      tabProps: { items: [], activeKey: 'z', tabPlacement: 'start' }
    });
    expect(root()).not.toHaveTextContent('Wrong place');
    expect(tab('A')).toHaveAttribute('aria-selected', 'true');
    expect(find('.ads-tabs')).toHaveClass('ads-tabs-top');
  });
});

describe('Card: A11y, the body is the panel of the selected tab', () => {
  it('the tab and the body name each other, also after a change', async () => {
    card({ title: 'Title', tabList, children: content });
    const panel = screen.getByRole('tabpanel', { name: 'Article' });
    expect(panel).toBe(part('body'));
    expect(panel).toHaveAttribute('tabindex', '0');
    expect(tab('Article')).toHaveAttribute('aria-controls', panel.id);
    await fireEvent.click(tab('App'));
    expect(screen.getByRole('tabpanel', { name: 'App' })).toBe(panel);
    expect(tab('App')).toHaveAttribute('aria-controls', panel.id);
    expect(tab('Article')).not.toHaveAttribute('aria-controls');
  });

  it('no content: the tab controls nothing', () => {
    card({ tabList });
    expect(tab('Article')).not.toHaveAttribute('aria-controls');
  });

  it('a key that no tab has, or no tabs any more: a plain body', async () => {
    const view = card({ tabList, activeTabKey: 'z', children: content });
    expect(part('body')).not.toHaveAttribute('role');
    await view.rerender({ tabList, activeTabKey: 'b', children: content });
    expect(part('body')).toHaveAttribute('role', 'tabpanel');
    await view.rerender({ tabList: undefined, children: content });
    expect(part('body')).not.toHaveAttribute('role');
    expect(part('body')).not.toHaveAttribute('tabindex');
  });

  it('the list of tabs is named by the title, or by tabProps', async () => {
    const view = card({ title: 'Project', tabList });
    expect(screen.getByRole('tablist', { name: 'Project' })).toBeInTheDocument();
    await view.rerender({ title: 'Project', tabList, tabProps: { 'aria-label': 'Parts' } });
    expect(screen.getByRole('tablist', { name: 'Parts' })).toBeInTheDocument();
    await view.rerender({ tabList });
    expect(screen.getByRole('tablist')).not.toHaveAttribute('aria-labelledby');
  });

  it('Tabs written in the corner or in a tab are plain ones', () => {
    draw(CardHarness, { tabList, nested: true });
    expect(tab('Inside')).not.toHaveAttribute('aria-controls');
    expect(tab('Article')).toHaveAttribute('aria-controls', part('body')!.id);
  });

  it.each([
    ['everything', { title: 'Title', extra: 'More', tabList, actions: [raw('<button>Edit</button>')], children: content }],
    ['loading', { title: 'Title', loading: true }]
  ])('axe finds nothing: %s', async (_, props) => {
    const { container } = card(props);
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
});

describe('Card: B10 and B12 the cells', () => {
  const noPadding = 'ads-card-body-cells';

  it('a card with cells has no padding, and gets it back without them', async () => {
    const view = draw(CardHarness, { cells: 2 });
    expect(part('body')).toHaveClass(noPadding);
    await view.rerender({ cells: 1 });
    expect(part('body')).toHaveClass(noPadding);
    await view.rerender({ cells: 0 });
    expect(part('body')).not.toHaveClass(noPadding);
    await view.rerender({ cells: 1, loading: true });
    expect(part('body')).not.toHaveClass(noPadding);
  });

  it('a cell deeper in the content, or in an inner card, leaves the outer card alone', () => {
    draw(CardHarness, { wrapped: true, nested: true });
    expect(part('body')).not.toHaveClass(noPadding);
    expect(screen.getByTestId('inner').querySelector('.ads-card-body')).toHaveClass(noPadding);
  });

  it('hoverable is the default of a cell; a cell outside of a card is a plain box', async () => {
    const view = draw(CardGrid, { children: content, style: 'width: 50%' });
    expect(part('grid')).toHaveClass('ads-card-grid-hoverable');
    expect(part('grid')!.style.width).toBe('50%');
    await view.rerender({ children: content, hoverable: false });
    expect(part('grid')).not.toHaveClass('ads-card-grid-hoverable');
  });

  it('a raised cell takes the corners of the card it touches; another cell and a cell outside a card take none', async () => {
    draw(CardHarness, { cells: 2 });
    const [first, second] = document.querySelectorAll<HTMLElement>('.ads-card-grid');
    // jsdom has no layout: every box is at 0, so the first cell touches all four corners.
    vi.spyOn(second!, 'getBoundingClientRect').mockReturnValue(new DOMRect(10, 10, 10, 10));
    await fireEvent.pointerEnter(first!);
    expect(first!.style.getPropertyValue('--_corners').split(' ')).toHaveLength(4);
    await fireEvent.pointerEnter(second!);
    expect(second!.style.getPropertyValue('--_corners')).toBe('0px 0px 0px 0px');
  });

  it.each([
    ['not hoverable, in a card', true, false],
    ['hoverable, outside a card', false, true]
  ])('%s: no corners', async (_, inCard, hoverable) => {
    if (inCard) draw(Card, { children: createRawSnippet(() => ({ render: () => '<div></div>' })) });
    const view = draw(CardGrid, { hoverable, children: content });
    const cell = view.container.querySelector<HTMLElement>('.ads-card-grid')!;
    await fireEvent.pointerEnter(cell);
    expect(cell.style.getPropertyValue('--_corners')).toBe('');
  });

  it('a cell with no content', () => {
    draw(CardGrid);
    expect(part('grid')).toBeEmptyDOMElement();
  });
});

describe('CardMeta', () => {
  it('avatar, title and description', () => {
    draw(CardMeta, { avatar: raw('<i>A</i>'), title: 'Title', description: 0 });
    expect(part('meta-avatar')!.textContent).toBe('A');
    expect(part('meta-title')).toHaveClass('ads-card-meta-title-text');
    expect(part('meta-description')!.textContent!.trim()).toBe('0');
  });

  it.each([
    ['only a title', { title: raw('<h3>T</h3>') }, ['meta-section', 'meta-title']],
    ['only a description', { description: 'D' }, ['meta-section', 'meta-description']],
    ['only an avatar', { avatar: raw('<i>A</i>'), title: '' }, ['meta-avatar']]
  ])('%s: no empty parts', (_, props, parts) => {
    draw(CardMeta, props);
    const drawn = ['meta-avatar', 'meta-section', 'meta-title', 'meta-description'].filter((name) => part(name));
    expect(drawn.sort()).toEqual([...parts].sort());
    expect(part('meta-title-text')).toBeNull();
  });
});

describe('Card: B13 wrong values', () => {
  const wrong = [
    ['size', 'large', 'ads-card-small'],
    ['variant', 'filled', 'ads-card-borderless'],
    ['type', 'outer', 'ads-card-inner']
  ] as const;

  it.each(wrong)('%s="%s" throws', (name, value) => {
    expect(() => card({ [name]: value })).toThrow(RangeError);
  });

  it.each(wrong)('%s="%s" is the default in production', (name, value, other) => {
    vi.stubEnv('NODE_ENV', 'production');
    card({ [name]: value });
    expect(root()).not.toHaveClass(other);
  });

  it.each(['middle', 'default'])('size="%s" is another name of medium', (size) => {
    card({ size });
    expect(root()).not.toHaveClass('ads-card-small');
  });
});

describe('Card: the parts', () => {
  it('classNames and styles stand on their elements', () => {
    const names = ['root', 'header', 'title', 'extra', 'cover', 'body', 'actions'];
    card({
      title: 'Title',
      extra: 'More',
      cover: raw('<img alt="A">'),
      actions: ['Edit'],
      children: content,
      classNames: Object.fromEntries(names.map((name) => [name, `my-${name}`])),
      styles: Object.fromEntries(names.map((name) => [name, { '--mine': name }]))
    });
    for (const name of names) {
      const element = find(`.my-${name}`)!;
      expect(element).toHaveClass(name === 'root' ? 'ads-card' : `ads-card-${name}`);
      expect(element.style.getPropertyValue('--mine')).toBe(name);
    }
  });

  it('the parts of CardMeta', () => {
    const names = ['root', 'avatar', 'section', 'title', 'description'];
    draw(CardMeta, {
      avatar: raw('<i>A</i>'),
      title: 'T',
      description: 'D',
      classNames: Object.fromEntries(names.map((name) => [name, `my-${name}`]))
    });
    for (const name of names) expect(find(`.my-${name}`)).toHaveClass(name === 'root' ? 'ads-card-meta' : `ads-card-meta-${name}`);
  });
});
