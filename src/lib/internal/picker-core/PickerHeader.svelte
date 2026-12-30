<script lang="ts">
  /* The head of a panel: the buttons that move it and the ones that open the months, the years and the decades (P1, P2). */
  import type { Snippet } from 'svelte';
  import Icon from '../icons/Icon.svelte';
  import { classList, styleText } from '../semantic.js';
  import { addDate, format, startOf } from './adapter.js';
  import { centuryOf, HEADER_STEPS, outsideLimits, type PanelMode } from './grid.js';
  import type { DatePickerLocale } from './locale.js';

  interface Props {
    mode: PanelMode;
    view: Date;
    locale: DatePickerLocale;
    minDate?: Date;
    maxDate?: Date;
    onview: (view: Date) => void;
    onmode: (mode: PanelMode) => void;
    prevIcon?: Snippet;
    nextIcon?: Snippet;
    superPrevIcon?: Snippet;
    superNextIcon?: Snippet;
    /** Where two panels stand side by side: the buttons of one side are not shown. */
    hide?: 'prev' | 'next';
    class?: string;
    style?: string;
  }

  let {
    mode,
    view,
    locale,
    minDate,
    maxDate,
    onview,
    onmode,
    prevIcon,
    nextIcon,
    superPrevIcon,
    superNextIcon,
    hide = undefined,
    class: customClass,
    style: customStyle
  }: Props = $props();

  const steps = $derived(HEADER_STEPS[mode]);
  const farNames = $derived(
    mode === 'decade'
      ? [locale.texts.previousCentury, locale.texts.nextCentury]
      : mode === 'year'
        ? [locale.texts.previousDecade, locale.texts.nextDecade]
        : [locale.texts.previousYear, locale.texts.nextYear]
  );

  const farView = (direction: 1 | -1) => addDate(view, direction * steps.far.amount, steps.far.unit);
  const nearView = (direction: 1 | -1) => addDate(view, direction, steps.near!);

  /** The buttons of the title, in the order of the language. */
  const titles = $derived.by(() => {
    const { patterns, texts, calendar } = locale;
    // The name of a button holds the text it shows (WCAG 2.5.3).
    const button = (to: PanelMode, text: string, action: string) => ({ mode: to, text, label: `${text}, ${action}` });
    const year = button('year', format(view, patterns.yearButton, calendar), texts.chooseYear);
    if (mode === 'date') {
      const month = button('month', format(view, patterns.monthButton, calendar), texts.chooseMonth);
      return patterns.yearFirst ? [year, month] : [month, year];
    }
    if (mode === 'month' || mode === 'quarter') return [year];
    if (mode === 'year') {
      const first = startOf(view, 'decade').getFullYear();
      return [button('decade', `${first}-${first + 9}`, texts.chooseDecade)];
    }
    return [];
  });
</script>

<div class={classList('ads-picker-header', hide && `ads-picker-header-no-${hide}`, customClass)} style={styleText(customStyle)}>
  <button
    type="button"
    class="ads-picker-header-button ads-picker-header-super-prev"
    aria-label={farNames[0]}
    disabled={outsideLimits(mode, farView(-1), minDate, undefined)}
    onclick={() => onview(farView(-1))}
  >
    {#if superPrevIcon}{@render superPrevIcon()}{:else}<Icon name="chevron-double-left" />{/if}
  </button>
  {#if steps.near}
    <button
      type="button"
      class="ads-picker-header-button ads-picker-header-prev"
      aria-label={locale.texts.previousMonth}
      disabled={outsideLimits(mode, nearView(-1), minDate, undefined)}
      onclick={() => onview(nearView(-1))}
    >
      {#if prevIcon}{@render prevIcon()}{:else}<Icon name="chevron-left" />{/if}
    </button>
  {/if}
  <div class="ads-picker-title">
    {#each titles as title (title.mode)}
      <button type="button" class={classList('ads-picker-title-button', `ads-picker-title-${title.mode}`)} aria-label={title.label} onclick={() => onmode(title.mode)}
        >{title.text}</button
      >
    {:else}
      <span class="ads-picker-title-text">{centuryOf(view)}-{centuryOf(view) + 99}</span>
    {/each}
  </div>
  {#if steps.near}
    <button
      type="button"
      class="ads-picker-header-button ads-picker-header-next"
      aria-label={locale.texts.nextMonth}
      disabled={outsideLimits(mode, nearView(1), undefined, maxDate)}
      onclick={() => onview(nearView(1))}
    >
      {#if nextIcon}{@render nextIcon()}{:else}<Icon name="chevron-right" />{/if}
    </button>
  {/if}
  <button
    type="button"
    class="ads-picker-header-button ads-picker-header-super-next"
    aria-label={farNames[1]}
    disabled={outsideLimits(mode, farView(1), undefined, maxDate)}
    onclick={() => onview(farView(1))}
  >
    {#if superNextIcon}{@render superNextIcon()}{:else}<Icon name="chevron-double-right" />{/if}
  </button>
</div>

<style>
  /* The sizes of the public React demo (specs/date-picker.md, P9). */
  .ads-picker-header {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    height: calc(var(--ads-picker-header-height) + var(--ads-border-width));
    padding-inline: 8px;
    border-block-end: var(--ads-border-width) solid var(--ads-color-border-secondary);
  }

  .ads-picker-header-button,
  .ads-picker-title-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    margin: 0;
    border: 0;
    border-radius: var(--ads-radius-sm);
    background: transparent;
    font: inherit;
    cursor: pointer;
    transition: color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-picker-header-button {
    flex: none;
    /* A text in place of an arrow is cut, so that the title keeps its room. */
    min-width: 24px;
    max-width: 3.5em;
    /* From its first letter; the line before is for browsers without "safe". */
    justify-content: safe center;
    height: 24px;
    overflow-x: clip;
    white-space: nowrap;
    padding: 0;
    color: var(--ads-picker-icon-color);
  }

  .ads-picker-header-button:hover:not(:disabled) {
    color: var(--ads-color-text);
  }

  /* Their place is kept, so the title stays in the middle. */
  .ads-picker-header-no-prev .ads-picker-header-super-prev,
  .ads-picker-header-no-prev .ads-picker-header-prev,
  .ads-picker-header-no-next .ads-picker-header-super-next,
  .ads-picker-header-no-next .ads-picker-header-next {
    visibility: hidden;
  }

  .ads-picker-header-button:disabled {
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  /* Right-to-left: the arrows point the other way. */
  :global([dir='rtl']) .ads-picker-header-button {
    transform: scaleX(-1);
  }

  .ads-picker-title {
    display: flex;
    flex: 1 1 auto;
    justify-content: center;
    gap: 4px;
    min-width: 0;
    font-weight: 600;
  }

  /* The name of a month gives up its room, the year last. */
  .ads-picker-title-button {
    display: block;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-height: 24px;
    padding: 0 4px;
    color: var(--ads-color-text);
    font-weight: 600;
  }

  .ads-picker-title-month {
    flex-shrink: 1000000;
    min-width: 2em;
  }

  .ads-picker-title-button:hover {
    color: var(--ads-color-primary-text-hover);
  }

  .ads-picker-header-button:focus-visible,
  .ads-picker-title-button:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-picker-header-button,
    .ads-picker-title-button {
      transition: none;
    }
  }
</style>
