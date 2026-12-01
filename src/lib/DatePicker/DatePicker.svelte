<script lang="ts" generics="Multiple extends boolean = false">
  /*
   * A field for a date, a week, a month, a quarter or a year, with a calendar in a panel (specs/date-picker.md). The field and
   * the panel are shared parts (`internal/picker-core`); this component holds the value, what is typed, what is not confirmed
   * yet and where the panel looks.
   */
  import { tick, untrack } from 'svelte';
  import Button from '../Button/Button.svelte';
  import { getCompact, setCompact } from '../internal/compact/context.js';
  import Icon from '../internal/icons/Icon.svelte';
  import { resolveOption } from '../internal/options.js';
  import {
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
  import { baseMode, PANEL_MODES, type PanelMode } from '../internal/picker-core/grid.js';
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
  import SelectionTags from '../internal/tags/SelectionTags.svelte';
  import en from './locales/en.js';
  import type { DatePickerPreset, DatePickerProps, DatePickerValue } from './types.js';

  const PICKERS = ['date', 'week', 'month', 'quarter', 'year'] as const;
  const SIZES = ['large', 'medium', 'middle', 'small', 'default'] as const;
  const VARIANTS = ['outlined', 'filled', 'borderless', 'underlined'] as const;
  const STATUSES = ['error', 'warning'] as const;
  const PLACEMENTS = ['bottomLeft', 'bottomRight', 'topLeft', 'topRight'] as const;
  /** The week is written with the year of the week, which is not always the year of its first day. */
  const FORMATS: Record<PickerType, string> = { date: 'YYYY-MM-DD', week: 'gggg-wo', month: 'YYYY-MM', quarter: 'YYYY-[Q]Q', year: 'YYYY' };

  let {
    value = $bindable(),
    multiple = undefined,
    maxTagCount = undefined,
    maxTagPlaceholder = undefined,
    tagRender = undefined,
    order = true,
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
    disabled = false,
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
    onopenchange,
    onpanelchange,
    onok,
    onclear,
    onfocus,
    onblur,
    onkeydown,
    oninput,
    classNames = undefined,
    styles = undefined,
    class: customClass = undefined,
    style: customStyle = undefined,
    id = undefined,
    'aria-invalid': ariaInvalid = undefined,
    'aria-describedby': ariaDescribedby = undefined,
    ...rest
  }: DatePickerProps<Multiple> = $props();

  const uid = $props.id();
  const panelId = `${uid}-panel`;
  // In a compact block (specs/space.md) the field is joined; what is beside its text or in its panel is not.
  const compact = getCompact();
  setCompact(undefined);

  const resolved = $derived({
    picker: resolveOption('DatePicker', 'picker', picker, PICKERS, 'date'),
    size: resolveOption('DatePicker', 'size', size ?? compact?.size ?? 'medium', SIZES, 'medium'),
    variant: resolveOption('DatePicker', 'variant', variant, VARIANTS, 'outlined'),
    status: status === undefined ? undefined : resolveOption('DatePicker', 'status', status, STATUSES, 'error'),
    placement: resolveOption('DatePicker', 'placement', placement, PLACEMENTS, 'bottomLeft'),
    mode: mode === undefined ? undefined : resolveOption('DatePicker', 'mode', mode, PANEL_MODES, 'date')
  });
  const sizeName = $derived(resolved.size === 'large' || resolved.size === 'small' ? resolved.size : 'medium');
  const calendar = $derived(locale.calendar);
  /** What one value stands for. */
  const unit = $derived<DateUnit>(resolved.picker);

  // ---- The value and its text --------------------------------------------------------------------------------

  /** A time is chosen next to the date of a date picker that holds one value. */
  const timed = $derived(!multiple && showTime !== false && resolved.picker === 'date');
  const timeOptions = $derived<TimeOptions>(typeof showTime === 'object' ? showTime : {});
  /** The pattern of the time panel: the one of `showTime`, else the one of the values, else the default. */
  const timePattern = $derived(
    timeOptions.format ?? (typeof format === 'string' ? format : Array.isArray(format) ? format[0] : undefined) ?? timeFormat(timeOptions)
  );
  /** A time is confirmed with OK unless the owner says otherwise. */
  const waits = $derived(needConfirm ?? timed);
  const defaultFormat = $derived(timed ? `YYYY-MM-DD ${timeOptions.format ?? timeFormat(timeOptions)}` : FORMATS[resolved.picker]);

  const formats = $derived(format === undefined ? [defaultFormat] : [format].flat());
  const patterns = $derived(formats.filter((entry) => typeof entry === 'string'));

  function write(date: Date): string {
    const [first] = formats;
    return typeof first === 'function' ? first(date) : formatDate(date, first, calendar);
  }

  /** The values: with `multiple` the dates of the array, else the one date or none. */
  const values = $derived<Date[]>(([value].flat() as Array<Date | null | undefined>).filter(isValidDate));
  /** The text that is typed and not taken yet. */
  let draft = $state<string | null>(null);
  /** The dates that are chosen and not confirmed yet (`needConfirm`). */
  let pending = $state<Date[] | null>(null);
  /** What the field and the panel show as chosen: what waits for OK, else the values. */
  const chosenDates = $derived(pending ?? values);
  /** The one chosen date, with `multiple` the last of them. */
  const chosen = $derived<Date | null>(chosenDates[chosenDates.length - 1] ?? null);
  // The tags show several values; the input then holds only what is typed.
  const shownText = $derived(draft ?? (!multiple && chosen ? write(chosen) : ''));

  /**
   * A value is the first moment of what is chosen: a day, the first day of a week, a month, a quarter or a year. With a time
   * it keeps the time, without the milliseconds.
   */
  const normalize = (date: Date) => (timed ? withTime(date, {}) : startOf(date, unit, calendar));

  const disabledTimes = (date: Date | null) => disabledTime?.(date) ?? {};

  /** Whether the date can be chosen as the cell or the value that stands for `type`. */
  function allowed(date: Date, type: PanelMode | 'week'): boolean {
    if (minDate && isBefore(date, minDate, type, calendar)) return false;
    if (maxDate && isBefore(maxDate, date, type, calendar)) return false;
    return !disabledDate?.(date, { type });
  }

  /** Whether the value can be taken: its date, and its time where one is chosen. */
  const takes = (date: Date) => allowed(date, resolved.picker) && (!timed || isTimeAllowed(date, disabledTimes(date)));

  const sameDate = (a: Date, b: Date) => isSame(a, b, unit, calendar);

  // ---- The panel ----------------------------------------------------------------------------------------------

  const popupOpen = $derived(open && !disabled);
  // Every opening starts from the value (or what the parent shows, or today) on the panel of the picker.
  const panelView = createPanelView({
    open: () => popupOpen,
    base: () => baseMode(resolved.picker),
    mode: () => resolved.mode,
    pickerValue: () => pickerValue,
    setPickerValue: (next) => (pickerValue = next),
    start: () => chosen,
    onpanelchange: (view, panel) => onpanelchange?.(view, panel)
  });

  function setOpen(next: boolean): void {
    if (open === next) return;
    open = next;
    onopenchange?.(next);
  }

  /** Closes the panel and drops what was not taken. */
  function close(): void {
    draft = null;
    pending = null;
    setOpen(false);
  }

  // A panel closed by the parent drops the same things.
  $effect(() => {
    if (popupOpen) return;
    untrack(() => {
      pending = null;
    });
  });

  // ---- Changing the value -------------------------------------------------------------------------------------

  /** Takes the dates as the values; tells the owner when they are others. */
  function commit(dates: Date[]): void {
    draft = null;
    pending = null;
    if (dates.length === values.length && dates.every((date, index) => date.getTime() === values[index].getTime())) return;
    if (multiple) {
      value = dates as DatePickerValue<Multiple>;
      (onchange as ((value: Date[], text: string[]) => void) | undefined)?.(dates, dates.map(write));
    } else {
      const date = dates[0] ?? null;
      value = date as DatePickerValue<Multiple>;
      (onchange as ((value: Date | null, text: string) => void) | undefined)?.(date, date ? write(date) : '');
    }
  }

  /**
   * The values with one date more: a single value is replaced; several keep the new one in order, and a date chosen again
   * on the calendar (`toggle`) is removed.
   */
  function withDate(dates: Date[], date: Date, toggle = false): Date[] {
    if (!multiple) return [date];
    if (dates.some((each) => sameDate(each, date))) return toggle ? dates.filter((each) => !sameDate(each, date)) : dates;
    const next = [...dates, date];
    return order ? next.sort((a, b) => a.getTime() - b.getTime()) : next;
  }

  /** What the panel shows as chosen: what waits for OK, else the values. */
  const timeBase = $derived(chosen ?? timeOptions.defaultOpenValue ?? startOf(panelView.today, 'date'));

  /** A date chosen in the panel, typed, or taken from a preset: it waits for OK where one is asked. */
  function take(date: Date, toggle = false): void {
    draft = null;
    const next = withDate(chosenDates, date, toggle);
    // With a time a refused moment can be reached: a day brings the time chosen so far, a time brings its day. It is shown and
    // waits, and is not taken (T5).
    if (waits || (timed && !takes(date))) {
      pending = next;
      return;
    }
    commit(next);
    // With a time or with several dates the panel stays: they are chosen one after another.
    if (timed || multiple) return;
    close();
    input?.focus({ preventScroll: true });
  }

  /** A date chosen on the calendar keeps the time chosen so far. */
  function chooseDate(date: Date): void {
    if (!timed) {
      take(normalize(date), true);
      return;
    }
    const { hour, minute, second } = partsOf(timeBase);
    take(withTime(date, { hour, minute, second }));
  }

  function chooseTime(time: Date): void {
    panelView.cursor = time;
    take(time);
  }

  /** "Today", or "Now" where a time is chosen. */
  function chooseNow(): void {
    const now = normalize(new Date());
    panelView.setView(now);
    take(now);
  }

  const canConfirm = $derived(pending !== null && pending.every(takes));

  /** Takes what is chosen and not confirmed: the OK button. */
  function confirm(): void {
    if (!canConfirm) return;
    const dates = pending as Date[];
    commit(dates);
    (onok as ((value: Date | Date[]) => void) | undefined)?.(multiple ? dates : dates[0]);
    close();
    input?.focus({ preventScroll: true });
  }

  /** The date the typed text reads as, when it can be chosen. */
  function typedDate(): Date | null {
    if (draft === null) return null;
    const read = parse(draft, patterns, calendar);
    return read && takes(normalize(read)) ? normalize(read) : null;
  }

  function handleInput(event: Event & { currentTarget: EventTarget & HTMLInputElement }): void {
    oninput?.(event);
    draft = event.currentTarget.value;
    setOpen(true);
    const date = typedDate();
    if (date) {
      panelView.cursor = date;
      panelView.setView(date);
    }
  }

  function clear(): void {
    commit([]);
    onclear?.();
    input?.focus({ preventScroll: true });
  }

  /** The remove button of a tag, and Backspace in the empty field. */
  function removeDate(date: Date): void {
    const without = (dates: Date[]) => dates.filter((each) => each !== date);
    if (pending) pending = without(pending);
    else commit(without(values));
  }

  function presetDate(preset: DatePickerPreset): Date {
    return normalize(typeof preset.value === 'function' ? preset.value() : preset.value);
  }

  function choosePreset(preset: DatePickerPreset): void {
    const date = presetDate(preset);
    if (waits || timed || multiple) panelView.setView(date);
    take(date);
  }

  // ---- The keyboard and the focus -----------------------------------------------------------------------------

  let root: HTMLDivElement | undefined = $state();
  let input: HTMLInputElement | undefined = $state();
  let panelFrame: HTMLElement | null = $state(null);
  let panel: ReturnType<typeof PickerPanel> | undefined = $state();

  function handleKeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement }): void {
    onkeydown?.(event);
    // A composing key belongs to the input method (an Enter that picks a character takes nothing).
    if (event.defaultPrevented || event.isComposing || disabled) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      void focusGrid(
        () => popupOpen,
        () => panel?.focus(),
        () => panelFrame,
        tick
      );
      return;
    }
    if (event.key === 'Enter') {
      const typed = typedDate();
      if (typed) {
        event.preventDefault();
        take(typed);
        if (waits) confirm();
      } else if (pending) {
        event.preventDefault();
        confirm();
      } else if (!popupOpen) setOpen(true);
      return;
    }
    if (event.key === 'Backspace' && multiple && !draft && !inputReadOnly && chosenDates.length > 0) {
      removeDate(chosenDates[chosenDates.length - 1]);
      return;
    }
    // Tab leaves the field for the element after it: the panel closes, and nothing in it takes the focus on the way.
    if (event.key === 'Tab') {
      takeTyped();
      close();
      return;
    }
    if (event.key === 'Escape' && popupOpen) {
      event.preventDefault();
      close();
    }
  }

  const handlePanelKeydown = (event: KeyboardEvent) => panelKeydown(event, panelFrame, close, input as HTMLInputElement);

  /** A typed date is taken when the field is left; a date that waits for OK is not. */
  function takeTyped(): void {
    const typed = waits ? null : typedDate();
    if (typed) commit(withDate(values, typed));
  }

  /**
   * A press outside closes the panel before the focus has moved: what was typed is taken here, or the closing would drop it.
   */
  function dismiss(): void {
    takeTyped();
    close();
  }

  const focusState = createFieldFocus({
    root: () => root,
    panel: () => panelFrame,
    onenter: (event) => onfocus?.(event),
    onleave: (event) => {
      takeTyped();
      close();
      onblur?.(event);
    }
  });

  function handleRootMouseDown(event: MouseEvent): void {
    if (disabled) return;
    // A press on a button of the field (clear, the removal of a tag) leaves the focus where it is.
    if ((event.target as Element).closest('button')) {
      event.preventDefault();
      return;
    }
    // A press on the frame leaves the focus in the input, as one on the input does.
    if (event.target !== input) {
      event.preventDefault();
      input?.focus({ preventScroll: true });
    }
    setOpen(true);
  }

  /** Moves focus to the field. */
  export function focus(options?: FocusOptions): void {
    input?.focus(options);
  }

  /** Removes focus from the field. */
  export function blur(): void {
    input?.blur();
  }

  // ---- What is drawn ------------------------------------------------------------------------------------------

  const clearConfig = $derived(typeof allowClear === 'object' ? allowClear : undefined);
  const showPresent = $derived(showNow && resolved.picker === 'date');
  const invalid = $derived(resolved.status === 'error');
  // A field of several values says them as its description: its text holds only what is typed.
  const describedBy = $derived(
    [ariaDescribedby, multiple && chosenDates.length > 0 ? `${uid}-values` : undefined].filter(Boolean).join(' ') || undefined
  );

  const rootClass = $derived(
    classList(
      'ads-picker',
      `ads-picker-${sizeName}`,
      `ads-picker-${resolved.variant}`,
      resolved.status && `ads-picker-status-${resolved.status}`,
      disabled && 'ads-picker-disabled',
      popupOpen && 'ads-picker-open',
      multiple && 'ads-picker-multiple',
      compact && 'ads-picker-compact',
      customClass,
      classNames?.root
    )
  );

  const isSelected = $derived.by(() => {
    const marked = chosenDates;
    return (date: Date, by: DateUnit) => marked.some((each) => isSame(date, each, by, calendar));
  });
  const isDisabled = $derived.by(() => {
    const week = resolved.picker === 'week';
    return (date: Date, type: PanelMode) => !allowed(date, week && type === 'date' ? 'week' : type);
  });
