<script lang="ts">
  /*
   * A field for a start and an end (specs/date-picker.md, R1 to R5): two inputs and two calendars side by side. The ends are
   * chosen one after the other; the value changes once, when the range is complete.
   */
  import { tick, type Snippet } from 'svelte';
  import Button from '../Button/Button.svelte';
  import { getCompact, setCompact } from '../internal/compact/context.js';
  import Icon from '../internal/icons/Icon.svelte';
  import { resolveOption } from '../internal/options.js';
  import {
    addDate,
    format as formatDate,
    isBefore,
    isSame,
    isValidDate,
    parse,
    partsOf,
    startOf,
    withTime,
    type DateUnit
  } from '../internal/picker-core/adapter.js';
  import { baseMode, PANEL_MODES, shownPeriod, type PanelMode } from '../internal/picker-core/grid.js';
  import type { PickerType } from '../internal/picker-core/locale.js';
  import PickerField from '../internal/picker-core/PickerField.svelte';
  import PickerInput from '../internal/picker-core/PickerInput.svelte';
  import PickerLayout from '../internal/picker-core/PickerLayout.svelte';
  import PickerPanel from '../internal/picker-core/PickerPanel.svelte';
  import { createFieldFocus, createPanelView, focusGrid, panelKeydown } from '../internal/picker-core/popup.svelte.js';
  import { isTimeAllowed, timeFormat, type TimeOptions } from '../internal/picker-core/time.js';
  import TimePanel from '../internal/picker-core/TimePanel.svelte';
  import Popup from '../internal/popup/Popup.svelte';
  import { classList, styleText } from '../internal/semantic.js';
  import en from './locales/en.js';
  import type { DateRange, DateRangePickerProps, DateRangePreset } from './types.js';

  const PICKERS = ['date', 'week', 'month', 'quarter', 'year'] as const;
  const SIZES = ['large', 'medium', 'middle', 'small', 'default'] as const;
  const VARIANTS = ['outlined', 'filled', 'borderless', 'underlined'] as const;
  const STATUSES = ['error', 'warning'] as const;
  const PLACEMENTS = ['bottomLeft', 'bottomRight', 'topLeft', 'topRight'] as const;
  const FORMATS: Record<PickerType, string> = { date: 'YYYY-MM-DD', week: 'gggg-wo', month: 'YYYY-MM', quarter: 'YYYY-[Q]Q', year: 'YYYY' };
  const ENDS = ['start', 'end'] as const;
  const EMPTY: DateRange = [null, null];
  /**
   * Under these widths of the window there is room for one calendar only: two calendars of 288px with a margin, and what
   * stands beside them (the column of quick choices, the columns of a time).
   */
  const TWO_CALENDARS = 600;
  const BESIDE = { presets: 120, time: 168 };

  type End = 0 | 1;

  let {
    value = $bindable(null),
    picker = 'date',
    format = undefined,
    disabledDate = undefined,
    minDate = undefined,
    maxDate = undefined,
    needConfirm = undefined,
    showTime = false,
    disabledTime = undefined,
    showNow = true,
    showWeek = false,
    presets = [],
    mode = undefined,
    pickerValue = $bindable(undefined),
    placeholder = undefined,
    inputLabels = undefined,
    disabled = false,
    allowEmpty = [false, false],
    separator = undefined,
    order = true,
    inputReadOnly = false,
    allowClear = true,
    size = undefined,
    variant = 'outlined',
    status = undefined,
    prefix = undefined,
    suffix = undefined,
    prevIcon = undefined,
    nextIcon = undefined,
    superPrevIcon = undefined,
    superNextIcon = undefined,
    cellRender = undefined,
    extraFooter = undefined,
    open = $bindable(false),
    placement = 'bottomLeft',
    container = undefined,
    locale = en,
    onchange,
    oncalendarchange,
    onok,
    onopenchange,
    onpanelchange,
    onclear,
    onfocus,
    onblur,
    classNames = undefined,
    styles = undefined,
    class: customClass = undefined,
    style: customStyle = undefined,
    id = undefined,
    autofocus = false,
    ...rest
  }: DateRangePickerProps = $props();

  const uid = $props.id();
  const panelId = `${uid}-panel`;
  const compact = getCompact();
  setCompact(undefined);

  const resolved = $derived({
    picker: resolveOption('DateRangePicker', 'picker', picker, PICKERS, 'date'),
    size: resolveOption('DateRangePicker', 'size', size ?? compact?.size ?? 'medium', SIZES, 'medium'),
    variant: resolveOption('DateRangePicker', 'variant', variant, VARIANTS, 'outlined'),
    status: status === undefined ? undefined : resolveOption('DateRangePicker', 'status', status, STATUSES, 'error'),
    placement: resolveOption('DateRangePicker', 'placement', placement, PLACEMENTS, 'bottomLeft'),
    mode: mode === undefined ? undefined : resolveOption('DateRangePicker', 'mode', mode, PANEL_MODES, 'date')
  });
  const sizeName = $derived(resolved.size === 'large' || resolved.size === 'small' ? resolved.size : 'medium');
  const calendar = $derived(locale.calendar);
  const unit = $derived<DateUnit>(resolved.picker);
  const base = $derived(baseMode(resolved.picker));

  // ---- The value and its text --------------------------------------------------------------------------------

  const timed = $derived(showTime !== false && resolved.picker === 'date');
  const timeOptions = $derived<TimeOptions>(typeof showTime === 'object' ? showTime : {});
  const timePattern = $derived(
    timeOptions.format ?? (typeof format === 'string' ? format : Array.isArray(format) ? format[0] : undefined) ?? timeFormat(timeOptions)
  );
  const waits = $derived(needConfirm ?? timed);
  const defaultFormat = $derived(timed ? `YYYY-MM-DD ${timeOptions.format ?? timeFormat(timeOptions)}` : FORMATS[resolved.picker]);
  const formats = $derived(format === undefined ? [defaultFormat] : [format].flat());
  const patterns = $derived(formats.filter((entry) => typeof entry === 'string'));

  function write(date: Date | null): string {
    if (!date) return '';
    const [first] = formats;
    return typeof first === 'function' ? first(date) : formatDate(date, first, calendar);
  }

  const writeBoth = (range: DateRange): [string, string] => [write(range[0]), write(range[1])];

  const off = $derived<[boolean, boolean]>(Array.isArray(disabled) ? disabled : [disabled, disabled]);
  const allOff = $derived(off[0] && off[1]);
  const values = $derived<DateRange>(
    value ? [isValidDate(value[0]) ? value[0] : null, isValidDate(value[1]) ? value[1] : null] : EMPTY
  );

  /** The ends as they are being chosen, before the range is taken. */
  let picking = $state<DateRange | null>(null);
  /** The ends chosen since the panel opened: the other one is asked before the range is taken. */
  let touched = $state<[boolean, boolean]>([false, false]);
  /** What is typed in each input and not taken yet. */
  let drafts = $state<[string | null, string | null]>([null, null]);
  /** The end that is asked. */
  let active = $state<End>(0);
  /** The date under the pointer. */
  let hover = $state<Date | null>(null);

  const shown = $derived<DateRange>(picking ?? values);
  const shownTexts = $derived<[string, string]>([drafts[0] ?? write(shown[0]), drafts[1] ?? write(shown[1])]);

  const normalize = (date: Date) => (timed ? withTime(date, {}) : startOf(date, unit, calendar));
  const disabledTimes = (date: Date | null, end: End) => disabledTime?.(date, ENDS[end]) ?? {};

  /** The other end that this one has to agree with: chosen now, or disabled and so fixed. */
  function fixedOther(end: End): Date | null {
    const other = (1 - end) as End;
    return touched[other] || off[other] ? shown[other] : null;
  }

  /**
   * Whether the date can be chosen for an end, as the cell or the value that stands for `type`; `from` is the end it has to go
   * with.
   */
  function allowed(date: Date, type: PanelMode | 'week', end: End, from: Date | undefined): boolean {
    if (minDate && isBefore(date, minDate, type, calendar)) return false;
    if (maxDate && isBefore(maxDate, date, type, calendar)) return false;
    const other = (1 - end) as End;
    // A disabled end cannot move, so the order is kept by the choice.
    const fixed = off[other] ? shown[other] : null;
    if (order && fixed && (end === 0 ? isBefore(fixed, date, type, calendar) : isBefore(date, fixed, type, calendar))) return false;
    return !disabledDate?.(date, { type, from });
  }

  /** Whether the range ends before it starts and the order matters. With a time the moments are compared. */
  function reversed([start, end]: DateRange): boolean {
    if (!order || !start || !end) return false;
    return timed ? end < start : isBefore(end, start, unit, calendar);
  }

  /** Whether a date and a time can be the value of an end: a disabled other end cannot move out of their way. */
  function takes(date: Date, end: End): boolean {
    if (!allowed(date, resolved.picker, end, fixedOther(end) ?? undefined)) return false;
    if (!timed) return true;
    const other = (1 - end) as End;
    if (off[other] && reversed(end === 0 ? [date, shown[other]] : [shown[other], date])) return false;
    return isTimeAllowed(date, disabledTimes(date, end));
  }

  // ---- The panel ----------------------------------------------------------------------------------------------

  const popupOpen = $derived(open && !allOff);

  let narrow = $state(false);
  const narrowQuery = $derived(
    `(max-width: ${TWO_CALENDARS + (presets.length > 0 ? BESIDE.presets : 0) + (timed ? BESIDE.time : 0)}px)`
  );
  $effect(() => {
    if (typeof matchMedia === 'undefined') return;
    const query = matchMedia(narrowQuery);
    const update = () => (narrow = query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  });

  /** The step from the first calendar to the second one. */
  const step = (shownMode: PanelMode, date: Date, amount: number): Date =>
    addDate(date, amount, shownMode === 'date' ? 'month' : shownMode === 'year' ? 'decade' : 'year');

  /** Where an opening, or the change of the end asked, puts the first calendar: the end asked stands in the second. */
  function viewFor(end: End): Date | null {
    const date = shown[end] ?? shown[(1 - end) as End];
    if (!date) return null;
    return end === 1 && !narrow && shown[1] ? step(base, date, -1) : date;
  }

  const panelView = createPanelView({
    open: () => popupOpen,
    base: () => base,
    mode: () => resolved.mode,
    pickerValue: () => pickerValue,
    setPickerValue: (next) => (pickerValue = next),
    start: () => viewFor(active),
    onpanelchange: (view, panel) => onpanelchange?.(view, panel)
  });

  /** Two calendars on the panel of the picker; one while a month or a year is picked from the head, or on a phone. */
  const two = $derived(!narrow && panelView.mode === base);
  const views = $derived(two ? [panelView.view, step(panelView.mode, panelView.view, 1)] : [panelView.view]);
  /** The calendar whose head opened another panel, so that the choice there lands in it. */
  let opener = $state(0);

  const showsAt = (date: Date, view: Date) => {
    const [first, last] = shownPeriod(panelView.mode, view);
    return date >= first && startOf(date, 'date') <= last;
  };
  /** The calendar that shows the cursor, else the first. */
  const holder = $derived(Math.max(0, views.findIndex((view) => showsAt(panelView.cursor, view))));

  function setViewOf(index: number, next: Date): void {
    panelView.setView(index === 1 ? step(panelView.mode, next, -1) : next);
  }

  function setModeOf(index: number, next: PanelMode): void {
    if (two) {
      // The one calendar left shows the period of the head that was pressed.
      panelView.setView(views[index]);
      opener = index;
    } else if (next === base && !narrow && opener === 1) {
      panelView.setView(step(base, panelView.view, -1));
      opener = 0;
    }
    panelView.setMode(next);
  }

  function setOpen(next: boolean): void {
    if (open === next) return;
    open = next;
    onopenchange?.(next);
  }

  function reset(): void {
    picking = null;
    touched = [false, false];
    drafts = [null, null];
    hover = null;
    opener = 0;
  }

  function close(): void {
    reset();
    setOpen(false);
  }

  // A panel closed by the parent drops the same things.
  $effect(() => {
    if (popupOpen) return;
    picking = null;
    touched = [false, false];
    hover = null;
  });

  // ---- Choosing -----------------------------------------------------------------------------------------------

  /** A range that can be taken: both ends, or an end that may stay empty; not two empty ones. */
  const complete = (range: DateRange) =>
    (range[0] !== null || range[1] !== null) && range.every((date, end) => date !== null || allowEmpty[end] || off[end]);

  /**
   * Whether an end of a range can stand where it is: within the limits, let through by `disabledDate` (told `from`, when one is
   * given) and with its time. A disabled end and an empty one always can.
   */
  function fits(range: DateRange, end: End, from?: Date | null): boolean {
    const date = range[end];
    if (off[end] || !date) return true;
    if (!allowed(normalize(date), resolved.picker, end, from ?? undefined)) return false;
    return !timed || isTimeAllowed(date, disabledTimes(date, end));
  }

  /** The end that was chosen last: `disabledDate` judges it beside the other one. */
  let latest: End = 0;

  /** The ends that cannot stand in this range: it is shown, and not taken while there are any (T5). */
  function refused(range: DateRange): End[] {
    const other = (1 - latest) as End;
    return [...(fits(range, latest, range[other]) ? [] : [latest]), ...(fits(range, other) ? [] : [other])];
  }

  /** Whether an end kept from before cannot go with the one chosen now, whichever of the two `disabledDate` is asked about. */
  function misfits(range: DateRange, end: End): boolean {
    const other = (1 - end) as End;
    if (touched[end] || off[end] || !range[end] || !range[other]) return false;
    return !fits(range, end, range[other]) || !fits(range, other, range[end]);
  }

  /**
   * What is applied once an end is done (R3, R4): an end kept from before that breaks the order, or that `disabledDate` refuses
   * beside the new one, is dropped and asked again; two ends chosen now swap. A disabled end stays, and the one that breaks
   * its order is dropped.
   */
  function resolve(range: DateRange): DateRange {
    if (misfits(range, 0)) return [null, range[1]];
    if (misfits(range, 1)) return [range[0], null];
    if (!reversed(range)) return range;
    if (off[0] || (!touched[1] && !off[1])) return [range[0], null];
    if (off[1] || !touched[0]) return [null, range[1]];
    return [range[1], range[0]];
  }

  function commit(range: DateRange | null): void {
    picking = null;
    drafts = [null, null];
    const next = range ?? EMPTY;
    if (next.every((date, end) => date?.getTime() === values[end]?.getTime())) return;
    value = range;
    onchange?.(range, writeBoth(next));
  }

  const inputs: Array<HTMLInputElement | undefined> = $state([]);

  function activate(end: End, move = false): void {
    active = end;
    const date = shown[end] ?? shown[(1 - end) as End];
    if (date && popupOpen && !views.some((view) => showsAt(date, view))) panelView.setView(viewFor(end) as Date);
    if (date) panelView.cursor = date;
    if (move) inputs[end]?.focus({ preventScroll: true });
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
    picking = done ? resolve(next) : next;
    oncalendarchange?.(picking, writeBoth(picking), { range: ENDS[end] });
    return picking;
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
    const next = ([(1 - end) as End, end] as const).find((each) => !off[each] && !touched[each]);
    if (next !== undefined) {
      activate(next, true);
      return;
    }
    if (confirmed) onok?.(range);
    finish(range, end);
  }

  /** Takes the range, closes the panel and leaves the focus in the input of the end chosen last. */
  function finish(range: DateRange, end: End): void {
    commit(range);
    close();
    inputs[end]?.focus({ preventScroll: true });
  }

  /** A date or a time chosen in the panel. */
  function take(date: Date): void {
    const end = active;
    const done = !waits && !timed;
    const range = put(date, end, done);
    if (done) advance(range, end);
    // With a time and no OK the panel stays on the end (T4); the range is taken once both are chosen and in order.
    else if (!waits && touched[0] && touched[1] && !reversed(range) && refused(range).length === 0) commit(range);
  }

  function chooseDate(date: Date): void {
    if (!timed) {
      take(normalize(date));
      return;
    }
    const { hour, minute, second } = partsOf(timeBase);
    take(withTime(date, { hour, minute, second }));
  }

  const timeBase = $derived(shown[active] ?? timeOptions.defaultOpenValue ?? startOf(panelView.today, 'date'));

  function chooseTime(time: Date): void {
    panelView.cursor = time;
    take(time);
  }

  function chooseNow(): void {
    const now = normalize(new Date());
    panelView.setView(now);
    take(now);
  }

  const canConfirm = $derived.by(() => {
    const date = picking?.[active];
    if (date) return takes(date, active);
    // An end that may stay empty can be confirmed empty once the other is chosen.
    return picking !== null && allowEmpty[active] && complete(picking);
  });

  /** The OK button: takes the end asked, then the other or the range. */
  function confirm(): void {
    if (!canConfirm) return;
    const end = active;
    touched[end] = true;
    latest = end;
    const range = resolve(picking as DateRange);
    picking = range;
    advance(range, end, true);
  }

  function presetRange(preset: DateRangePreset): [Date, Date] {
    const [start, end] = typeof preset.value === 'function' ? preset.value() : preset.value;
    return [normalize(start), normalize(end)];
  }

  /** A quick choice is off when its two dates cannot be chosen together; a disabled end keeps its value. */
  function presetOff(preset: DateRangePreset): boolean {
    const dates = presetRange(preset);
    const given: DateRange = [off[0] ? values[0] : dates[0], off[1] ? values[1] : dates[1]];
    // It is judged as it would be taken: in order, the end after the start.
    const range: DateRange = !off[0] && !off[1] && reversed(given) ? [given[1], given[0]] : given;
    return !fits(range, 0) || !fits(range, 1, range[0]);
  }

  /** A quick choice gives both ends; a disabled end keeps its value. */
  function choosePreset(preset: DateRangePreset): void {
    const dates = presetRange(preset);
    touched = [true, true];
    const range = resolve([off[0] ? values[0] : dates[0], off[1] ? values[1] : dates[1]]);
    picking = range;
    drafts = [null, null];
    panelView.setView(dates[0]);
    oncalendarchange?.(range, writeBoth(range), { range: ENDS[active] });
    if (!waits) finish(range, off[active] ? ((1 - active) as End) : active);
  }

  function clear(): void {
    const kept: DateRange = [off[0] ? values[0] : null, off[1] ? values[1] : null];
    reset();
    commit(kept[0] || kept[1] ? kept : null);
    onclear?.();
    inputs[off[0] ? 1 : 0]?.focus({ preventScroll: true });
  }

  /** The date the text typed in an input reads as, when it can be chosen for that end. */
  function typedDate(end: End): Date | null {
    const draft = drafts[end];
    if (draft === null) return null;
    const read = parse(draft, patterns, calendar);
    return read && takes(normalize(read), end) ? normalize(read) : null;
  }

  function handleInput(end: End, event: Event & { currentTarget: EventTarget & HTMLInputElement }): void {
    drafts[end] = event.currentTarget.value;
    setOpen(true);
    const date = typedDate(end);
    if (date) {
      panelView.cursor = date;
      panelView.setView(end === 1 && two ? step(base, date, -1) : date);
    }
  }

  /** A typed date goes into its end without asking for the other: the field is being left. */
  function takeTyped(end: End): void {
    const typed = waits ? null : typedDate(end);
    if (typed) put(typed, end, !timed);
    drafts[end] = null;
  }

  /** What was chosen is taken when it makes a range and does not wait for OK (R4). */
  function settle(): void {
    takeTyped(0);
    takeTyped(1);
    if (!picking || waits) return;
    const range = resolve(picking);
    if (complete(range) && refused(range).length === 0) commit(range);
  }

  /**
   * A press outside closes the panel before the focus has moved: the range is settled here, or the closing would drop it.
   */
  function dismiss(): void {
    settle();
    close();
  }

  // ---- The keyboard and the focus -----------------------------------------------------------------------------

  let root: HTMLDivElement | undefined = $state();
  let panelFrame: HTMLElement | null = $state(null);
  const panels: Array<ReturnType<typeof PickerPanel> | undefined> = $state([]);

  const focusHolder = async () => {
    await tick();
    await panels[holder]?.focus();
  };

  function handleKeydown(end: End, event: KeyboardEvent): void {
    if (event.defaultPrevented || event.isComposing || off[end]) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      void focusGrid(
        () => popupOpen,
        () => panels[holder]?.focus(),
        () => panelFrame,
        tick
      );
      return;
    }
    if (event.key === 'Enter') {
      const typed = typedDate(end);
      if (typed) {
        event.preventDefault();
        active = end;
        // Enter says that this end is done.
        const range = put(typed, end, !waits);
        if (waits) confirm();
        else advance(range, end);
      } else if (picking && waits) {
        event.preventDefault();
        confirm();
      } else if (!popupOpen) setOpen(true);
      return;
    }
    if (event.key === 'Tab') {
      // Between the two inputs the panel stays; past the field it closes.
      const leaves = event.shiftKey ? end === 0 || off[0] : end === 1 || off[1];
      if (!leaves) return;
      settle();
      close();
      return;
    }
    if (event.key === 'Escape' && popupOpen) {
      event.preventDefault();
      close();
    }
  }

  const handlePanelKeydown = (event: KeyboardEvent) =>
    panelKeydown(event, panelFrame, close, inputs[active] as HTMLInputElement);

  const focusState = createFieldFocus({
    root: () => root,
    panel: () => panelFrame,
    onenter: (event) => onfocus?.(event, { range: ENDS[event.target === inputs[1] ? 1 : 0] }),
    onleave: (event) => {
      settle();
      close();
      onblur?.(event, { range: ENDS[active] });
    }
  });

  function handleRootMouseDown(event: MouseEvent): void {
    if (allOff) return;
    const target = event.target as Element;
    if (target.closest('button')) {
      event.preventDefault();
      return;
    }
    if (!inputs.includes(target as HTMLInputElement)) {
      event.preventDefault();
      inputs[off[active] ? 1 - active : active]?.focus({ preventScroll: true });
    } else if (off[inputs.indexOf(target as HTMLInputElement)]) return;
    setOpen(true);
  }

  /** Moves focus to an input: the one that is asked. */
  export function focus(options?: FocusOptions): void {
    inputs[off[active] ? 1 - active : active]?.focus(options);
  }

  /** Removes focus from the field. */
  export function blur(): void {
    inputs[0]?.blur();
    inputs[1]?.blur();
  }

  // ---- What is drawn ------------------------------------------------------------------------------------------

  const names = $derived(inputLabels ?? locale.texts.range[resolved.picker]);
  const placeholders = $derived(placeholder ?? locale.texts.range[resolved.picker]);
  const clearConfig = $derived(typeof allowClear === 'object' ? allowClear : undefined);
  const showPresent = $derived(showNow && timed);

  const rootClass = $derived(
    classList(
      'ads-picker ads-picker-range',
      `ads-picker-${sizeName}`,
      `ads-picker-${resolved.variant}`,
      resolved.status && `ads-picker-status-${resolved.status}`,
      allOff && 'ads-picker-disabled',
      popupOpen && 'ads-picker-open',
      compact && 'ads-picker-compact',
      customClass,
      classNames?.root
    )
  );

  /** The chosen ends and, under the pointer, the range that the next choice would give. */
  const marks = $derived.by(() => {
    const [start, end] = shown;
    let preview: DateRange | null = null;
    const other = shown[(1 - active) as End];
    if (hover && other && !off[active]) {
      const next: DateRange = active === 0 ? [hover, other] : [other, hover];
      const kept = (1 - active) as End;
      // Out of order the two would swap, if the other end was chosen now; one kept from before would be dropped, as one that
      // `disabledDate` refuses beside this date.
      if (misfits(next, kept)) preview = null;
      else if (!isBefore(next[1] as Date, next[0] as Date, unit, calendar)) preview = next;
      else if (order && touched[kept]) preview = [next[1], next[0]];
    }
    return { start, end, preview };
  });

  const isSelected = $derived.by(() => {
    const { start, end } = marks;
    return (date: Date, by: DateUnit) => Boolean((start && isSame(date, start, by, calendar)) || (end && isSame(date, end, by, calendar)));
  });

  const cellClass = $derived.by(() => {
    const { start, end, preview } = marks;
    return (date: Date, by: DateUnit): string => {
      const between = (from: Date, to: Date) => isBefore(from, date, by, calendar) && isBefore(date, to, by, calendar);
      const classes: string[] = [];
      if (start && end && isBefore(start, end, by, calendar)) {
        if (isSame(date, start, by, calendar)) classes.push('ads-picker-cell-range-start');
        if (isSame(date, end, by, calendar)) classes.push('ads-picker-cell-range-end');
        if (between(start, end)) classes.push('ads-picker-cell-in-range');
      }
      if (preview && classes.length === 0) {
        const [from, to] = preview as [Date, Date];
        const first = isSame(date, from, by, calendar);
        const last = isSame(date, to, by, calendar);
        if (isSelected(date, by)) {
          // The chosen end that the preview grows from takes its half of the band.
          if (first !== last) classes.push(first ? 'ads-picker-cell-hover-from' : 'ads-picker-cell-hover-to');
        } else if (first) classes.push('ads-picker-cell-hover-start');
        else if (last) classes.push('ads-picker-cell-hover-end');
        else if (between(from, to)) classes.push('ads-picker-cell-in-hover');
      }
      return classes.join(' ');
    };
  });

  const isDisabled = $derived.by(() => {
    const week = resolved.picker === 'week';
    const end = active;
    return (date: Date, type: PanelMode) => !allowed(date, week && type === 'date' ? 'week' : type, end, fixedOther(end) ?? undefined);
  });
