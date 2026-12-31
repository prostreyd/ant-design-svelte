/**
 * What a picker of one field does with its value (specs/date-picker.md, F1 to F6, T5, M): what is typed, what waits for OK,
 * what is taken and what is refused, the keys of the input and the leaving of the field. `DatePicker` (also with `multiple`)
 * and `TimePicker` use it; each says what a value is and draws its own panel.
 */
import { untrack } from 'svelte';
import { sameDates, watchOwner } from './owner.svelte.js';

export interface SinglePickerOptions {
  /** Whether the panel is shown. */
  open: () => boolean;
  setOpen: (open: boolean) => void;
  disabled: () => boolean;
  /** The field cannot be typed in: Backspace removes none of several dates. */
  readOnly?: () => boolean;
  /** Several dates are chosen one after another. */
  multiple: () => boolean;
  /** The values the owner holds. */
  values: () => Date[];
  /** The date without the parts the picker does not hold. */
  whole: (date: Date) => Date;
  /** Whether a choice waits for OK. */
  waits: () => boolean;
  /**
   * Whether a value is chosen in steps (a day and its time, the columns of a time): the panel stays, and a refused moment that
   * the steps reach is shown and waits.
   */
  timed: () => boolean;
  /** Whether the date can be the value. */
  takes: (date: Date) => boolean;
  /** The date a typed text names, as it would be taken; `null` when it names none. */
  read: (text: string) => Date | null;
  /** How the field writes a value. */
  write: (date: Date) => string;
  /** The values with one date more; `toggle`: a date chosen again is removed. */
  add: (dates: Date[], date: Date, toggle: boolean) => Date[];
  /** What is said after a date of several is chosen or removed (the date and what happened to it). */
  say?: (date: Date, chosen: boolean) => string;
  /** Hands other values to the owner. */
  change: (dates: Date[]) => void;
  /** What waited was confirmed. */
  confirmed: (dates: Date[]) => void;
  /** The clear button emptied the value. */
  cleared: () => void;
  /** A typed text names a date that can be taken: the panel moves to it. */
  show?: (date: Date) => void;
  field: () => HTMLInputElement | undefined;
  /** Moves the focus into the panel. */
  focusPanel: () => void;
}

