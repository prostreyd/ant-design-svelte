<script lang="ts">
  import { Button, Card } from 'svelte-ant-design';

  const periods = [
    { key: 'day', label: 'Day' },
    { key: 'week', label: 'Week' }
  ];
  const texts: Record<string, string> = { day: '14 visitors today.', week: '96 visitors this week.' };
  let first = $state('day');
  let second = $state('day');
</script>

{#snippet report()}
  <Button size="small">Report</Button>
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">tabBarExtraContent, and no title</span>
    <Card
      tabList={periods}
      bind:activeTabKey={first}
      tabBarExtraContent={report}
      tabProps={{ 'aria-label': 'Visitors' }}
    >
      {texts[first]}
    </Card>
  </div>
  <div class="field">
    <span class="caption">tabProps: type, size and centered</span>
    <Card
      title="Visitors"
      tabList={periods}
      bind:activeTabKey={second}
      tabProps={{ type: 'card', size: 'medium', centered: true }}
    >
      {texts[second]}
    </Card>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
    max-width: 360px;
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
