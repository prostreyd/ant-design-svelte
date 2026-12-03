// Helpers shared by the Pagination tests.
import { fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import PaginationHarness from './fixtures/PaginationHarness.svelte';

export type Props = Record<string, unknown>;

export const mount = (props: Props = {}) => render(PaginationHarness, { props: props as never });

export const nav = () => document.querySelector('nav.ads-pagination') as HTMLElement | null;
export const list = () => document.querySelector('.ads-pagination-list') as HTMLElement;
export const entries = () => [...list().children] as HTMLElement[];
export const state = () => screen.getByTestId('state').textContent;

/** The list as a person reads it: numbers, `<<` and `>>` for the jumps, `[n]` for the current page, `<` and `>` for the edges. */
export function read(): string {
  return entries()
    .map((li) => {
      const has = (name: string) => li.classList.contains(`ads-pagination-${name}`);
      if (has('jump-prev')) return '<<';
      if (has('jump-next')) return '>>';
      if (has('prev')) return li.querySelector('[aria-disabled="true"]') ? '(<)' : '<';
      if (has('next')) return li.querySelector('[aria-disabled="true"]') ? '(>)' : '>';
      const text = li.textContent?.trim().replace(/\s+/g, ' ') ?? '';
      return has('item-active') ? `[${text}]` : text;
    })
    .join(' ');
}

/** Only the page slots, in the form of the observed table (`1 << 4 5 6 >> 20`). */
export const slotsRead = (): string =>
  read()
    .split(' ')
    .slice(1, -1)
    .join(' ')
    .replace(/[[\]]/g, '');

export const button = (name: string) => screen.getByRole('button', { name }) as HTMLButtonElement;
export const queryButton = (name: string) => screen.queryByRole('button', { name }) as HTMLButtonElement | null;
export const prev = () => button('Previous Page');
export const next = () => button('Next Page');
export const page = (number: number) => button(`Page ${number}`);

export const jumper = () => document.querySelector('.ads-pagination-quick-jumper input') as HTMLInputElement | null;
export const simpleField = () => document.querySelector('.ads-pagination-simple-pager input') as HTMLInputElement;

/** Types into a field the way a user does: focus, replace the value, report it. */
export async function type(input: HTMLInputElement, text: string): Promise<void> {
  input.focus();
  await fireEvent.input(input, { target: { value: text } });
}

export const keydown = (target: Element, key: string, init: KeyboardEventInit = {}) => fireEvent.keyDown(target, { key, cancelable: true, ...init });

/** A click made on a focused control, as the keyboard makes it; then the updates that follow it. */
export async function activate(control: HTMLElement): Promise<void> {
  control.focus();
  await fireEvent.click(control);
  await tick();
  await tick();
}
