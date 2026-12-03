<script lang="ts">
  import { Pagination } from 'svelte-ant-design';
</script>

<div class="stack">
  {#each ['start', 'center', 'end'] as const as align (align)}
    <div class="field">
      <span class="caption">align="{align}"</span>
      <Pagination {align} total={50} aria-label="Pagination, aligned to the {align}" />
    </div>
  {/each}
</div>

<style>
  .stack {
    display: grid;
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    gap: 8px;
    min-width: 0;
    overflow-x: auto;
    padding: 4px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
