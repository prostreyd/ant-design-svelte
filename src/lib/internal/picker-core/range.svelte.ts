/**
 * What a picker of a start and an end does with its value (specs/date-picker.md, R2 to R7): which end is asked, what is typed,
 * when an end is done, what keeps the order, what is taken and what is refused, the keys of the two inputs and the leaving of
 * the field. `DateRangePicker` and `TimeRangePicker` use it; each says what an end may be and draws its own panel.
 */
import { untrack } from 'svelte';
import { isValidDate } from './adapter.js';
import { sameDates, watchOwner } from './owner.svelte.js';
import type { DateRange } from './types.js';

/** The start (0) or the end (1) of a range. */
export type End = 0 | 1;

/**
 * The id that the owner gave to the input of an end. The `attrs` of a `FormItem` hold one id as a text: it goes to the start, so
 * the label of the item leads there.
 */
export function givenId(id: unknown, end: 'start' | 'end'): string | undefined {
  if (typeof id === 'string') return end === 'start' ? id : undefined;
  return (id as Partial<Record<'start' | 'end', string>> | null | undefined)?.[end];
}

export const EMPTY_RANGE: DateRange = [null, null];

export interface RangePickerOptions {
  /** Whether the panel is shown. */
  open: () => boolean;
  setOpen: (open: boolean) => void;
  /** The value the owner holds. */
  values: () => DateRange;
  /** The date without the parts the picker does not hold. */
  whole: (date: Date) => Date;
  /** The ends that are disabled. */
  off: () => [boolean, boolean];
  /** The ends that may stay empty. */
  allowEmpty: () => [boolean, boolean];
  /** Whether a choice waits for OK. */
  waits: () => boolean;
  /** Whether an end is chosen in steps (a day and its time, the columns of a time). */
  timed: () => boolean;
  /** Whether the range ends before it starts and the order matters. */
  reversed: (range: DateRange) => boolean;
  /** Two ends the wrong way round, put in order; without it they change places. */
  swap?: (range: [Date, Date]) => DateRange;
  /** Whether a date can be the value of an end, beside what is chosen now. */
  takes: (date: Date, end: End) => boolean;
  /** Whether a date can stand at an end; `from` is the other end it is judged beside, when one is given. */
  stands: (date: Date, end: End, from: Date | undefined) => boolean;
  /** The date a text typed into an input names, as it would be taken; `null` when it names none. */
  read: (text: string, end: End) => Date | null;
  /** Hands another range to the owner; `ends` are its two ends also when the value is `null`. */
  change: (range: DateRange | null, ends: DateRange) => void;
  /** An end was chosen. */
  calendarChange: (range: DateRange, end: End) => void;
  /** A range was confirmed with OK. */
  confirmed: (range: DateRange) => void;
  /** The clear button emptied the ends. */
  cleared: () => void;
  /** A typed text names a date that an end can take: the panel moves to it. */
  show?: (date: Date, end: End) => void;
  /** A quick choice was taken: the panel moves to its start. */
  presetShown?: (start: Date) => void;
  /** Another end is asked: the panel moves to what it shows. */
  asked?: (date: Date | null, end: End) => void;
  /** What the owner holds about an opening is dropped. */
  dropped?: () => void;
  input: (end: End) => HTMLInputElement | undefined;
  /** Moves the focus into the panel. */
  focusPanel: () => void;
}