</script>

{#snippet content(node: string | Snippet)}
  {#if typeof node === 'string'}{node}{:else}{@render node()}{/if}
{/snippet}

{#snippet endInput(end: End)}
  <span class={classList('ads-picker-end', popupOpen && active === end && 'ads-picker-end-active')}>
    <PickerInput
      autocomplete="off"
      size={12}
      bind:element={() => inputs[end], (element) => (inputs[end] = element)}
      id={id?.[ENDS[end]] ?? `${uid}-${ENDS[end]}`}
      class={classNames?.input}
      style={styleText(styles?.input)}
      type="text"
      role="combobox"
      aria-label={names[end]}
      aria-haspopup="dialog"
      aria-expanded={popupOpen && active === end}
      aria-controls={popupOpen && active === end ? panelId : undefined}
      aria-invalid={resolved.status === 'error' ? 'true' : undefined}
      value={shownTexts[end]}
      placeholder={placeholders[end]}
      disabled={off[end]}
      readonly={inputReadOnly}
      autofocus={autofocus && end === 0}
      oninput={(event) => handleInput(end, event)}
      onkeydown={(event) => handleKeydown(end, event)}
      onfocus={() => activate(end)}
      onblur={() => takeTyped(end)}
    />
  </span>
{/snippet}

{#snippet actions()}
  {#if showPresent}
    <Button type="link" size="small" class="ads-picker-today" disabled={!takes(normalize(panelView.today), active)} onclick={chooseNow}
      >{locale.texts.now}</Button
    >
  {/if}
  {#if waits}
    <Button type="primary" size="small" class="ads-picker-ok" disabled={!canConfirm} onclick={confirm}>{locale.texts.ok}</Button>
  {/if}
{/snippet}

<PickerField
  {...rest}
  role="group"
  bind:element={root}
  class={rootClass}
  style={styleText(customStyle, styles?.root)}
  {prefix}
  {suffix}
  suffixName="calendar"
  clear={allowClear === false
    ? undefined
    : {
        visible: !inputReadOnly && !allOff && values.some((date, end) => date !== null && !off[end]),
        label: clearConfig?.label ?? locale.texts.clear,
        icon: clearConfig?.clearIcon,
        tabIndex: clearConfig?.tabIndex,
        onclear: clear
      }}
  parts={{
    prefix: { class: classNames?.prefix, style: styleText(styles?.prefix) },
    suffix: { class: classNames?.suffix, style: styleText(styles?.suffix) }
  }}
  onmousedown={handleRootMouseDown}
  onfocusin={focusState.handleFocusIn}
  onfocusout={focusState.handleFocusOut}
>
  {@render endInput(0)}
  <span class="ads-picker-separator" aria-hidden="true"
    >{#if separator === undefined}<Icon name="to" />{:else}{@render content(separator)}{/if}</span
  >
  {@render endInput(1)}
</PickerField>

<Popup
  bind:open={() => popupOpen, dismiss}
  bind:panel={panelFrame}
  anchor={root ?? null}
  placement={resolved.placement}
  adjustAlign
  {container}
  layer="dropdown"
  preventBlur
  id={panelId}
  role="dialog"
  aria-label={locale.texts.rangeDialog[resolved.picker][active]}
  onfocusin={focusState.handleFocusIn}
  onfocusout={focusState.handleFocusOut}
  onkeydown={handlePanelKeydown}
>
  <PickerLayout
    inert={!popupOpen}
    presets={presets.map((preset) => ({ label: preset.label, disabled: presetOff(preset), onpick: () => choosePreset(preset) }))}
    {extraFooter}
    mode={panelView.mode}
    actions={showPresent || waits ? actions : undefined}
    {classNames}
    {styles}
  >
    {#each views as view, index (index)}
      <PickerPanel
        bind:this={() => panels[index], (panel) => (panels[index] = panel)}
        picker={resolved.picker}
        mode={panelView.mode}
        {view}
        cursor={panelView.cursor}
        {locale}
        today={panelView.today}
        showWeek={showWeek || resolved.picker === 'week'}
        {minDate}
        {maxDate}
        {isSelected}
        {isDisabled}
        {cellClass}
        hideButtons={views.length < 2 ? undefined : index === 0 ? 'next' : 'prev'}
        holdsCursor={index === holder}
        shows={(date) => views.some((each) => showsAt(date, each))}
        onkeyboard={focusHolder}
        onhover={(date) => (hover = date)}
        onview={(next) => setViewOf(index, next)}
        onmode={(next) => setModeOf(index, next)}
        oncursor={(date) => (panelView.cursor = date)}
        onpick={chooseDate}
        {cellRender}
        {prevIcon}
        {nextIcon}
        {superPrevIcon}
        {superNextIcon}
        {classNames}
        {styles}
      />
    {/each}
    {#if timed}
      <TimePanel
        time={timeBase}
        chosen={shown[active] !== null}
        options={timeOptions}
        pattern={timePattern}
        disabledTimes={disabledTimes(shown[active], active)}
        {locale}
        onchange={chooseTime}
        class={classNames?.body}
        style={styles?.body}
      />
    {/if}
  </PickerLayout>
</Popup>

<style>
  /* The two inputs share the room; a line under one marks the end that is asked (R1). */
  .ads-picker-end {
    position: relative;
    display: flex;
    flex: 1 1 0;
    min-width: 0;
  }

  .ads-picker-end-active::after {
    position: absolute;
    inset-inline: 0;
    /* On the lower border of the field, whatever its size. */
    bottom: calc(-1 * var(--_pb) - var(--ads-input-border-width));
    height: 2px;
    background: var(--ads-color-primary);
    content: '';
  }

  .ads-picker-separator {
    display: flex;
    flex: none;
    align-items: center;
    margin-inline: 8px;
    color: var(--ads-picker-icon-color);
    font-size: var(--ads-font-size-lg);
  }

  :global([dir='rtl']) .ads-picker-separator {
    transform: scaleX(-1);
  }

  @media (forced-colors: active) {
    .ads-picker-end-active::after {
      background: Highlight;
    }
  }
</style>
