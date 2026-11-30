// Helpers shared by the Dropdown tests.
import { fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import DropdownHarness from './fixtures/DropdownHarness.svelte';

export const trigger = () => screen.getByTestId('trigger');
export const wrapper = () => document.querySelector<HTMLElement>('.ads-dropdown-trigger')!;
export const panel = () => document.querySelector<HTMLElement>('.ads-dropdown');
export const frame = () => panel()?.querySelector<HTMLElement>('.ads-popup-frame') ?? null;
/** The panel is on the screen: it exists and is not hidden. */
export const visible = () => Boolean(panel() && !panel()!.hidden);
export const menuRoot = () => panel()?.querySelector<HTMLElement>('ul.ads-menu-root') ?? null;
export const parentOpen = () => screen.getByTestId('parent-open').textContent;

export const item = (key: string): HTMLElement => {
  const found = document.querySelector<HTMLElement>(`[data-ads-key="${key}"]`);
  if (!found) throw new Error(`no item with the key ${key}`);
  return found;
};

/** Lets the effects, the positioning and the focus of an opening happen (the focus waits for a frame at most). */
export async function settle(): Promise<void> {
  for (let step = 0; step < 4; step++) {
    await tick();
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  }
}

export async function mount(props: Record<string, unknown> = {}) {
  const log: string[] = [];
  const view = render(DropdownHarness, { props: { log, ...props } });
  await settle();
  return { ...view, log };
}

/** A click of a pointer (a click made by the keyboard has no `detail`). */
export async function click(target: Element): Promise<void> {
  await fireEvent.pointerDown(target);
  await fireEvent.click(target, { detail: 1 });
  await settle();
}

/** What `Enter` or `Space` on a button sends. */
export async function keyClick(target: Element): Promise<void> {
  await fireEvent.click(target, { detail: 0 });
  await settle();
}

export async function keydown(target: Element, key: string, init: KeyboardEventInit = {}): Promise<boolean> {
  const passed = await fireEvent.keyDown(target, { key, ...init });
  await settle();
  return passed;
}

export async function pressOutside(): Promise<void> {
  document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
  await settle();
}

export async function hover(target: Element): Promise<void> {
  await fireEvent.mouseEnter(target);
  await fireEvent.mouseOver(target);
}

export async function unhover(target: Element, onto: Element = document.body): Promise<void> {
  await fireEvent.mouseLeave(target);
  await fireEvent.mouseOver(onto);
}
