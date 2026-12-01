// Helpers shared by the TimePicker tests.
import { screen } from '@testing-library/svelte';
import { format } from '../src/lib/internal/picker-core/adapter';

export { button, dialog, field, queryButton, removePopups } from './datePickerHelpers';

/** A moment of 10 March 2026 from `HH:mm:ss`. */
export const at = (text: string): Date => {
  const [hour, minute = 0, second = 0] = text.split(':').map(Number);
  return new Date(2026, 2, 10, hour, minute, second);
};

/** The date and the time of a value, to compare it whole. */
export const full = (value: Date | null | undefined): string => (value ? format(value, 'YYYY-MM-DD HH:mm:ss.SSS') : 'null');
export const time = (value: Date | null | undefined): string => (value ? format(value, 'HH:mm:ss') : 'null');

export const column = (name: string) => screen.getByRole('listbox', { name }) as HTMLElement;
export const columnNames = () => screen.queryAllByRole('listbox').map((list) => list.getAttribute('aria-label'));
export const items = (name: string) => Array.from(column(name).querySelectorAll<HTMLElement>('[role="option"]'));
export const texts = (name: string) => items(name).map((item) => item.textContent?.trim());
export const option = (name: string, text: string) => items(name).find((item) => item.textContent?.trim() === text) as HTMLElement;
export const selected = (name: string) =>
  items(name)
    .filter((item) => item.getAttribute('aria-selected') === 'true')
    .map((item) => item.textContent?.trim());
export const disabledItems = (name: string) =>
  items(name)
    .filter((item) => item.getAttribute('aria-disabled') === 'true')
    .map((item) => item.textContent?.trim());
