<script lang="ts" generics="Multiple extends boolean = false">
  import { pickLocale } from '../internal/config/locale.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  /*
   * A field for a date, a week, a month, a quarter or a year, with a calendar in a panel (specs/date-picker.md). The field and
   * the panel are shared parts (`internal/picker-core`); this component holds the value, what is typed, what is not confirmed
   * yet and where the panel looks.
   */
  import { tick } from 'svelte';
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
    validDate,
    withTime,
    type DateUnit
  } from '../internal/picker-core/adapter.js';
  import { baseMode, isAbove, isAllRefused, nearestDate, PANEL_MODES, type PanelMode } from '../internal/picker-core/grid.js';
  import type { PickerType } from '../internal/picker-core/locale.js';
  import PickerField from '../internal/picker-core/PickerField.svelte';
  import PickerInput from '../internal/picker-core/PickerInput.svelte';
  import PickerLayout from '../internal/picker-core/PickerLayout.svelte';
  import PickerPanel from '../internal/picker-core/PickerPanel.svelte';
  import { createFieldFocus, createPanelView, focusGrid, LEAST_HEIGHT, panelKeydown } from '../internal/picker-core/popup.svelte.js';
  import { createSinglePicker } from '../internal/picker-core/single.svelte.js';
  import { columnsOf, givenFormats, inColumns, isTimeAllowed, ownTimeFormat, timeFormat, timeSize, type TimeOptions } from '../internal/picker-core/time.js';
  import TimePanel from '../internal/picker-core/TimePanel.svelte';
  import Popup from '../internal/popup/Popup.svelte';
  import { classList, styleText } from '../internal/semantic.js';
  import { getFieldStatus, pickStatus } from '../internal/status/context.js';
  import SelectionTags from '../internal/tags/SelectionTags.svelte';
  import en from './locales/en.js';
  import { announceTexts } from '../internal/picker-core/locales/en.js';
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
    disabled: disabledProp = undefined,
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
    onopenchange,
    onpanelchange,
    onok,
    onclear,
    onfocus,
    onblur,
    onkeydown,
    oninput,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    id = undefined,
    'aria-invalid': ariaInvalid = undefined,
    'aria-describedby': ariaDescribedby = undefined,
    ...rest
  }: DatePickerProps<Multiple> = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The status of the form item around it, for a field with none of its own (specs/form.md, S1).
  const itemStatus = getFieldStatus();
  const shownStatus = $derived(pickStatus(status, itemStatus));
  // The own language, else the one of the providers above when it has a calendar, else English (ConfigProvider, C6).
  const locale = $derived(pickLocale('DatePicker', localeOwn, config.current.locale, en));
  // The look of the `datePicker` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.datePicker as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const allowClear = $derived(pick(allowClearOwn, preset?.allowClear as typeof allowClearOwn, true));
  const suffix = $derived(pick(suffixOwn, preset?.suffix as typeof suffixOwn, undefined));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  const disabled = $derived(pick(disabledProp, config.current.componentDisabled, false));

  const uid = $props.id();
  const panelId = `${uid}-panel`;
  // In a compact block (specs/space.md) the field is joined; what is beside its text or in its panel is not.
  const compact = getCompact();
  setCompact(undefined);
  // On a narrow screen a block with a date or time field takes a column (C17).
  $effect(() => compact?.addPicker());

  const resolved = $derived({
    picker: resolveOption('DatePicker', 'picker', picker, PICKERS, 'date'),
    size: resolveOption('DatePicker', 'size', size ?? compact?.size ?? fromList(config.current.componentSize, SIZES) ?? 'medium', SIZES, 'medium'),
    variant: resolveOption('DatePicker', 'variant', variant ?? (preset?.variant as typeof variant) ?? fromList(config.current.variant, VARIANTS) ?? 'outlined', VARIANTS, 'outlined'),
    status: shownStatus === undefined ? undefined : resolveOption('DatePicker', 'status', shownStatus, STATUSES, 'error'),
    placement: resolveOption('DatePicker', 'placement', placement, PLACEMENTS, 'bottomLeft'),
    mode: mode === undefined ? undefined : resolveOption('DatePicker', 'mode', mode, PANEL_MODES, 'date')
  });
  const sizeName = $derived(resolved.size === 'large' || resolved.size === 'small' ? resolved.size : 'medium');
  const calendar = $derived(locale.calendar);
  /** What one value stands for. */
  const unit = $derived<DateUnit>(resolved.picker);

  // ---- The value and its text --------------------------------------------------------------------------------

  /** A time is chosen next to the date of a date picker that holds one value. */
  const timed = $derived(!multiple && Boolean(showTime) && resolved.picker === 'date');
  const timeOptions = $derived<TimeOptions>(typeof showTime === 'object' ? showTime : {});
  const given = $derived(givenFormats(format));
  /** The pattern of the time panel: the one of `showTime`, else the one of the values, else the default. */
  const timePattern = $derived(
    ownTimeFormat(timeOptions) ?? (typeof given[0] === 'string' ? given[0] : undefined) ?? timeFormat(timeOptions)
  );
  /** A time is confirmed with OK unless the owner says otherwise. */
  const waits = $derived(needConfirm ?? timed);
  const defaultFormat = $derived(timed ? `YYYY-MM-DD ${timeFormat(timeOptions)}` : FORMATS[resolved.picker]);

  const formats = $derived(given.length > 0 ? given : [defaultFormat]);
  const patterns = $derived(formats.filter((entry) => typeof entry === 'string'));

  function write(date: Date): string {
    const [first] = formats;
    return typeof first === 'function' ? first(date) : formatDate(date, first, calendar);
  }

  /** The values: with `multiple` the dates of the array, else the one date or none. */
  const values = $derived<Date[]>(([value].flat() as Array<Date | null | undefined>).filter(isValidDate));

  /**
   * A value is the first moment of what is chosen: a day, the first day of a week, a month, a quarter or a year. With a time
   * it keeps the time, without the milliseconds.
   */
  const normalize = (date: Date) => (timed ? withTime(date, {}) : startOf(date, unit, calendar));

  /** "Today", or "Now", for the moment of it (T4). */
  const present = (moment: Date) => (timed ? inColumns(moment, columnsOf(timePattern, timeOptions)) : normalize(moment));

  const disabledTimes = (date: Date | null) => disabledTime?.(date) ?? {};

  /** Whether the cell or the value that stands for `type` lies past a limit as a whole. */
  const isOutside = (date: Date, type: PanelMode | 'week') =>
    Boolean((minDate && isBefore(date, minDate, type, calendar)) || (maxDate && isBefore(maxDate, date, type, calendar)));

  const isRefused = (date: Date, type: PanelMode | 'week') => Boolean(disabledDate?.(date, { type }));

  /** Whether the date can be chosen as the cell or the value that stands for `type`. */
  const allowed = (date: Date, type: PanelMode | 'week') => !isOutside(date, type) && !isRefused(date, type);

  /** Whether a cell is off. One of a panel above (a month, a year) is refused when everything in it is (P6). */
  const isOff = (date: Date, type: PanelMode | 'week') =>
    isOutside(date, type) ||
    (isRefused(date, type) && (!isAbove(type, unit) || isAllRefused(date, type, unit, calendar, (each) => isRefused(each, type))));

  /** Today, or the limit nearest to it. */
  const nearest = (date: Date) => nearestDate(date, validDate(minDate), validDate(maxDate));

  /** Whether the value can be taken: its date, and its time where one is chosen. */
  const takes = (date: Date) =>
    isValidDate(date) && allowed(date, resolved.picker) && (!timed || isTimeAllowed(date, disabledTimes(date)));

  const sameDate = (a: Date, b: Date) => isSame(a, b, unit, calendar);

  // ---- Changing the value -------------------------------------------------------------------------------------

  /**
   * The values with one date more: a single value is replaced; several keep the new one in order, and a date chosen again
   * on the calendar (`toggle`) is removed.
   */
  function withDate(dates: Date[], date: Date, toggle: boolean): Date[] {
    if (!multiple) return [date];
    if (dates.some((each) => sameDate(each, date))) return toggle ? dates.filter((each) => !sameDate(each, date)) : dates;
    const next = [...dates, date];
    return order ? next.sort((a, b) => a.getTime() - b.getTime()) : next;
  }

  /** Hands other values to the owner. */
  function change(dates: Date[]): void {
    if (multiple) {
      value = dates as DatePickerValue<Multiple>;
      (onchange as ((value: Date[], text: string[]) => void) | undefined)?.(dates, dates.map(write));
    } else {
      const date = dates[0] ?? null;
      value = date as DatePickerValue<Multiple>;
      (onchange as ((value: Date | null, text: string) => void) | undefined)?.(date, date ? write(date) : '');
    }
  }

  const popupOpen = $derived(open && !disabled);

  function setOpen(next: boolean): void {
    if (open === next) return;
    open = next;
    onopenchange?.(next);
  }

  let root: HTMLDivElement | undefined = $state();
  let input: HTMLInputElement | undefined = $state();
  let panelFrame: HTMLElement | null = $state(null);
  let panel: ReturnType<typeof PickerPanel> | undefined = $state();

  const announce = $derived(locale.texts.announce ?? announceTexts);

  const single = createSinglePicker({
    open: () => popupOpen,
    setOpen,
    disabled: () => disabled,
    readOnly: () => inputReadOnly,
    multiple: () => Boolean(multiple),
    values: () => values,
    whole: normalize,
    waits: () => waits,
    timed: () => timed,
    takes,
    read: (text) => {
      const read = parse(text, patterns, calendar);
      return read && normalize(read);
    },
    write,
    add: withDate,
    say: (date, chosen) => `${write(date)} ${chosen ? announce.selected : announce.removed}`,
    change,
    confirmed: (dates) => (onok as ((value: Date | Date[]) => void) | undefined)?.(multiple ? dates : dates[0]),
    cleared: () => onclear?.(),
    show: (date) => {
      panelView.cursor = date;
      panelView.setView(date);
    },
    field: () => input,
    focusPanel: () =>
      void focusGrid(
        () => popupOpen,
        () => panel?.focus(),
        () => panelFrame,
        tick
      )
  });

  // ---- The panel ----------------------------------------------------------------------------------------------

  /** What the calendar and the columns of a time go on from: a typed date before it is taken, else the chosen one. */
  const current = $derived(single.typed() ?? single.chosen);

  // Every opening starts from the value (or what the parent shows, or today) on the panel of the picker.
  const panelView = createPanelView({
    open: () => popupOpen,
    base: () => baseMode(resolved.picker),
    mode: () => resolved.mode,
    pickerValue: () => validDate(pickerValue),
    setPickerValue: (next) => (pickerValue = next),
    // A date pasted into the closed field opens the panel, which shows it (F2).
    start: () => current,
    nearest,
    onpanelchange: (view, panel) => onpanelchange?.(view, panel)
  });

  /** What the panel starts from: that date, else the default time, else today (or the limit nearest to it). */
  const timeBase = $derived(current ?? validDate(timeOptions.defaultOpenValue) ?? startOf(nearest(panelView.today), 'date'));

  /** A date chosen on the calendar keeps the time chosen so far. */
  function chooseDate(date: Date): void {
    if (!timed) {
      single.take(normalize(date), true);
      return;
    }
    const { hour, minute, second } = partsOf(timeBase);
    single.take(withTime(date, { hour, minute, second }));
  }

  function chooseTime(time: Date): void {
    panelView.cursor = time;
    single.take(time);
  }

  /** "Today", or "Now" where a time is chosen. */
  function chooseNow(): void {
    const now = present(new Date());
    panelView.setView(now);
    single.take(now);
  }

  function presetDate(preset: DatePickerPreset): Date {
    return normalize(typeof preset.value === 'function' ? preset.value() : preset.value);
  }

  function choosePreset(preset: DatePickerPreset): void {
    const date = presetDate(preset);
    if (waits || timed || multiple) panelView.setView(date);
    single.take(date);
  }

  // ---- The keyboard and the focus -----------------------------------------------------------------------------

  function handleInput(event: Event & { currentTarget: EventTarget & HTMLInputElement }): void {
    oninput?.(event);
    single.type(event.currentTarget.value);
  }

  function handleKeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement }): void {
    onkeydown?.(event);
    single.keydown(event);
  }

  const handlePanelKeydown = (event: KeyboardEvent) => panelKeydown(event, panelFrame, single, input as HTMLInputElement);

  const focusState = createFieldFocus({
    root: () => root,
    panel: () => panelFrame,
    onenter: (event) => onfocus?.(event),
    onleave: (event) => {
      single.leave();
      onblur?.(event);
    }
  });

  /** Moves focus to the field. */
  export function focus(options?: FocusOptions): void {
    input?.focus(options);
  }

  /** Removes focus from the field. */
  export function blur(): void {
    input?.blur();
  }

  // With dates and nothing typed the input takes no room, so it never makes an empty row under the tags.
  const idleSearch = $derived(maxTagCount !== 'responsive' && single.chosenDates.length > 0 && !single.draft);

  // ---- What is drawn ------------------------------------------------------------------------------------------

  const clearConfig = $derived(typeof allowClear === 'object' ? allowClear : undefined);
  const showPresent = $derived(showNow && resolved.picker === 'date');
  const invalid = $derived(resolved.status === 'error');
  // A field of several values says them as its description: its text holds only what is typed.
  const describedBy = $derived(
    [ariaDescribedby, multiple && single.chosenDates.length > 0 ? `${uid}-values` : undefined].filter(Boolean).join(' ') || undefined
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
    const marked = single.chosenDates;
    return (date: Date, by: DateUnit) => marked.some((each) => isSame(date, each, by, calendar));
  });
  const isDisabled = $derived.by(() => {
    const week = resolved.picker === 'week';
    return (date: Date, type: PanelMode) => isOff(date, week && type === 'date' ? 'week' : type);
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
    <Button type="link" size="small" class="ads-picker-today" disabled={!takes(present(panelView.today))} onclick={chooseNow}
      >{timed ? locale.texts.now : locale.texts.today}</Button
    >
  {/if}
  {#if waits}
    <Button type="primary" size="small" class="ads-picker-ok" disabled={!single.canConfirm} onclick={single.confirm}>{locale.texts.ok}</Button>
  {/if}
{/snippet}

{#snippet field()}
  <PickerInput
    autocomplete="off"
    size={multiple ? 1 : timeSize(formats[0], calendar, 12)}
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
    description={multiple || single.chosenDates.length === 0 ? '' : write(single.chosenDates[0])}
    value={single.text}
    placeholder={multiple && single.chosenDates.length > 0 ? undefined : (placeholder ?? locale.texts.placeholder[resolved.picker])}
    {disabled}
    readonly={inputReadOnly}
    oninput={handleInput}
    onkeydown={handleKeydown}
    onformreset={single.drop}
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
        visible: values.length > 0 && !disabled,
        label: clearConfig?.label ?? locale.texts.clear,
        icon: clearConfig?.clearIcon,
        tabIndex: clearConfig?.tabIndex,
        onclear: single.clear
      }}
  parts={{
    prefix: { class: classNames?.prefix, style: styleText(styles?.prefix) },
    suffix: { class: classNames?.suffix, style: styleText(styles?.suffix) }
  }}
  onmousedown={single.press}
  onfocusin={focusState.handleFocusIn}
  onfocusout={focusState.handleFocusOut}
>
  {#if multiple}
    <div
      class={classList('ads-picker-values', maxTagCount === 'responsive' && 'ads-picker-values-responsive')}
    >
      <SelectionTags
        items={single.chosenDates}
        maxCount={maxTagCount}
        keep=":scope > .ads-picker-search"
        name="ads-picker-tag"
        closable={() => !disabled}
        title={write}
        removeLabel={(date) => `${locale.texts.remove} ${write(date)}`}
        onremove={single.remove}
        text={tagText}
        custom={tagRender ? customTag : undefined}
        {restText}
        {removeIcon}
      />
      <span class={classList('ads-picker-search', single.chosenDates.length === 0 && 'ads-picker-search-empty', idleSearch && 'ads-picker-search-idle')} data-value={single.draft ?? ''}>
        {@render field()}
      </span>
      <span hidden id="{uid}-values">{single.chosenDates.map(write).join(', ')}</span>
      <!-- A date chosen or removed is said: Orca says no change of a selected cell. -->
      <span class="ads-picker-announce" aria-live="polite" aria-atomic="true">{#key single.announcement.count}{single.announcement.text}{/key}</span>
    </div>
  {:else}
    {@render field()}
  {/if}
</PickerField>

<Popup
  bind:open={() => popupOpen, single.leave}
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
  aria-label={locale.texts.dialog[resolved.picker]}
  onfocusin={focusState.handleFocusIn}
  onfocusout={focusState.handleFocusOut}
  onkeydown={handlePanelKeydown}
>
  <PickerLayout
    inert={!popupOpen}
    presets={(presets ?? []).map((preset) => ({ label: preset.label, disabled: !takes(presetDate(preset)), onpick: () => choosePreset(preset) }))}
    {extraFooter}
    mode={panelView.mode}
    actions={showPresent || waits ? actions : undefined}
    {classNames}
    {styles}
  >
    <PickerPanel
      bind:this={panel}
      open={popupOpen}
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
        chosen={current !== null}
        options={timeOptions}
        pattern={timePattern}
        disabledTimes={disabledTimes(current)}
        {locale}
        onchange={chooseTime}
        open={popupOpen}
        class={classNames?.body}
        style={styles?.body}
      />
    {/if}
  </PickerLayout>
</Popup>

<style>
  .ads-picker-announce {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  /* The tags of several values and the input after them (specs/date-picker.md, M1); the row wraps like the one of a Select. */
  .ads-picker-values {
    position: relative;
    display: flex;
    flex: 1 1000000 auto;
    flex-wrap: wrap;
    align-content: center;
    align-items: center;
    gap: var(--ads-select-tag-gap);
    box-sizing: border-box;
    /* Room for a tag with a date. */
    min-width: min(7.5em, 50%);
    min-height: var(--_tag-h);
  }

  .ads-picker-search {
    position: relative;
    display: inline-grid;
    /* A text longer than the field scrolls in the input. */
    grid-template-columns: minmax(0, auto);
    flex: 0 1 auto;
    max-width: calc(100% - (var(--ads-input-padding-inline) - var(--ads-select-multiple-padding-inline)));
    overflow: hidden;
    height: var(--_tag-h);
    align-items: center;
    margin-inline-start: calc(var(--ads-input-padding-inline) - var(--ads-select-multiple-padding-inline));
  }

  /* The caret stands right after the last tag; the margin gives back the width and the gap before it. */
  .ads-picker-search-idle {
    width: 4px;
    margin-inline: 0 calc(-5px - var(--ads-select-tag-gap));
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
    flex: none;
  }

  .ads-picker-values-responsive .ads-picker-search-empty {
    flex: 1 1 auto;
  }
</style>