export function createRangePicker(options: RangePickerOptions) {
  /** The ends as they are being chosen, before the range is taken. */
  let picking = $state<DateRange | null>(null);
  /** The ends chosen since the panel opened: the other one is asked before the range is taken. */
  let touched = $state<[boolean, boolean]>([false, false]);
  /** What is typed in each input and not taken yet. */
  let drafts = $state<[string | null, string | null]>([null, null]);
  /** The end that is asked. */
  let active = $state<End>(0);

  const shown = $derived<DateRange>(picking ?? options.values());

  /** The end that takes the focus: the one asked, else the other when it is disabled. */
  const reachable = (): End => (options.off()[active] ? ((1 - active) as End) : active);

  const focusInput = (end: End) => options.input(end)?.focus({ preventScroll: true });

  /** The other end that this one has to agree with: chosen now, or disabled and so fixed. */
  function fixedOther(end: End): Date | null {
    const other = (1 - end) as End;
    return touched[other] || options.off()[other] ? shown[other] : null;
  }

  /** Drops what was not taken. */
  function drop(): void {
    picking = null;
    touched = [false, false];
    drafts = [null, null];
    options.dropped?.();
  }

  function close(): void {
    drop();
    options.setOpen(false);
  }

  // A panel closed by the parent drops what was being chosen.
  $effect(() => {
    if (options.open()) return;
    untrack(() => {
      picking = null;
      touched = [false, false];
    });
  });

  // Another value from the owner is shown at once: the ends chosen on the old one and not taken yet are dropped and asked
  // again. A text that is being typed stays (F6).
  const tell = watchOwner(options.values, options.whole, (next) => {
    if (!picking || sameDates(next, picking)) return;
    picking = null;
    touched = [false, false];
  });

  /** A range that can be taken: both ends, or an end that may stay empty; not two empty ones. */
  const complete = (range: DateRange) =>
    (range[0] !== null || range[1] !== null) &&
    range.every((date, end) => date !== null || options.allowEmpty()[end] || options.off()[end]);

  /** Whether an end of a range can stand where it is. A disabled end and an empty one always can. */
  function fits(range: DateRange, end: End, from?: Date | null): boolean {
    const date = range[end];
    return options.off()[end] || !date || options.stands(date, end, from ?? undefined);
  }

  /** The end that was chosen last: it is judged beside the other one. */
  let latest: End = 0;

  /** The ends that cannot stand in this range: it is shown, and not taken while there are any (T5). */
  function refused(range: DateRange): End[] {
    const other = (1 - latest) as End;
    return [...(fits(range, latest, range[other]) ? [] : [latest]), ...(fits(range, other) ? [] : [other])];
  }

  /** Whether an end kept from before cannot go with the one chosen now, whichever of the two is asked about. */
  function misfits(range: DateRange, end: End): boolean {
    const other = (1 - end) as End;
    if (touched[end] || options.off()[end] || !range[end] || !range[other]) return false;
    return !fits(range, end, range[other]) || !fits(range, other, range[end]);
  }

  const swap = options.swap ?? (([start, end]: [Date, Date]): DateRange => [end, start]);

  /**
   * What is applied once an end is done (R3, R4): an end kept from before that breaks the order, or that cannot stand beside
   * the new one, is dropped and asked again; two ends chosen now swap. A disabled end stays, and the one that breaks its
   * order is dropped.
   */
  function resolve(range: DateRange): DateRange {
    if (misfits(range, 0)) return [null, range[1]];
    if (misfits(range, 1)) return [range[0], null];
    if (!options.reversed(range)) return range;
    const off = options.off();
    if (off[0] || (!touched[1] && !off[1])) return [range[0], null];
    if (off[1] || !touched[0]) return [null, range[1]];
    return swap(range as [Date, Date]);
  }

  /** Whether the owner holds this range: one that differs only in what the picker does not hold is the same (F6). */
  function isHeld(range: DateRange): boolean {
    const wholes = (dates: DateRange) => dates.map((date) => date && options.whole(date));
    return sameDates(wholes(range), wholes(options.values()));
  }

  function commit(range: DateRange | null): void {
    picking = null;
    drafts = [null, null];
    const next = range ?? EMPTY_RANGE;
    if (isHeld(next)) return;
    tell(() => options.change(range, next));
  }

  function activate(end: End, move = false): void {
    active = end;
    const date = shown[end] ?? shown[(1 - end) as End];
    options.asked?.(date, end);
    if (move) focusInput(end);
  }

  /**
   * Puts a date into an end; the range it gives. With `done` the end is finished and the order rule applies; else more of it
   * may follow (the hour after the day), and nothing else moves yet.
   */
  function put(date: Date, end: End, done: boolean): DateRange {
    const next: DateRange = [shown[0], shown[1]];
    next[end] = date;
    drafts[end] = null;
    touched[end] = true;
    latest = end;
    const range = done ? resolve(next) : next;
    picking = range;
    tell(() => options.calendarChange(range, end));
    return range;
  }

  /**
   * After an end is done: an end that cannot stand (its time, or its place after a swap) is emptied and asked again, the other
   * one is asked when it was not chosen since the opening, else the range is taken. `confirmed`: by OK.
   */
  function advance(range: DateRange, end: End, confirmed = false): void {
    const wrong = refused(range);
    if (wrong.length > 0) {
      for (const each of wrong) touched[each] = false;
      picking = [wrong.includes(0) ? null : range[0], wrong.includes(1) ? null : range[1]];
    }
    const next = ([(1 - end) as End, end] as const).find((each) => !options.off()[each] && !touched[each]);
    if (next !== undefined) {
      activate(next, true);
      return;
    }
    if (confirmed) options.confirmed(isHeld(range) ? options.values() : range);
    finish(range, end);
  }

  /** Takes the range, closes the panel and leaves the focus in the input of the end chosen last. */
  function finish(range: DateRange, end: End): void {
    commit(range);
    close();
    focusInput(end);
  }

  /** A date or a time chosen in the panel. */
  function take(date: Date): void {
    const end = active;
    const done = !options.waits() && !options.timed();
    const range = put(date, end, done);
    if (done) advance(range, end);
    // With a time and no OK the panel stays on the end (T4); the range is taken once both are chosen and in order.
    else if (!options.waits() && touched[0] && touched[1] && !options.reversed(range) && refused(range).length === 0) {
      commit(range);
    }
  }

  const canConfirm = $derived.by(() => {
    // A typed text that names a date the end can take is as good as one that was chosen: OK takes it.
    if (typed(active) !== null) return true;
    // A text that names none stands in the input in place of the choice under it, so that choice is not taken (F2, F3).
    if (unread(active)) return false;
    const date = picking?.[active];
    if (date) return options.takes(date, active);
    // An end that may stay empty can be confirmed empty once the other is chosen.
    return picking !== null && options.allowEmpty()[active] && complete(picking);
  });

  /** The OK button: takes the end asked (typed, or chosen), then the other or the range. */
  function confirm(): void {
    const typedEnd = typed(active);
    if (typedEnd) put(typedEnd, active, false);
    if (!canConfirm) return;
    const end = active;
    touched[end] = true;
    latest = end;
    const range = resolve(picking as DateRange);
    picking = range;
    advance(range, end, true);
  }

  /** A quick choice is off when one of its dates is invalid or the two cannot be chosen together; a disabled end keeps its value. */
  function presetOff(dates: [Date, Date]): boolean {
    if (!dates.every(isValidDate)) return true;
    const off = options.off();
    const values = options.values();
    const given: DateRange = [off[0] ? values[0] : dates[0], off[1] ? values[1] : dates[1]];
    const reversed = options.reversed(given);
    // A disabled end cannot move: the preset would lose its other end.
    if (reversed && (off[0] || off[1])) return true;
    // It is judged as it would be taken: in order, the end after the start.
    const range = reversed ? swap(given as [Date, Date]) : given;
    return !fits(range, 0) || !fits(range, 1, range[0]);
  }

  /** A quick choice gives both ends; a disabled end keeps its value. */
  function choosePreset(dates: [Date, Date]): void {
    const off = options.off();
    const values = options.values();
    touched = [true, true];
    const range = resolve([off[0] ? values[0] : dates[0], off[1] ? values[1] : dates[1]]);
    picking = range;
    drafts = [null, null];
    options.presetShown?.(dates[0]);
    tell(() => options.calendarChange(range, active));
    if (!options.waits()) finish(range, reachable());
  }

  function clear(): void {
    const off = options.off();
    const values = options.values();
    const kept: DateRange = [off[0] ? values[0] : null, off[1] ? values[1] : null];
    drop();
    commit(kept[0] || kept[1] ? kept : null);
    options.cleared();
    focusInput(off[0] ? 1 : 0);
  }

  /** The date the text typed in an input names, when it can be chosen for that end. */
  function typed(end: End): Date | null {
    const draft = drafts[end];
    if (draft === null) return null;
    const date = options.read(draft, end);
    return date && options.takes(date, end) ? date : null;
  }

  /** The text in an input cannot be taken. In an end with nothing chosen an empty input is no text. */
  function unread(end: End): boolean {
    return drafts[end] !== null && typed(end) === null && !(drafts[end] === '' && shown[end] === null);
  }

  function type(end: End, value: string): void {
    drafts[end] = value;
    options.setOpen(true);
    const date = typed(end);
    if (date) options.show?.(date, end);
  }

  /** A typed date goes into its end without asking for the other: the field is being left. */
  function takeTyped(end: End): void {
    const date = options.waits() ? null : typed(end);
    if (date) put(date, end, !options.timed());
    drafts[end] = null;
  }

  /**
   * The focus left an input. When another tab or window took it, the input stays the active element of the page and what is
   * typed waits for the return.
   */
  function blurred(end: End): void {
    if (document.activeElement !== options.input(end)) takeTyped(end);
  }

  /** What was chosen is taken when it makes a range and does not wait for OK (R4). */
  function settle(): void {
    takeTyped(0);
    takeTyped(1);
    if (!picking || options.waits()) return;
    const range = resolve(picking);
    if (complete(range) && refused(range).length === 0) commit(range);
  }

  /** The field is left, or a press outside closes the panel: the range is settled here, or the closing would drop it. */
  function leave(): void {
    settle();
    close();
  }

  /** The keys of an input. */
  function keydown(end: End, event: KeyboardEvent): void {
    const off = options.off();
    // A composing key belongs to the input method. 229: Safari sends the Enter that ends a composition after it, no longer
    // marked as composing.
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || off[end]) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      options.setOpen(true);
      options.focusPanel();
      return;
    }
    if (event.key === 'Enter') {
      // It never sends the form around: it opens the panel, takes what is chosen, or stands on a text that is not a value (F2).
      event.preventDefault();
      const date = typed(end);
      if (date) {
        active = end;
        // Enter says that this end is done.
        const range = put(date, end, !options.waits());
        if (options.waits()) confirm();
        else advance(range, end);
      } else if (picking && options.waits()) confirm();
      else if (!options.open()) options.setOpen(true);
      return;
    }
    if (event.key === 'Tab') {
      // Between the two inputs the panel stays; past the field it closes.
      const leaves = event.shiftKey ? end === 0 || off[0] : end === 1 || off[1];
      if (leaves) leave();
      return;
    }
    if (event.key === 'Escape' && options.open()) {
      event.preventDefault();
      close();
    }
  }

  /** A press on the field: it opens the panel and leaves the focus in an input. */
  function press(event: MouseEvent): void {
    const off = options.off();
    if (off[0] && off[1]) return;
    const target = event.target as Element;
    if (target.closest('button')) {
      event.preventDefault();
      return;
    }
    const pressed = ([0, 1] as const).find((end) => options.input(end) === target);
    if (pressed === undefined) {
      event.preventDefault();
      focusInput(reachable());
    } else if (off[pressed]) return;
    options.setOpen(true);
  }

  return {
    /** The ends as they are shown: those being chosen, else the value. */
    get shown() {
      return shown;
    },
    /** The end that is asked. */
    get active() {
      return active;
    },
    get drafts() {
      return drafts;
    },
    get touched() {
      return touched;
    },
    get canConfirm() {
      return canConfirm;
    },
    reachable,
    typed,
    fixedOther,
    misfits,
    activate,
    take,
    confirm,
    presetOff,
    choosePreset,
    clear,
    type,
    blurred,
    drop,
    close,
    leave,
    keydown,
    press
  };
}
