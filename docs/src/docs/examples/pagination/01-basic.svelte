<script lang="ts">
  import { Pagination } from 'svelte-ant-design';

  let current = $state(1);
</script>

<div class="stack">
  <div class="field">
    <Pagination bind:current total={50} />
    <span role="status">Page {current}</span>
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
</style>
