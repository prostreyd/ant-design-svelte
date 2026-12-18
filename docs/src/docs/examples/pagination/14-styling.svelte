<script lang="ts">
  import { Pagination } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">class and style on the root</span>
    <Pagination
      class="demo-boxed"
      style="--ads-pagination-item-radius: 16px"
      total={50}
      aria-label="Pagination with a class"
    />
  </div>

  <div class="field">
    <span class="caption">classNames and styles on the root and the items</span>
    <Pagination
      classNames={{ root: 'demo-tinted', item: 'demo-item' }}
      styles={{ root: { padding: '8px' }, item: { 'border-block-end': '2px solid var(--ads-color-primary-border)' } }}
      total={50}
      aria-label="Pagination with styled parts"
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

  .stack :global(.demo-boxed) {
    padding: 8px;
    border: 1px dashed var(--ads-color-border);
    border-radius: 8px;
  }

  .stack :global(.demo-tinted) {
    border-radius: 8px;
    background: var(--ads-color-bg-text-hover);
  }
</style>
