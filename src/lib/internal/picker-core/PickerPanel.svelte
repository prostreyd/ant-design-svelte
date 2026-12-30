<script lang="ts">
  /*
   * A panel of a picker: the head and the grid of days, months, quarters, years or decades, with the keyboard of the grid
   * (specs/date-picker.md, P1 to P6 and the keyboard table). The owner holds the view, the panel shown, the cursor and what
   * is chosen; a choice on a panel above the one of the picker leads down to it (P2).
   */
  import { tick, type Snippet } from 'svelte';
  import { classList, styleText, type SemanticStyle } from '../semantic.js';
  import { addDate, format, isSame, startOf, weekNumber, type DateUnit } from './adapter.js';
  import { baseMode, cellsOf, moveCursor, shownPeriod, weekdaysOf, type DateCell, type PanelCell, type PanelMode } from './grid.js';
  import type { DatePickerLocale, PickerType } from './locale.js';
  import PickerHeader from './PickerHeader.svelte';

  interface Props {
    picker: PickerType;
    mode: PanelMode;
    view: Date;
    cursor: Date;
    locale: DatePickerLocale;
    today: Date;
    showWeek: boolean;
    minDate?: Date;
    maxDate?: Date;
    isSelected: (date: Date, unit: DateUnit) => boolean;
    isDisabled: (date: Date, mode: PanelMode) => boolean;
    onview: (view: Date) => void;
    /** Another panel is asked for; `view`: with another period. */
    onmode: (mode: PanelMode, view?: Date) => void;
    oncursor: (date: Date) => void;
    /** A date was chosen on the panel of the picker itself. */
    onpick: (date: Date) => void;
    cellRender?: Snippet<[cell: DateCell]>;
    prevIcon?: Snippet;
    nextIcon?: Snippet;
    superPrevIcon?: Snippet;
    superNextIcon?: Snippet;
    classNames?: Partial<Record<'header' | 'body' | 'cell', string>>;
    styles?: Partial<Record<'header' | 'body' | 'cell', SemanticStyle>>;
    /** Where two panels stand side by side: the buttons of one side are not shown. */
    hideButtons?: 'prev' | 'next';
    /** Whether the panel is shown: a closed one says nothing when it is shown again. */
    open?: boolean;
    /** `false`: the cursor is in another panel, so no cell of this one takes the Tab key. */
    holdsCursor?: boolean;
    /** Whether some panel of the owner shows the date: then the view stays (default: this panel's period). */
    shows?: (date: Date) => boolean;
    /** The keyboard moved the cursor or chose: the owner puts the focus in the panel that shows it (default: this one). */
    onkeyboard?: () => Promise<void>;
    /** More classes of a cell, for the marks of a range. */
    cellClass?: (date: Date, unit: DateUnit) => string;
    /** The pointer is over a cell, or left the panel (`null`). */
    onhover?: (date: Date | null) => void;
  }

  let {
    picker,
    mode,
    view,
    cursor,
    locale,
    today,
    showWeek,
    minDate,
    maxDate,
    isSelected,
    isDisabled,
    onview,
    onmode,
    oncursor,
    onpick,
    cellRender,
    prevIcon,
    nextIcon,
    superPrevIcon,
    superNextIcon,
    classNames,
    styles,
    hideButtons = undefined,
    open = true,
    holdsCursor = true,
    shows = undefined,
    onkeyboard = undefined,
    cellClass = undefined,
    onhover = undefined
  }: Props = $props();

  const rows = $derived(cellsOf(mode, view, locale));
  const weekdays = $derived(weekdaysOf(locale));
  const panelClass = $derived(`ads-picker-panel ads-picker-panel-${mode}`);
  const weeks = $derived(mode === 'date' && showWeek);
  /** What a row or a cell is chosen as: the week picker chooses weeks on the panel of days. */
  const unit = $derived<DateUnit>(picker === 'week' && mode === 'date' ? 'week' : mode);

  /** The name of the grid, also said when the panel moves (A2). */
  const gridName = $derived.by(() => {
    const { patterns, calendar } = locale;
    const [first, last] = shownPeriod(mode, view);
    if (mode === 'date') return format(view, patterns.month, calendar);
    if (mode === 'month' || mode === 'quarter') return format(view, patterns.yearButton, calendar);
    return `${first.getFullYear()}-${last.getFullYear()}`;
  });

  /**
   * The name of the grid is said when it changes while the panel is open, and not when the panel opens: then the focus speech
   * says it, and a live region that said it first took the place of the name of the dialog (Orca, specs/date-picker.md, D10).
   * While nothing is to be said the region holds a non-breaking space, not nothing: a text that appears in an empty region is
   * not said.
   */
  const QUIET = '\u00a0';
  let announcement = $state(QUIET);
  let wasOpen = false;
  $effect(() => {
    // The name is read first, so that a change of it runs this again whatever the panel was doing.
    const name = gridName;
    // Closed, or just opened (the opening may have moved the grid): nothing is said, this name is the starting point.
    announcement = open && wasOpen ? name : QUIET;
    wasOpen = open;
  });

  const keyOf = (date: Date) => startOf(date, mode, locale.calendar).getTime();

  /** The date the keys act on: the cursor, or the first of the shown period when the cursor is elsewhere. */
  const reached = $derived.by(() => {
    const wanted = keyOf(cursor);
    const cells = rows.flat();
    if (cells.some((cell) => cell.date.getTime() === wanted && cell.inView)) return cursor;
    return (cells.find((cell) => cell.inView) as PanelCell).date;
  });
  /** The cell the Tab key reaches. */
  const tabKey = $derived(holdsCursor ? keyOf(reached) : undefined);

  let panel: HTMLDivElement | undefined = $state();
  let grid: HTMLTableElement | undefined = $state();

  /** Moves the focus to the cell of the cursor. A key brings it here, so the ring shows, unless told otherwise. */
  export async function focus(focusVisible = true): Promise<void> {
    await tick();
    grid?.querySelector<HTMLElement>('[data-ads-cell][tabindex="0"]')?.focus({ preventScroll: true, focusVisible } as FocusOptions);
  }

  /** Whether the cursor can be seen on the panel that shows `view`. */
  function inShownPeriod(date: Date): boolean {
    if (shows) return shows(date);
    const [first, last] = shownPeriod(mode, view);
    return date >= first && startOf(date, 'date') <= last;
  }

  /** After a key the focus goes to the cursor, in this panel or in the one the owner picks. */
  const followKeys = () => (onkeyboard ?? focus)();

  function pick(date: Date): void {
    if (isDisabled(date, mode)) return;
    oncursor(date);
    const base = baseMode(picker);
    if (mode === base) {
      onpick(date);
      return;
    }
    // A decade leads to its years; a year or a month leads back to the panel of the picker. A year or a decade moves the
    // view and keeps its month.
    let next = date;
    if (mode === 'year') next = addDate(view, date.getFullYear() - view.getFullYear(), 'year');
    if (mode === 'decade') next = addDate(view, startOf(date, 'decade').getFullYear() - startOf(view, 'decade').getFullYear(), 'year');
    oncursor(next);
    onmode(mode === 'decade' ? 'year' : base, next);
  }

  /** The cell of the first click of a series: the first of May is one date as a month and as a day. */
  let pressed: { mode: PanelMode; time: number } | undefined;

  /**
   * The first click may put another period or another panel under the pointer, so the second one of a double click lands on
   * another cell: that one was not meant (as T12 of specs/time-picker.md).
   */
  function press(event: MouseEvent, date: Date): void {
    if (event.detail <= 1) pressed = { mode, time: date.getTime() };
    else if (pressed?.mode !== mode || pressed.time !== date.getTime()) return;
    pick(date);
  }

  /**
   * A button of the head pressed from the keyboard may be gone afterwards (another panel) or disabled (a limit reached): the
   * focus then goes to the grid, so that it stays in the panel.
   */
  async function fromHeader(act: () => void): Promise<void> {
    const held = document.activeElement as HTMLButtonElement;
    const own = panel?.contains(held);
    const ringed = own && held.matches(':focus-visible');
    act();
    await tick();
    if (own && (!held.isConnected || held.disabled)) await focus(ringed);
  }

  async function handleKeydown(event: KeyboardEvent): Promise<void> {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      pick(reached);
      // The choice may have sent the focus out of the panel (the other end of a range is asked): it stays there.
      if (!panel?.contains(document.activeElement)) return;
      // The grid may be another one now (a choice of a month shows the days): the focus stays in it.
      await followKeys();
      return;
    }
    const mirrored = getComputedStyle(grid as HTMLElement).direction === 'rtl';
    const next = moveCursor(reached, event.key, event.shiftKey, mode, locale, mirrored);
    if (!next) return;
    event.preventDefault();
    oncursor(next);
    if (!inShownPeriod(next)) onview(next);
    await followKeys();
  }
