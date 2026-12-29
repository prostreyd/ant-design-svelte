<script lang="ts">
  /*
   * The columns of hours, minutes and seconds: beside a calendar (specs/date-picker.md, T1, T2, A4) or alone as the panel of a
   * time picker (specs/time-picker.md, T1 to T10). Each column is a listbox with one Tab stop: the arrows move in it and
   * between the columns, Enter takes.
   */
  import { tick, untrack, type Snippet } from 'svelte';
  import { classList, styleText, type SemanticStyle } from '../semantic.js';
  import { format, partsOf, withTime } from './adapter.js';
  import type { DatePickerLocale } from './locale.js';
  import {
    applyTime,
    columnsOf,
    itemsOf,
    valueOf,
    type DisabledTimes,
    type TimeCell,
    type TimeColumn,
    type TimeOptions
  } from './time.js';
  import type { RangeEnd } from './types.js';

  /** A column that the user scrolls has come to rest when nothing moved it for this long. */
  const REST = 150;
  /**
   * How long a turn of the wheel may wait for the column to move. A busy browser (WebKit on a loaded machine) applies the
   * scroll of a wheel later than REST: the wait goes on for the scroll that comes; a scroll later than this is not the
   * user's (a column put back on its number) and chooses nothing.
   */
  const LATE_SCROLL = 1000;
  /** Focus moved by a key shows its ring: Firefox would not show it after a press on the field. */
  const BY_KEY = { focusVisible: true } as FocusOptions;

  interface Props {
    /** The time shown; a time not chosen yet marks nothing. */
    time: Date;
    chosen: boolean;
    options: TimeOptions;
    /** The pattern of the time (it decides the columns). */
    pattern: string;
    disabledTimes: DisabledTimes;
    locale: DatePickerLocale;
    onchange: (time: Date) => void;
    /** `false`: the columns stand alone, without the time written over them. */
    head?: boolean;
    /** The content of a number. */
    cellRender?: Snippet<[cell: TimeCell]>;
    /** The end of a range the columns show. */
    range?: RangeEnd;
    /** Enter on the chosen number. */
    onconfirm?: () => void;
    /**
     * Whether the panel is shown. A closed one forgets where the focus was in its columns, and a column still moving in it
     * chooses nothing.
     */
    open: boolean;
    /** The number a column comes to rest on, after the user scrolled it, is chosen. */
    changeOnScroll?: boolean;
    class?: string;
    style?: SemanticStyle;
    itemClass?: string;
    itemStyle?: SemanticStyle;
  }

  let {
    time,
    chosen,
    options,
    pattern,
    disabledTimes,
    locale,
    onchange,
    open,
    head = true,
    cellRender = undefined,
    range = undefined,
    onconfirm = undefined,
    changeOnScroll = false,
    class: customClass,
    style,
    itemClass = undefined,
    itemStyle = undefined
  }: Props = $props();

  const columns = $derived(columnsOf(pattern, options));
  /** Morning and afternoon as the language writes them at the hour shown (some languages have more than two words). */
  const periodNames = $derived.by((): [string, string] => {
    const hour = partsOf(time).hour % 12;
    return [
      format(withTime(time, { hour }), 'A', locale.calendar),
      format(withTime(time, { hour: hour + 12 }), 'A', locale.calendar)
    ];
  });
  const lists = $derived(
    columns.map((column) => ({ column, items: itemsOf(column, time, columns, options, disabledTimes, periodNames) }))
  );
  const title = $derived(chosen ? format(time, pattern, locale.calendar) : '');

  /** The number each column keeps for the Tab key once the arrows moved in it. */
  let moved = $state<Partial<Record<TimeColumn, number>>>({});
  let root: HTMLDivElement | undefined = $state();

  // The next opening starts from the time again, and so does the other end of a range: a column still moving was scrolled for
  // the end before it.
  $effect(() => {
    void open;
    void range;
    moved = {};
    stopScrolling();
  });

  /**
   * The number a column starts from, which stands at its top and takes the Tab key: the chosen one; with nothing chosen the one
   * of the time shown, or when that cannot be chosen the first one that can (the numbers before it are above, a scroll away).
   */
  function startNumber(column: TimeColumn, items: Array<{ value: number; disabled?: boolean }>): number | undefined {
    const own = valueOf(column, time);
    const item = items.find((each) => each.value === own);
    if (chosen || (item && !item.disabled)) return item ? own : undefined;
    return items.find((each) => !each.disabled)?.value ?? item?.value;
  }

  function tabValue(column: TimeColumn, items: Array<{ value: number; disabled?: boolean }>): number | undefined {
    const wanted = moved[column] ?? startNumber(column, items);
    return items.some((item) => item.value === wanted) ? wanted : items[0]?.value;
  }

  const listOf = (column: TimeColumn) => root?.querySelector<HTMLElement>(`[data-ads-column="${column}"]`);

  /** The time shown and the place its columns start from: only another one of these moves the columns by itself. */
  const place = $derived(
    [
      range,
      time.getTime(),
      ...lists.map(({ column, items }) => {
        const start = startNumber(column, items);
        return `${column} ${items.findIndex((item) => item.value === start)}`;
      })
    ].join()
  );

  /** Puts the number a column starts from at its top. What the component scrolls chooses nothing. */
  function scrollToTime(): void {
    for (const { column, items } of lists) {
      // AM and PM are two numbers that always stand in view. A column the user is scrolling is left where it is: it chooses
      // when it comes to rest.
      if (column === 'period' || scrolling.has(column)) continue;
      const list = listOf(column);
      const start = startNumber(column, items);
      const item = start === undefined ? null : list?.querySelector<HTMLElement>(`[data-ads-value="${start}"]`);
      // The column is the offset parent of its numbers.
      if (list && item) list.scrollTop = item.offsetTop;
    }
  }

  $effect(() => {
    void place;
    // The numbers that are disabled may change every second (a limit that follows the clock): a column the user scrolled
    // stays where it is then.
    untrack(scrollToTime);
    // A panel that opens is measured after it is shown.
    const frame = requestAnimationFrame(scrollToTime);
    return () => cancelAnimationFrame(frame);
  });

  // A panel that opens again was moved in the page, and a move puts every column back to its beginning.
  $effect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(scrollToTime);
    return () => cancelAnimationFrame(frame);
  });

  async function focusItem(column: TimeColumn, value: number): Promise<void> {
    moved = { ...moved, [column]: value };
    await tick();
    listOf(column)?.querySelector<HTMLElement>(`[data-ads-value="${value}"]`)?.focus(BY_KEY);
  }

  /** Moves the focus to the first column, on the number the Tab key reaches. */
  export async function focus(): Promise<void> {
    await tick();
    root?.querySelector<HTMLElement>('[role="option"][tabindex="0"]')?.focus({ preventScroll: true, ...BY_KEY });
  }

  /** The number of the first click of a series. */
  let pressed: { column: TimeColumn; value: number } | undefined;

  /**
   * The first click puts its number at the top of the column, so the second one of a double click lands on another number:
   * that one was not meant.
   */
  function press(event: MouseEvent, column: TimeColumn, value: number, disabled: boolean): void {
    if (event.detail <= 1) pressed = { column, value };
    else if (pressed?.column !== column || pressed.value !== value) return;
    choose(column, value, disabled);
  }

  function choose(column: TimeColumn, value: number, disabled: boolean): void {
    if (disabled) return;
    // A press wins over a scroll of the column that has not come to rest.
    forget(column);
    moved = { ...moved, [column]: value };
    onchange(applyTime(time, column, value));
  }

  // ---- A column the user scrolls (changeOnScroll) ------------------------------------------------------------

  /** The columns the user is scrolling: where each started, and the wait for it to rest. */
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- timers; nothing is drawn from it
  const scrolling = new Map<TimeColumn, { from: number; since: number; timer?: ReturnType<typeof setTimeout> }>();
  /** A finger or a button of the mouse is down: the column cannot have come to rest. */
  let held = false;

  function forget(column: TimeColumn): void {
    clearTimeout(scrolling.get(column)?.timer);
    scrolling.delete(column);
  }

  function stopScrolling(): void {
    for (const column of scrolling.keys()) forget(column);
  }

  function waitForRest(column: TimeColumn): void {
    const state = scrolling.get(column);
    if (!state) return;
    clearTimeout(state.timer);
    state.timer = setTimeout(() => void rest(column), REST);
  }

  /** The user starts, or goes on, to scroll a column. */
  function userScrolls(column: TimeColumn): void {
    const list = listOf(column);
    if (!changeOnScroll || !open || !list) return;
    if (!scrolling.has(column)) scrolling.set(column, { from: list.scrollTop, since: Date.now() });
    waitForRest(column);
  }

  function hold(column: TimeColumn): void {
    if (!changeOnScroll || !open) return;
    held = true;
    userScrolls(column);
  }

  function release(): void {
    if (!held) return;
    held = false;
    for (const column of scrolling.keys()) waitForRest(column);
  }

  /** Chooses the number at the top of a column that rests, or the nearest one that can be chosen. */
  async function rest(column: TimeColumn): Promise<void> {
    const state = scrolling.get(column);
    const list = listOf(column);
    // A held column waits for the release, which starts the wait again.
    if (!state || !list || held) return;
    if (list.scrollTop === state.from) {
      // Not moved yet: the scroll of a late wheel restarts the wait when it comes (onscroll); with none by then the turn
      // is forgotten, so that a later scroll that is not the user's chooses nothing.
      state.timer = setTimeout(() => forget(column), Math.max(0, LATE_SCROLL - (Date.now() - state.since)));
      return;
    }
    scrolling.delete(column);
    // The list is on the screen, so its column is one of these.
    const { items } = lists.find((each) => each.column === column) as (typeof lists)[number];
    const elements = Array.from(list.querySelectorAll<HTMLElement>('[role="option"]'));
    const distance = (index: number) => Math.abs(elements[index].offsetTop - list.scrollTop);
    const top = elements.reduce((best, _, index) => (distance(index) < distance(best) ? index : best), 0);
    const nearest = items
      .map((item, index) => ({ item, away: Math.abs(index - top), after: index >= top }))
      .filter(({ item }) => !item.disabled)
      .sort((a, b) => a.away - b.away || Number(b.after) - Number(a.after))[0];
    if (!nearest) return;
    choose(column, nearest.item.value, false);
    await tick();
    // The same number again changes no time: the column is still put back on it.
    scrollToTime();
  }

  $effect(() => {
    if (!changeOnScroll || !open) return;
    const events = ['pointerup', 'touchend', 'touchcancel'] as const;
    for (const name of events) window.addEventListener(name, release);
    return () => {
      for (const name of events) window.removeEventListener(name, release);
      held = false;
      stopScrolling();
    };
  });

  // ---- The keyboard -------------------------------------------------------------------------------------------

  function handleKeydown(event: KeyboardEvent, column: TimeColumn): void {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'PageUp' || event.key === 'PageDown') {
      userScrolls(column);
      return;
    }
    // The focus that moves scrolls the column by itself: that chooses nothing.
    stopScrolling();
    const { items } = lists.find((list) => list.column === column) as (typeof lists)[number];
    const at = items.findIndex((item) => String(item.value) === (event.target as HTMLElement).dataset.adsValue);
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const item = items[at];
      if (event.key === 'Enter' && onconfirm && chosen && valueOf(column, time) === item.value) onconfirm();
      else choose(column, item.value, item.disabled);
      return;
    }
    const to = { ArrowUp: at - 1, ArrowDown: at + 1, Home: 0, End: items.length - 1 }[event.key];
    if (to !== undefined) {
      event.preventDefault();
      const item = items[Math.min(items.length - 1, Math.max(0, to))];
      void focusItem(column, item.value);
      return;
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const mirrored = getComputedStyle(root as HTMLElement).direction === 'rtl';
    const step = (event.key === 'ArrowRight') !== mirrored ? 1 : -1;
    const next = lists[columns.indexOf(column) + step];
    const value = next && tabValue(next.column, next.items);
    if (value !== undefined) void focusItem(next.column, value);
  }
