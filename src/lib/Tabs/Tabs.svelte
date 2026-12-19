<script lang="ts">
  import { localeSection } from '../internal/config/locale.js';
  import { joinClass, joinClassNames, joinStyle, joinStyles, type PresetLook } from '../internal/config/look.js';
  import { readConfig } from '../internal/config/context.svelte.js';
  import { fromList, pick } from '../internal/config/merge.js';
  /*
   * Tabs (specs/tabs.md): a bar of tabs and the panel of the selected one. The bar is a native scroller. The strip under the
   * selected tab is a part of that tab, so it needs no measuring; it slides from the tab before. The close buttons, "+" and
   * "…" stand outside of the `tablist`, which may hold only tabs; a grid puts each close button over its tab.
   */
  import { onMount, tick, untrack } from 'svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import { motionAllowed } from '../internal/anim/motion.js';
  import { isProduction } from '../internal/env.js';
  import Icon from '../internal/icons/Icon.svelte';
  import { createMarkupRegistry } from '../internal/markup/registry.svelte.js';
  import { resolveOption } from '../internal/options.js';
  import { watchOverflow } from '../internal/overflow/overflow.js';
  import { focusQuietly } from '../internal/overlay/focus.js';
  import { classList, styleText } from '../internal/semantic.js';
  import { takeTabPanel } from '../internal/tabs/panel.js';
  import { setTabsRegistry, type TabPaneEntry } from './context.js';
  import TabsMore from './TabsMore.svelte';
  import TabsText from './TabsText.svelte';
  import {
    TABS_ALIGNS,
    TABS_PLACEMENTS,
    TABS_SIZES,
    TABS_TYPES,
    type TabItem,
    type TabsExtraContent,
    type TabsLocale,
    type TabsProps
  } from './types.js';

  const LOCALE: TabsLocale = { add: 'Add tab', remove: 'Close', more: 'More tabs' };
  /** Focus moved by a key shows its ring, also in an engine that remembers a press before it. */
  const BY_KEY = { focusVisible: true } as FocusOptions;
  /** Pixels a tab may be over an edge and still count as visible: a scroll stops on whole pixels. */
  const SLACK = 1;

  const uid = $props.id();
  /** The panel a Card draws in its body. */
  const outer = takeTabPanel();

  let {
    items = [],
    children,
    activeKey = $bindable(),
    type = 'line',
    size: sizeProp = undefined,
    tabPlacement = 'top',
    centered = false,
    tabBarGutter,
    tabBarStyle,
    tabBarExtraContent,
    animated,
    indicator: indicatorOwn = undefined,
    hideAdd = false,
    addIcon: addIconOwn = undefined,
    removeIcon: removeIconOwn = undefined,
    destroyOnHidden = false,
    more: moreOwn = undefined,
    renderTabBar,
    locale,
    onchange,
    onedit,
    ontabclick,
    ontabscroll,
    class: ownClass = undefined,
    style: ownStyle = undefined,
    classNames: ownClassNames = undefined,
    styles: ownStyles = undefined,
    ...rest
  }: TabsProps = $props();

  // The settings of the providers above (ConfigProvider, Form): the component's own prop wins (C1).
  const config = readConfig();
  // The texts of the language of the providers above (ConfigProvider `locale`, C6); a prop wins.
  const lang = $derived(localeSection(config.current.locale, 'tabs'));
  // The look of the `tabs` key of the providers above joins the component's own (ConfigProvider, Q10, C13).
  const preset = $derived(config.current.components.tabs as PresetLook | undefined);
  // The defaults of the key (ConfigProvider, Q10, C13): the component's own prop wins (C1).
  const addIcon = $derived(pick(addIconOwn, preset?.addIcon as typeof addIconOwn, undefined));
  const indicator = $derived(pick(indicatorOwn, preset?.indicator as typeof indicatorOwn, undefined));
  const more = $derived(pick(moreOwn, preset?.more as typeof moreOwn, undefined));
  const removeIcon = $derived(pick(removeIconOwn, preset?.removeIcon as typeof removeIconOwn, undefined));
  const classNames = $derived(joinClassNames(preset?.classNames, ownClassNames));
  const styles = $derived(joinStyles(preset?.styles, ownStyles));
  const customClass = $derived(joinClass(preset?.class, ownClass));
  const customStyle = $derived(joinStyle(preset?.style, ownStyle));
  const size = $derived(sizeProp ?? fromList(config.current.componentSize, ['small', 'medium', 'middle', 'large'] as const) ?? 'medium');

  const look = $derived(resolveOption('Tabs', 'type', type, TABS_TYPES, 'line'));
  const step = $derived(
    resolveOption('Tabs', 'size', size === 'middle' || size === 'default' ? 'medium' : size, TABS_SIZES, 'medium')
  );
  const placement = $derived(resolveOption('Tabs', 'tabPlacement', tabPlacement, TABS_PLACEMENTS, 'top'));
  const align = $derived(resolveOption('Tabs', 'indicator.align', indicator?.align ?? 'center', TABS_ALIGNS, 'center'));
  const vertical = $derived(placement === 'start' || placement === 'end');
  const editable = $derived(look === 'editable-card');
  const slides = $derived(typeof animated === 'object' ? (animated?.inkBar ?? true) : (animated ?? true));
  const fades = $derived(typeof animated === 'object' ? (animated?.tabPane ?? false) : (animated ?? false));
  const texts = $derived({ ...LOCALE, ...lang, ...locale });
  const extra = $derived<TabsExtraContent>(
    typeof tabBarExtraContent === 'object' && tabBarExtraContent !== null ? tabBarExtraContent : { right: tabBarExtraContent }
  );

  /** `aria-*` describe the list of tabs; the rest goes to the root. */
  const attributes = $derived.by(() => {
    const aria: Record<string, unknown> = {};
    const root: Record<string, unknown> = {};
    for (const [name, value] of Object.entries(rest)) (name.startsWith('aria-') ? aria : root)[name] = value;
    return { aria, root };
  });

  // ---- Elements --------------------------------------------------------------------------------------------

  let track = $state<HTMLElement | null>(null);
  let scroller = $state<HTMLElement | null>(null);
  let list = $state<HTMLElement | null>(null);
  let addButton = $state<HTMLElement | null>(null);

  // ---- The tabs --------------------------------------------------------------------------------------------

  const registry = createMarkupRegistry<TabPaneEntry>();
  setTabsRegistry(registry);
  let registryElement = $state<HTMLElement>();
  $effect(() => {
    if (registryElement) return registry.watch(registryElement);
  });

  const hasItems = $derived(items.length > 0);
  const tabs = $derived.by<TabItem[]>(() => {
    const given = hasItems ? items : registry.entries().map((entry) => entry.item());
    const seen: string[] = [];
    return given.filter(({ key }) => {
      if (seen.includes(key)) {
        if (!isProduction()) throw new Error(`Tabs: two tabs have the key "${key}".`);
        return false;
      }
      seen.push(key);
      return true;
    });
  });
  const find = (key: string | undefined) => tabs.find((tab) => tab.key === key);
  const indexOf = (key: string | undefined) => tabs.findIndex((tab) => tab.key === key);
  const firstEnabled = $derived(tabs.find((tab) => !tab.disabled)?.key);
  const removable = (tab: TabItem) =>
    editable && !tab.disabled && tab.closable !== false && tab.closeIcon !== null && tab.closeIcon !== false;

  /** The tab that is selected while the page names none (B1). It is kept when other tabs come before it. */
  let own = $state.raw<string>();
  const current = $derived(activeKey !== undefined ? find(activeKey)?.key : (find(own)?.key ?? firstEnabled));

  // The selected tab was taken away: its neighbor is selected (B4). Before the page is drawn, so nothing flashes.
  let before: TabItem[] = [];
  let selectedBefore: string | undefined;
  /** The tab with the focus on it or on its close button, and its place, as they were before the tabs changed. */
  let held: { key: string; index: number } | undefined;
  const keyOfFocus = (): string | undefined =>
    (document.activeElement?.closest('[data-tab-key]') as HTMLElement | null)?.dataset.tabKey;
  $effect.pre(() => {
    const now = tabs;
    const key = activeKey ?? own;
    untrack(() => {
      const focused = list?.contains(document.activeElement) ? keyOfFocus() : undefined;
      const place = before.findIndex((tab) => tab.key === focused);
      // Markup may change the tabs twice before the page is drawn: the place is the one before the first change.
      if (focused !== undefined && place >= 0) held = { key: focused, index: place };
      const gone = key !== undefined && key === selectedBefore && !find(key);
      const at = before.findIndex((tab) => tab.key === key);
      if (gone && at >= 0) {
        const usable = (tab: TabItem) => find(tab.key) !== undefined && !find(tab.key)?.disabled;
        const next = (before.slice(at + 1).find(usable) ?? before.slice(0, at).reverse().find(usable))?.key ?? firstEnabled;
        if (next !== undefined) {
          if (activeKey !== undefined) activeKey = next;
          else own = next;
        }
      }
      if (activeKey === undefined) own = current;
      before = now;
      selectedBefore = current;
    });
  });

  /** The panels that were shown once. */
  const visited = new SvelteSet<string>();
  $effect.pre(() => {
    const key = current;
    const keys = tabs.map((tab) => tab.key);
    untrack(() => {
      for (const old of [...visited]) if (!keys.includes(old)) visited.delete(old);
      if (key !== undefined) visited.add(key);
    });
  });
  const hasPanel = (tab: TabItem) => tab.children !== undefined && tab.children !== null;
  const mounted = (tab: TabItem) =>
    hasPanel(tab) && (tab.key === current || tab.forceRender || (visited.has(tab.key) && !(tab.destroyOnHidden ?? destroyOnHidden)));

  const tabId = (index: number) => `${uid}-tab-${index}`;
  const panelId = (index: number) => `${uid}-panel-${index}`;
  const removeId = (index: number) => `${uid}-remove-${index}`;
  const controls = (tab: TabItem, index: number) =>
    mounted(tab) ? panelId(index) : tab.key === current ? outer?.panelId() : undefined;
  outer?.connect(() => (current === undefined ? undefined : tabId(indexOf(current))));

  const elementAt = (index: number) => (list?.querySelectorAll<HTMLElement>(':scope > [role="tablist"] > .ads-tabs-tab')[index] ?? null);
  const elementOf = (key: string | undefined) => elementAt(indexOf(key));
  const isRtl = () => scroller !== null && getComputedStyle(scroller).direction === 'rtl';

  // ---- The strip -------------------------------------------------------------------------------------------

  /** The length of the selected tab, for an `indicator.size` that is a function. */
  let origin = $state<number>();
  $effect(() => {
    const element = elementOf(current);
    const side = vertical ? 'offsetHeight' : 'offsetWidth';
    void tabs;
    if (!element || typeof indicator?.size !== 'function') return;
    const read = () => (origin = element[side]);
    read();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(read);
    observer.observe(element);
    return () => observer.disconnect();
  });
  const strip = $derived.by(() => {
    const length = typeof indicator?.size === 'function' ? (origin === undefined ? undefined : indicator.size(origin)) : indicator?.size;
    return length === undefined ? undefined : { [vertical ? 'height' : 'width']: `${length}px` };
  });

  /** Where the strip is in the list: its start and its length, also in the middle of a slide. */
  function stripBox(): { at: number; length: number } | undefined {
    const bar = list?.querySelector('.ads-tabs-indicator');
    if (!bar || !list) return undefined;
    const own = bar.getBoundingClientRect();
    const base = list.getBoundingClientRect();
    const scale = (vertical ? base.height / list.offsetHeight : base.width / list.offsetWidth) || 1;
    return vertical
      ? { at: (own.top - base.top) / scale, length: own.height / scale }
      : { at: (own.left - base.left) / scale, length: own.width / scale };
  }

  let moved = $state(false);
  let from: ReturnType<typeof stripBox>;
  let drawnKey: string | undefined;
  $effect.pre(() => {
    void current;
    untrack(() => (from = list ? stripBox() : undefined));
  });
  $effect(() => {
    const key = current;
    untrack(() => {
      if (drawnKey !== undefined && key !== undefined && key !== drawnKey) {
        moved = true;
        slide();
      }
      drawnKey = key;
    });
  });

  function slide(): void {
    const bar = list?.querySelector<HTMLElement>('.ads-tabs-indicator');
    const to = stripBox();
    if (!slides || !bar || !from || !to?.length || !motionAllowed() || typeof bar.animate !== 'function') return;
    const axis = vertical ? 'Y' : 'X';
    const raw = getComputedStyle(bar).getPropertyValue('--ads-motion-duration-slow').trim();
    const time = (parseFloat(raw) || 0) * (raw.endsWith('ms') ? 1 : 1000);
    // A scale keeps the middle in its place, so the way is from middle to middle.
    const shift = from.at + from.length / 2 - (to.at + to.length / 2);
    bar.animate(
      [{ transform: `translate${axis}(${shift}px) scale${axis}(${from.length / to.length})` }, { transform: 'none' }],
      { duration: time, easing: 'ease' }
    );
  }

  // ---- Scrolling -------------------------------------------------------------------------------------------

  /** The tabs do not fit (B11). */
  let crowded = $state(false);
  /** Tabs are hidden at the left or the top, and at the right or the bottom. */
  let hiddenBefore = $state(false);
  let hiddenAfter = $state(false);
  /** Changes when other tabs may be hidden. */
  let version = $state(0);

  /** How far the bar is scrolled, and how far it can be; the first is below 0 in right-to-left. */
  function scrollState(): { at: number; max: number } {
    const element = scroller as HTMLElement;
    return vertical
      ? { at: element.scrollTop, max: element.scrollHeight - element.clientHeight }
      : { at: element.scrollLeft, max: element.scrollWidth - element.clientWidth };
  }

  function measureEdges(): void {
    const { at: raw, max: length } = scrollState();
    const at = Math.abs(raw);
    const ends = [at > SLACK, at < length - SLACK];
    // The sides are those of the screen: the start of a right-to-left bar is on the right.
    [hiddenBefore, hiddenAfter] = !vertical && isRtl() ? ends.reverse() : ends;
    version = untrack(() => version) + 1;
  }

  /** The room for the focus ring of a line tab, which the scroller has past the ends of the bar. */
  const ring = $derived(vertical || look !== 'line' ? 0 : 4);

  /** How far a tab is out of the view, along the axis: below 0 before its start, above 0 past its end. */
  function outside(element: HTMLElement, inset = 0): number {
    const view = (scroller as HTMLElement).getBoundingClientRect();
    const box = element.getBoundingClientRect();
    const [start, end, low, high] = vertical
      ? [box.top, box.bottom, view.top, view.bottom]
      : [box.left, box.right, view.left + inset, view.right - inset];
    if (start < low - SLACK || end - start > high - low) return start - low;
    return end > high + SLACK ? end - high : 0;
  }

  const restTabs = () => tabs.filter((tab) => {
    const element = elementOf(tab.key);
    return element !== null && outside(element) !== 0;
  });

  /** Scrolls the bar, never the page, until the tab is in view (B10). */
  function reveal(key: string | undefined, smooth: boolean): void {
    const element = elementOf(key);
    if (!scroller || !element) return;
    const by = outside(element, ring);
    if (by === 0) return;
    const behavior = smooth && motionAllowed() ? 'smooth' : 'auto';
    scroller.scrollBy?.(vertical ? { top: by, behavior } : { left: by, behavior });
  }

  let last = 0;
  function handleScroll(): void {
    const { at: raw, max } = scrollState();
    // A bounce past an end is not a scroll. In right-to-left the numbers go down from 0.
    const at = raw < 0 ? Math.max(raw, -max) : Math.min(raw, max);
    measureEdges();
    if (at === last) return;
    const forward = at > last;
    last = at;
    ontabscroll?.({ direction: vertical ? (forward ? 'bottom' : 'top') : forward ? 'right' : 'left' });
  }

  // A vertical wheel moves a horizontal bar, until its end; then it moves the page (B9).
  $effect(() => {
    const element = scroller;
    if (!element || vertical) return;
    const onwheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const max = element.scrollWidth - element.clientWidth;
      const at = Math.abs(element.scrollLeft);
      if (max <= SLACK || (event.deltaY > 0 ? at >= max - SLACK : at <= 0)) return;
      event.preventDefault();
      const pixels = event.deltaY * [1, 16, element.clientWidth][event.deltaMode];
      element.scrollLeft += isRtl() ? -pixels : pixels;
    };
    element.addEventListener('wheel', onwheel, { passive: false });
    return () => element.removeEventListener('wheel', onwheel);
  });

  // Whether the tabs fit: again when the tabs, the sizes or the direction of the bar change.
  $effect(() => {
    if (!track) return;
    void tabs;
    void look;
    void step;
    void tabBarGutter;
    const keep = editable && !hideAdd ? '.ads-tabs-add' : undefined;
    return watchOverflow(track, {
      items: '.ads-tabs-tab',
      rest: '.ads-tabs-more',
      keep,
      axis: vertical ? 'y' : 'x',
      slack: SLACK,
      onchange: (count) => {
        crowded = count !== null;
        measureEdges();
      }
    });
  });

  // The selected tab is in view at the first paint, after a change of it, and when the bar gets another size (B10).
  let revealed: string | undefined;
  $effect(() => {
    const key = current;
    void crowded;
    void vertical;
    void look;
    void step;
    if (!scroller) return;
    // Only these: an update of a label or of the list must not take the bar away from where the user scrolled it.
    // A slide only to another tab: a bar that takes another shape has no way to slide over.
    untrack(() => reveal(key, revealed !== undefined && revealed !== key));
    revealed = key;
  });
  $effect(() => {
    if (!scroller || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      untrack(() => reveal(current, false));
      measureEdges();
    });
    observer.observe(scroller);
    return () => observer.disconnect();
  });

  // ---- Selecting and closing -------------------------------------------------------------------------------

  function select(tab: TabItem, event: MouseEvent | KeyboardEvent): void {
    if (tab.disabled) return;
    ontabclick?.(tab.key, event);
    if (tab.key === current) return;
    activeKey = tab.key;
    onchange?.(tab.key);
  }

  function remove(tab: TabItem): void {
    if (removable(tab)) onedit?.(tab.key, 'remove');
  }

  async function selectFromList(tab: TabItem, event: MouseEvent | KeyboardEvent): Promise<void> {
    select(tab, event);
    await tick();
    const element = elementOf(tab.key);
    if (element) focusQuietly(element);
    reveal(tab.key, true);
  }

  // ---- Focus -----------------------------------------------------------------------------------------------

  /** The tab with the focus on it or on its close button. */
  let focusKey = $state.raw<string>();
  const stop = $derived.by(() => {
    const wanted = find(focusKey) ?? find(current);
    return wanted && !wanted.disabled ? wanted.key : firstEnabled;
  });

  function focusTab(key: string | undefined): void {
    const element = elementOf(key);
    if (!element) return;
    element.focus(BY_KEY);
    reveal(key, true);
  }

  // The tab with the focus was closed: the focus goes to its neighbor, not to the page (B12).
  $effect(() => {
    const now = tabs;
    untrack(() => {
      if (!held || find(held.key)) return;
      const lost = held;
      held = undefined;
      // The page, or the user, has put the focus somewhere else meanwhile.
      if (document.activeElement !== document.body) return;
      const near = [...now.slice(lost.index), ...now.slice(0, lost.index).reverse()].find((tab) => !tab.disabled);
      if (near) focusTab(near.key);
      else addButton?.focus();
    });
  });

  function handleFocusIn(): void {
    focusKey = keyOfFocus();
  }

  function handleFocusOut(event: FocusEvent): void {
    if (event.relatedTarget instanceof Node && list?.contains(event.relatedTarget)) return;
    focusKey = undefined;
    // A tab taken out of the page loses the focus too; one that stays was left by the user.
    const key = held?.key;
    void tick().then(() => {
      if (key !== undefined && held?.key === key && find(key) && !list?.contains(document.activeElement)) held = undefined;
    });
  }

  function handleKey(event: KeyboardEvent, tab: TabItem): void {
    // A control inside a label keeps its keys, and the browser its shortcuts.
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const enabled = tabs.filter((each) => !each.disabled);
    const at = enabled.indexOf(tab);
    const forward = vertical ? 'ArrowDown' : isRtl() ? 'ArrowLeft' : 'ArrowRight';
    const back = vertical ? 'ArrowUp' : isRtl() ? 'ArrowRight' : 'ArrowLeft';
    const go = (index: number) => focusTab(enabled[(index + enabled.length) % enabled.length].key);
    if (event.key === forward) go(at + 1);
    else if (event.key === back) go(at - 1);
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(-1);
    else if (event.key === 'Enter' || event.key === ' ') select(tab, event);
    else if ((event.key === 'Delete' || event.key === 'Backspace') && removable(tab)) remove(tab);
    else return;
    event.preventDefault();
  }

  onMount(() => {
    if (!isProduction() && hasItems && children) {
      console.warn('Tabs: `items` and `TabPane` markup are both given; the markup is ignored.');
    }
  });
