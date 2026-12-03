<script lang="ts">
  import { Pagination } from 'svelte-ant-design';
</script>

{#snippet count(total: number)}
  Total {total} items
{/snippet}

{#snippet range(total: number, [from, to]: [number, number])}
  {from}-{to} of <strong>{total}</strong> items
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">showTotal with the total</span>
    <Pagination showTotal={count} total={85} pageSize={20} aria-label="Pagination with the total" />
  </div>

  <div class="field">
    <span class="caption">showTotal with the items of the page</span>
    <Pagination showTotal={range} total={85} pageSize={20} aria-label="Pagination with the range" />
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
