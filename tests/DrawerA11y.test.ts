// Accessibility of the Drawer with axe-core (specs/drawer.md, A11y; rule 9.1: no critical or serious violation).
// The colors are checked on the token sets (tests/tokens.test.ts); jsdom has no layout, so the contrast and region rules are off.
import { cleanup, render, screen } from '@testing-library/svelte';
import axe from 'axe-core';
import { tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DrawerHarness from './fixtures/DrawerHarness.svelte';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
  document.body.removeAttribute('style');
});

/** The violations that matter: critical and serious ones. */
async function violations(): Promise<string[]> {
  const result = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
  return result.violations.filter((violation) => violation.impact === 'critical' || violation.impact === 'serious').map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.html).join(' ')}`);
}

describe('a11y: the Drawer', () => {
  it('an open Drawer with a title, a body and a close button has no serious violation, and is a named modal dialog', async () => {
    render(DrawerHarness, { props: { open: true, title: 'Basic Drawer' } });
    await tick();
    const dialog = screen.getByRole('dialog', { name: 'Basic Drawer' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(await violations()).toEqual([]);
  });

  it('a Drawer with no title and an aria-label has no serious violation', async () => {
    render(DrawerHarness, { props: { open: true, 'aria-label': 'Settings' } });
    await tick();
    expect(screen.getByRole('dialog', { name: 'Settings' })).toBeTruthy();
    expect(await violations()).toEqual([]);
  });

  it('a guard: a Drawer nobody named is reported by axe (so the test above shows something)', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(DrawerHarness, { props: { open: true } });
    await tick();
    expect(await violations()).not.toEqual([]);
  });

  it('with an extra, a footer, no footer, each side and a custom close icon there is no serious violation', async () => {
    for (const props of [
      { title: 'Extra', extra: 'More', footer: 'Footer' },
      { title: 'Extra snippet', extraAs: 'snippet', footerAs: 'snippet' },
      { title: 'No close', closable: false },
      { title: 'End', closable: { placement: 'end' } },
      { title: 'Icon', closeIconAs: true },
      { title: 'Top', placement: 'top' },
      { title: 'Bottom', placement: 'bottom' },
      { title: 'Left', placement: 'left' },
      { title: 'Render', renderAs: true }
    ]) {
      const { unmount } = render(DrawerHarness, { props: { open: true, ...props } as never });
      await tick();
      expect(await violations(), JSON.stringify(props)).toEqual([]);
      unmount();
    }
  });

  it('a Drawer with the resize strip (a focusable separator with a value) has no serious violation', async () => {
    render(DrawerHarness, { props: { open: true, title: 'Resizable', resizable: true } });
    await tick();
    expect(screen.getByRole('separator', { name: 'Resize' })).toHaveAttribute('aria-valuenow');
    expect(await violations()).toEqual([]);
  });

  it('a non-modal Drawer (no mask, and rendered in place) has no serious violation, and says it is not modal', async () => {
    render(DrawerHarness, { props: { open: true, title: 'Panel', mask: false } });
    await tick();
    expect(screen.getByRole('dialog', { name: 'Panel' })).toHaveAttribute('aria-modal', 'false');
    expect(await violations()).toEqual([]);
    cleanup();
    render(DrawerHarness, { props: { open: true, title: 'Local', container: false } });
    await tick();
    expect(await violations()).toEqual([]);
  });

  it('a nested Drawer pair has no serious violation', async () => {
    render(DrawerHarness, { props: { open: true, title: 'Parent', nested: true, nestedOpen: true } });
    await tick();
    expect(await violations()).toEqual([]);
  });
});
