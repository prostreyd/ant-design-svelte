<script lang="ts">
  import { pickLocale } from '../internal/config/locale.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  /*
   * A field for a start and an end time (specs/time-picker.md, R1 to R7): two inputs and one set of columns for the end that
   * is asked. What happens to the ends is shared with DateRangePicker (`internal/picker-core`); this component says what a
   * time is, what may be chosen and compares the ends by the time of day.
   */
  import { tick, untrack } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Button from '../Button/Button.svelte';
  import { getCompact, setCompact } from '../internal/compact/context.js';
  import { resolveOption } from '../internal/options.js';
  import { format as formatDate, isValidDate, parseTime, partsOf, startOf, validDate, withTime } from '../internal/picker-core/adapter.js';
  import en, { timeTexts } from '../internal/picker-core/locales/en.js';
  import PickerField from '../internal/picker-core/PickerField.svelte';
  import PickerLayout from '../internal/picker-core/PickerLayout.svelte';
  import { createFieldFocus, focusGrid, LEAST_HEIGHT, panelKeydown } from '../internal/picker-core/popup.svelte.js';
  import { createRangePicker, EMPTY_RANGE, givenId, type End } from '../internal/picker-core/range.svelte.js';
  import RangeInputs from '../internal/picker-core/RangeInputs.svelte';
  import { columnPattern, columnsOf, givenFormats, inColumns, isTimeAllowed, timeFormatOfPicker, timeOfDay, timeSize, type TimeOptions } from '../internal/picker-core/time.js';
  import TimePanel from '../internal/picker-core/TimePanel.svelte';
  import type { DateRange } from '../internal/picker-core/types.js';
  import Popup from '../internal/popup/Popup.svelte';
  import { classList, styleText } from '../internal/semantic.js';
  import { getFieldStatus, pickStatus } from '../internal/status/context.js';
  import type { TimeRangePickerProps, TimeRangePreset } from './types.js';

  const SIZES = ['large', 'medium', 'middle', 'small', 'default'] as const;
  const VARIANTS = ['outlined', 'filled', 'borderless', 'underlined'] as const;
  const STATUSES = ['error', 'warning'] as const;
  const PLACEMENTS = ['bottomLeft', 'bottomRight', 'topLeft', 'topRight'] as const;
  const ENDS = ['start', 'end'] as const;

  let {
    value = $bindable(),
    format = undefined,
    use12Hours = false,
    hourStep = 1,
    minuteStep = 1,
    secondStep = 1,
    disabledTime = undefined,
    hideDisabledOptions = false,
    defaultOpenValue = undefined,
    needConfirm = true,
    showNow = true,
    changeOnScroll = false,
    cellRender = undefined,
    extraFooter = undefined,
    presets = [],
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
    open = $bindable(false),
    placement = 'bottomLeft',
    container = undefined,
    locale: localeOwn = undefined,
    onchange,
    oncalendarchange,
    onok,
    onopenchange,
    onclear,
    onfocus,
    onblur,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    id = undefined,
    autofocus = false,
    // A group cannot be required or invalid, so what a `Form.Item` says of the field goes to the two inputs (A3).
    'aria-required': required = undefined,
    'aria-invalid': ariaInvalid = undefined,
    'aria-describedby': describedby = undefined,
    ...rest
  }: TimeRangePickerProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The status of the form item around it, for a field with none of its own (specs/form.md, S1).
  const itemStatus = getFieldStatus();
  const shownStatus = $derived(pickStatus(status, itemStatus));
  // The own language, else the one of the providers above when it has a calendar, else English (ConfigProvider, C6).
  const locale = $derived(pickLocale('TimeRangePicker', localeOwn, config.current.locale, en));
  // The look of the `timePicker` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.timePicker as PresetLook | undefined);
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
  // In a compact block (specs/space.md) the field is joined; what is beside its text or in its panel is not.
  const compact = getCompact();
  setCompact(undefined);
  // On a narrow screen a block with a date or time field takes a column (C17).
  $effect(() => compact?.addPicker());

  const resolved = $derived({
    size: resolveOption('TimeRangePicker', 'size', size ?? compact?.size ?? fromList(config.current.componentSize, SIZES) ?? 'medium', SIZES, 'medium'),
    variant: resolveOption('TimeRangePicker', 'variant', variant ?? (preset?.variant as typeof variant) ?? fromList(config.current.variant, VARIANTS) ?? 'outlined', VARIANTS, 'outlined'),
    status: shownStatus === undefined ? undefined : resolveOption('TimeRangePicker', 'status', shownStatus, STATUSES, 'error'),
    placement: resolveOption('TimeRangePicker', 'placement', placement, PLACEMENTS, 'bottomLeft')
  });
  const sizeName = $derived(resolved.size === 'large' || resolved.size === 'small' ? resolved.size : 'medium');
  const calendar = $derived(locale.calendar);
  const texts = $derived(locale.texts.time ?? timeTexts);

  // ---- The value and its text --------------------------------------------------------------------------------

  const given = $derived(givenFormats(format));
  const formats = $derived(given.length > 0 ? given : [timeFormatOfPicker(use12Hours)]);
  const patterns = $derived(formats.filter((entry) => typeof entry === 'string'));
  const options = $derived<TimeOptions>({ hourStep, minuteStep, secondStep, use12Hours, hideDisabledOptions });
  const pattern = $derived(columnPattern('TimeRangePicker', formats, options));

  function write(date: Date | null): string {
    if (!date) return '';
    const [first] = formats;
    return typeof first === 'function' ? first(date) : formatDate(date, first, calendar);
  }

  const writeBoth = (ends: DateRange): [string, string] => [write(ends[0]), write(ends[1])];

  const off = $derived<[boolean, boolean]>(Array.isArray(disabled) ? disabled : [disabled, disabled]);
  const allOff = $derived(off[0] && off[1]);
  const values = $derived<DateRange>(
    value ? [isValidDate(value[0]) ? value[0] : null, isValidDate(value[1]) ? value[1] : null] : EMPTY_RANGE
  );
  /** A chosen time has no milliseconds. */
  const normalize = (date: Date) => withTime(date, {});
  /** The day of one date with the time of another. */
  function atTimeOf(day: Date, time: Date): Date {
    const { hour, minute, second } = partsOf(time);
    return withTime(day, { hour, minute, second });
  }
  const disabledTimes = (date: Date | null, end: End) => disabledTime?.(date, ENDS[end]) ?? {};
  const allowed = (date: Date, end: End) => isTimeAllowed(date, disabledTimes(date, end));

  /** Whether the range ends before it starts by the time of day, and the order matters (R2). */
  const reversed = ([start, end]: DateRange) => Boolean(order && start && end && timeOfDay(end) < timeOfDay(start));

  /** A disabled end cannot move out of the way of the other. */
  function takes(date: Date, end: End): boolean {
    const other = (1 - end) as End;
    if (off[other] && reversed(end === 0 ? [date, range.shown[other]] : [range.shown[other], date])) return false;
    return allowed(date, end);
  }

  const popupOpen = $derived(open && !allOff);

  function setOpen(next: boolean): void {
    if (open === next) return;
    open = next;
    onopenchange?.(next);
  }

  /** The moment of the opening: what "Now" is judged at, and the day of a first choice. */
  let opened = $state(new Date());
  $effect.pre(() => {
    if (popupOpen) untrack(() => (opened = new Date()));
  });

  /**
   * What the columns of an end start from: its time, else the default time, else the start of the day. The day is the one the
   * end had before the order dropped it, else that of the other end; only without both the default one, else today (T4).
   */
  function baseOf(end: End): Date {
    const own = range.shown[end];
    if (own) return own;
    const from = validDate(defaultOpenValue) ?? startOf(opened, 'date');
    const day = values[end] ?? range.shown[(1 - end) as End];
    return day ? atTimeOf(day, from) : from;
  }

  /**
   * "Now" for the end asked (T7). An end that has a day keeps it. An empty one takes today: a shift that began yesterday ends
   * now; only where that would put the start on a later day than the end it takes the day of the other end.
   */
  function present(moment: Date): Date {
    const end = range.active;
    const other = range.shown[(1 - end) as End];
    const today = startOf(moment, 'date');
    const crossed = other && (end === 0 ? today > other : startOf(other, 'date') > today);
    const day = range.shown[end] ?? values[end] ?? (crossed ? other : moment);
    return atTimeOf(day, inColumns(moment, columnsOf(pattern, options)));
  }

  let root: HTMLDivElement | undefined = $state();
  let panelFrame: HTMLElement | null = $state(null);
  const inputs: Array<HTMLInputElement | undefined> = $state([]);
  let panel: ReturnType<typeof TimePanel> | undefined = $state();

  const range = createRangePicker({
    open: () => popupOpen,
    setOpen,
    values: () => values,
    whole: normalize,
    off: () => off,
    allowEmpty: () => allowEmpty ?? [false, false],
    waits: () => needConfirm,
    timed: () => true,
    reversed,
    // The ends are compared by the time of day, so the times change places and each end keeps its day (R2, T4).
    swap: ([start, end]) => [atTimeOf(start, end), atTimeOf(end, start)],
    takes,
    stands: allowed,
    read: (text, end) => {
      const read = parseTime(text, patterns, calendar);
      return read && atTimeOf(baseOf(end), read);
    },
    change: (next, ends) => {
      value = next;
      onchange?.(next, writeBoth(ends));
    },
    calendarChange: (next, end) => oncalendarchange?.(next, writeBoth(next), { range: ENDS[end] }),
    confirmed: (next) => onok?.(next),
    cleared: () => onclear?.(),
    input: (end) => inputs[end],
    focusPanel: () =>
      void focusGrid(
        () => popupOpen,
        () => panel?.focus(),
        () => panelFrame,
        tick
      )
  });

  /** A typed time marks its numbers before it is taken. */
  const typed = $derived(range.typed(range.active));
  const shown = $derived(typed ?? range.shown[range.active]);

  const choose = (time: Date) => range.take(time);

  function presetRange(preset: TimeRangePreset): [Date, Date] {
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

  /** What the inputs show: what is typed, else what is chosen. */
  const shownTexts = $derived<[string, string]>([
    range.drafts[0] ?? write(range.shown[0]),
    range.drafts[1] ?? write(range.shown[1])
  ]);
  const names = $derived(inputLabels ?? texts.range);
  const inputSize = $derived(timeSize(formats[0], calendar));
  const placeholders = $derived(placeholder ?? texts.range);
  const clearConfig = $derived(typeof allowClear === 'object' ? allowClear : undefined);

  const rootClass = $derived(
    classList(
      'ads-picker ads-picker-range ads-time-picker',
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
      // A focus that goes to the columns keeps what is typed: they show it, and a choice there goes on from it (F2).
      onblur: (event) => {
        if (!panelFrame?.contains(event.relatedTarget as Node | null)) range.blurred(end);
      }
    };
  }
</script>

{#snippet actions()}
  {#if showNow}
    <Button
      type="link"
      size="small"
      class="ads-picker-today"
      disabled={!takes(present(opened), range.active)}
      onclick={() => choose(present(new Date()))}>{locale.texts.now}</Button
    >
  {/if}
  {#if needConfirm}
    <Button type="primary" size="small" class="ads-picker-ok" disabled={!range.canConfirm} onclick={range.confirm}
      >{locale.texts.ok}</Button
    >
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
  suffixName="clock"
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
  aria-label={texts.rangeDialog[range.active]}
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
    mode={undefined}
    actions={showNow || needConfirm ? actions : undefined}
    {classNames}
    {styles}
  >
    <TimePanel
      bind:this={panel}
      head={false}
      range={ENDS[range.active]}
      time={shown ?? baseOf(range.active)}
      chosen={shown !== null}
      {options}
      {pattern}
      disabledTimes={disabledTimes(shown, range.active)}
      {locale}
      onchange={choose}
      onconfirm={needConfirm && range.canConfirm ? range.confirm : undefined}
      open={popupOpen}
      {changeOnScroll}
      {cellRender}
      class={classNames?.body}
      style={styles?.body}
      itemClass={classNames?.cell}
      itemStyle={styles?.cell}
    />
  </PickerLayout>
</Popup>
