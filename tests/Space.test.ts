// Space and SpaceItem (specs/space.md, SP1 to SP9). The geometry is in e2e/space.spec.ts.
import { render, screen } from '@testing-library/svelte';
import axe from 'axe-core';
import { createRawSnippet } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Space from '../src/lib/Space/Space.svelte';
import SpaceItem from '../src/lib/Space/SpaceItem.svelte';
import SpaceHarness from './fixtures/SpaceHarness.svelte';

const two = createRawSnippet(() => ({ render: () => '<div><i>one</i><i>two</i></div>', setup: () => {} }));
const root = (container: HTMLElement) => container.querySelector('.ads-space') as HTMLElement;
const separators = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>('.ads-space-separator')];

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('Space', () => {
  it('SP1: one element without a role; the children are its own children', () => {
    const { container } = render(Space, { props: { children: two } });
    expect(root(container).tagName).toBe('DIV');
    expect(root(container)).not.toHaveAttribute('role');
    expect(root(container).firstElementChild!.querySelectorAll('i')).toHaveLength(2);
    expect(root(container).querySelector('.ads-space-item')).toBeNull();
  });

  it('SP2: horizontal by default; vertical or orientation make a column, and orientation wins', async () => {
    const view = render(Space, { props: {} });
    expect(root(view.container)).toHaveClass('ads-space-horizontal');
    await view.rerender({ vertical: true });
    expect(root(view.container)).toHaveClass('ads-space-vertical');
    await view.rerender({ vertical: true, orientation: 'horizontal' });
    expect(root(view.container)).toHaveClass('ads-space-horizontal');
    await view.rerender({ vertical: false, orientation: 'vertical' });
    expect(root(view.container)).toHaveClass('ads-space-vertical');
  });

  it.each([
    [undefined, 'var(--ads-space-gap-small)', 'var(--ads-space-gap-small)'],
    ['medium', 'var(--ads-space-gap-medium)', 'var(--ads-space-gap-medium)'],
    ['middle', 'var(--ads-space-gap-medium)', 'var(--ads-space-gap-medium)'],
    ['large', 'var(--ads-space-gap-large)', 'var(--ads-space-gap-large)'],
    [0, '0px', '0px'],
    [12, '12px', '12px'],
    [['large', 4], 'var(--ads-space-gap-large)', '4px']
  ] as const)('SP3: size %j sets the gaps', (size, columns, rows) => {
    const { container } = render(Space, { props: { size: size as never } });
    expect([root(container).style.columnGap, root(container).style.rowGap]).toEqual([columns, rows]);
  });

  it('SP3: a size outside the contract throws while developing and is small in production', () => {
    expect(() => render(Space, { props: { size: 'huge' as never } })).toThrow(/Space size must be one of/);
    vi.stubEnv('NODE_ENV', 'production');
    const { container } = render(Space, { props: { size: 'huge' as never } });
    expect(root(container).style.columnGap).toBe('var(--ads-space-gap-small)');
  });

  it.each(['start', 'end', 'center', 'baseline', 'stretch'] as const)('SP4: align %s', (align) => {
    const { container } = render(Space, { props: { align } });
    expect(root(container)).toHaveClass(`ads-space-align-${align}`);
  });

  it('SP4: without align an item of a column fills the width, an item of a row does not', async () => {
    const view = render(SpaceHarness, { props: { vertical: true } });
    expect(screen.getByTestId('first')).toHaveClass('ads-space-item-stretch');
    await view.rerender({ vertical: true, align: 'start' });
    expect(screen.getByTestId('first')).not.toHaveClass('ads-space-item-stretch');
    await view.rerender({ vertical: false, align: undefined });
    expect(screen.getByTestId('first')).not.toHaveClass('ads-space-item-stretch');
  });

  it('SP4: an align or an orientation outside the contract throws', () => {
    expect(() => render(Space, { props: { align: 'left' as never } })).toThrow(/Space align must be one of/);
    expect(() => render(Space, { props: { orientation: 'row' as never } })).toThrow(/Space orientation must be one of/);
  });

  it('SP5: wrap applies to a row only', async () => {
    const view = render(Space, { props: { wrap: true } });
    expect(root(view.container)).toHaveClass('ads-space-wrap');
    await view.rerender({ wrap: true, vertical: true });
    expect(root(view.container)).not.toHaveClass('ads-space-wrap');
  });

  it('SP6: each item draws the separator before itself, the first one as the first child of the row', () => {
    const { container } = render(SpaceHarness, { props: { separator: '|' } });
    expect(separators(container).map((separator) => separator.textContent)).toEqual(['|', '|']);
    expect(root(container).firstElementChild).toBe(separators(container)[0]);
    expect(screen.getByTestId('last').previousElementSibling).toBe(separators(container)[1]);
    expect(separators(container)[0]).not.toHaveAttribute('aria-hidden');
  });

  it('SP6: a snippet separator, and items that come and go', async () => {
    const view = render(SpaceHarness, { props: { snippetSeparator: true } });
    expect(separators(view.container)).toHaveLength(2);
    expect(separators(view.container)[1].querySelector('b')).toHaveTextContent('/');
    await view.rerender({ snippetSeparator: true, middle: true });
    expect(separators(view.container)).toHaveLength(3);
    expect(screen.getByTestId('middle').previousElementSibling).toHaveClass('ads-space-separator');
  });

  it('SP6: without a separator the items draw none', () => {
    const { container } = render(SpaceHarness, { props: {} });
    expect(separators(container)).toEqual([]);
  });

  it('SP6: a separator with no SpaceItem is warned about while developing only', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(Space, { props: { separator: '|', children: two } });
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toMatch(/SpaceItem/);
    render(SpaceHarness, { props: { separator: '|' } });
    render(Space, { props: { children: two } });
    vi.stubEnv('NODE_ENV', 'production');
    render(Space, { props: { separator: '|', children: two } });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('SP7: classNames and styles of the root, the items and the separator', () => {
    const { container } = render(SpaceHarness, {
      props: {
        separator: '|',
        classNames: { root: 'r', item: 'i', separator: 's' },
        styles: { root: { margin: '1px' }, item: { padding: '2px' }, separator: { opacity: 0.5 } }
      }
    });
    expect(root(container)).toHaveClass('r');
    expect(root(container).getAttribute('style')).toContain('margin: 1px');
    const last = screen.getByTestId('last');
    expect(last).toHaveClass('i', 'mine', 'ads-space-item');
    expect([last.style.color, last.style.padding]).toEqual(['red', '2px']);
    expect(separators(container)[0]).toHaveClass('s');
    expect(separators(container)[0].style.opacity).toBe('0.5');
  });

  it('SP8: class, style and native attributes go to the root', () => {
    render(Space, { props: { class: 'mine', style: 'color: blue', 'data-testid': 'space', 'aria-label': 'Tools', role: 'group' } as never });
    const element = screen.getByRole('group', { name: 'Tools' });
    expect(element).toBe(screen.getByTestId('space'));
    expect(element).toHaveClass('ads-space', 'mine');
    expect(element.getAttribute('style')).toContain('color: blue');
  });

  it('SP9: the items of an inner Space take its settings, not the separator of the outer one', () => {
    render(SpaceHarness, { props: { separator: '|', inner: true } });
    const inner = screen.getByTestId('inner');
    expect(inner.querySelectorAll('.ads-space-separator')).toHaveLength(0);
    expect(inner.querySelectorAll('.ads-space-item')).toHaveLength(2);
  });

  it('a SpaceItem outside a Space is a plain element', () => {
    render(SpaceItem, { props: { 'data-testid': 'alone' } as never });
    expect(screen.getByTestId('alone').className).toContain('ads-space-item');
  });

  it('axe: a row with separators has no violations', async () => {
    const { container } = render(SpaceHarness, { props: { separator: '|' } });
    const result = await axe.run(container, { rules: { region: { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
});
