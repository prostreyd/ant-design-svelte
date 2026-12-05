// Accessibility of the Pagination with axe-core (specs/pagination.md, K1, K3, K6; rule 9.1: no critical or serious violation). The colors are
// checked on the token sets (tests/tokens.test.ts); jsdom has no layout, so the contrast and region rules are off.
import { cleanup, screen } from '@testing-library/svelte';
import axe from 'axe-core';
import { tick } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { button, mount, nav, page } from './paginationHelpers';

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
});

async function violations(): Promise<string[]> {
  const result = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
  return result.violations
    .filter((violation) => violation.impact === 'critical' || violation.impact === 'serious')
    .map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.html).join(' ')}`);
}

describe('a11y: the Pagination', () => {
  it.each<[string, Record<string, unknown>]>([
    ['plain', { total: 50 }],
    ['folded, with a size changer, a quick jumper, a button and a total', { total: 500, current: 10, showQuickJumper: { goButton: true }, totalAs: true }],
    ['disabled', { total: 500, disabled: true, showQuickJumper: true }],
    ['simple', { total: 50, simple: true }],
    ['simple read only', { total: 50, simple: { readOnly: true } }],
    ['links', { total: 500, current: 10, itemAs: 'link' }],
    ['nothing to show', { total: 0 }]
  ])('%s: no critical or serious violation', async (_name, props) => {
    mount(props);
    await tick();
    expect(await violations()).toEqual([]);
  });

  it('K1: the root is a navigation landmark named "Pagination" that holds a list', () => {
    mount({ total: 50 });
    const landmark = screen.getByRole('navigation', { name: 'Pagination' });
    expect(landmark).toBe(nav());
    expect(landmark.querySelector(':scope > ul')).not.toBeNull();
  });

  it('K1: aria-label replaces the name, so that two on a page can be told apart', () => {
    mount({ total: 50, 'aria-label': 'Orders' });
    expect(screen.getByRole('navigation', { name: 'Orders' })).toBeTruthy();
  });

  it('K3: names, and aria-current on the current page only', () => {
    mount({ total: 500, current: 10, showSizeChanger: false });
    for (const name of ['Previous Page', 'Next Page', 'Previous 5 Pages', 'Next 5 Pages', 'Page 10']) expect(button(name)).toBeTruthy();
    expect(page(10)).toHaveAttribute('aria-current', 'page');
    expect(document.querySelectorAll('[aria-current]')).toHaveLength(1);
  });

  it('K3: the icons are hidden from assistive technology', () => {
    mount({ total: 500, current: 10 });
    const icons = [...(nav() as HTMLElement).querySelectorAll('li[data-control] .ads-icon')];
    expect(icons.length).toBeGreaterThanOrEqual(6);
    for (const icon of icons) {
      expect(icon).toHaveAttribute('aria-hidden', 'true');
      expect(icon).not.toHaveAttribute('role');
    }
  });

  it('K6: nothing announces by itself: no live region', () => {
    mount({ total: 500, totalAs: true });
    expect((nav() as HTMLElement).querySelector('li:not(.ads-pagination-options) [aria-live], li:not(.ads-pagination-options)[aria-live], [role="status"]')).toBeNull();
  });
});
