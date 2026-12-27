/**
 * The value of a picker as its owner holds it (specs/date-picker.md, F6): tells another value from an answer to a choice.
 * `createSinglePicker` and `createRangePicker` use it.
 */
import { untrack } from 'svelte';

type Dates = ReadonlyArray<Date | null>;

/** Whether the two hold the same moments; an equal date in another object is the same. */
export const sameDates = (one: Dates, two: Dates): boolean =>
  one.length === two.length && one.every((date, index) => date?.getTime() === two[index]?.getTime());

/**
 * Calls `changed` when the owner gives another value by itself. What it writes while it is told of a choice is its answer, not
 * another value: such a call goes through the function returned. `whole` drops the parts of a date that the picker does not hold:
 * a value that differs only there is the same.
 */
export function watchOwner(values: () => Dates, whole: (date: Date) => Date, changed: (next: Dates) => void): (tell: () => void) => void {
  const wholes = (dates: Dates) => dates.map((date) => date && whole(date));
  let known = untrack(values);
  $effect.pre(() => {
    const next = values();
    untrack(() => {
      const same = sameDates(wholes(next), wholes(known));
      known = next;
      if (!same) changed(next);
    });
  });
  return (tell) => {
    tell();
    known = untrack(values);
  };
}
