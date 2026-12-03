<script lang="ts">
  import { Button, Pagination } from 'svelte-ant-design';

  let current = $state(3);
  let pageSize = $state(10);
  let log = $state('');
</script>

<div class="stack">
  <div class="field">
    <Pagination
      bind:current
      bind:pageSize
      total={500}
      onchange={(page, size, info) => (log = info ? `onchange(${page}, ${size}), recommendPage ${info.recommendPage}` : `onchange(${page}, ${size})`)}
      aria-label="Controlled pagination"
    />
    <div class="row">
      <Button onclick={() => (current = 1)}>First page</Button>
      <Button onclick={() => (current = Math.ceil(500 / pageSize))}>Last page</Button>
      <span>Page {current}, {pageSize} a page</span>
    </div>
    <span role="status">{log}</span>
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

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
