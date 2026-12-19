<script lang="ts">
  import { ConfigProvider, Select, Table } from 'svelte-ant-design';
</script>

{#snippet empty(componentName: string)}
  <div class="empty">
    {componentName === 'Table' ? 'No orders yet' : 'Nothing to choose'}
  </div>
{/snippet}

<ConfigProvider renderEmpty={empty}>
  <div class="stack">
    <div class="field">
      <span class="caption">Select with no option: open it</span>
      <Select options={[]} placeholder="Warehouse" aria-label="Warehouse" />
    </div>
    <div class="field">
      <span class="caption">Table with no row</span>
      <Table columns={[{ title: 'Order', dataIndex: 'order', key: 'order' }]} dataSource={[]} />
    </div>
  </div>
</ConfigProvider>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
  }

  .field :global(.ads-table-wrapper) {
    justify-self: stretch;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .empty {
    padding: 12px;
    color: var(--ads-color-text-secondary);
    text-align: center;
  }
</style>
