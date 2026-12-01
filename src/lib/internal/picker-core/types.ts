/** The types that the pickers of dates and of times share; each component exports them under its own names. */
import type { Snippet } from 'svelte';

/** `middle` and `default` are aliases of `medium`. */
export type PickerSize = 'large' | 'medium' | 'middle' | 'small' | 'default';
export type PickerVariant = 'outlined' | 'filled' | 'borderless' | 'underlined';
export type PickerStatus = 'error' | 'warning';
/** The side of the field the panel prefers; it flips at the edge of the screen. */
export type PickerPlacement = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';

/** How a value is written in the field: a pattern, patterns (the first writes, each reads), or a function. */
export type PickerFormat = string | string[] | ((date: Date) => string);

export interface PickerAllowClear {
  /** Replaces the clear icon. */
  clearIcon?: string | Snippet;
  /** Accessible name of the clear button (default: the `clear` text of the locale). */
  label?: string;
  /** `tabindex` of the clear button; `-1` removes it from the Tab order. */
  tabIndex?: number;
}

/** The start and the end of a range; an end that is not chosen is `null`. */
export type DateRange = [Date | null, Date | null];

/** Which end of a range. */
export type RangeEnd = 'start' | 'end';
