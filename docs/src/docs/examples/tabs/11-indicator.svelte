<script lang="ts">
  import { RadioGroup, Tabs, type TabsIndicatorAlign } from 'svelte-ant-design';

  let align = $state<TabsIndicatorAlign>('center');
  const items = [
    { key: 'a', label: 'Short', children: 'The strip is 20 px shorter than its tab.' },
    { key: 'b', label: 'A longer label', children: 'It follows the length of the tab.' }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">align</span>
    <RadioGroup bind:value={align} options={['start', 'center', 'end']} aria-label="Align" />
  </div>
  <Tabs {items} indicator={{ size: (origin) => origin - 20, align }} aria-label="Strip" />
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
