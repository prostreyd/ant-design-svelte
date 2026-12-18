<script lang="ts">
  import { Pagination } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">responsive: small on a window narrower than 576 px</span>
    <Pagination
      responsive
      current={5}
      total={200}
      showSizeChanger={false}
      aria-label="Responsive pagination"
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
