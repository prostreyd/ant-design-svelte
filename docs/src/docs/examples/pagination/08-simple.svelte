<script lang="ts">
  import { Pagination } from 'svelte-ant-design';

  let current = $state(2);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">simple: one field; ArrowUp goes back, ArrowDown forward</span>
    <Pagination simple bind:current total={50} aria-label="Simple pagination" />
    <span role="status">Page {current}</span>
  </div>

  <div class="field">
    <span class="caption">simple: readOnly</span>
    <Pagination
      simple={{ readOnly: true }}
      current={2}
      total={50}
      aria-label="Read only simple pagination"
    />
  </div>

  <div class="field">
    <span class="caption">simple, size="small"</span>
    <Pagination simple size="small" current={2} total={50} aria-label="Small simple pagination" />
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
