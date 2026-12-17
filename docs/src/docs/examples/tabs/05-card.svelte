<script lang="ts">
  import { Tabs } from 'svelte-ant-design';

  const items = [
    { key: 'a', label: 'First', children: 'Content of the first tab.' },
    { key: 'b', label: 'Second', children: 'Content of the second tab.' },
    { key: 'c', label: 'Third', children: 'Content of the third tab.' }
  ];
</script>

<div class="stack">
  {#each ['small', 'medium', 'large'] as const as size (size)}
    <div class="field">
      <span class="caption">{size}</span>
      <Tabs type="card" {size} {items} aria-label="Cards {size}" />
    </div>
  {/each}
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
