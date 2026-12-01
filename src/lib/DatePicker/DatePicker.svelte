<script lang="ts">
  /*
   * A field for a date, a week, a month, a quarter or a year, with a calendar in a panel (specs/date-picker.md). The field and
   * the panel are shared parts (`internal/picker-core`); this component holds the value, what is typed, what is not confirmed
   * yet and where the panel looks.
   */
  import { tick, untrack, type Snippet } from 'svelte';
  import Button from '../Button/Button.svelte';
  import { getCompact, setCompact } from '../internal/compact/context.js';
  import { resolveOption } from '../internal/options.js';
  import { focusQuietly, tabbables } from '../internal/overlay/focus.js';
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
  import PickerPanel from '../internal/picker-core/PickerPanel.svelte';
  import { isTimeAllowed, timeFormat, type TimeOptions } from '../internal/picker-core/time.js';
  import TimePanel from '../internal/picker-core/TimePanel.svelte';
  import Popup from '../internal/popup/Popup.svelte';
  import { classList, styleText } from '../internal/semantic.js';
  import en from './locales/en.js';
  import type { DatePickerPreset, DatePickerProps } from './types.js';

  const PICKERS = ['date', 'week', 'month', 'quarter', 'year'] as const;
  const SIZES = ['large', 'medium', 'middle', 'small', 'default'] as const;
  const VARIANTS = ['outlined', 'filled', 'borderless', 'underlined'] as const;
  const STATUSES = ['error', 'warning'] as const;
  const PLACEMENTS = ['bottomLeft', 'bottomRight', 'topLeft', 'topRight'] as const;
  /** The week is written with the year of the week, which is not always the year of its first day. */
  const FORMATS: Record<PickerType, string> = { date: 'YYYY-MM-DD', week: 'gggg-wo', month: 'YYYY-MM', quarter: 'YYYY-[Q]Q', year: 'YYYY' };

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
    ...rest
  }: DatePickerProps = $props();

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

  /** A time is chosen next to the date of a date picker. */
  const timed = $derived(showTime !== false && resolved.picker === 'date');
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

  const current = $derived(isValidDate(value) ? value : null);
  /** The text that is typed and not taken yet. */
  let draft = $state<string | null>(null);
  /** The date that is chosen and not confirmed yet (`needConfirm`). */
  let pending = $state<Date | null>(null);
  const shownText = $derived(draft ?? (pending ? write(pending) : current ? write(current) : ''));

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

  // ---- The panel ----------------------------------------------------------------------------------------------

  const popupOpen = $derived(open && !disabled);
  let internalView = $state(new Date());
  const view = $derived(pickerValue ?? internalView);
  let internalMode = $state<PanelMode>('date');
  const panelMode = $derived(resolved.mode ?? internalMode);
  let cursor = $state(new Date());
  let today = $state(new Date());

  // Every opening starts from the value (or what the parent shows, or today) on the panel of the picker.
  $effect.pre(() => {
    if (!popupOpen) return;
    untrack(() => {
      today = new Date();
      const start = pending ?? current ?? pickerValue ?? today;
      cursor = start;
      internalView = start;
      internalMode = baseMode(resolved.picker);
    });
  });

  function setView(next: Date): void {
    internalView = next;
    if (pickerValue !== undefined) pickerValue = next;
    onpanelchange?.(next, panelMode);
  }

  function setMode(next: PanelMode): void {
    internalMode = next;
    onpanelchange?.(view, next);
  }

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

  function commit(date: Date | null): void {
    draft = null;
    pending = null;
    if (date?.getTime() === current?.getTime()) return;
    value = date;
    onchange?.(date, date ? write(date) : '');
  }

  /** What the panel shows as chosen: what waits for OK, else the value. */
  const chosen = $derived(pending ?? current);
  /** The time a choice starts from: what is chosen, else `defaultOpenValue`, else the start of today. */
  const timeBase = $derived(chosen ?? timeOptions.defaultOpenValue ?? startOf(today, 'date'));

  /** A value chosen in the panel, with a preset or with the button of the present: it waits for OK where one is asked. */
  function take(next: Date): void {
    draft = null;
    if (waits) {
      pending = next;
      return;
    }
    commit(next);
    // With a time the panel stays: the date and the numbers of the time are chosen one after another.
    if (timed) return;
    close();
    input?.focus({ preventScroll: true });
  }

  /** A date chosen on the calendar keeps the time chosen so far. */
  function chooseDate(date: Date): void {
    if (!timed) {
      take(normalize(date));
      return;
    }
    const { hour, minute, second } = partsOf(timeBase);
    take(withTime(date, { hour, minute, second }));
  }

  function chooseTime(time: Date): void {
    cursor = time;
    take(time);
  }

  /** "Today", or "Now" where a time is chosen. */
  function chooseNow(): void {
    const now = normalize(new Date());
    setView(now);
    take(now);
  }

  /** Takes what is chosen and not confirmed: the OK button. */
  function confirm(date: Date): void {
    if (!takes(date)) return;
    commit(date);
    onok?.(date);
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
      cursor = date;
      setView(date);
    }
  }

  function clear(): void {
    commit(null);
    onclear?.();
    input?.focus({ preventScroll: true });
  }

  function presetDate(preset: DatePickerPreset): Date {
    return normalize(typeof preset.value === 'function' ? preset.value() : preset.value);
  }

  function choosePreset(preset: DatePickerPreset): void {
    const date = presetDate(preset);
    if (waits || timed) setView(date);
    take(date);
  }

  // ---- The keyboard and the focus -----------------------------------------------------------------------------

  let root: HTMLDivElement | undefined = $state();
  let input: HTMLInputElement | undefined = $state();
  let panelFrame: HTMLElement | null = $state(null);
  let panel: ReturnType<typeof PickerPanel> | undefined = $state();
  let focused = false;

  /** Moves the focus to the cursor of the grid once the panel is on the screen. */
  async function focusGrid(): Promise<void> {
    for (let attempt = 0; attempt < 6; attempt++) {
      await tick();
      if (!popupOpen) return;
      await panel?.focus();
      if (panelFrame?.contains(document.activeElement)) return;
      // A panel that is not placed yet cannot take the focus: try again in the next frame.
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    }
  }

  function handleKeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement }): void {
    onkeydown?.(event);
    // A composing key belongs to the input method (an Enter that picks a character takes nothing).
    if (event.defaultPrevented || event.isComposing || disabled) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      void focusGrid();
      return;
    }
    if (event.key === 'Enter') {
      const typed = typedDate() ?? pending;
      if (typed) {
        event.preventDefault();
        if (waits) confirm(typed);
        else {
          commit(typed);
          close();
        }
      } else if (!popupOpen) setOpen(true);
      return;
    }
    // Tab leaves the field for the element after it: the panel closes, and nothing in it takes the focus on the way.
    if (event.key === 'Tab') {
      const typed = waits ? null : typedDate();
      if (typed) commit(typed);
      close();
      return;
    }
    if (event.key === 'Escape' && popupOpen) {
      event.preventDefault();
      close();
    }
  }

  function handlePanelKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      input?.focus({ preventScroll: true });
      return;
    }
    if (event.key !== 'Tab' || !panelFrame) return;
    // The panel is at the end of the page: Tab out of it goes on from the field.
    const reached = tabbables(panelFrame);
    const edge = event.shiftKey ? reached[0] : reached[reached.length - 1];
    if (event.target !== edge) return;
    if (event.shiftKey) event.preventDefault();
    close();
    // Forward, the browser moves on from the field to the element after it.
    focusQuietly(input as HTMLInputElement);
  }

  const inside = (node: Node | null) => Boolean(node && (root?.contains(node) || panelFrame?.contains(node)));

  function handleFocusIn(event: FocusEvent): void {
    if (focused) return;
    focused = true;
    onfocus?.(event);
  }

  function leave(event: FocusEvent): void {
    focused = false;
    // A typed date is taken when the field is left; a date that waits for OK is not.
    const typed = waits ? null : typedDate();
    if (typed) commit(typed);
    close();
    onblur?.(event);
  }

  function handleFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (inside(next)) return;
    if (next) {
      leave(event);
      return;
    }
    // Nothing takes the focus: the cell that held it may only have changed. Look again once the page is drawn.
    setTimeout(() => {
      if (focused && !inside(document.activeElement)) leave(event);
    });
  }

  function handleRootMouseDown(event: MouseEvent): void {
    if (disabled || (event.target as Element).closest('button')) return;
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
  const footer = $derived(showPresent || waits || extraFooter !== undefined);
  const invalid = $derived(resolved.status === 'error');

  const rootClass = $derived(
    classList(
      'ads-picker',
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

  const isSelected = $derived.by(() => {
    const marked = chosen;
    return (date: Date, by: DateUnit) => marked !== null && isSame(date, marked, by, calendar);
  });
  const isDisabled = $derived.by(() => {
    const week = resolved.picker === 'week';
    return (date: Date, type: PanelMode) => !allowed(date, week && type === 'date' ? 'week' : type);
  });
</script>

{#snippet content(node: string | Snippet)}
  {#if typeof node === 'string'}{node}{:else}{@render node()}{/if}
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
        visible: current !== null && !disabled && !inputReadOnly,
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
  onfocusin={handleFocusIn}
  onfocusout={handleFocusOut}
>
  <PickerInput
    autocomplete="off"
    size={12}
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
    value={shownText}
    placeholder={placeholder ?? locale.texts.placeholder[resolved.picker]}
    {disabled}
    readonly={inputReadOnly}
    oninput={handleInput}
    onkeydown={handleKeydown}
  />
</PickerField>

<Popup
  bind:open={() => popupOpen, (next) => !next && close()}
  bind:panel={panelFrame}
  anchor={root ?? null}
  placement={resolved.placement}
  {container}
  layer="dropdown"
  preventBlur
  id={panelId}
  role="dialog"
  aria-label={locale.texts.dialog[resolved.picker]}
  onfocusin={handleFocusIn}
  onfocusout={handleFocusOut}
  onkeydown={handlePanelKeydown}
>
  <!-- A panel that is closing takes no focus. -->
  <div class={classList('ads-picker-popup', classNames?.popup)} style={styleText(styles?.popup)} inert={!popupOpen}>
    {#if presets.length > 0}
      <ul class="ads-picker-presets">
        {#each presets as preset, index (index)}
          <li>
            <button type="button" class="ads-picker-preset" disabled={!takes(presetDate(preset))} onclick={() => choosePreset(preset)}
              >{@render content(preset.label)}</button
            >
          </li>
        {/each}
      </ul>
    {/if}
    <div class="ads-picker-main">
      <div class="ads-picker-body-row">
      <PickerPanel
        bind:this={panel}
        picker={resolved.picker}
        mode={panelMode}
        {view}
        {cursor}
        {locale}
        {today}
        showWeek={showWeek || resolved.picker === 'week'}
        {minDate}
        {maxDate}
        {isSelected}
        {isDisabled}
        onview={setView}
        onmode={setMode}
        oncursor={(date) => (cursor = date)}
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
      </div>
      {#if footer}
        <div class={classList('ads-picker-footer', classNames?.footer)} style={styleText(styles?.footer)}>
          {#if extraFooter !== undefined}
            <div class="ads-picker-extra">
              {#if typeof extraFooter === 'string'}{extraFooter}{:else}{@render extraFooter(panelMode)}{/if}
            </div>
          {/if}
          {#if showPresent || waits}
            <div class="ads-picker-actions">
              {#if showPresent}
                <Button type="link" size="small" class="ads-picker-today" disabled={!takes(normalize(today))} onclick={chooseNow}
                  >{timed ? locale.texts.now : locale.texts.today}</Button
                >
              {/if}
              {#if waits}
                <Button
                  type="primary"
                  size="small"
                  class="ads-picker-ok"
                  disabled={pending === null || !takes(pending)}
                  onclick={() => confirm(pending as Date)}>{locale.texts.ok}</Button
                >
              {/if}
            </div>
          {/if}
        </div>
      {/if}
    </div>
  </div>
</Popup>

<style>
  .ads-picker-popup {
    display: flex;
    box-sizing: border-box;
    border-radius: var(--ads-picker-popup-radius);
    background: var(--ads-picker-popup-bg);
    box-shadow: var(--ads-picker-popup-shadow);
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
  }

  .ads-picker-main {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .ads-picker-presets {
    box-sizing: border-box;
    width: var(--ads-picker-presets-width);
    margin: 0;
    padding: 8px;
    border-inline-end: var(--ads-border-width) solid var(--ads-color-border-secondary);
    list-style: none;
    overflow-y: auto;
  }

  .ads-picker-preset {
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 4px 8px;
    overflow: hidden;
    border: 0;
    border-radius: var(--ads-radius-sm);
    background: transparent;
    color: var(--ads-color-text);
    font: inherit;
    text-align: start;
    text-overflow: ellipsis;
    white-space: nowrap;
    cursor: pointer;
  }

  .ads-picker-preset:hover:not(:disabled) {
    background: var(--ads-picker-cell-hover-bg);
  }

  .ads-picker-preset:disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-picker-preset:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 0;
  }

  .ads-picker-body-row {
    display: flex;
    align-items: stretch;
  }

  /* As wide as the calendar and the time above it, whatever its text asks for. */
  .ads-picker-footer {
    box-sizing: border-box;
    width: 0;
    min-width: 100%;
    border-block-start: var(--ads-border-width) solid var(--ads-color-border-secondary);
  }

  .ads-picker-extra {
    padding: 8px 12px;
  }

  .ads-picker-extra + .ads-picker-actions {
    border-block-start: var(--ads-border-width) solid var(--ads-color-border-secondary);
  }

  .ads-picker-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: var(--ads-picker-actions-height);
    padding-inline: 12px;
  }

  /* The panel of a phone is no wider than the screen: the presets go above the calendar. */
  @media (max-width: 480px) {
    .ads-picker-popup {
      flex-direction: column;
    }

    .ads-picker-presets {
      display: flex;
      flex-wrap: wrap;
      width: var(--ads-picker-panel-width);
      border-inline-end: 0;
      border-block-end: var(--ads-border-width) solid var(--ads-color-border-secondary);
    }

    .ads-picker-preset {
      width: auto;
    }

    .ads-picker-body-row {
      flex-direction: column;
    }
  }

  @media (forced-colors: active) {
    .ads-picker-popup {
      border: 1px solid CanvasText;
    }
  }
</style>