</script>

{#snippet tagText(date: Date)}{write(date)}{/snippet}

{#snippet customTag(date: Date, closable: boolean, onclose: () => void)}
  {@render tagRender!({ value: date, label: write(date), closable, onclose })}
{/snippet}

{#snippet restText(omitted: Date[])}
  {#if maxTagPlaceholder === undefined}
    {`+ ${omitted.length} ...`}
  {:else if typeof maxTagPlaceholder === 'string'}
    {maxTagPlaceholder}
  {:else}
    {@render maxTagPlaceholder(omitted)}
  {/if}
{/snippet}

{#snippet removeIcon()}<Icon name="remove" />{/snippet}

{#snippet actions()}
  {#if showPresent}
    <Button type="link" size="small" class="ads-picker-today" disabled={!takes(normalize(panelView.today))} onclick={chooseNow}
      >{timed ? locale.texts.now : locale.texts.today}</Button
    >
  {/if}
  {#if waits}
    <Button type="primary" size="small" class="ads-picker-ok" disabled={!canConfirm} onclick={confirm}>{locale.texts.ok}</Button>
  {/if}
{/snippet}

{#snippet field()}
  <PickerInput
    autocomplete="off"
    size={multiple ? 1 : 12}
    {...rest}
    id={id ?? `${uid}-input`}
    bind:element={input}
    class={classNames?.input}
    style={styleText(styles?.input)}
    type="text"
    role="combobox"
    aria-haspopup="dialog"
    aria-expanded={popupOpen}
    aria-controls={popupOpen ? panelId : undefined}
    aria-invalid={invalid ? 'true' : ariaInvalid}
    aria-describedby={describedBy}
    value={shownText}
    placeholder={multiple && chosenDates.length > 0 ? undefined : (placeholder ?? locale.texts.placeholder[resolved.picker])}
    {disabled}
    readonly={inputReadOnly}
    oninput={handleInput}
    onkeydown={handleKeydown}
  />
{/snippet}

<PickerField
  bind:element={root}
  class={rootClass}
  style={styleText(customStyle, styles?.root)}
  {prefix}
  {suffix}
  suffixName="calendar"
  clear={allowClear === false
    ? undefined
    : {
        visible: values.length > 0 && !disabled && !inputReadOnly,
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
  {#if multiple}
    <div
      class={classList('ads-picker-values', `ads-picker-values-${sizeName}`, maxTagCount === 'responsive' && 'ads-picker-values-responsive')}
    >
      <SelectionTags
        items={chosenDates}
        maxCount={maxTagCount}
        keep=":scope > .ads-picker-search"
        name="ads-picker-tag"
        closable={() => !disabled && !inputReadOnly}
        title={write}
        removeLabel={(date) => `${locale.texts.remove} ${write(date)}`}
        onremove={removeDate}
        text={tagText}
        custom={tagRender ? customTag : undefined}
        {restText}
        {removeIcon}
      />
      <span class={classList('ads-picker-search', chosenDates.length === 0 && 'ads-picker-search-empty')} data-value={draft ?? ''}>
        {@render field()}
      </span>
      <span hidden id="{uid}-values">{chosenDates.map(write).join(', ')}</span>
    </div>
  {:else}
    {@render field()}
  {/if}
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
  aria-label={locale.texts.dialog[resolved.picker]}
  onfocusin={focusState.handleFocusIn}
  onfocusout={focusState.handleFocusOut}
  onkeydown={handlePanelKeydown}
>
  <PickerLayout
    inert={!popupOpen}
    presets={presets.map((preset) => ({ label: preset.label, disabled: !takes(presetDate(preset)), onpick: () => choosePreset(preset) }))}
    {extraFooter}
    mode={panelView.mode}
    actions={showPresent || waits ? actions : undefined}
    {classNames}
    {styles}
  >
    <PickerPanel
      bind:this={panel}
      picker={resolved.picker}
      mode={panelView.mode}
      view={panelView.view}
      cursor={panelView.cursor}
      {locale}
      today={panelView.today}
      showWeek={showWeek || resolved.picker === 'week'}
      {minDate}
      {maxDate}
      {isSelected}
      {isDisabled}
      onview={panelView.setView}
      onmode={panelView.setMode}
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
    {#if timed}
      <TimePanel
        time={timeBase}
        chosen={chosen !== null}
        options={timeOptions}
        pattern={timePattern}
        disabledTimes={disabledTimes(chosen)}
        {locale}
        onchange={chooseTime}
        class={classNames?.body}
        style={styles?.body}
      />
    {/if}
  </PickerLayout>
</Popup>

<style>
  /* The tags of several values and the input after them (specs/date-picker.md, M1); the row wraps like the one of a Select. */
  .ads-picker-values {
    --_tag-h: var(--ads-select-tag-height);

    position: relative;
    display: flex;
    flex: 1 1 auto;
    flex-wrap: wrap;
    align-content: center;
    align-items: center;
    gap: var(--ads-select-tag-gap);
    box-sizing: border-box;
    min-width: 0;
    min-height: var(--_tag-h);
  }

  .ads-picker-values-large {
    --_tag-h: var(--ads-select-tag-height-lg);
  }

  .ads-picker-values-small {
    --_tag-h: var(--ads-select-tag-height-sm);
  }

  .ads-picker-search {
    position: relative;
    display: inline-grid;
    flex: 0 1 auto;
    max-width: 100%;
    height: var(--_tag-h);
    align-items: center;
    margin-inline-start: calc(var(--ads-input-padding-inline) - var(--ads-select-multiple-padding-inline));
  }

  /* An invisible copy of the typed text gives the input its width. */
  .ads-picker-search::after {
    content: attr(data-value) ' ';
    grid-area: 1 / 1;
    min-width: 4px;
    visibility: hidden;
    white-space: pre;
    pointer-events: none;
  }

  .ads-picker-search > :global(.ads-picker-input) {
    grid-area: 1 / 1;
    width: 0;
    min-width: 100%;
  }

  /* With nothing chosen the input takes the row and shows the placeholder. */
  .ads-picker-search-empty {
    flex: 1 1 auto;
  }

  /* One row that shows as many tags as fit (`maxTagCount="responsive"`). */
  .ads-picker-values-responsive {
    flex-wrap: nowrap;
    overflow: hidden;
  }

  .ads-picker-values-responsive .ads-picker-search {
    grid-template-columns: minmax(0, auto);
    flex: none;
    overflow: hidden;
  }

  .ads-picker-values-responsive .ads-picker-search-empty {
    flex: 1 1 auto;
  }
</style>
