// Helpers shared by the DatePicker tests.
import { screen } from '@testing-library/svelte';
import { createDate, format } from '../src/lib/internal/picker-core/adapter';

/** A day from `YYYY-MM-DD`. */
export const date = (text: string): Date => {
  const [year, month, day] = text.split('-').map(Number);
  return createDate(year, month - 1, day);
};

export const day = (value: Date | null | undefined): string => (value ? format(value, 'YYYY-MM-DD') : 'null');

export const field = () => screen.getByRole('combobox') as HTMLInputElement;
export const root = () => field().closest('.ads-picker') as HTMLElement;
export const dialog = () => screen.queryByRole('dialog') as HTMLElement | null;
export const grid = () => screen.getByRole('grid') as HTMLTableElement;
export const cells = () => Array.from(grid().querySelectorAll<HTMLElement>('[role="gridcell"]'));
/** The cell of the shown period with this accessible name. */
export const cell = (name: string) => screen.getByRole('gridcell', { name }) as HTMLElement;
export const tabCell = () => cells().find((item) => item.getAttribute('tabindex') === '0') as HTMLElement;
export const button = (name: string | RegExp) => screen.getByRole('button', { name }) as HTMLButtonElement;
export const queryButton = (name: string | RegExp) => screen.queryByRole('button', { name }) as HTMLButtonElement | null;

export const removePopups = () => document.querySelectorAll('.ads-popup').forEach((element) => element.remove());
