<script lang="ts">
  import { Tabs, type TabItem } from 'svelte-ant-design';

  const items: TabItem[] = [
    { key: 'day', label: 'Day', children: 'Sales of today.' },
    { key: 'week', label: 'Week', children: 'Sales of the last seven days.' },
    { key: 'year', label: 'Year', children: 'Not ready yet.', disabled: true }
  ];
  let period = $state('week');
  let last = $state('');
</script>

<div class="field">
  <Tabs {items} bind:activeKey={period} onchange={(key) => (last = key)} aria-label="Period" />
  <span role="status">activeKey: {period}{last && `, onchange("${last}")`}</span>
</div>

<style>
  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    width: 100%;
  }
</style>
