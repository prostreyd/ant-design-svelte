<script lang="ts">
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  /*
   * Card (specs/card.md): a frame around the content of one subject. A header with a title, a corner and tabs, a picture, the
   * body and a row of actions. With tabs the body is the panel of the selected one. `CardGrid` cells in the body take its
   * padding away.
   */
  import { resolveOption } from '../internal/options.js';
  import { classList, styleText } from '../internal/semantic.js';
  import Skeleton from '../Skeleton/Skeleton.svelte';
  import CardTabs from './CardTabs.svelte';
  import CardText from './CardText.svelte';
  import { filled, setCardCells } from './context.js';
  import { CARD_SIZES, CARD_VARIANTS, type CardProps } from './types.js';

  const uid = $props.id();

  let {
    title,
    extra,
    cover,
    actions,
    children,
    size: sizeProp = undefined,
    type,
    variant: variantOwn = undefined,
    hoverable = false,
    loading = false,
    tabList,
    activeTabKey = $bindable(),
    tabBarExtraContent,
    tabProps,
    ontabchange,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    ...rest
  }: CardProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The look of the `card` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.card as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const variant = $derived(pick(variantOwn, preset?.variant as typeof variantOwn, 'outlined'));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  const size = $derived(sizeProp ?? fromList(config.current.componentSize, ['small', 'medium', 'middle'] as const) ?? 'medium');

  const step = $derived(
    resolveOption('Card', 'size', size === 'middle' || size === 'default' ? 'medium' : size, CARD_SIZES, 'medium')
  );
  const look = $derived(resolveOption('Card', 'variant', variant, CARD_VARIANTS, 'outlined'));
  const inner = $derived(type !== undefined && resolveOption<string>('Card', 'type', type, ['inner'], '') === 'inner');

  const hasTitle = $derived(filled(title));
  const hasExtra = $derived(filled(extra));
  const tabs = $derived(tabList ?? []);
  /** Closable tabs keep their bar when the last one is closed: its "+" is the way to a new one. */
  const canAdd = $derived(tabList !== undefined && tabProps?.type === 'editable-card' && !tabProps.hideAdd);
  const hasTabs = $derived(tabs.length > 0 || canAdd);
  const hasHeader = $derived(hasTitle || hasExtra || hasTabs);
  const hasBody = $derived(loading || children !== undefined);
  // An entry keeps its index, which its snippet gets.
  const shown = $derived((actions ?? []).map((content, index) => ({ content, index })).filter(({ content }) => filled(content)));

  // ---- The tabs and the body, their panel ------------------------------------------------------------------

  let selectedTabId = $state.raw<() => string | undefined>();
  const panel = {
    panelId: () => (hasBody ? `${uid}-body` : undefined),
    connect: (read: () => string | undefined) => {
      selectedTabId = read;
    }
  };
  /** Read in the markup, after the tabs are drawn: in a server render they say their id only then. */
  const panelAttributes = () => {
    const tab = hasTabs ? selectedTabId?.() : undefined;
    return tab === undefined ? {} : { role: 'tabpanel', id: `${uid}-body`, tabindex: 0, 'aria-labelledby': tab };
  };

  // ---- The cells -------------------------------------------------------------------------------------------

  let body = $state<HTMLElement | null>(null);
  let hasCells = $state(false);
  // A plain count: the attachment of a cell follows the state it reads.
  let cells = 0;
  const count = (change: number) => {
    cells += change;
    hasCells = cells > 0;
  };
  setCardCells((cell) => {
    if (cell.parentElement !== body) return undefined;
    count(1);
    return () => count(-1);
  });
</script>

<div
  {...rest}
  class={classList(
    'ads-card',
    `ads-card-${look}`,
    step === 'small' && 'ads-card-small',
    inner && 'ads-card-inner',
    hoverable && 'ads-card-hoverable',
    customClass,
    classNames?.root
  )}
  style={styleText(customStyle, styles?.root)}
