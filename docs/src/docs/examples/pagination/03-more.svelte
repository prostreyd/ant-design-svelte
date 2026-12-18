<script lang="ts">
  import { Pagination } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">500 items, 10 a page: the far pages are folded</span>
    <Pagination current={6} total={500} aria-label="Pagination of 500 items" />
  </div>

  <div class="field">
    <span class="caption">showLessItems: fewer numbers at the ends, jumps of 3 pages</span>
    <Pagination
      showLessItems
      current={2}
      total={500}
      showSizeChanger={false}
      aria-label="Pagination with fewer items"
    />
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
