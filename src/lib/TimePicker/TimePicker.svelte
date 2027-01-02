<script lang="ts">
  import { pickLocale } from '../internal/config/locale.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  /*
   * A field for a time of day, with columns of hours, minutes and seconds in a panel (specs/time-picker.md). The field, the
   * columns and what happens to a value are shared parts (`internal/picker-core`); this component says what a time is and
   * what may be chosen.
   */
  import { tick, untrack } from 'svelte';
  import Button from '../Button/Button.svelte';
  import { getCompact, setCompact } from '../internal/compact/context.js';
  import { resolveOption } from '../internal/options.js';
  import { format as formatDate, isValidDate, parseTime, partsOf, startOf, validDate, withTime } from '../internal/picker-core/adapter.js';
  import en, { timeTexts } from '../internal/picker-core/locales/en.js';
  import PickerField from '../internal/picker-core/PickerField.svelte';
  import PickerInput from '../internal/picker-core/PickerInput.svelte';
  import PickerLayout from '../internal/picker-core/PickerLayout.svelte';
  import { createFieldFocus, focusGrid, LEAST_HEIGHT, panelKeydown } from '../internal/picker-core/popup.svelte.js';
  import { createSinglePicker } from '../internal/picker-core/single.svelte.js';
  import { columnPattern, columnsOf, givenFormats, inColumns, isTimeAllowed, timeFormatOfPicker, timeSize, type TimeOptions } from '../internal/picker-core/time.js';
  import TimePanel from '../internal/picker-core/TimePanel.svelte';
  import Popup from '../internal/popup/Popup.svelte';
  import { classList, styleText } from '../internal/semantic.js';
  import { getFieldStatus, pickStatus } from '../internal/status/context.js';
  import type { TimePickerProps } from './types.js';

  const SIZES = ['large', 'medium', 'middle', 'small', 'default'] as const;
  const VARIANTS = ['outlined', 'filled', 'borderless', 'underlined'] as const;
  const STATUSES = ['error', 'warning'] as const;
  const PLACEMENTS = ['bottomLeft', 'bottomRight', 'topLeft', 'topRight'] as const;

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
    placeholder = undefined,
    disabled: disabledProp = undefined,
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
    onok,
    onopenchange,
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
    ...rest
  }: TimePickerProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The status of the form item around it, for a field with none of its own (specs/form.md, S1).
  const itemStatus = getFieldStatus();
  const shownStatus = $derived(pickStatus(status, itemStatus));
  // The own language, else the one of the providers above when it has a calendar, else English (ConfigProvider, C6).
  const locale = $derived(pickLocale('TimePicker', localeOwn, config.current.locale, en));
  // The look of the `timePicker` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.timePicker as PresetLook | undefined);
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
    size: resolveOption('TimePicker', 'size', size ?? compact?.size ?? fromList(config.current.componentSize, SIZES) ?? 'medium', SIZES, 'medium'),
    variant: resolveOption('TimePicker', 'variant', variant ?? (preset?.variant as typeof variant) ?? fromList(config.current.variant, VARIANTS) ?? 'outlined', VARIANTS, 'outlined'),
    status: shownStatus === undefined ? undefined : resolveOption('TimePicker', 'status', shownStatus, STATUSES, 'error'),
    placement: resolveOption('TimePicker', 'placement', placement, PLACEMENTS, 'bottomLeft')
  });
  const sizeName = $derived(resolved.size === 'large' || resolved.size === 'small' ? resolved.size : 'medium');
  const calendar = $derived(locale.calendar);
  const texts = $derived(locale.texts.time ?? timeTexts);

  // ---- The value and its text --------------------------------------------------------------------------------

  const given = $derived(givenFormats(format));
  const formats = $derived(given.length > 0 ? given : [timeFormatOfPicker(use12Hours)]);
  const patterns = $derived(formats.filter((entry) => typeof entry === 'string'));
  const options = $derived<TimeOptions>({ hourStep, minuteStep, secondStep, use12Hours, hideDisabledOptions });
  const pattern = $derived(columnPattern('TimePicker', formats, options));

  function write(date: Date): string {
    const [first] = formats;
    return typeof first === 'function' ? first(date) : formatDate(date, first, calendar);
  }

  const values = $derived<Date[]>(isValidDate(value) ? [value] : []);
  /** "Now", for the moment of it (T7). */
  const present = (moment: Date) => inColumns(moment, columnsOf(pattern, options));
  const disabledTimes = (date: Date | null) => disabledTime?.(date) ?? {};
  const takes = (date: Date) => isTimeAllowed(date, disabledTimes(date));

  const popupOpen = $derived(open && !disabled);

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

  let root: HTMLDivElement | undefined = $state();
  let input: HTMLInputElement | undefined = $state();
  let panelFrame: HTMLElement | null = $state(null);
  let panel: ReturnType<typeof TimePanel> | undefined = $state();

  const single = createSinglePicker({
    open: () => popupOpen,
    setOpen,
    disabled: () => disabled,
    multiple: () => false,
    values: () => values,
    whole: (date) => withTime(date, {}),
    waits: () => needConfirm,
    timed: () => true,
    takes,
    read: (text) => {
      const read = parseTime(text, patterns, calendar);
      if (!read) return null;
      const { hour, minute, second } = partsOf(read);
      return withTime(base, { hour, minute, second });
    },
    write,
    add: (_, date) => [date],
    change: ([date]) => {
      value = date ?? null;
      onchange?.(date ?? null, date ? write(date) : '');
    },
    confirmed: ([date]) => onok?.(date),
    cleared: () => onclear?.(),
    field: () => input,
    focusPanel: () =>
      void focusGrid(
        () => popupOpen,
        () => panel?.focus(),
        () => panelFrame,
        tick
      )
  });

  /** What the columns start from: what is chosen, else the default time, else the start of today. */
  const base = $derived(single.chosen ?? validDate(defaultOpenValue) ?? startOf(opened, 'date'));
  /** A typed time marks its numbers before it is taken. */
  const typed = $derived(single.typed());
  const shown = $derived(typed ?? single.chosen);

  const choose = (time: Date) => single.take(time);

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

  // ---- What is drawn ------------------------------------------------------------------------------------------

  const clearConfig = $derived(typeof allowClear === 'object' ? allowClear : undefined);

  const rootClass = $derived(
    classList(
      'ads-picker ads-time-picker',
      `ads-picker-${sizeName}`,
      `ads-picker-${resolved.variant}`,
      resolved.status && `ads-picker-status-${resolved.status}`,
      disabled && 'ads-picker-disabled',
      popupOpen && 'ads-picker-open',
      compact && 'ads-picker-compact',
      customClass,
      classNames?.root
    )
  );