export function createSinglePicker(options: SinglePickerOptions) {
  /** The text that is typed and not taken yet. */
  let draft = $state<string | null>(null);
  /** The dates that are chosen and not confirmed yet (`needConfirm`). */
  let pending = $state<Date[] | null>(null);
  /** What the field and the panel show as chosen: what waits for OK, else the values. */
  const chosenDates = $derived(pending ?? options.values());
  /** The one chosen date, with `multiple` the last of them. */
  const chosen = $derived<Date | null>(chosenDates[chosenDates.length - 1] ?? null);
  // The tags show several values; the input then holds only what is typed.
  const text = $derived(draft ?? (!options.multiple() && chosen ? options.write(chosen) : ''));
  /** What was said last; the count makes the same words new again, so a screen reader says them again. */
  let announced = $state({ text: '', count: 0 });

  function announce(...changes: Array<[date: Date, chosen: boolean]>): void {
    const text = changes.map(([date, chosen]) => options.say?.(date, chosen) ?? '').join(', ');
    if (text) announced = { text, count: announced.count + 1 };
  }

  // A typed text that names a date that can be taken is as good as one that waits: OK takes it.
  // A text that names none stands in the field in place of the choice under it, so that choice is not taken (F2, F3).
  const canConfirm = $derived(typed() !== null || (!unread() && pending !== null && pending.every(options.takes)));

  const focusField = () => options.field()?.focus({ preventScroll: true });

  /** Drops what was not taken. */
  function drop(): void {
    draft = null;
    pending = null;
  }

  /** Closes the panel and drops what was not taken. */
  function close(): void {
    drop();
    options.setOpen(false);
  }

  // A panel closed by the parent drops the same things.
  $effect(() => {
    if (options.open()) return;
    untrack(() => {
      pending = null;
    });
  });

  // Another value from the owner is shown at once: what was chosen on the old one and waits is dropped. A text that is being
  // typed stays: a value that comes with the first key, or later, would cut it (F6).
  const tell = watchOwner(options.values, options.whole, (next) => {
    if (pending && !sameDates(next, pending)) pending = null;
  });

  /**
   * Takes the dates as the values and gives back what is held. The owner is told when they are others: a choice that differs only
   * in what the picker does not hold (the hour of a day) is the same one (F6).
   */
  function commit(dates: Date[]): Date[] {
    draft = null;
    pending = null;
    const values = options.values();
    if (sameDates(dates.map(options.whole), values.map(options.whole))) return values;
    tell(() => options.change(dates));
    return dates;
  }

  /** A date chosen in the panel, typed, or taken from a preset: it waits for OK where one is asked. */
  function take(date: Date, toggle = false): void {
    // Beside the tags a typed date is one more date, and not a text that the choice replaces: it is taken first (M4).
    const written = options.multiple() ? typed() : null;
    draft = null;
    const before = written ? options.add(chosenDates, written, false) : chosenDates;
    const changes: Array<[Date, boolean]> = before.length > chosenDates.length ? [[written as Date, true]] : [];
    // The date just typed, pressed in the calendar, is one choice and not its removal.
    const again = changes.length > 0 && sameDates([date], [written]);
    const next = options.add(before, date, toggle && !again);
    if (next.length !== before.length) changes.push([date, next.length > before.length]);
    if (changes.length > 0) announce(...changes);
    // Chosen in steps a refused moment can be reached: a day brings the time chosen so far, a time brings its day. It is shown
    // and waits, and is not taken (specs/date-picker.md, T5).
    if (options.waits() || (options.timed() && !options.takes(date))) {
      pending = next;
      return;
    }
    commit(next);
    // With a time or with several dates the panel stays: they are chosen one after another.
    if (options.timed() || options.multiple()) return;
    close();
    focusField();
  }

  /** Takes what is chosen and not confirmed, or typed: the OK button. */
  function confirm(): void {
    const date = typed();
    if (date) take(date);
    if (!pending || !canConfirm) return;
    options.confirmed(commit(pending as Date[]));
    close();
    focusField();
  }

  /** The date the typed text names, when it can be chosen. */
  function typed(): Date | null {
    if (draft === null) return null;
    const date = options.read(draft);
    return date && options.takes(date) ? date : null;
  }

  /** The text in the field cannot be taken. Beside the tags of several dates an empty input is no text. */
  function unread(): boolean {
    return draft !== null && typed() === null && !(options.multiple() && draft === '');
  }

  function type(value: string): void {
    draft = value;
    options.setOpen(true);
    const date = typed();
    if (date) options.show?.(date);
  }

  function clear(): void {
    commit([]);
    options.cleared();
    focusField();
  }

  /** The remove button of a tag, and Backspace in the empty field. */
  function remove(date: Date): void {
    const without = (dates: Date[]) => dates.filter((each) => each !== date);
    const typing = draft;
    if (pending) pending = without(pending);
    else commit(without(options.values()));
    // A date that is being typed is another one: it stays.
    draft = typing;
    announce([date, false]);
  }

  /** A typed date is taken when the field is left; a date that waits for OK is not. */
  function takeTyped(): void {
    const date = options.waits() ? null : typed();
    if (date) commit(options.add(options.values(), date, false));
  }

  /** The field is left, or a press outside closes the panel: what was typed is taken here, or the closing would drop it. */
  function leave(): void {
    takeTyped();
    close();
  }

  /** The keys of the input. */
  function keydown(event: KeyboardEvent): void {
    // A composing key belongs to the input method (an Enter that picks a character takes nothing). 229: Safari sends the Enter
    // that ends a composition after it, no longer marked as composing.
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || options.disabled()) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      options.setOpen(true);
      options.focusPanel();
      return;
    }
    if (event.key === 'Enter') {
      // It never sends the form around: it opens the panel, takes what is chosen, or stands on a text that is not a value (F2).
      event.preventDefault();
      const date = typed();
      if (date) {
        take(date);
        if (options.waits()) confirm();
      } else if (pending) confirm();
      else if (!options.open()) options.setOpen(true);
      return;
    }
    if (event.key === 'Backspace' && options.multiple() && !draft && !options.readOnly?.() && chosenDates.length > 0) {
      remove(chosenDates[chosenDates.length - 1]);
      return;
    }
    // Tab leaves the field for the element after it: the panel closes, and nothing in it takes the focus on the way.
    if (event.key === 'Tab') {
      leave();
      return;
    }
    if (event.key === 'Escape' && options.open()) {
      event.preventDefault();
      close();
    }
  }

  /** A press on the field: it opens the panel and leaves the focus in the input. */
  function press(event: MouseEvent): void {
    if (options.disabled()) return;
    // A press on a button of the field (clear, the removal of a tag) leaves the focus where it is.
    if ((event.target as Element).closest('button')) {
      event.preventDefault();
      return;
    }
    // A press on the frame leaves the focus in the input, as one on the input does.
    if (event.target !== options.field()) {
      event.preventDefault();
      focusField();
    }
    options.setOpen(true);
  }

  return {
    /** What the input shows. */
    get text() {
      return text;
    },
    get draft() {
      return draft;
    },
    get chosenDates() {
      return chosenDates;
    },
    get chosen() {
      return chosen;
    },
    get canConfirm() {
      return canConfirm;
    },
    get announcement() {
      return announced;
    },
    typed,
    type,
    take,
    confirm,
    clear,
    remove,
    drop,
    close,
    leave,
    keydown,
    press
  };
}
