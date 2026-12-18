<script lang="ts">
  import { Button, Tabs } from 'svelte-ant-design';

  const items = [
    { key: 'open', label: 'Open', children: 'Four open tasks.' },
    { key: 'done', label: 'Done', children: 'Ten finished tasks.' }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">at the end</span>
    <Tabs {items} tabBarExtraContent={add} aria-label="Tasks" />
  </div>
  <div class="field">
    <span class="caption">at both ends</span>
    <Tabs
      {items}
      tabBarExtraContent={{ left: 'Tasks', right: add }}
      aria-label="Tasks of the team"
    />
  </div>
</div>

{#snippet add()}
  <Button size="small">New task</Button>
{/snippet}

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