</script>

{#snippet actions()}
  {#if showNow}
    <Button
      type="link"
      size="small"
      class="ads-picker-today"
      disabled={!takes(present(opened))}
      onclick={() => choose(present(new Date()))}>{locale.texts.now}</Button
    >
  {/if}
  {#if needConfirm}
    <Button type="primary" size="small" class="ads-picker-ok" disabled={!single.canConfirm} onclick={single.confirm}
      >{locale.texts.ok}</Button
    >
  {/if}
{/snippet}

<PickerField
  bind:element={root}
  class={rootClass}
  style={styleText(customStyle, styles?.root)}
  {prefix}
  {suffix}
  suffixName="clock"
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
  <PickerInput
    autocomplete="off"
    size={timeSize(formats[0], calendar)}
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
    aria-invalid={resolved.status === 'error' ? 'true' : ariaInvalid}
    description={single.chosenDates.length === 0 ? '' : write(single.chosenDates[0])}
    value={single.text}
    placeholder={placeholder ?? texts.placeholder}
    {disabled}
    readonly={inputReadOnly}
    oninput={handleInput}
    onkeydown={handleKeydown}
    onformreset={single.drop}
  />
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
  aria-label={texts.dialog}
  onfocusin={focusState.handleFocusIn}
  onfocusout={focusState.handleFocusOut}
  onkeydown={handlePanelKeydown}
>
  <PickerLayout
    inert={!popupOpen}
    presets={[]}
    {extraFooter}
    mode={undefined}
    actions={showNow || needConfirm ? actions : undefined}
    {classNames}
    {styles}
  >
    <TimePanel
      bind:this={panel}
      head={false}
      time={shown ?? base}
      chosen={shown !== null}
      {options}
      {pattern}
      disabledTimes={disabledTimes(shown)}
      {locale}
      onchange={choose}
      onconfirm={needConfirm && single.canConfirm ? single.confirm : undefined}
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
