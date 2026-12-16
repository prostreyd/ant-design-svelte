/** What a `count` shows, and which of its digits roll when it changes (specs/badge.md, B2, B3 and B10). */

const NUMERIC = /^-?\d+(\.\d+)?$/;
const DIGITS = /^\d+$/;

/** The number a `count` stands for: a string of digits counts as a number, any other string does not. */
export function numberOf(count: number | string): number | null {
  if (typeof count === 'number') return Number.isNaN(count) ? null : count;
  return NUMERIC.test(count.trim()) ? Number(count) : null;
}

/** The text on the mark: the number, or `<overflowCount>+` when it is larger. */
export function shownText(count: number | string, overflowCount: number): string {
  const value = numberOf(count);
  return value !== null && value > overflowCount ? `${overflowCount}+` : String(count);
}

/** One digit of the number, or a whole text that is not a whole number. `from` is the digit that rolls away from its place, and `up` whether the number grew. */
export interface NumberCell {
  key: string;
  char: string;
  from?: string;
  up: boolean;
}

/**
 * The digits of `next`. A digit that differs from the one at the same place (ones, tens…) of `previous` carries it, so that
 * the old one rolls away; the others stand still. Only whole numbers are taken apart: `99+`, `-5` or a word just change and
 * stay one text, so that the letters of a word keep their shapes and their order.
 */
export function cellsOf(previous: string | null, next: string): NumberCell[] {
  if (!DIGITS.test(next)) return [{ key: next, char: next, up: false }];
  const rolls = previous !== null && DIGITS.test(previous);
  const up = rolls && Number(next) > Number(previous);
  const chars = [...next];
  return chars.map((char, index) => {
    const place = chars.length - index;
    const before = rolls ? previous[previous.length - place] : undefined;
    return { key: `${place}:${char}`, char, from: before === char ? undefined : before, up };
  });
}
