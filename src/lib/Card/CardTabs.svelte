<script lang="ts">
  /** The bar of tabs in the header of a Card: Tabs whose panel is the body of the card (specs/card.md, Q3). */
  import { provideTabPanel, type OuterTabPanel } from '../internal/tabs/panel.js';
  import Tabs from '../Tabs/Tabs.svelte';
  import type { TabsProps } from '../Tabs/types.js';
  import type { CardTab, CardTabProps } from './types.js';

  let {
    tabs,
    activeKey = $bindable(),
    size,
    extra,
    tabProps,
    onchange,
    labelledby,
    panel
  }: {
    tabs: readonly CardTab[];
    activeKey?: string;
    size: 'large' | 'small';
    extra: TabsProps['tabBarExtraContent'];
    tabProps: CardTabProps | undefined;
    onchange: ((key: string) => void) | undefined;
    labelledby: string | undefined;
    panel: OuterTabPanel;
  } = $props();

  // svelte-ignore state_referenced_locally
  provideTabPanel(panel);

  /** Only the tab: what else an entry holds has no place in a header. */
  const items = $derived(
    tabs.map(({ key, label, icon, disabled, closable, closeIcon }) => ({ key, label, icon, disabled, closable, closeIcon }))
  );
  // The line of the header is the line of the bar.
  const styles = $derived({
    ...tabProps?.styles,
    header: { 'margin-block-end': '0px', 'border-block-end-width': '0px', ...tabProps?.styles?.header }
  });
</script>

<Tabs
  {size}
  aria-labelledby={tabProps?.['aria-label'] ? undefined : labelledby}
  {...tabProps}
  {items}
  {styles}
  children={undefined}
  tabPlacement="top"
  tabBarExtraContent={extra ?? tabProps?.tabBarExtraContent}
  bind:activeKey
  onchange={(key) => {
    tabProps?.onchange?.(key);
    onchange?.(key);
  }}
/>