</script>

<!-- Written before the bar, so that in a server render the panes are registered before the tabs are drawn. -->
{#if children && !hasItems}
  <div hidden bind:this={registryElement}>{@render children()}</div>
{/if}

{#snippet tabBar()}
  <div
    class={classList('ads-tabs-header', classNames?.header)}
    style={styleText(
      styles?.header,
      tabBarStyle,
      tabBarGutter === undefined ? undefined : `--_gutter: ${tabBarGutter}px`
    )}
  >
    {#if extra.left}<div class="ads-tabs-extra ads-tabs-extra-start"><TabsText value={extra.left} /></div>{/if}
    <div class="ads-tabs-track" class:ads-tabs-track-centered={centered} bind:this={track}>
      <div class="ads-tabs-view" class:ads-tabs-hidden-before={hiddenBefore} class:ads-tabs-hidden-after={hiddenAfter}>
        <!-- No Tab stop: Firefox makes one of every box that scrolls. -->
        <div class="ads-tabs-scroller" tabindex="-1" bind:this={scroller} onscroll={handleScroll}>
          <div class="ads-tabs-list" bind:this={list} onfocusin={handleFocusIn} onfocusout={handleFocusOut}>
            <div
              {...attributes.aria}
              class="ads-tabs-tablist"
              role="tablist"
              aria-orientation={vertical ? 'vertical' : 'horizontal'}
            >
              {#each tabs as tab, index (tab.key)}
                {@const selected = tab.key === current}
                <div
                  class={classList(
                    'ads-tabs-tab',
                    selected && 'ads-tabs-tab-selected',
                    tab.disabled && 'ads-tabs-tab-disabled',
                    removable(tab) && 'ads-tabs-tab-removable',
                    classNames?.item
                  )}
                  style={styleText({ '--_at': index + 1 }, styles?.item)}
                  data-tab-key={tab.key}
                  role="tab"
                  id={tabId(index)}
                  tabindex={tab.key === stop ? 0 : -1}
                  aria-selected={selected}
                  aria-disabled={tab.disabled ? 'true' : undefined}
                  aria-controls={controls(tab, index)}
                  onclick={(event) => select(tab, event)}
                  onkeydown={(event) => handleKey(event, tab)}
                  onmousedown={(event) => {
                    // The middle button closes the tab: no scrolling mark of the browser.
                    if (event.button === 1 && removable(tab)) event.preventDefault();
                  }}
                  onauxclick={(event) => {
                    if (event.button === 1) remove(tab);
                  }}
                >
                  <span class="ads-tabs-tab-content">
                    {#if tab.icon}<span class="ads-tabs-icon" aria-hidden="true"><TabsText value={tab.icon} /></span>{/if}
                    <span class="ads-tabs-label"><TabsText value={tab.label} /></span>
                  </span>
                  {#if selected && look === 'line'}
                    <span
                      class={classList('ads-tabs-indicator', `ads-tabs-indicator-${align}`, classNames?.indicator)}
                      style={styleText(strip, styles?.indicator)}
                    ></span>
                  {/if}
                </div>
              {/each}
            </div>
            {#if editable}
              {#each tabs as tab, index (tab.key)}
                {#if removable(tab)}
                  <button
                    type="button"
                    class={classList('ads-tabs-remove', classNames?.remove)}
                    style={styleText({ '--_at': index + 1 }, styles?.remove)}
                    data-tab-key={tab.key}
                    id={removeId(index)}
                    tabindex={tab.key === stop ? 0 : -1}
                    aria-label={texts.remove}
                    aria-labelledby={`${removeId(index)} ${tabId(index)}`}
                    onclick={() => remove(tab)}
                  >
                    {#if tab.closeIcon || removeIcon}<TabsText value={tab.closeIcon || removeIcon} />{:else}<Icon name="close" />{/if}
                  </button>
                {/if}
              {/each}
            {/if}
          </div>
        </div>
      </div>
      <TabsMore
        shown={crowded}
        {vertical}
        {more}
        label={texts.more}
        read={restTabs}
        version={version + tabs.length}
        {removable}
        onselect={(tab, event) => void selectFromList(tab, event)}
        onremove={remove}
        onlost={() => focusTab(stop)}
        popupClass={classNames?.popup}
        popupStyle={styles?.popup}
      />
      {#if editable && !hideAdd}
        <button
          type="button"
          class="ads-tabs-add"
          aria-label={texts.add}
          bind:this={addButton}
          onclick={(event) => onedit?.(event, 'add')}
        >
          {#if addIcon}<TabsText value={addIcon} />{:else}<Icon name="plus" />{/if}
        </button>
      {/if}
    </div>
    {#if extra.right}<div class="ads-tabs-extra ads-tabs-extra-end"><TabsText value={extra.right} /></div>{/if}
  </div>
{/snippet}

<div
  {...attributes.root}
  class={classList(
    'ads-tabs',
    `ads-tabs-${placement}`,
    vertical ? 'ads-tabs-vertical' : 'ads-tabs-horizontal',
    `ads-tabs-${step}`,
    look === 'line' ? 'ads-tabs-line' : 'ads-tabs-card',
    editable && 'ads-tabs-editable',
    customClass,
    classNames?.root
  )}
  style={styleText(customStyle, styles?.root)}
>
  {#if renderTabBar}{@render renderTabBar({ tabBar })}{:else}{@render tabBar()}{/if}
  {#if tabs.some(hasPanel)}
    <div class={classList('ads-tabs-body', classNames?.body)} style={styleText(styles?.body)}>
      {#each tabs as tab, index (tab.key)}
        {#if mounted(tab)}
          <!-- The panel is a Tab stop, as the pattern of WAI-ARIA has it: a text with no control in it can be scrolled. -->
          <div
            class={classList('ads-tabs-content', fades && moved && 'ads-tabs-content-fades', tab.class, classNames?.content)}
            style={styleText(tab.style, styles?.content)}
            role="tabpanel"
            id={panelId(index)}
            tabindex="0"
            aria-labelledby={tabId(index)}
            hidden={tab.key !== current}
          >
            <TabsText value={tab.children} />
          </div>
        {/if}
      {/each}
    </div>
  {/if}
</div>

<style>
  .ads-tabs {
    --_gutter: var(--ads-tabs-gutter);
    --_padding: var(--ads-tabs-item-padding);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    /* Also in a flex row, where a block would be as wide as its tabs; it shrinks beside a neighbor. */
    width: 100%;
    min-width: 0;
    color: var(--ads-color-text);
    font-family: var(--ads-font-family);
    font-size: var(--ads-tabs-font-size);
    line-height: 1.5714285714285714;
    text-align: start;
  }

  /* The bar is first in the page, where the keyboard and a screen reader meet it, and drawn at its side. */
  .ads-tabs-bottom {
    flex-direction: column-reverse;
  }

  .ads-tabs-start {
    flex-direction: row;
  }

  .ads-tabs-end {
    flex-direction: row-reverse;
  }

  /* ---- The bar ------------------------------------------------------------------------------------------- */

  /* The gray line is a real border of the bar, so that `tabBarStyle` can take it away. The tabs stand over it. */
  .ads-tabs-header {
    box-sizing: border-box;
    flex: none;
    display: flex;
    align-items: center;
    min-width: 0;
    border: 0 solid var(--ads-tabs-border-color);
    font-size: var(--ads-tabs-font-size);
  }

  .ads-tabs-top .ads-tabs-header {
    margin-block-end: var(--ads-tabs-bar-gap);
    border-block-end-width: 1px;
  }

  .ads-tabs-bottom .ads-tabs-header {
    margin-block-start: var(--ads-tabs-bar-gap);
    border-block-start-width: 1px;
  }

  .ads-tabs-vertical .ads-tabs-header {
    flex-direction: column;
    align-items: stretch;
    max-width: 50%;
  }

  .ads-tabs-start .ads-tabs-header {
    border-inline-end-width: 1px;
  }

  .ads-tabs-end .ads-tabs-header {
    border-inline-start-width: 1px;
  }

  .ads-tabs-large .ads-tabs-header {
    font-size: var(--ads-tabs-font-size-lg);
    line-height: 1.5;
  }

  .ads-tabs-extra {
    flex: 0 1 auto;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .ads-tabs-horizontal .ads-tabs-extra-start {
    margin-inline-end: 16px;
  }

  .ads-tabs-horizontal .ads-tabs-extra-end {
    margin-inline-start: 16px;
  }

  .ads-tabs-track {
    position: relative;
    /* From 0: long extra content wraps, and the tabs scroll in the room that is left, never in none. */
    flex: 1 1 0;
    display: flex;
    min-width: min(80px, 100%);
    min-height: 0;
  }

  .ads-tabs-vertical .ads-tabs-track {
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
  }

  .ads-tabs-top .ads-tabs-track {
    margin-block-end: -1px;
  }

  .ads-tabs-bottom .ads-tabs-track {
    margin-block-start: -1px;
  }

  .ads-tabs-start .ads-tabs-track {
    margin-inline-end: -1px;
  }

  .ads-tabs-end .ads-tabs-track {
    margin-inline-start: -1px;
  }

  .ads-tabs-track-centered {
    justify-content: center;
  }

  /*
   * The column of this grid is as wide as the tabs where there is room, and asks for nothing where there is none: a page with
   * the tabs in a flex column or a grid cell is not made as wide as all of them together.
   */
  .ads-tabs-view {
    position: relative;
    flex: 0 1 auto;
    display: grid;
    grid-template-columns: minmax(0, max-content);
    min-width: 0;
    min-height: 0;
  }

  .ads-tabs-vertical .ads-tabs-view {
    display: flex;
    flex-direction: column;
  }

  .ads-tabs-scroller {
    flex: 0 1 auto;
    min-width: 0;
    min-height: 0;
    overflow: auto hidden;
    /* Along the bar only: a finger that goes across it scrolls the page. */
    overscroll-behavior: contain auto;
    scrollbar-width: none;
  }

  .ads-tabs-vertical .ads-tabs-scroller {
    overflow: hidden auto;
    overscroll-behavior: auto;
  }

  .ads-tabs-scroller::-webkit-scrollbar {
    display: none;
  }

  /* A line tab has no room at its sides for its focus ring: the scroller gives it, past the ends of the bar. */
  .ads-tabs-line.ads-tabs-horizontal .ads-tabs-view {
    margin-inline: -4px;
  }

  .ads-tabs-line.ads-tabs-horizontal .ads-tabs-list {
    padding-inline: 4px;
  }

  /* A shadow at an end that hides tabs. */
  .ads-tabs-view::before,
  .ads-tabs-view::after {
    content: '';
    position: absolute;
    z-index: 1;
    opacity: 0;
    transition: opacity var(--ads-motion-duration-slow);
    pointer-events: none;
  }

  .ads-tabs-horizontal .ads-tabs-view::before,
  .ads-tabs-horizontal .ads-tabs-view::after {
    inset-block: 0;
    width: 32px;
  }

  .ads-tabs-horizontal .ads-tabs-view::before {
    left: 0;
    box-shadow: inset 10px 0 8px -8px var(--ads-tabs-edge-shadow);
  }

  .ads-tabs-horizontal .ads-tabs-view::after {
    right: 0;
    box-shadow: inset -10px 0 8px -8px var(--ads-tabs-edge-shadow);
  }

  .ads-tabs-vertical .ads-tabs-view::before,
  .ads-tabs-vertical .ads-tabs-view::after {
    inset-inline: 0;
    height: 32px;
  }

  .ads-tabs-vertical .ads-tabs-view::before {
    top: 0;
    box-shadow: inset 0 10px 8px -8px var(--ads-tabs-edge-shadow);
  }

  .ads-tabs-vertical .ads-tabs-view::after {
    bottom: 0;
    box-shadow: inset 0 -10px 8px -8px var(--ads-tabs-edge-shadow);
  }

  .ads-tabs-hidden-before::before,
  .ads-tabs-hidden-after::after {
    opacity: 1;
  }

  .ads-tabs-list {
    box-sizing: border-box;
    display: grid;
    grid-auto-flow: column;
    justify-content: start;
    width: max-content;
  }

  .ads-tabs-vertical .ads-tabs-list {
    grid-auto-flow: row;
    width: auto;
    min-width: 100%;
    justify-content: stretch;
  }

  .ads-tabs-tablist {
    display: flex;
  }

  .ads-tabs-vertical .ads-tabs-tablist {
    flex-direction: column;
  }

  /* The tabs and the close buttons are cells of one grid: a button lies over the end of its tab. */
  .ads-tabs-editable .ads-tabs-tablist {
    display: contents;
  }

  .ads-tabs-editable.ads-tabs-horizontal .ads-tabs-tab,
  .ads-tabs-editable.ads-tabs-horizontal .ads-tabs-remove {
    grid-row: 1;
    grid-column: var(--_at);
  }

  .ads-tabs-editable.ads-tabs-vertical .ads-tabs-tab,
  .ads-tabs-editable.ads-tabs-vertical .ads-tabs-remove {
    grid-column: 1;
    grid-row: var(--_at);
  }

  /* ---- A tab --------------------------------------------------------------------------------------------- */

  .ads-tabs-small {
    --_padding: var(--ads-tabs-item-padding-sm);
  }

  .ads-tabs-large {
    --_padding: var(--ads-tabs-item-padding-lg);
  }

  .ads-tabs-vertical {
    --_gutter: var(--ads-tabs-vertical-gutter);
    --_padding: var(--ads-tabs-vertical-item-padding);
  }

  .ads-tabs-card {
    --_gutter: var(--ads-tabs-card-gutter);
    --_padding: var(--ads-tabs-card-padding);
    --_radius: var(--ads-tabs-card-radius);
  }

  .ads-tabs-card.ads-tabs-small {
    --_padding: var(--ads-tabs-card-padding-sm);
    --_radius: var(--ads-tabs-card-radius-sm);
  }

  .ads-tabs-card.ads-tabs-large {
    --_padding: var(--ads-tabs-card-padding-lg);
  }

  .ads-tabs-tab {
    position: relative;
    box-sizing: border-box;
    flex: none;
    display: flex;
    align-items: center;
    padding: var(--_padding);
    border: 0 solid var(--ads-tabs-border-color);
    color: var(--ads-tabs-color);
    white-space: nowrap;
    cursor: pointer;
    transition:
      color var(--ads-motion-duration-slow),
      background-color var(--ads-motion-duration-slow);
    -webkit-tap-highlight-color: transparent;
  }

  .ads-tabs-horizontal .ads-tabs-tab:not(:first-child) {
    margin-inline-start: var(--_gutter);
  }

  .ads-tabs-vertical .ads-tabs-tab:not(:first-child) {
    margin-block-start: var(--_gutter);
  }

  .ads-tabs-tab:hover {
    color: var(--ads-tabs-color-hover);
  }

  .ads-tabs-tab:active {
    color: var(--ads-tabs-color-active);
  }

  .ads-tabs-tab-selected,
  .ads-tabs-tab-selected:hover {
    color: var(--ads-tabs-color-selected);
  }

  .ads-tabs-tab-disabled,
  .ads-tabs-tab-disabled:hover,
  .ads-tabs-tab-disabled:active {
    color: var(--ads-tabs-color-disabled);
    cursor: not-allowed;
  }

  .ads-tabs-tab:focus {
    outline: none;
  }

  .ads-tabs-tab-content {
    display: inline-flex;
    align-items: center;
    min-width: 0;
    border-radius: 2px;
  }

  .ads-tabs-tab:focus-visible .ads-tabs-tab-content {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  .ads-tabs-icon {
    flex: none;
    display: inline-flex;
    margin-inline-end: var(--ads-tabs-icon-gap);
  }

  .ads-tabs-label {
    min-width: 0;
  }

  .ads-tabs-vertical .ads-tabs-tab-content,
  .ads-tabs-vertical .ads-tabs-label {
    overflow-wrap: anywhere;
    white-space: normal;
  }

  .ads-tabs-card .ads-tabs-tab {
    border-width: 1px;
    background: var(--ads-tabs-card-bg);
  }

  .ads-tabs-card .ads-tabs-tab-selected {
    background: var(--ads-tabs-card-selected-bg);
  }

  .ads-tabs-card.ads-tabs-top .ads-tabs-tab {
    border-start-start-radius: var(--_radius);
    border-start-end-radius: var(--_radius);
  }

  .ads-tabs-card.ads-tabs-bottom .ads-tabs-tab {
    border-end-start-radius: var(--_radius);
    border-end-end-radius: var(--_radius);
  }

  .ads-tabs-card.ads-tabs-start .ads-tabs-tab {
    border-start-start-radius: var(--_radius);
    border-end-start-radius: var(--_radius);
  }

  .ads-tabs-card.ads-tabs-end .ads-tabs-tab {
    border-start-end-radius: var(--_radius);
    border-end-end-radius: var(--_radius);
  }

  /* The selected card is open to its panel. */
  .ads-tabs-card.ads-tabs-top .ads-tabs-tab-selected {
    border-block-end-color: var(--ads-tabs-card-selected-bg);
  }

  .ads-tabs-card.ads-tabs-bottom .ads-tabs-tab-selected {
    border-block-start-color: var(--ads-tabs-card-selected-bg);
  }

  .ads-tabs-card.ads-tabs-start .ads-tabs-tab-selected {
    border-inline-end-color: var(--ads-tabs-card-selected-bg);
  }

  .ads-tabs-card.ads-tabs-end .ads-tabs-tab-selected {
    border-inline-start-color: var(--ads-tabs-card-selected-bg);
  }

  /* ---- The strip ------------------------------------------------------------------------------------------ */

  .ads-tabs-indicator {
    position: absolute;
    background: var(--ads-tabs-indicator-color);
    pointer-events: none;
  }

  .ads-tabs-horizontal .ads-tabs-indicator {
    inset-inline: 0;
    width: 100%;
    max-width: 100%;
    height: var(--ads-tabs-indicator-size);
    margin-inline: auto;
  }

  .ads-tabs-top .ads-tabs-indicator {
    bottom: 0;
  }

  .ads-tabs-bottom .ads-tabs-indicator {
    top: 0;
  }

  .ads-tabs-vertical .ads-tabs-indicator {
    inset-block: 0;
    width: var(--ads-tabs-indicator-size);
    height: 100%;
    max-height: 100%;
    margin-block: auto;
  }

  .ads-tabs-start .ads-tabs-indicator {
    inset-inline-end: 0;
  }

  .ads-tabs-end .ads-tabs-indicator {
    inset-inline-start: 0;
  }

  .ads-tabs-horizontal .ads-tabs-indicator-start {
    margin-inline-start: 0;
  }

  .ads-tabs-horizontal .ads-tabs-indicator-end {
    margin-inline-end: 0;
  }

  .ads-tabs-vertical .ads-tabs-indicator-start {
    margin-block-start: 0;
  }

  .ads-tabs-vertical .ads-tabs-indicator-end {
    margin-block-end: 0;
  }

  /* ---- The buttons ---------------------------------------------------------------------------------------- */

  .ads-tabs-tab-removable {
    padding-inline-end: calc(var(--_remove-room, 12px) + 24px);
  }

  .ads-tabs-small .ads-tabs-tab-removable {
    --_remove-room: 4px;
  }

  .ads-tabs-remove {
    position: relative;
    box-sizing: border-box;
    align-self: center;
    justify-self: end;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    margin: 0;
    margin-inline-end: 8px;
    padding: 0;
    border: 0;
    border-radius: var(--ads-radius-sm);
    background: transparent;
    color: var(--ads-tabs-remove-color);
    overflow: hidden;
    font-size: 12px;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    transition: color var(--ads-motion-duration-slow);
  }

  .ads-tabs-small .ads-tabs-remove {
    margin-inline-end: 2px;
  }

  /* In a column the gutter above a tab is a part of its cell. */
  .ads-tabs-vertical .ads-tabs-remove {
    align-self: end;
    margin-block-end: 8px;
  }

  .ads-tabs-remove:hover {
    color: var(--ads-tabs-color);
  }

  .ads-tabs-add {
    box-sizing: border-box;
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 40px;
    max-width: 40%;
    margin: 0;
    padding: 8px;
    overflow: hidden;
    border: 1px solid var(--ads-tabs-border-color);
    border-radius: 0;
    background: transparent;
    color: var(--ads-tabs-color);
    font: inherit;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    transition: color var(--ads-motion-duration-slow);
  }

  .ads-tabs-small .ads-tabs-add {
    min-width: 32px;
  }

  .ads-tabs-horizontal .ads-tabs-add {
    margin-inline-start: var(--_gutter);
  }

  .ads-tabs-vertical .ads-tabs-add {
    max-width: none;
    min-height: 40px;
    margin-block-start: var(--_gutter);
  }

  .ads-tabs-top .ads-tabs-add {
    border-start-start-radius: var(--_radius);
    border-start-end-radius: var(--_radius);
  }

  .ads-tabs-bottom .ads-tabs-add {
    border-end-start-radius: var(--_radius);
    border-end-end-radius: var(--_radius);
  }

  .ads-tabs-start .ads-tabs-add {
    border-start-start-radius: var(--_radius);
    border-end-start-radius: var(--_radius);
  }

  .ads-tabs-end .ads-tabs-add {
    border-start-end-radius: var(--_radius);
    border-end-end-radius: var(--_radius);
  }

  .ads-tabs-add:hover {
    color: var(--ads-tabs-color-hover);
  }

  .ads-tabs-add:active {
    color: var(--ads-tabs-color-active);
  }

  .ads-tabs-remove:focus-visible,
  .ads-tabs-add:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: calc(-1 * var(--ads-focus-outline-width));
  }

  /* ---- The panels ----------------------------------------------------------------------------------------- */

  .ads-tabs-body {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
  }

  .ads-tabs-start .ads-tabs-body {
    padding-inline-start: var(--ads-tabs-vertical-content-gap);
  }

  .ads-tabs-end .ads-tabs-body {
    padding-inline-end: var(--ads-tabs-vertical-content-gap);
  }

  .ads-tabs-content[hidden] {
    display: none;
  }

  .ads-tabs-content:focus {
    outline: none;
  }

  .ads-tabs-content:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }

  @keyframes ads-tabs-fade {
    from {
      opacity: 0;
    }
  }

  .ads-tabs-content-fades {
    animation: ads-tabs-fade var(--ads-motion-duration-slow);
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-tabs-content-fades {
      animation: none;
    }

    .ads-tabs-tab,
    .ads-tabs-remove,
    .ads-tabs-add,
    .ads-tabs-view::before,
    .ads-tabs-view::after {
      transition: none;
    }
  }

  /* Colors are replaced by the system colors: the selected tab keeps its strip or gets a thick edge. */
  @media (forced-colors: active) {
    .ads-tabs-indicator {
      background: Highlight;
      forced-color-adjust: none;
    }

    .ads-tabs-card .ads-tabs-tab-selected {
      border-color: Highlight;
      box-shadow: none;
      outline: 1px solid Highlight;
      outline-offset: -2px;
    }

    .ads-tabs-tab-disabled,
    .ads-tabs-tab-disabled:hover {
      color: GrayText;
    }
  }
</style>
