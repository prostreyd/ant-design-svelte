<script lang="ts">
  import { localeSection } from '../internal/config/locale.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  /*
   * The Pagination (specs/pagination.md): a navigation landmark with a list of controls that pick one page of a long list. It holds no data:
   * it keeps the page number and the page size and reports their changes. The page list is decided in `pages.ts`; this file draws it,
   * keeps focus when a control goes away under it (K4), and has the two small number fields (the quick jumper and the simple form).
   */
  import { tick } from 'svelte';
  import { Breakpoints } from '../Grid/Breakpoints.js';
  import DoubleLeftOutlined from '../Icon/icons/DoubleLeftOutlined.svelte';
  import DoubleRightOutlined from '../Icon/icons/DoubleRightOutlined.svelte';
  import EllipsisOutlined from '../Icon/icons/EllipsisOutlined.svelte';
  import LeftOutlined from '../Icon/icons/LeftOutlined.svelte';
  import RightOutlined from '../Icon/icons/RightOutlined.svelte';
  import { setCompact } from '../internal/compact/context.js';
  import { earlyMark } from '../internal/early.js';
  import { createEarlyEdit, onceBound } from '../internal/earlyEdit.svelte.js';
  import { isProduction } from '../internal/env.js';
  import { resolveOption } from '../internal/options.js';
  import { classList, styleText } from '../internal/semantic.js';
  import Select from '../Select/Select.svelte';
  import { PAGINATION_LOCALE } from './locale.js';
  import {
    clampPage,
    countPages,
    DEFAULT_PAGE_SIZE,
    DEFAULT_PAGE_SIZE_OPTIONS,
    DEFAULT_SIZE_CHANGER_BOUNDARY,
    digitsOnly,
    isPageSize,
    itemRange,
    jumpStep,
    pageList,
    recommendedPage,
    safeTotal,
    sizeChoices
  } from './pages.js';
  import type { PaginationItemInfo, PaginationItemType, PaginationProps, PaginationSizeChangerProps } from './types.js';

  const SIZES = ['large', 'medium', 'middle', 'small', 'default'] as const;
  const ALIGNS = ['start', 'center', 'end'] as const;

  let {
    current = $bindable(1),
    pageSize = $bindable(DEFAULT_PAGE_SIZE),
    total = 0,
    disabled = false,
    size = undefined,
    responsive = false,
    align = 'start',
    hideOnSinglePage = false,
    showLessItems = false,
    showSizeChanger: showSizeChangerOwn = undefined,
    totalBoundaryShowSizeChanger: totalBoundaryShowSizeChangerOwn = undefined,
    pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
    showQuickJumper = false,
    simple = false,
    showTitle = true,
    showTotal = undefined,
    itemRender = undefined,
    locale = undefined,
    onchange,
    onshowsizechange,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    'aria-label': ariaLabel = undefined,
    ...rest
  }: PaginationProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'pagination'));
  // The look of the `pagination` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.pagination as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const showSizeChanger = $derived(pick(showSizeChangerOwn, preset?.showSizeChanger as typeof showSizeChangerOwn, undefined));
  const totalBoundaryShowSizeChanger = $derived(pick(totalBoundaryShowSizeChangerOwn, preset?.totalBoundaryShowSizeChanger as typeof totalBoundaryShowSizeChangerOwn, DEFAULT_SIZE_CHANGER_BOUNDARY));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));

  // A Pagination inside a `SpaceCompact` is not a part of the block, and neither is its size changer.
  setCompact(undefined);

  // On the server the window cannot be asked; a screen of the `md` range keeps the default size there.
  const screens = new Breakpoints({ fallback: 'md' });

  const resolvedSize = $derived.by(() => {
    const asked = size ?? (responsive && screens.xs ? 'small' : (fromList(config.current.componentSize, SIZES) ?? 'medium'));
    const known = resolveOption('Pagination', 'size', asked, SIZES, 'medium');
    return known === 'large' || known === 'small' ? known : 'medium';
  });
  const resolvedAlign = $derived(resolveOption('Pagination', 'align', align, ALIGNS, 'start'));
  const texts = $derived({ ...PAGINATION_LOCALE, ...lang, ...locale });

  // ---- The numbers -------------------------------------------------------------------------------------------

  const items = $derived(safeTotal(total));
  const perPage = $derived(isPageSize(pageSize) ? pageSize : DEFAULT_PAGE_SIZE);
  const pages = $derived(countPages(items, perPage));
  // R5: a page outside the range is shown as the nearest one; the bound value is not rewritten.
  const shown = $derived(clampPage(current, pages));

  $effect(() => {
    if (!isPageSize(pageSize) && !isProduction()) {
      console.warn(`Pagination: pageSize must be a positive whole number, got ${String(pageSize)}; ${DEFAULT_PAGE_SIZE} is used.`);
    }
  });

  const slots = $derived(pageList(shown, pages, showLessItems));
  const step = $derived(jumpStep(showLessItems));

  const isSimple = $derived(Boolean(simple));
  const readOnly = $derived(typeof simple === 'object' && simple.readOnly === true);

  const sizer = $derived<PaginationSizeChangerProps>(typeof showSizeChanger === 'object' ? showSizeChanger : {});
  const withSizer = $derived(showSizeChanger === undefined ? items > totalBoundaryShowSizeChanger : Boolean(showSizeChanger));
  const sizeOptions = $derived(
    sizer.options ?? sizeChoices(pageSizeOptions, perPage).map((value) => ({ value, label: `${value} ${texts.itemsPerPage}` }))
  );

  const withJumper = $derived(Boolean(showQuickJumper) && pages > 1);
  const goButton = $derived(typeof showQuickJumper === 'object' ? showQuickJumper.goButton || undefined : undefined);

  // ---- Changes made by the user --------------------------------------------------------------------------------

  /** Shows a page and reports it, whether it differs or not. */
  function report(target: number): void {
    const page = clampPage(target, pages);
    current = page;
    onchange?.(page, perPage);
  }

  /** R4: a change of page reports once; the page that is already shown reports nothing. */
  function changePage(target: number): boolean {
    if (disabled || clampPage(target, pages) === shown) return false;
    report(target);
    return true;
  }

  // R6: `onshowsizechange` with the page of before, then `onchange` with the page of after.
  function changeSize(value: unknown): void {
    const next = Number(value);
    if (disabled || !isPageSize(next) || next === perPage) return;
    const before = shown;
    const page = clampPage(before, countPages(items, next));
    const recommendPage = recommendedPage(before, perPage, next, items);
    pageSize = next;
    current = page;
    onshowsizechange?.(before, next);
    onchange?.(page, next, { recommendPage });
  }

  // ---- The controls of the list ----------------------------------------------------------------------------------

  let root: HTMLElement | undefined = $state();

  const USABLE = ':is(button:not(:disabled), a[href]:not([aria-disabled="true"]))';

  // K4: a control that goes away, or is disabled, because of its own press would leave focus on the page. It stays on the control when the
  // control stays, and else moves to the current page (to the field of the simple form, or to what can still be pressed).
  async function keepFocus(element: HTMLElement): Promise<void> {
    await tick();
    const held = document.activeElement;
    // The application moved focus itself (to the list it loaded, say): leave it there.
    if (held && held !== element && held !== document.body) return;
    if (element.isConnected && !element.matches(':disabled, [aria-disabled="true"]')) {
      element.focus();
      return;
    }
    const next =
      root?.querySelector<HTMLElement>('[aria-current="page"]') ??
      root?.querySelector<HTMLElement>('.ads-pagination-simple-pager input:not(:disabled)') ??
      root?.querySelector<HTMLElement>(`li[data-control] > ${USABLE}`);
    next?.focus();
  }

  function press(event: MouseEvent, target: number, blocked: boolean): void {
    const element = event.currentTarget as HTMLElement;
    if (blocked) {
      // A disabled link would still navigate.
      event.preventDefault();
      return;
    }
    // A link opened in another tab or window changes nothing here.
    if (element.matches('a[href]') && (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    // R15: a `<button>` of `itemRender` written without a type must not submit the form around it.
    if (element instanceof HTMLButtonElement && element.type === 'submit') event.preventDefault();
    const focused = document.activeElement === element;
    if (changePage(target) && focused) void keepFocus(element);
  }

  const titleOf = (type: PaginationItemType, page: number): string => {
    if (type === 'page') return String(page);
    if (type === 'prev') return texts.prevPage;
    if (type === 'next') return texts.nextPage;
    if (type === 'jump-prev') return showLessItems ? texts.prev3 : texts.prev5;
    return showLessItems ? texts.next3 : texts.next5;
  };

  const itemClass = $derived(classList(classNames?.item));
  const itemStyle = $derived(styleText(styles?.item));

  // ---- The two number fields ---------------------------------------------------------------------------------------

  /**
   * Takes what was typed, keeping the digits. Something that holds no digit at all (a letter typed over a selected number) leaves the
   * number that was there. While an input method composes, the field is left alone until the composition ends.
   */
  function take(event: Event, before: string, set: (digits: string) => void): void {
    if ((event as InputEvent).isComposing && event.type === 'input') return;
    const input = event.currentTarget as HTMLInputElement;
    let digits = digitsOnly(input.value);
    if (digits === '' && input.value !== '') digits = before;
    if (digits !== input.value) input.value = digits;
    set(digits);
  }

  const takeDraft = (event: Event) => take(event, draft ?? String(shown), (digits) => (draft = digits));
  const takeJump = (event: Event) => take(event, jumpText, (digits) => (jumpText = digits));

  /** Enter that is not a part of a composition. It never submits a form around the field (R15). */
  function isEnter(event: KeyboardEvent): boolean {
    if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229) return false;
    event.preventDefault();
    return true;
  }

  /**
   * R15: a closed `Select` that searches leaves Enter to the browser, as a text field does, and a form around the Pagination would be
   * submitted. The size changer is not a field of that form.
   */
  function keepForm(node: HTMLElement) {
    const stop = (event: KeyboardEvent) => {
      if (event.key === 'Enter') event.preventDefault();
    };
    node.addEventListener('keydown', stop);
    return () => node.removeEventListener('keydown', stop);
  }

  // What was typed into the fields before hydration (R7, R9).
  const uid = $props.id();
  let simpleField: HTMLInputElement | undefined = $state();
  let jumpField: HTMLInputElement | undefined = $state();
  const earlyDraft = createEarlyEdit(`${uid}-simple`, () => simpleField);
  const earlyJump = createEarlyEdit(`${uid}-jump`, () => jumpField);
  onceBound(() => {
    earlyDraft.take();
    earlyJump.take();
  });

  // The quick jumper (R7).
  let jumpText = $state('');
  // A control of this Pagination is being pressed: it wins over a page that is typed but not applied.
  let pressing = false;

  function watchPresses(node: HTMLElement) {
    const down = (event: Event) => {
      if (!(event.target as Element).closest('li[data-control]')) return;
      pressing = true;
      // Focus leaves the field inside this same task; nothing later is a part of the press.
      setTimeout(() => (pressing = false));
    };
    node.addEventListener('mousedown', down);
    return () => node.removeEventListener('mousedown', down);
  }

  function applyJump(): void {
    const text = jumpText;
    jumpText = '';
    // An empty field and the number of the page itself report nothing. A number that only the limits turn into the page that is shown
    // (0 on the first page, one past the end on the last) is reported.
    if (disabled || text === '' || Number(text) === shown) return;
    report(Number(text));
  }

  function leaveJumper(event: FocusEvent): void {
    // With a button, only Enter and the button apply.
    if (goButton) return;
    const to = event.relatedTarget as Element | null;
    // The root is there as long as one of its fields can lose focus.
    if (pressing || (to !== null && (root as HTMLElement).contains(to) && to.closest('li[data-control]') !== null)) {
      jumpText = '';
      return;
    }
    applyJump();
  }

  // The field of the simple form (R9). `null`: nothing was typed, the field shows the page. A change of page drops what was typed.
  let draft: string | null = $derived.by(() => {
    void shown;
    return null;
  });

  function applyDraft(): void {
    const text = draft;
    if (text === null) return;
    draft = null;
    // Nothing typed, or the number of the page itself: nothing to report. An empty field returns to the page. With nothing to show there
    // is no page to report. A number past the last page counts as the last page, so on the last page it reports nothing either (P4);
    // 0 on the first page is reported.
    if (disabled || items === 0 || text === '' || Math.min(Number(text), pages) === shown) return;
    report(Number(text));
  }

  function simpleKeydown(event: KeyboardEvent): void {
    if (isEnter(event)) {
      applyDraft();
      return;
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    draft = null;
    // P4: reported on the first and the last page too, while there is anything to page through.
    if (!disabled && items > 0) report(shown + (event.key === 'ArrowUp' ? -1 : 1));
  }
</script>

{#snippet control(type: PaginationItemType, page: number, active: boolean, blocked: boolean)}
  {#snippet content()}
    {#if type === 'page'}
      <!-- The hidden bold copy keeps the width of the current page, so that nothing moves when the page changes. -->
      <span class="ads-pagination-number" data-text={page}>{page}</span>
    {:else if type === 'prev'}
      <span class="ads-pagination-arrow"><LeftOutlined label="" /></span>
    {:else if type === 'next'}
      <span class="ads-pagination-arrow"><RightOutlined label="" /></span>
    {:else}
      <span class="ads-pagination-fold">
        <span class="ads-pagination-fold-arrow">
          <span class="ads-pagination-arrow">
            {#if type === 'jump-prev'}<DoubleLeftOutlined label="" />{:else}<DoubleRightOutlined label="" />{/if}
          </span>
        </span>
        <span class="ads-pagination-ellipsis"><EllipsisOutlined label="" /></span>
      </span>
    {/if}
  {/snippet}
  {@const info = {
    type,
    page,
    active,
    disabled: blocked,
    attributes: {
      class: 'ads-pagination-link',
      'aria-label': type === 'page' ? texts.pageNumber(page) : titleOf(type, page),
      'aria-current': active ? 'page' : undefined,
      'aria-disabled': blocked ? 'true' : undefined,
      disabled: blocked || undefined,
      tabindex: blocked ? -1 : undefined,
      onclick: (event: MouseEvent) => press(event, page, blocked)
    },
    content
  } satisfies PaginationItemInfo}
  {#if itemRender}
    {@render itemRender(info)}
  {:else}
    <button {...info.attributes} type="button">{@render content()}</button>
  {/if}
{/snippet}

{#snippet edge(type: 'prev' | 'next')}
  <li
    class={classList(`ads-pagination-${type}`, itemClass)}
    style={itemStyle}
    title={showTitle ? titleOf(type, shown) : undefined}
    data-control
  >
    {@render control(
      type,
      clampPage(shown + (type === 'prev' ? -1 : 1), pages),
      false,
      disabled || (type === 'prev' ? shown <= 1 : shown >= pages)
    )}
  </li>
{/snippet}

{#if !(hideOnSinglePage && pages <= 1)}
  <nav
    {...rest}
    bind:this={root}
    class={classList(
      'ads-pagination',
      `ads-pagination-${resolvedSize}`,
      `ads-pagination-align-${resolvedAlign}`,
      isSimple && 'ads-pagination-simple',
      showTotal && 'ads-pagination-with-total',
      disabled && 'ads-pagination-disabled',
      customClass,
      classNames?.root
    )}
    style={styleText(customStyle, styles?.root)}
    aria-label={ariaLabel ?? texts.label}
  >
    <ul class="ads-pagination-list" {@attach watchPresses}>
      {#if showTotal}
        <li class="ads-pagination-total">
          <!-- One block of its own: the items of the row are flex boxes, which would swallow the spaces between a text and an element. -->
          <div>{@render showTotal(items, itemRange(items, shown, perPage))}</div>
        </li>
      {/if}
      {@render edge('prev')}
      {#if isSimple}
        <li id={earlyMark(`${uid}-simple`)} class="ads-pagination-simple-pager" title={showTitle ? `${shown}/${pages}` : undefined}>
          {#if readOnly}
            <span class="ads-pagination-simple-current">{shown}</span>
          {:else}
            <input
              class="ads-pagination-field"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              size="3"
              aria-label={texts.page}
              bind:this={simpleField}
              value={earlyDraft.text ?? draft ?? String(shown)}
              {disabled}
              oninput={takeDraft}
              oncompositionend={takeDraft}
              onkeydown={simpleKeydown}
              onblur={applyDraft}
            />
          {/if}
          <span class="ads-pagination-slash">/</span>
          <span>{pages}</span>
        </li>
      {:else}
        {#each slots as slot, index (slot)}
          {#if typeof slot === 'number'}
            <li
              class={classList(
                'ads-pagination-item',
                slot === shown && items > 0 && 'ads-pagination-item-active',
                slots[index - 1] === 'jump-prev' && 'ads-pagination-after-jump',
                slots[index + 1] === 'jump-next' && 'ads-pagination-before-jump',
                itemClass
              )}
              style={itemStyle}
              title={showTitle ? titleOf('page', slot) : undefined}
              data-control
            >
              <!-- With nothing to show there is one page, which is not current and leads nowhere. -->
              {@render control('page', slot, slot === shown && items > 0, disabled || items === 0)}
            </li>
          {:else}
            <li class={`ads-pagination-jump ads-pagination-${slot}`} title={showTitle ? titleOf(slot, shown) : undefined} data-control>
              {@render control(slot, clampPage(shown + (slot === 'jump-prev' ? -step : step), pages), false, disabled)}
            </li>
          {/if}
        {/each}
      {/if}
      {@render edge('next')}
      {#if withSizer || withJumper}
        <li class="ads-pagination-options">
          {#if withSizer}
            <div class="ads-pagination-size-changer" {@attach keepForm}>
              <!-- The size of the page is not the field of a form item around (specs/form.md, S5). -->
              <Select
                status=""
                size={resolvedSize}
                popupMatchSelectWidth={false}
                aria-label={texts.pageSize}
                {...sizer}
                disabled={disabled || sizer.disabled}
                value={perPage}
                options={sizeOptions}
                style={styleText('width: auto', sizer.style)}
                onchange={(value, option) => {
                  changeSize(value);
                  sizer.onchange?.(value, option);
                }}
              />
            </div>
          {/if}
          {#if withJumper}
            <div id={earlyMark(`${uid}-jump`)} class="ads-pagination-quick-jumper">
              <span>{texts.jumpTo}</span>
              <input
                class="ads-pagination-field"
                type="text"
                inputmode="numeric"
                autocomplete="off"
                aria-label={texts.jumpTo}
                bind:this={jumpField}
                value={earlyJump.text ?? jumpText}
                {disabled}
                oninput={takeJump}
                oncompositionend={takeJump}
                onkeydown={(event) => {
                  if (isEnter(event)) applyJump();
                }}
                onblur={leaveJumper}
              />
              <span>{texts.jumpToUnit}</span>
              {#if goButton}
                <button type="button" class="ads-pagination-go" {disabled} onclick={applyJump}>
                  {#if typeof goButton === 'function'}
                    {@render goButton()}
                  {:else}
                    {typeof goButton === 'string' ? goButton : texts.jumpToConfirm}
                  {/if}
                </button>
              {/if}
            </div>
          {/if}
        </li>
      {/if}
    </ul>
  </nav>
{/if}

<style>
  /*
   * The size sets the private `--_*` variables; the rules that draw the parts read them. The controls are addressed with `:global()`
   * under their own list items, because the element of a control may be written by the application (`itemRender`), which this style
   * cannot scope. Positions use logical properties; the arrows are mirrored in right-to-left.
   */
  .ads-pagination {
    --_size: var(--ads-pagination-item-size);
    --_gap: var(--ads-pagination-gap);
    --_options-gap: var(--ads-pagination-options-gap);
    --_field: var(--ads-pagination-field-width);
    --_radius: var(--ads-input-radius);

    box-sizing: border-box;
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    line-height: var(--ads-control-line-height);
  }

  .ads-pagination-small {
    --_size: var(--ads-pagination-item-size-sm);
    --_gap: var(--ads-pagination-gap-sm);
    --_options-gap: var(--ads-pagination-options-gap-sm);
    --_field: var(--ads-pagination-field-width-sm);
    --_radius: var(--ads-input-radius-sm);
  }

  .ads-pagination-large {
    --_size: var(--ads-pagination-item-size-lg);
    --_gap: var(--ads-pagination-gap-lg);
    --_radius: var(--ads-input-radius-lg);
  }

  /* Narrow windows hide parts, below; what still has no room goes to a second line (R16). */
  .ads-pagination-list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--_gap);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .ads-pagination-align-center .ads-pagination-list {
    justify-content: center;
  }

  .ads-pagination-align-end .ads-pagination-list {
    justify-content: flex-end;
  }

  .ads-pagination-list > li {
    display: flex;
    flex: none;
    align-items: center;
    box-sizing: border-box;
    min-width: var(--_size);
    min-height: var(--_size);
    margin: 0;
  }

  .ads-pagination-simple-pager {
    white-space: nowrap;
  }

  /* A long total gives up its room to the pages and wraps by words. */
  .ads-pagination-list > .ads-pagination-total {
    flex: 0 1 auto;
    min-width: min-content;
  }

  /* The list is flex; the total is a plain line of the height of the items. */
  .ads-pagination-total > div {
    line-height: var(--_size);
  }

  /* ---- A control ------------------------------------------------------------------------------------------------- */

  /* Not a flex box: markup that the application writes into a control (`itemRender`) must keep the spaces between its parts. */
  li :global(.ads-pagination-link) {
    display: inline-block;
    box-sizing: border-box;
    min-width: var(--_size);
    height: var(--_size);
    margin: 0;
    padding: 0 var(--ads-pagination-item-padding-inline);
    border: var(--ads-border-width) solid transparent;
    border-radius: var(--ads-pagination-item-radius);
    background-color: transparent;
    color: var(--ads-color-text);
    font-family: inherit;
    font-size: inherit;
    /* Centers the one line inside the border. */
    line-height: calc(var(--_size) - 2 * var(--ads-border-width));
    text-align: center;
    vertical-align: middle;
    text-decoration: none;
    white-space: nowrap;
    overflow-wrap: normal;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    transition:
      border-color var(--ads-motion-duration) var(--ads-motion-ease),
      background-color var(--ads-motion-duration) var(--ads-motion-ease),
      color var(--ads-motion-duration) var(--ads-motion-ease);
  }

  li :global(.ads-pagination-link:focus-visible) {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  /*
   * With an arrow, previous and next are squares of the size of the items: this is the room around a 12 px arrow. Words written in their
   * place get the same room at their sides.
   */
  .ads-pagination-prev :global(.ads-pagination-link),
  .ads-pagination-next :global(.ads-pagination-link) {
    padding-inline: calc((var(--_size) - var(--ads-pagination-arrow-size)) / 2 - var(--ads-border-width));
  }

  .ads-pagination-jump :global(.ads-pagination-link) {
    padding-inline: 0;
  }

  .ads-pagination-item :global(.ads-pagination-link) {
    background-color: var(--ads-pagination-item-bg);
  }

  .ads-pagination-item :global(.ads-pagination-link:not([aria-disabled='true']):hover) {
    border-color: var(--ads-pagination-item-hover-border);
    color: var(--ads-pagination-item-hover-color);
  }

  .ads-pagination-item-active :global(.ads-pagination-link) {
    border-color: var(--ads-pagination-item-active-border);
    background-color: var(--ads-pagination-item-active-bg);
    color: var(--ads-pagination-item-active-color);
    font-weight: 600;
  }

  .ads-pagination-prev :global(.ads-pagination-link:not([aria-disabled='true']):hover),
  .ads-pagination-next :global(.ads-pagination-link:not([aria-disabled='true']):hover) {
    background-color: var(--ads-color-bg-text-hover);
  }

  .ads-pagination-number {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: top;
  }

  .ads-pagination-number::after {
    content: attr(data-text);
    height: 0;
    overflow: hidden;
    font-weight: 600;
    visibility: hidden;
  }

  .ads-pagination-arrow {
    display: inline-flex;
    justify-content: center;
    width: var(--ads-pagination-arrow-size);
    font-size: var(--ads-pagination-arrow-size);
    vertical-align: middle;
  }

  /* The folded pages: an ellipsis, which gives way to a double arrow under the pointer and under keyboard focus (R12). */
  .ads-pagination-fold {
    display: inline-grid;
    place-items: center;
    vertical-align: middle;
  }

  .ads-pagination-fold-arrow,
  .ads-pagination-ellipsis {
    display: inline-flex;
    grid-area: 1 / 1;
    transition: opacity var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-pagination-fold-arrow {
    color: var(--ads-pagination-fold-arrow-color);
    opacity: 0;
  }

  .ads-pagination-ellipsis {
    color: var(--ads-pagination-ellipsis-color);
  }

  .ads-pagination-jump :global(.ads-pagination-link:hover .ads-pagination-fold-arrow),
  .ads-pagination-jump :global(.ads-pagination-link:focus-visible .ads-pagination-fold-arrow) {
    opacity: 1;
  }

  .ads-pagination-jump :global(.ads-pagination-link:hover .ads-pagination-ellipsis),
  .ads-pagination-jump :global(.ads-pagination-link:focus-visible .ads-pagination-ellipsis) {
    opacity: 0;
  }

  /* ---- Disabled -------------------------------------------------------------------------------------------------- */

  li :global(.ads-pagination-link[aria-disabled='true']) {
    border-color: transparent;
    background-color: transparent;
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-pagination-item-active :global(.ads-pagination-link[aria-disabled='true']) {
    border-color: var(--ads-color-border);
    background-color: var(--ads-pagination-item-disabled-active-bg);
  }

  .ads-pagination-jump :global(.ads-pagination-link[aria-disabled='true'] .ads-pagination-fold-arrow) {
    opacity: 0;
  }

  .ads-pagination-jump :global(.ads-pagination-link[aria-disabled='true'] .ads-pagination-ellipsis) {
    color: var(--ads-color-text-disabled);
    opacity: 1;
  }

  /* ---- The fields, the size changer, the quick jumper --------------------------------------------------------------- */

  .ads-pagination-field {
    box-sizing: border-box;
    width: var(--_field);
    height: var(--_size);
    margin: 0;
    padding: 0 var(--ads-pagination-item-padding-inline);
    border: var(--ads-input-border-width) solid var(--ads-input-border);
    border-radius: var(--_radius);
    background-color: var(--ads-input-bg);
    color: var(--ads-color-text);
    font-family: inherit;
    font-size: inherit;
    text-align: center;
    transition:
      border-color var(--ads-motion-duration) var(--ads-motion-ease),
      box-shadow var(--ads-motion-duration) var(--ads-motion-ease);
  }

  .ads-pagination-field:not(:disabled):hover {
    border-color: var(--ads-input-border-hover);
  }

  .ads-pagination-field:not(:disabled):focus {
    border-color: var(--ads-input-border-active);
    box-shadow: var(--ads-input-shadow-active);
    outline: var(--ads-focus-outline-width) solid transparent;
  }

  .ads-pagination-field:disabled {
    border-color: var(--ads-input-disabled-border);
    background-color: var(--ads-color-bg-container-disabled);
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  .ads-pagination-slash {
    margin-inline: var(--_gap);
  }

  .ads-pagination-list > .ads-pagination-options {
    gap: var(--ads-control-gap);
    /* The list has its own gap already. */
    margin-inline-start: calc(var(--_options-gap) - var(--_gap));
  }

  .ads-pagination-size-changer {
    display: inline-flex;
  }

  .ads-pagination-quick-jumper {
    display: inline-flex;
    align-items: center;
    gap: var(--_gap);
    white-space: nowrap;
  }

  .ads-pagination-go {
    box-sizing: border-box;
    height: var(--_size);
    margin: 0;
    padding: 0 var(--ads-control-padding-inline-sm);
    border: var(--ads-border-width) solid var(--ads-input-border);
    border-radius: var(--_radius);
    background-color: var(--ads-color-bg-container);
    color: var(--ads-color-text);
    font-family: inherit;
    font-size: inherit;
    line-height: 1;
    cursor: pointer;
  }

  .ads-pagination-go:not(:disabled):hover {
    border-color: var(--ads-pagination-item-hover-border);
    color: var(--ads-pagination-item-hover-color);
  }

  .ads-pagination-go:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  .ads-pagination-go:disabled {
    border-color: var(--ads-input-disabled-border);
    background-color: var(--ads-color-bg-container-disabled);
    color: var(--ads-color-text-disabled);
    cursor: not-allowed;
  }

  :global([dir='rtl']) .ads-pagination-arrow {
    transform: scaleX(-1);
  }

  /* ---- Narrow windows (R16, D2 B): the same two widths as Ant Design for React and Vue ------------------------------ */

  @media (max-width: 992px) {
    .ads-pagination-list > .ads-pagination-after-jump,
    .ads-pagination-list > .ads-pagination-before-jump {
      display: none;
    }
  }

  @media (max-width: 576px) {
    .ads-pagination-list > .ads-pagination-options {
      display: none;
    }
  }

  /*
   * Forced colors show a transparent border, which would frame every control alike. The borders take the color of the page, and the
   * current page alone keeps a visible, thicker one.
   */
  @media (forced-colors: active) {
    li :global(.ads-pagination-link) {
      border-color: Canvas;
    }

    .ads-pagination-item-active :global(.ads-pagination-link) {
      border-width: 2px;
      border-color: Highlight;
    }

    li :global(.ads-pagination-link[aria-disabled='true']) {
      color: GrayText;
    }

    .ads-pagination-item-active :global(.ads-pagination-link[aria-disabled='true']) {
      border-color: GrayText;
    }

    .ads-pagination-fold-arrow,
    .ads-pagination-ellipsis {
      color: inherit;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    li :global(.ads-pagination-link),
    .ads-pagination-field,
    .ads-pagination-fold-arrow,
    .ads-pagination-ellipsis {
      transition: none;
    }
  }

  /*
   * A screen narrower than 400 px (specs/narrow-screens.md): a total takes a line of its own above the pages, which are
   * too many to stand beside it.
   */
  @media (max-width: 399.98px) {
    .ads-pagination-with-total .ads-pagination-list > .ads-pagination-total {
      flex: 0 0 100%;
      min-width: 0;
    }
  }
</style>
