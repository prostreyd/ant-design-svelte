<script lang="ts">
  import { pickLocale } from '../internal/config/locale.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  /*
   * A field for a start and an end (specs/date-picker.md, R1 to R5): two inputs and two calendars side by side. The ends are
   * chosen one after the other; the value changes once, when the range is complete.
   */
  import { tick } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Button from '../Button/Button.svelte';
  import { getCompact, setCompact } from '../internal/compact/context.js';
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
    validDate,
    withTime,
    type DateUnit
  } from '../internal/picker-core/adapter.js';
  import { baseMode, isAbove, isAllRefused, nearestDate, PANEL_MODES, shownPeriod, type PanelMode } from '../internal/picker-core/grid.js';
  import type { PickerType } from '../internal/picker-core/locale.js';
  import PickerField from '../internal/picker-core/PickerField.svelte';
  import PickerLayout from '../internal/picker-core/PickerLayout.svelte';
  import PickerPanel from '../internal/picker-core/PickerPanel.svelte';
  import { createFieldFocus, createPanelView, focusGrid, LEAST_HEIGHT, panelKeydown } from '../internal/picker-core/popup.svelte.js';
  import { createRangePicker, EMPTY_RANGE, givenId, type End } from '../internal/picker-core/range.svelte.js';
  import RangeInputs from '../internal/picker-core/RangeInputs.svelte';
  import { columnsOf, givenFormats, inColumns, isTimeAllowed, ownTimeFormat, timeFormat, timeSize, type TimeOptions } from '../internal/picker-core/time.js';
  import TimePanel from '../internal/picker-core/TimePanel.svelte';
  import Popup from '../internal/popup/Popup.svelte';
  import { classList, styleText } from '../internal/semantic.js';
  import { getFieldStatus, pickStatus } from '../internal/status/context.js';
  import en from './locales/en.js';
  import type { DateRange, DateRangePickerProps, DateRangePreset } from './types.js';

  const PICKERS = ['date', 'week', 'month', 'quarter', 'year'] as const;
  const SIZES = ['large', 'medium', 'middle', 'small', 'default'] as const;
  const VARIANTS = ['outlined', 'filled', 'borderless', 'underlined'] as const;
  const STATUSES = ['error', 'warning'] as const;
  const PLACEMENTS = ['bottomLeft', 'bottomRight', 'topLeft', 'topRight'] as const;
  const FORMATS: Record<PickerType, string> = { date: 'YYYY-MM-DD', week: 'gggg-wo', month: 'YYYY-MM', quarter: 'YYYY-[Q]Q', year: 'YYYY' };
  const ENDS = ['start', 'end'] as const;
  /**
   * Under these widths of the window there is room for one calendar only: two calendars of 288px with a margin, and what
   * stands beside them (the column of quick choices, the columns of a time).
   */
  const TWO_CALENDARS = 600;
  const BESIDE = { presets: 120, time: 168 };

  let {
    value = $bindable(),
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
    disabled: disabledProp = undefined,
    allowEmpty = [false, false],
    separator: separatorOwn = undefined,
    order = true,
    inputReadOnly = false,
    allowClear: allowClearOwn = undefined,
    size = undefined,
    variant = undefined,
    status = undefined,
    prefix = undefined,
    suffix: suffixOwn = undefined,
    prevIcon = undefined,
    nextIcon = undefined,
    superPrevIcon = undefined,
    superNextIcon = undefined,
    cellRender = undefined,
    extraFooter = undefined,
    open = $bindable(false),
    placement = 'bottomLeft',
    container = undefined,
    locale: localeOwn = undefined,
    onchange,
    oncalendarchange,
    onok,
    onopenchange,
    onpanelchange,
    onclear,
    onfocus,
    onblur,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    id = undefined,
    autofocus = false,
    // A group cannot be required or invalid, so what a `Form.Item` says of the field goes to the two inputs (A5).
    'aria-required': required = undefined,
    'aria-invalid': ariaInvalid = undefined,
    'aria-describedby': describedby = undefined,
    ...rest
  }: DateRangePickerProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The status of the form item around it, for a field with none of its own (specs/form.md, S1).
  const itemStatus = getFieldStatus();
  const shownStatus = $derived(pickStatus(status, itemStatus));
  // The own language, else the one of the providers above when it has a calendar, else English (ConfigProvider, C6).
  const locale = $derived(pickLocale('DateRangePicker', localeOwn, config.current.locale, en));
  // The look of the `rangePicker` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.rangePicker as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const allowClear = $derived(pick(allowClearOwn, preset?.allowClear as typeof allowClearOwn, true));
  const suffix = $derived(pick(suffixOwn, preset?.suffix as typeof suffixOwn, undefined));
  const separator = $derived(pick(separatorOwn, preset?.separator as typeof separatorOwn, undefined));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  const disabled = $derived(pick(disabledProp, config.current.componentDisabled, false));

  const uid = $props.id();
  const panelId = `${uid}-panel`;
  const compact = getCompact();
  setCompact(undefined);
  // On a narrow screen a block with a date or time field takes a column (C17).
  $effect(() => compact?.addPicker());

  const resolved = $derived({
    picker: resolveOption('DateRangePicker', 'picker', picker, PICKERS, 'date'),
    size: resolveOption('DateRangePicker', 'size', size ?? compact?.size ?? fromList(config.current.componentSize, SIZES) ?? 'medium', SIZES, 'medium'),
    variant: resolveOption('DateRangePicker', 'variant', variant ?? (preset?.variant as typeof variant) ?? fromList(config.current.variant, VARIANTS) ?? 'outlined', VARIANTS, 'outlined'),
    status: shownStatus === undefined ? undefined : resolveOption('DateRangePicker', 'status', shownStatus, STATUSES, 'error'),
    placement: resolveOption('DateRangePicker', 'placement', placement, PLACEMENTS, 'bottomLeft'),
    mode: mode === undefined ? undefined : resolveOption('DateRangePicker', 'mode', mode, PANEL_MODES, 'date')
  });
  const sizeName = $derived(resolved.size === 'large' || resolved.size === 'small' ? resolved.size : 'medium');
  const calendar = $derived(locale.calendar);
  const unit = $derived<DateUnit>(resolved.picker);
  const base = $derived(baseMode(resolved.picker));

  // ---- The value and its text --------------------------------------------------------------------------------

  const timed = $derived(Boolean(showTime) && resolved.picker === 'date');
  const timeOptions = $derived<TimeOptions>(typeof showTime === 'object' ? showTime : {});
  const given = $derived(givenFormats(format));
  const timePattern = $derived(
    ownTimeFormat(timeOptions) ?? (typeof given[0] === 'string' ? given[0] : undefined) ?? timeFormat(timeOptions)
  );
  const waits = $derived(needConfirm ?? timed);
  const defaultFormat = $derived(timed ? `YYYY-MM-DD ${timeFormat(timeOptions)}` : FORMATS[resolved.picker]);
  const formats = $derived(given.length > 0 ? given : [defaultFormat]);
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
    value ? [isValidDate(value[0]) ? value[0] : null, isValidDate(value[1]) ? value[1] : null] : EMPTY_RANGE
  );

  /** The date under the pointer. */
  let hover = $state<Date | null>(null);

  const normalize = (date: Date) => (timed ? withTime(date, {}) : startOf(date, unit, calendar));

  /** "Today", or "Now", for the moment of it (T4). */
  const present = (moment: Date) => inColumns(moment, columnsOf(timePattern, timeOptions));
  const disabledTimes = (date: Date | null, end: End) => disabledTime?.(date, ENDS[end]) ?? {};

  /** Whether the cell or the value that stands for `type` lies past a limit, or past a disabled other end, as a whole. */
  function isOutside(date: Date, type: PanelMode | 'week', end: End): boolean {
    if (minDate && isBefore(date, minDate, type, calendar)) return true;
    if (maxDate && isBefore(maxDate, date, type, calendar)) return true;
    const other = (1 - end) as End;
    // A disabled end cannot move, so the order is kept by the choice.
    const fixed = off[other] ? range.shown[other] : null;
    if (!order || !fixed) return false;
    return end === 0 ? isBefore(fixed, date, type, calendar) : isBefore(date, fixed, type, calendar);
  }

  const isRefused = (date: Date, type: PanelMode | 'week', from: Date | undefined) => Boolean(disabledDate?.(date, { type, from }));

  /**
   * Whether the date can be chosen for an end, as the cell or the value that stands for `type`; `from` is the end it has to go
   * with.
   */
  const allowed = (date: Date, type: PanelMode | 'week', end: End, from: Date | undefined) =>
    !isOutside(date, type, end) && !isRefused(date, type, from);

  /** Whether a cell is off. One of a panel above (a month, a year) is refused when everything in it is (P6). */
  const isOff = (date: Date, type: PanelMode | 'week', end: End, from: Date | undefined) =>
    isOutside(date, type, end) ||
    (isRefused(date, type, from) &&
      (!isAbove(type, unit) || isAllRefused(date, type, unit, calendar, (each) => isRefused(each, type, from))));

  /** Today, or the limit nearest to it. */
  const nearest = (date: Date) => nearestDate(date, validDate(minDate), validDate(maxDate));

  /** Whether the range ends before it starts and the order matters. With a time the moments are compared. */
  function reversed([start, end]: DateRange): boolean {
    if (!order || !start || !end) return false;
    return timed ? end < start : isBefore(end, start, unit, calendar);
  }

  /** Whether a date and a time can be the value of an end: a disabled other end cannot move out of their way. */
  function takes(date: Date, end: End): boolean {
    if (!allowed(date, resolved.picker, end, range.fixedOther(end) ?? undefined)) return false;
    if (!timed) return true;
    const other = (1 - end) as End;
    if (off[other] && reversed(end === 0 ? [date, range.shown[other]] : [range.shown[other], date])) return false;
    return isTimeAllowed(date, disabledTimes(date, end));
  }

  /** Whether a date can stand at an end: within the limits, let through by `disabledDate` and with its time. */
  const stands = (date: Date, end: End, from: Date | undefined) =>
    allowed(normalize(date), resolved.picker, end, from) && (!timed || isTimeAllowed(date, disabledTimes(date, end)));

  // ---- Choosing -----------------------------------------------------------------------------------------------

  const popupOpen = $derived(open && !allOff);

  function setOpen(next: boolean): void {
    if (open === next) return;
    open = next;
    onopenchange?.(next);
  }

  let root: HTMLDivElement | undefined = $state();
  let panelFrame: HTMLElement | null = $state(null);
  const inputs: Array<HTMLInputElement | undefined> = $state([]);
  const panels: Array<ReturnType<typeof PickerPanel> | undefined> = $state([]);

  const focusHolder = async () => {
    await tick();
    await panels[holder]?.focus();
  };

  const range = createRangePicker({
    open: () => popupOpen,
    setOpen,
    values: () => values,
    whole: normalize,
    off: () => off,
    allowEmpty: () => allowEmpty ?? [false, false],
    waits: () => waits,
    timed: () => timed,
    reversed,
    takes,
    stands,
    read: (text) => {
      const read = parse(text, patterns, calendar);
      return read && normalize(read);
    },
    change: (next, ends) => {
      value = next;
      onchange?.(next, writeBoth(ends));
    },
    calendarChange: (next, end) => oncalendarchange?.(next, writeBoth(next), { range: ENDS[end] }),
    confirmed: (next) => onok?.(next),
    cleared: () => onclear?.(),
    show: (date, end) => {
      panelView.cursor = date;
      panelView.setView(end === 1 && two ? step(base, date, -1) : date);
    },
    presetShown: (start) => panelView.setView(start),
    asked: (shown, end) => {
      // A typed date stays in sight and under the cursor: the focus may only have come back from another window (R4).
      const date = dateOf(end) ?? shown;
      if (date && popupOpen && !views.some((view) => showsAt(date, view))) panelView.setView(viewFor(end) as Date);
      if (date) panelView.cursor = date;
    },
    dropped: () => {
      hover = null;
      opener = 0;
    },
    input: (end) => inputs[end],
    focusPanel: () =>
      void focusGrid(
        () => popupOpen,
        () => panels[holder]?.focus(),
        () => panelFrame,
        tick
      )
  });

  // ---- The panel ----------------------------------------------------------------------------------------------

  let narrow = $state(false);
  const narrowQuery = $derived(
    `(max-width: ${TWO_CALENDARS + (presets?.length > 0 ? BESIDE.presets : 0) + (timed ? BESIDE.time : 0)}px)`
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

  /** The date of an end: typed, also pasted into the closed field (F2), or chosen. */
  const dateOf = (end: End) => range.typed(end) ?? range.shown[end];

  /** Where an opening, or the change of the end asked, puts the first calendar: the end asked stands in the second. */
  function viewFor(end: End): Date | null {
    const date = dateOf(end);
    if (!date) return range.shown[(1 - end) as End];
    return end === 1 && !narrow ? step(base, date, -1) : date;
  }

  const panelView = createPanelView({
    open: () => popupOpen,
    base: () => base,
    mode: () => resolved.mode,
    pickerValue: () => validDate(pickerValue),
    setPickerValue: (next) => (pickerValue = next),
    start: () => dateOf(range.active) ?? viewFor(range.active),
    startView: () => viewFor(range.active),
    nearest,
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

  /** Another panel; `view`: the period it shows, that of the head that was pressed unless a choice gave another. */
  function setModeOf(index: number, next: PanelMode, view = views[index]): void {
    if (two) {
      opener = index;
    } else if (next === base && !narrow && opener === 1) {
      view = step(base, view, -1);
      opener = 0;
    }
    panelView.setMode(next, view);
  }

  // A panel closed by the parent drops the mark under the pointer.
  $effect(() => {
    if (!popupOpen) hover = null;
  });

  function chooseDate(date: Date): void {
    if (!timed) {
      range.take(normalize(date));
      return;
    }
    const { hour, minute, second } = partsOf(timeBase);
    range.take(withTime(date, { hour, minute, second }));
  }

  const timeBase = $derived(dateOf(range.active) ?? validDate(timeOptions.defaultOpenValue) ?? startOf(nearest(panelView.today), 'date'));

  function chooseTime(time: Date): void {
    panelView.cursor = time;
    range.take(time);
  }

  function chooseNow(): void {
    const now = present(new Date());
    panelView.setView(now);
    range.take(now);
  }

  function presetRange(preset: DateRangePreset): [Date, Date] {
    const [start, end] = typeof preset.value === 'function' ? preset.value() : preset.value;
    return [normalize(start), normalize(end)];
  }

  // ---- The keyboard and the focus -----------------------------------------------------------------------------

  const handlePanelKeydown = (event: KeyboardEvent) =>
    panelKeydown(event, panelFrame, range, inputs[range.active] as HTMLInputElement);

  const focusState = createFieldFocus({
    root: () => root,
    panel: () => panelFrame,
    onenter: (event) => onfocus?.(event, { range: ENDS[event.target === inputs[1] ? 1 : 0] }),
    onleave: (event) => {
      range.leave();
      onblur?.(event, { range: ENDS[range.active] });
    }
  });

  /** Moves focus to an input: the one that is asked. */
  export function focus(options?: FocusOptions): void {
    inputs[range.reachable()]?.focus(options);
  }

  /** Removes focus from the field. */
  export function blur(): void {
    inputs[0]?.blur();
    inputs[1]?.blur();
  }

  // ---- What is drawn ------------------------------------------------------------------------------------------

  const inputSize = $derived(timeSize(formats[0], calendar, 12));

  function inputOf(end: End): HTMLInputAttributes & { description?: string } {
    return {
      autocomplete: 'off',
      size: inputSize,
      id: givenId(id, ENDS[end]) ?? `${uid}-${ENDS[end]}`,
      class: classNames?.input,
      style: styleText(styles?.input),
      type: 'text',
      role: 'combobox',
      'aria-label': names[end],
      'aria-haspopup': 'dialog',
      'aria-expanded': popupOpen && range.active === end,
      'aria-controls': popupOpen && range.active === end ? panelId : undefined,
      'aria-required': required,
      'aria-invalid': resolved.status === 'error' ? 'true' : ariaInvalid,
      'aria-describedby': describedby,
      description: write(range.shown[end]),
      value: shownTexts[end],
      placeholder: placeholders[end],
      disabled: off[end],
      readonly: inputReadOnly,
      autofocus: autofocus && end === 0,
      oninput: (event) => range.type(end, event.currentTarget.value),
      onkeydown: (event) => range.keydown(end, event),
      onfocus: () => range.activate(end),
      onblur: () => range.blurred(end)
    };
  }

  /** What the inputs show: what is typed, else what is chosen. */
  const shownTexts = $derived<[string, string]>([
    range.drafts[0] ?? write(range.shown[0]),
    range.drafts[1] ?? write(range.shown[1])
  ]);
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
    const [start, end] = range.shown;
    const active = range.active;
    let preview: DateRange | null = null;
    const other = range.shown[(1 - active) as End];
    if (hover && other && !off[active]) {
      const next: DateRange = active === 0 ? [hover, other] : [other, hover];
      const kept = (1 - active) as End;
      // Out of order the two would swap, if the other end was chosen now; one kept from before would be dropped, as one that
      // `disabledDate` refuses beside this date.
      if (range.misfits(next, kept)) preview = null;
      else if (!isBefore(next[1] as Date, next[0] as Date, unit, calendar)) preview = next;
      else if (order && range.touched[kept]) preview = [next[1], next[0]];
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
      // Under the pointer the range that would result stands in place of the chosen one.
      const [from, to] = preview ?? [start, end];
      if (!from || !to || !isBefore(from, to, by, calendar)) return '';
      const chosen = isSelected(date, by);
      const first = isSame(date, from, by, calendar);
      const last = isSame(date, to, by, calendar);
      // A week is a row: the one of a chosen end is filled, any other is shaded whole.
      if (by === 'week' && chosen) return '';
      if (between(from, to) || (by === 'week' && (first || last))) return preview ? 'ads-picker-cell-in-hover' : 'ads-picker-cell-in-range';
      if (!first && !last) return '';
      if (!preview) return first ? 'ads-picker-cell-range-start' : 'ads-picker-cell-range-end';
      // The chosen end that the preview grows from takes its half of the band.
      if (chosen) return first ? 'ads-picker-cell-hover-from' : 'ads-picker-cell-hover-to';
      return first ? 'ads-picker-cell-hover-start' : 'ads-picker-cell-hover-end';
    };
  });

  const isDisabled = $derived.by(() => {
    const week = resolved.picker === 'week';
    const end = range.active;
    return (date: Date, type: PanelMode) =>
      isOff(date, week && type === 'date' ? 'week' : type, end, range.fixedOther(end) ?? undefined);
  });
</script>

{#snippet actions()}
  {#if showPresent}
    <Button type="link" size="small" class="ads-picker-today" disabled={!takes(present(panelView.today), range.active)} onclick={chooseNow}
      >{locale.texts.now}</Button
    >
  {/if}
  {#if waits}
    <Button type="primary" size="small" class="ads-picker-ok" disabled={!range.canConfirm} onclick={range.confirm}>{locale.texts.ok}</Button>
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
        visible: !allOff && values.some((date, end) => date !== null && !off[end]),
        label: clearConfig?.label ?? locale.texts.clear,
        icon: clearConfig?.clearIcon,
        tabIndex: clearConfig?.tabIndex,
        onclear: range.clear
      }}
  parts={{
    prefix: { class: classNames?.prefix, style: styleText(styles?.prefix) },
    suffix: { class: classNames?.suffix, style: styleText(styles?.suffix) }
  }}
  onmousedown={range.press}
  onfocusin={focusState.handleFocusIn}
  onfocusout={focusState.handleFocusOut}
>
  <RangeInputs
    marked={popupOpen ? range.active : null}
    {separator}
    input={inputOf}
    onformreset={range.drop}
    element={(end) => inputs[end]}
    onelement={(end, element) => (inputs[end] = element)}
  />
</PickerField>

<Popup
  bind:open={() => popupOpen, range.leave}
  bind:panel={panelFrame}
  anchor={root ?? null}
  placement={resolved.placement}
  adjustAlign
  keepInHeight={LEAST_HEIGHT}
  {container}
  layer="dropdown"
  preventBlur
  id={panelId}
  role="dialog"
  aria-label={locale.texts.rangeDialog[resolved.picker][range.active]}
  onfocusin={focusState.handleFocusIn}
  onfocusout={focusState.handleFocusOut}
  onkeydown={handlePanelKeydown}
>
  <PickerLayout
    inert={!popupOpen}
    presets={(presets ?? []).map((preset) => ({
      label: preset.label,
      disabled: range.presetOff(presetRange(preset)),
      onpick: () => range.choosePreset(presetRange(preset))
    }))}
    {extraFooter}
    mode={panelView.mode}
    actions={showPresent || waits ? actions : undefined}
    {classNames}
    {styles}
  >
    {#each views as view, index (index)}
      <PickerPanel
        bind:this={() => panels[index], (panel) => (panels[index] = panel)}
        open={popupOpen}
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
        onmode={(next, shown) => setModeOf(index, next, shown)}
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
        chosen={dateOf(range.active) !== null}
        options={timeOptions}
        pattern={timePattern}
        disabledTimes={disabledTimes(dateOf(range.active), range.active)}
        {locale}
        onchange={chooseTime}
        range={ENDS[range.active]}
        open={popupOpen}
        class={classNames?.body}
        style={styles?.body}
      />
    {/if}
  </PickerLayout>
</Popup>
