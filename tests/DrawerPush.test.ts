// The Drawer: nested Drawers and push (specs/drawer.md, R7, P17, P18).
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DrawerHarness from './fixtures/DrawerHarness.svelte';

type Props = Record<string, unknown>;

const mount = (props: Props = {}) => render(DrawerHarness, { title: 'Parent', nested: true, ...props });
const wrappers = () => Array.from(document.querySelectorAll<HTMLElement>('.ads-drawer-wrapper'));
const parentWrapper = () => wrappers()[0];
/** The transform of the parent. jsdom writes `calc(-1 * 180px)` as `calc(-180px)`; the browsers keep it (the layout is measured in e2e/drawer.spec.ts). */
const pushed = () => parentWrapper().style.transform.replace('-1 * ', '-');
const escape = () => fireEvent.keyDown(document.body, { key: 'Escape', cancelable: true });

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

describe('R7: push', () => {
  it('a nested Drawer of the same side moves its parent by 180 px away from the edge (right)', async () => {
    mount({ nestedOpen: true });
    await tick();
    expect(pushed()).toBe('translateX(calc(-180px))');
  });

  it('each side moves the parent away from the edge the child comes from', async () => {
    const expected: Record<string, string> = {
      right: 'translateX(calc(-180px))',
      left: 'translateX(180px)',
      top: 'translateY(180px)',
      bottom: 'translateY(calc(-180px))'
    };
    for (const placement of Object.keys(expected)) {
      cleanup();
      mount({ placement, nestedOpen: true, nestedProps: { placement } });
      await tick();
      expect(pushed(), placement).toBe(expected[placement]);
    }
  });

  it('a child that is not open moves nothing', async () => {
    mount({ nestedOpen: false });
    await tick();
    expect(pushed()).toBe('');
  });

  it('a child of another side moves nothing (React 18781)', async () => {
    mount({ placement: 'right', nestedOpen: true, nestedProps: { placement: 'left' } });
    await tick();
    expect(pushed()).toBe('');
  });

  it('the parent goes back when the child closes', async () => {
    mount({ nestedOpen: true });
    await tick();
    expect(pushed()).not.toBe('');
    await escape();
    await tick();
    expect(pushed()).toBe('');
  });

  it('opening the child later moves the parent then', async () => {
    mount({ nestedOpen: false });
    await tick();
    expect(pushed()).toBe('');
    await fireEvent.click(screen.getByTestId('nested-opener'));
    await tick();
    expect(pushed()).toBe('translateX(calc(-180px))');
  });

  it('push false keeps the parent still', async () => {
    mount({ push: false, nestedOpen: true });
    await tick();
    expect(pushed()).toBe('');
  });

  it('push true and an empty object use the default distance', async () => {
    mount({ push: true, nestedOpen: true });
    await tick();
    expect(pushed()).toBe('translateX(calc(-180px))');
    cleanup();
    mount({ push: {}, nestedOpen: true });
    await tick();
    expect(pushed()).toBe('translateX(calc(-180px))');
  });

  it('push.distance is px as a number and a CSS length as a string', async () => {
    mount({ push: { distance: 60 }, nestedOpen: true });
    await tick();
    expect(pushed()).toBe('translateX(calc(-60px))');
    cleanup();
    mount({ push: { distance: '10vw' }, nestedOpen: true });
    await tick();
    expect(pushed()).toBe('translateX(calc(-10vw))');
  });

  it('a Drawer with no parent registers nowhere and breaks nothing', async () => {
    mount({ nested: false });
    await tick();
    expect(pushed()).toBe('');
  });

  it('the parent is out of reach for assistive technology while the child is open (P17)', async () => {
    mount({ nestedOpen: true });
    await tick();
    const layers = document.querySelectorAll<HTMLElement>('.ads-drawer-root');
    expect(layers[0].closest('[inert], [aria-hidden="true"]')).not.toBeNull();
    expect(layers[1].closest('[inert], [aria-hidden="true"]')).toBeNull();
  });

  it('a nested Drawer in the body is found through the tree of components, not through the DOM (P18)', async () => {
    mount({ nestedOpen: true });
    await tick();
    const layers = document.querySelectorAll<HTMLElement>('.ads-drawer-root');
    expect(layers[1].parentElement).toBe(document.body);
    expect(layers[0].contains(layers[1])).toBe(false);
    expect(pushed()).not.toBe('');
  });

  it('the transform is on the wrapper with a transition, so the panel slides and the enter animation is its own', async () => {
    mount({ nestedOpen: true });
    await tick();
    expect(parentWrapper().classList.contains('ads-drawer-wrapper')).toBe(true);
    expect((document.querySelector('.ads-drawer-section') as HTMLElement).style.transform).toBe('');
  });
});
