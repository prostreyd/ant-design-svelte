<script lang="ts">
  /** Tabs written as markup, and a page that closes and adds tabs (tests/Tabs.test.ts). */
  import { TabPane, Tabs, type TabsProps } from '../../src/lib/index';

  type Pane = { key: string; label?: string; disabled?: boolean };
  let {
    panes = [{ key: 'a' }, { key: 'b' }, { key: 'c' }],
    activeKey = $bindable(),
    refuse = false,
    closing = false,
    ...rest
  }: { panes?: Pane[]; refuse?: boolean; closing?: boolean } & TabsProps = $props();

  let closed = $state<string[]>([]);
  const left = $derived(panes.filter((pane) => !closed.includes(pane.key)));
</script>

<Tabs
  {...rest}
  bind:activeKey={() => activeKey, (next) => !refuse && (activeKey = next)}
  onedit={(target, action) => closing && action === 'remove' && closed.push(target as string)}
>
  {#each left as { key, ...pane } (key)}
    <TabPane {key} label={pane.label ?? `Tab ${key}`} {...pane}>
      <input aria-label="Field {key}" />
    </TabPane>
  {/each}
</Tabs>
<output data-testid="key">{activeKey}</output>