>
  {#if hasHeader}
    <div
      class={classList('ads-card-header', hasTabs && 'ads-card-header-tabs', classNames?.header)}
      style={styleText(styles?.header)}
    >
      {#if hasTitle || hasExtra}
        <div class="ads-card-header-row">
          {#if filled(title)}
            <div
              class={classList('ads-card-title', typeof title !== 'function' && 'ads-card-title-text', classNames?.title)}
              style={styleText(styles?.title)}
              id={hasTabs ? `${uid}-title` : undefined}
            >
              <CardText value={title} />
            </div>
          {/if}
          {#if filled(extra)}
            <div class={classList('ads-card-extra', classNames?.extra)} style={styleText(styles?.extra)}>
              <CardText value={extra} />
            </div>
          {/if}
        </div>
      {/if}
      {#if hasTabs}
        <CardTabs
          {tabs}
          bind:activeKey={activeTabKey}
          size={step === 'small' ? 'small' : 'large'}
          extra={tabBarExtraContent}
          {tabProps}
          onchange={ontabchange}
          labelledby={hasTitle ? `${uid}-title` : undefined}
          {panel}
        />
      {/if}
    </div>
  {/if}
  {#if cover}
    <div
      class={classList(
        'ads-card-cover',
        !hasHeader && 'ads-card-cover-first',
        !hasBody && shown.length === 0 && 'ads-card-cover-last',
        classNames?.cover
      )}
      style={styleText(styles?.cover)}
    >
      {@render cover()}
    </div>
  {/if}
  {#if hasBody}
    <div
      {...panelAttributes()}
      class={classList('ads-card-body', hasCells && 'ads-card-body-cells', classNames?.body)}
      style={styleText(styles?.body)}
      aria-busy={loading ? 'true' : undefined}
      bind:this={body}
    >
      {#if loading}
        <!-- As wide as the body, and 200 px for a card that takes its width from its content. -->
        <Skeleton active title={false} paragraph={{ rows: 4 }} style="width: 200px; min-width: 100%; max-width: 100%" />
      {:else}
        {@render children?.()}
      {/if}
    </div>
  {/if}
  {#if shown.length > 0}
    <ul class={classList('ads-card-actions', classNames?.actions)} style={styleText(styles?.actions)}>
      {#each shown as { content, index } (index)}
        <li class="ads-card-action">
          <div class="ads-card-action-content">
            {#if typeof content === 'function'}{@render content(index)}{:else}{content}{/if}
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  /* Every card sets all its private variables, so that a card in a card takes none from the outer one. */
  .ads-card {
    --_header-height: var(--ads-card-header-height);
    --_header-font-size: var(--ads-card-header-font-size);
    --_header-padding: var(--ads-card-header-padding);
    --_header-bg: var(--ads-card-header-bg);
    --_header-top: 16px;
    --_row-padding: 8px;
    --_body-padding: var(--ads-card-body-padding);
    --_border: 1px;
    /* The corner of what stands inside the border. */
    --_radius: max(0px, calc(var(--ads-card-radius) - var(--_border)));
    box-sizing: border-box;
    position: relative;
    display: flex;
    flex-direction: column;
    /* In a crowded row it shrinks beside its neighbors. */
    min-width: 0;
    border: var(--_border) solid var(--ads-card-border-color);
    border-radius: var(--ads-card-radius);
    background: var(--ads-card-bg);
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-font-size);
    font-weight: 400;
    line-height: 1.5714285714285714;
    text-align: start;
  }

  .ads-card-borderless {
    --_border: 0px;
    box-shadow: var(--ads-card-shadow);
  }

  .ads-card-inner {
    --_header-bg: var(--ads-card-inner-header-bg);
    --_body-padding: var(--ads-card-inner-body-padding);
  }

  .ads-card-small {
    --_header-height: var(--ads-card-header-height-sm);
    --_header-font-size: var(--ads-card-header-font-size-sm);
    --_header-padding: var(--ads-card-header-padding-sm);
    --_header-top: 8px;
    --_row-padding: 4px;
    --_body-padding: var(--ads-card-body-padding-sm);
  }

  .ads-card-hoverable {
    cursor: pointer;
    transition:
      box-shadow var(--ads-motion-duration),
      border-color var(--ads-motion-duration);
  }

  /* Only under a mouse: a finger would leave the card raised. */
  @media (hover: hover) {
    .ads-card-hoverable:hover {
      border-color: var(--ads-card-hover-border-color);
      box-shadow: var(--ads-card-hover-shadow);
    }

    .ads-card-borderless.ads-card-hoverable:hover {
      box-shadow:
        var(--ads-card-hover-shadow),
        0 0 0 1px var(--ads-card-hover-border-color);
    }
  }

  /* ---- The header ---------------------------------------------------------------------------------------- */

  .ads-card-header {
    box-sizing: border-box;
    flex: none;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: var(--_header-height);
    padding-inline: var(--_header-padding);
    border-block-end: 1px solid var(--ads-card-border-color);
    border-start-start-radius: var(--_radius);
    border-start-end-radius: var(--_radius);
    background: var(--_header-bg);
    font-size: var(--_header-font-size);
  }

  /* Nothing stands under the header: the border of the card is enough. */
  .ads-card-header:last-child {
    border-block-end-width: 0;
    border-radius: var(--_radius);
  }

  .ads-card-header-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding-block: var(--_row-padding);
  }

  .ads-card-header-tabs > .ads-card-header-row {
    padding-block: var(--_header-top) 0;
  }

  .ads-card-title {
    flex: 1 1 0;
    /* A long corner wraps and leaves the title its room. */
    min-width: 40%;
    font-weight: 600;
    overflow-wrap: break-word;
  }

  .ads-card-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* A heading of the page takes the look of the title. */
  .ads-card-title > :global(:is(h1, h2, h3, h4, h5, h6)) {
    margin: 0;
    color: inherit;
    font: inherit;
  }

  .ads-card-extra {
    flex: 0 1 auto;
    min-width: 0;
    margin-inline-start: auto;
    color: var(--ads-card-extra-color);
    font-size: var(--ads-font-size);
    overflow-wrap: anywhere;
    text-align: end;
  }

  /* ---- The picture --------------------------------------------------------------------------------------- */

  /* It lies over the border of the card, so that no line is seen around it. */
  .ads-card-cover {
    flex: none;
    margin-inline: calc(-1 * var(--_border));
    overflow: hidden;
    overflow-wrap: break-word;
  }

  .ads-card-cover-first {
    margin-block-start: calc(-1 * var(--_border));
    border-start-start-radius: var(--ads-card-radius);
    border-start-end-radius: var(--ads-card-radius);
  }

  .ads-card-cover-last {
    margin-block-end: calc(-1 * var(--_border));
    border-end-start-radius: var(--ads-card-radius);
    border-end-end-radius: var(--ads-card-radius);
  }

  /* As wide as the card. `:where` gives way to any rule of the page. */
  :global(:where(.ads-card-cover > *, .ads-card-cover > a > img):where(:not([hidden]))) {
    display: block;
    width: 100%;
  }

  :global(:where(.ads-card-cover > img, .ads-card-cover > a > img)) {
    height: auto;
  }

  /* The picture is cut to the corners: the ring of a link around it goes inside. */
  .ads-card-cover > :global(a:focus-visible) {
    position: relative;
    outline: none;
  }

  .ads-card-cover > :global(a:focus-visible)::after {
    content: '';
    position: absolute;
    inset: 0;
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: calc(-1 * var(--ads-focus-outline-width));
    border-radius: inherit;
  }

  /* ---- The body ------------------------------------------------------------------------------------------ */

  .ads-card-body {
    box-sizing: border-box;
    flex: 1 1 auto;
    padding: var(--_body-padding);
    overflow-wrap: break-word;
  }

  .ads-card-body:first-child {
    border-start-start-radius: var(--_radius);
    border-start-end-radius: var(--_radius);
  }

  .ads-card-body:last-child {
    border-end-start-radius: var(--_radius);
    border-end-end-radius: var(--_radius);
  }

  /*
   * Outside of the body: a cell with a background would lie over a ring inside of it. A layer of its own puts the ring over
   * the background of the actions too.
   */
  .ads-card-body:focus-visible {
    isolation: isolate;
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: 0;
  }

  .ads-card-body-cells {
    display: flex;
    flex-wrap: wrap;
    isolation: isolate;
    padding: 0;
    /* Cut at the corners, as \`overflow: hidden\` does, but with nothing to scroll: the lines of the cells lie past the body. */
    contain: paint;
  }

  /* The same before the script runs. A rule of its own: an engine that does not know `:has()` drops all of it. */
  .ads-card-body:has(> :global(.ads-card-grid)) {
    display: flex;
    flex-wrap: wrap;
    isolation: isolate;
    padding: 0;
    /* Cut at the corners, as \`overflow: hidden\` does, but with nothing to scroll: the lines of the cells lie past the body. */
    contain: paint;
  }

  /* ---- The actions --------------------------------------------------------------------------------------- */

  .ads-card-actions {
    flex: none;
    display: flex;
    flex-wrap: wrap;
    margin: 0;
    padding: 0;
    border-block-start: 1px solid var(--ads-card-border-color);
    border-end-start-radius: var(--_radius);
    border-end-end-radius: var(--_radius);
    background: var(--ads-card-actions-bg);
    list-style: none;
    /* The line before the first cell of every row is cut off. */
    overflow: hidden;
  }

  .ads-card-action {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    flex: 1 1 48px;
    min-width: 0;
    margin: var(--ads-card-actions-item-margin);
    margin-inline-start: -1px;
    padding-inline: 8px;
    border-inline-start: 1px solid var(--ads-card-border-color);
    color: var(--ads-card-actions-color);
    overflow-wrap: anywhere;
    text-align: center;
    transition: color var(--ads-motion-duration);
  }

  .ads-card-action-content {
    flex: 1 1 0;
    min-width: 0;
  }

  @media (hover: hover) {
    .ads-card-action:hover {
      color: var(--ads-card-actions-color-hover);
    }
  }

  /* A plain link of the page; a component of the library keeps its own colors. */
  .ads-card-action :global(a:where(:not([class^='ads-'], [class*=' ads-']))) {
    color: inherit;
    text-decoration: none;
  }

  @media (forced-colors: active) {
    .ads-card-borderless {
      outline: 1px solid CanvasText;
      outline-offset: -1px;
    }

    .ads-card-hoverable:hover {
      border-color: Highlight;
      outline-color: Highlight;
    }
  }
</style>
