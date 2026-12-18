<script lang="ts">
  import { Pagination } from 'svelte-ant-design';

  let first = $state(1);
  let second = $state(1);
  let third = $state(1);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">showQuickJumper: type a page, then press Enter or leave the field</span>
    <Pagination
      bind:current={first}
      showQuickJumper
      showSizeChanger={false}
      total={500}
      aria-label="Pagination with a quick jumper"
    />
    <span role="status">Page {first}</span>
  </div>

  <div class="field">
    <span class="caption">goButton: true</span>
    <Pagination
      bind:current={second}
      showQuickJumper={{ goButton: true }}
      showSizeChanger={false}
      total={500}
      aria-label="Pagination with a button"
    />
    <span role="status">Page {second}</span>
  </div>

  <div class="field">
    <span class="caption">goButton as a snippet</span>
    {#snippet jump()}Jump{/snippet}
    <Pagination
      bind:current={third}
      showQuickJumper={{ goButton: jump }}
      showSizeChanger={false}
      total={500}
      aria-label="Pagination with its own button"
    />
    <span role="status">Page {third}</span>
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