</script>

<div class={classList('ads-picker-time', !head && 'ads-picker-time-alone', customClass)} style={styleText(style)} bind:this={root}>
  {#if head}<div class="ads-picker-time-title" aria-hidden="true">{title}</div>{/if}
  <div class="ads-picker-time-columns">
    {#each lists as { column, items } (column)}
      {@const tab = tabValue(column, items)}
      <!-- Out of the Tab order: Firefox would stop on a box that scrolls, before the number that takes the focus in it. -->
      <ul
        class={classList('ads-picker-time-column', column === 'period' && 'ads-picker-time-column-period')}
        role="listbox"
        tabindex="-1"
        aria-label={locale.texts[column]}
        data-ads-column={column}
        onwheel={() => userScrolls(column)}
        ontouchstart={() => hold(column)}
        onpointerdown={(event) => {
          // A press on the column itself and not on a number: its scrollbar.
          if (event.target === event.currentTarget) hold(column);
        }}
        onscroll={() => waitForRest(column)}
      >
        {#each items as item (item.value)}
          {@const selected = chosen && valueOf(column, time) === item.value}
          <li
            class={classList(
              'ads-picker-time-item',
              selected && 'ads-picker-time-item-selected',
              item.disabled && 'ads-picker-time-item-disabled',
              itemClass
            )}
            style={styleText(itemStyle)}
            role="option"
            tabindex={item.value === tab ? 0 : -1}
            aria-label={cellRender ? item.text : undefined}
            aria-selected={selected}
            aria-disabled={item.disabled ? 'true' : undefined}
            data-ads-value={item.value}
            onclick={(event) => press(event, column, item.value, item.disabled)}
            onkeydown={(event) => handleKeydown(event, column)}
          >
            {#if cellRender}{@render cellRender({
                column,
                value: item.value,
                text: item.text,
                selected,
                disabled: item.disabled,
                range
              })}{:else}{item.text}{/if}
          </li>
        {/each}
      </ul>
    {/each}
  </div>
</div>

<style>
  .ads-picker-time {
    display: flex;
    flex-direction: column;
    border-inline-start: var(--ads-border-width) solid var(--ads-color-border-secondary);
  }

  /* As high as the head of the calendar beside it. */
  .ads-picker-time-title {
    box-sizing: border-box;
    height: calc(var(--ads-picker-header-height) + var(--ads-border-width));
    border-block-end: var(--ads-border-width) solid var(--ads-color-border-secondary);
    font-weight: 600;
    line-height: var(--ads-picker-header-height);
    text-align: center;
    white-space: nowrap;
    /* As wide as the columns: a long pattern does not widen them. */
    width: 0;
    min-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ads-picker-time-columns {
    display: flex;
    flex: 1 1 auto;
  }

  .ads-picker-time-column {
    position: relative;
    box-sizing: border-box;
    width: var(--ads-picker-time-column-width);
    height: var(--ads-picker-time-column-height);
    margin: 0;
    padding: 0;
    overflow: hidden auto;
    overscroll-behavior: contain;
    list-style: none;
    scrollbar-width: thin;
  }

  .ads-picker-time-column + .ads-picker-time-column {
    border-inline-start: var(--ads-border-width) solid var(--ads-color-border-secondary);
  }

  /* Room under the last number, so that every one can stand at the top. */
  .ads-picker-time-column::after {
    display: block;
    height: calc(var(--ads-picker-time-column-height) - var(--ads-picker-time-item-height));
    content: '';
  }

  .ads-picker-time-item {
    box-sizing: border-box;
    height: var(--ads-picker-time-item-height);
    margin-inline: 4px;
    border-radius: var(--ads-radius-sm);
    line-height: var(--ads-picker-time-item-height);
    text-align: center;
    /* A long content of `cellRender` would lie on the rows under it. */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;
    outline: 0;
  }

  .ads-picker-time-item:hover:not(.ads-picker-time-item-disabled):not(.ads-picker-time-item-selected) {
    background: var(--ads-picker-cell-hover-bg);
  }

  .ads-picker-time-item-selected {
    background: var(--ads-picker-time-selected-bg);
  }

  .ads-picker-time-item-disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-picker-time-item:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: -2px;
  }

  /* Under the calendar on a narrow screen: shorter, so that more of the panel is seen at once, and in the middle. */
  @media (max-width: 480px) {
    .ads-picker-time {
      --ads-picker-time-column-height: 168px;
      border-inline-start: 0;
      border-block-start: var(--ads-border-width) solid var(--ads-color-border-secondary);
    }

    .ads-picker-time-columns {
      justify-content: center;
    }
  }

  /*
   * Alone, as the panel of a time picker: no line beside it, a little room above, a height of its own, and the columns share
   * the width of a panel whose buttons are wider than they are.
   */
  .ads-picker-time.ads-picker-time-alone {
    flex: 1 1 auto;
    padding-block-start: 4px;
    border: 0;
  }

  .ads-picker-time-alone .ads-picker-time-column {
    flex: 1 0 var(--ads-picker-time-column-width);
    height: var(--ads-time-picker-column-height);
  }

  .ads-picker-time-alone .ads-picker-time-column::after {
    height: calc(var(--ads-time-picker-column-height) - var(--ads-picker-time-item-height));
  }

  /* AM and PM are two numbers that always stand in view: the column has no room to scroll. */
  .ads-picker-time-column.ads-picker-time-column-period::after {
    display: none;
  }

  @media (forced-colors: active) {
    .ads-picker-time-item-selected {
      background: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    .ads-picker-time-item-disabled {
      color: GrayText;
    }
  }
</style>