</script>

<div class={panelClass} bind:this={panel}>
  <PickerHeader
    {mode}
    {view}
    {locale}
    {minDate}
    {maxDate}
    onview={(next) => fromHeader(() => onview(next))}
    onmode={(next) => fromHeader(() => onmode(next))}
    {prevIcon}
    {nextIcon}
    {superPrevIcon}
    {superNextIcon}
    hide={hideButtons}
    class={classNames?.header}
    style={styleText(styles?.header)}
  />
  <div class={classList('ads-picker-body', classNames?.body)} style={styleText(styles?.body)}>
    <table
      class="ads-picker-grid"
      role="grid"
      aria-label={gridName}
      bind:this={grid}
      onkeydown={handleKeydown}
      onpointerleave={() => onhover?.(null)}
    >
      {#if mode === 'date'}
        <thead>
          <tr>
            {#if weeks}<th class="ads-picker-weekday" scope="col"><span class="ads-picker-sr">{locale.texts.week}</span></th>{/if}
            {#each weekdays as weekday, index (index)}
              <th class="ads-picker-weekday" scope="col" abbr={weekday.name}>{weekday.short}</th>
            {/each}
          </tr>
        </thead>
      {/if}
      <tbody>
        <!-- Rows and cells are keyed by place, so an element keeps the focus while its date changes. -->
        {#each rows as row, rowIndex (rowIndex)}
          {@const weekChosen = unit === 'week' && isSelected(row[0].date, 'week')}
          <tr class={classList('ads-picker-row', weekChosen && 'ads-picker-row-selected', unit === 'week' && 'ads-picker-row-week')}>
            {#if weeks}
              <th class="ads-picker-week" scope="row">{weekNumber(row[0].date, locale.calendar)}</th>
            {/if}
            {#each row as cell, cellIndex (cellIndex)}
              {@const disabled = isDisabled(cell.date, mode)}
              {@const selected = cell.inView && isSelected(cell.date, unit)}
              {@const current = isSame(cell.date, today, mode, locale.calendar)}
              <td
                class={classList(
                  'ads-picker-cell',
                  cell.inView && 'ads-picker-cell-in-view',
                  current && cell.inView && 'ads-picker-cell-today',
                  selected && unit !== 'week' && 'ads-picker-cell-selected',
                  disabled && 'ads-picker-cell-disabled',
                  cell.inView && cellClass?.(cell.date, unit),
                  classNames?.cell
                )}
                style={styleText(styles?.cell)}
                role="gridcell"
                tabindex={cell.date.getTime() === tabKey && cell.inView ? 0 : -1}
                aria-label={cell.name}
                aria-selected={selected || weekChosen}
                aria-disabled={disabled ? 'true' : undefined}
                aria-current={current && cell.inView ? 'date' : undefined}
                data-ads-cell=""
                onclick={(event) => press(event, cell.date)}
                onpointerenter={() => onhover?.(disabled ? null : cell.date)}
              >
                <span class={classList('ads-picker-cell-inner', !cellRender && 'ads-picker-cell-text')}
                  >{#if cellRender}{@render cellRender({
                      date: cell.date,
                      type: mode,
                      today: current,
                      selected,
                      inView: cell.inView,
                      text: cell.text
                    })}{:else}{cell.text}{/if}</span
                >
              </td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  <div class="ads-picker-sr" aria-live="polite" aria-atomic="true">{announcement}</div>
</div>

<style>
  .ads-picker-panel {
    box-sizing: border-box;
    width: var(--ads-picker-panel-width);
  }

  .ads-picker-body {
    box-sizing: border-box;
    padding: 8px 18px;
  }

  .ads-picker-grid {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    border-spacing: 0;
  }

  .ads-picker-weekday,
  .ads-picker-week {
    height: 30px;
    padding: 0;
    color: var(--ads-color-text);
    overflow: hidden;
    font-weight: 400;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ads-picker-week {
    height: auto;
    color: var(--ads-picker-week-color);
  }

  .ads-picker-cell {
    position: relative;
    height: var(--ads-picker-cell-height);
    padding: 0;
    /* An own content wider than the cell is cut and does not lie on the next day. */
    overflow-x: clip;
    color: var(--ads-picker-outside-color);
    text-align: center;
    cursor: pointer;
    outline: 0;
  }

  .ads-picker-panel-month .ads-picker-cell,
  .ads-picker-panel-quarter .ads-picker-cell,
  .ads-picker-panel-year .ads-picker-cell,
  .ads-picker-panel-decade .ads-picker-cell {
    height: var(--ads-picker-period-height);
  }

  .ads-picker-cell-in-view {
    color: var(--ads-color-text);
  }

  .ads-picker-cell-inner {
    position: relative;
    display: inline-block;
    box-sizing: border-box;
    min-width: var(--ads-picker-cell-mark);
    max-width: 100%;
    height: var(--ads-picker-cell-mark);
    border: var(--ads-border-width) solid transparent;
    border-radius: var(--ads-radius-sm);
    line-height: calc(var(--ads-picker-cell-mark) - 2 * var(--ads-border-width));
    white-space: nowrap;
    transition: background-color var(--ads-motion-duration-fast) var(--ads-motion-ease);
  }

  .ads-picker-cell-text {
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: top;
  }

  .ads-picker-panel-month .ads-picker-cell-inner,
  .ads-picker-panel-quarter .ads-picker-cell-inner,
  .ads-picker-panel-year .ads-picker-cell-inner,
  .ads-picker-panel-decade .ads-picker-cell-inner {
    padding-inline: 8px;
  }

  .ads-picker-cell:not(.ads-picker-cell-disabled):not(.ads-picker-cell-selected):hover .ads-picker-cell-inner {
    background: var(--ads-picker-cell-hover-bg);
  }

  .ads-picker-cell-today .ads-picker-cell-inner {
    border-color: var(--ads-picker-today-border);
  }

  .ads-picker-cell-selected .ads-picker-cell-inner {
    background: var(--ads-picker-selected-bg);
    color: var(--ads-picker-selected-color);
  }

  /* A chosen week fills its row, with round ends. */
  .ads-picker-row-week:hover .ads-picker-cell,
  .ads-picker-row-week:hover .ads-picker-week {
    background: var(--ads-picker-cell-hover-bg);
  }

  .ads-picker-row-week .ads-picker-cell-inner,
  .ads-picker-row-week .ads-picker-cell:hover .ads-picker-cell-inner {
    background: transparent;
  }

  .ads-picker-row-selected .ads-picker-cell,
  .ads-picker-row-selected .ads-picker-week,
  .ads-picker-row-selected:hover .ads-picker-cell,
  .ads-picker-row-selected:hover .ads-picker-week {
    background: var(--ads-picker-selected-bg);
    color: var(--ads-picker-selected-color);
  }

  /*
   * A range (R2): a band behind the days between the ends, from the middle of the start to the middle of the end; under the
   * pointer a lighter band shows what would be chosen.
   */
  .ads-picker-cell:global(.ads-picker-cell-in-range)::before,
  .ads-picker-cell:global(.ads-picker-cell-range-start)::before,
  .ads-picker-cell:global(.ads-picker-cell-range-end)::before,
  .ads-picker-cell:global(.ads-picker-cell-in-hover)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-start)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-end)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-from)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-to)::before {
    position: absolute;
    inset-block: calc(50% - var(--ads-picker-cell-mark) / 2);
    inset-inline: 0;
    background: var(--ads-picker-range-bg);
    content: '';
  }

  .ads-picker-cell:global(.ads-picker-cell-in-hover)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-start)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-end)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-from)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-to)::before {
    background: var(--ads-picker-range-hover-bg);
  }

  .ads-picker-cell:global(.ads-picker-cell-range-start)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-start)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-from)::before {
    inset-inline-start: 50%;
  }

  .ads-picker-cell:global(.ads-picker-cell-range-end)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-end)::before,
  .ads-picker-cell:global(.ads-picker-cell-hover-to)::before {
    inset-inline-end: 50%;
  }

  .ads-picker-cell:global(.ads-picker-cell-range-start.ads-picker-cell-range-end)::before {
    content: none;
  }

  .ads-picker-cell:global(.ads-picker-cell-hover-start) .ads-picker-cell-inner,
  .ads-picker-cell:global(.ads-picker-cell-hover-end) .ads-picker-cell-inner {
    border: var(--ads-border-width) dashed var(--ads-picker-today-border);
  }

  .ads-picker-cell-disabled {
    color: var(--ads-color-text-disabled);
    background: var(--ads-picker-disabled-bg);
    cursor: not-allowed;
  }

  .ads-picker-cell-disabled .ads-picker-cell-inner {
    border-color: transparent;
  }

  .ads-picker-cell:focus-visible .ads-picker-cell-inner {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 1px;
  }

  /* The row of the chosen week is filled with the color of the ring. */
  .ads-picker-row-selected .ads-picker-cell:focus-visible .ads-picker-cell-inner {
    outline-color: var(--ads-picker-selected-color);
  }

  .ads-picker-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  /* Forced colors take the fills away: the marks are drawn with the system colors. */
  @media (forced-colors: active) {
    .ads-picker-cell-selected .ads-picker-cell-inner,
    .ads-picker-row-selected .ads-picker-cell,
    .ads-picker-row-selected .ads-picker-week {
      background: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    /* A clear border would be drawn here on every day: only the one of today is meant to be seen. */
    .ads-picker-cell .ads-picker-cell-inner {
      border-color: Canvas;
    }

    .ads-picker-cell-selected .ads-picker-cell-inner,
    .ads-picker-row-selected .ads-picker-cell-inner {
      border-color: transparent;
    }

    .ads-picker-row-selected .ads-picker-cell:focus-visible .ads-picker-cell-inner {
      outline-color: HighlightText;
    }

    .ads-picker-cell-today .ads-picker-cell-inner {
      border-color: CanvasText;
    }

    .ads-picker-cell-disabled {
      color: GrayText;
    }

    /* The band of a range is a line under the days: a fill would be lost. */
    .ads-picker-cell:global(.ads-picker-cell-in-range) .ads-picker-cell-inner {
      border-block-end: 2px solid Highlight;
      border-radius: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-picker-cell-inner {
      transition: none;
    }
  }
</style>
