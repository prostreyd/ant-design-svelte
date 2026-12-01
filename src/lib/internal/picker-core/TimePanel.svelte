<script lang="ts">
  /*
   * The columns of hours, minutes and seconds beside a calendar (specs/date-picker.md, T1, T2, A4). Each column is a listbox
   * with one Tab stop: the arrows move in it and between the columns, Enter takes.
   */
  import { tick } from 'svelte';
  import { classList, styleText, type SemanticStyle } from '../semantic.js';
  import { format, partsOf, withTime } from './adapter.js';
  import type { DatePickerLocale } from './locale.js';
  import { applyTime, columnsOf, itemsOf, valueOf, type DisabledTimes, type TimeColumn, type TimeOptions } from './time.js';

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
    class?: string;
    style?: SemanticStyle;
  }

  let { time, chosen, options, pattern, disabledTimes, locale, onchange, class: customClass, style }: Props = $props();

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

  function tabValue(column: TimeColumn, items: Array<{ value: number }>): number | undefined {
    const wanted = moved[column] ?? valueOf(column, time);
    return items.some((item) => item.value === wanted) ? wanted : items[0]?.value;
  }

  const listOf = (column: TimeColumn) => root?.querySelector<HTMLElement>(`[data-ads-column="${column}"]`);

  /** Puts the number of the time at the top of its column. */
  function scrollToTime(): void {
    for (const column of columns) {
      const list = listOf(column);
      const item = list?.querySelector<HTMLElement>(`[data-ads-value="${valueOf(column, time)}"]`);
      // The column is the offset parent of its numbers.
      if (list && item) list.scrollTop = item.offsetTop;
    }
  }

  $effect(() => {
    void time.getTime();
    void columns;
    scrollToTime();
    // A panel that opens is measured after it is shown.
    const frame = requestAnimationFrame(scrollToTime);
    return () => cancelAnimationFrame(frame);
  });

  async function focusItem(column: TimeColumn, value: number): Promise<void> {
    moved = { ...moved, [column]: value };
    await tick();
    listOf(column)?.querySelector<HTMLElement>(`[data-ads-value="${value}"]`)?.focus();
  }

  function choose(column: TimeColumn, value: number, disabled: boolean): void {
    if (disabled) return;
    moved = { ...moved, [column]: value };
    onchange(applyTime(time, column, value));
  }

  function handleKeydown(event: KeyboardEvent, column: TimeColumn): void {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const { items } = lists.find((list) => list.column === column) as (typeof lists)[number];
    const at = items.findIndex((item) => String(item.value) === (event.target as HTMLElement).dataset.adsValue);
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(column, items[at].value, items[at].disabled);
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

<div class={classList('ads-picker-time', customClass)} style={styleText(style)} bind:this={root}>
  <div class="ads-picker-time-title" aria-hidden="true">{title}</div>
  <div class="ads-picker-time-columns">
    {#each lists as { column, items } (column)}
      {@const tab = tabValue(column, items)}
      <!-- Out of the Tab order: Firefox would stop on a box that scrolls, before the number that takes the focus in it. -->
      <ul class="ads-picker-time-column" role="listbox" tabindex="-1" aria-label={locale.texts[column]} data-ads-column={column}>
        {#each items as item (item.value)}
          {@const selected = chosen && valueOf(column, time) === item.value}
          <li
            class={classList('ads-picker-time-item', selected && 'ads-picker-time-item-selected', item.disabled && 'ads-picker-time-item-disabled')}
            role="option"
            tabindex={item.value === tab ? 0 : -1}
            aria-selected={selected}
            aria-disabled={item.disabled ? 'true' : undefined}
            data-ads-value={item.value}
            onclick={() => choose(column, item.value, item.disabled)}
            onkeydown={(event) => handleKeydown(event, column)}
          >
            {item.text}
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
