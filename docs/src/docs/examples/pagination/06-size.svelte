<script lang="ts">
  import { Pagination } from 'svelte-ant-design';
</script>

<div class="stack">
  {#each ['small', 'medium', 'large'] as const as size (size)}
    <div class="field">
      <span class="caption">size="{size}"</span>
      <Pagination
        {size}
        current={3}
        total={500}
        showQuickJumper
        aria-label="Pagination of size {size}"
      />
    </div>
  {/each}

  <div class="field">
    <span class="caption">disabled: nothing can be pressed and nothing is a stop for Tab</span>
    <Pagination disabled current={3} total={500} showQuickJumper aria-label="Disabled pagination" />
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
    max-width: 100%;
  }

  .field {
    display: grid;
    /* The column is as wide as the field, so a row that does not wrap scrolls and the texts still wrap. */
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-width: 100%;
    overflow-x: auto;
    padding: 4px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
