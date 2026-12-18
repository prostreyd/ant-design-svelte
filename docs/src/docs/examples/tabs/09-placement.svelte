<script lang="ts">
  import { RadioGroup, Tabs, type TabsPlacement, type TabsType } from 'svelte-ant-design';

  let tabPlacement = $state<TabsPlacement>('start');
  let type = $state<TabsType>('line');
  const items = [
    { key: 'a', label: 'First', children: 'Content of the first tab.' },
    { key: 'b', label: 'Second', children: 'Content of the second tab.' },
    { key: 'c', label: 'Third', children: 'Content of the third tab.' }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">tabPlacement</span>
    <RadioGroup
      bind:value={tabPlacement}
      options={['top', 'end', 'bottom', 'start']}
      aria-label="Placement"
    />
  </div>
  <div class="field">
    <span class="caption">type</span>
    <RadioGroup bind:value={type} options={['line', 'card']} aria-label="Type" />
  </div>
  <div class="stage">
    <Tabs {tabPlacement} {type} {items} aria-label="Placed tabs" />
  </div>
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

  .stage {
    min-height: 150px;
  }
</style>
