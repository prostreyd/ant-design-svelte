<script lang="ts">
  import { Table } from 'svelte-ant-design';

  const dataSource = [
    { key: '1', name: 'John Brown', address: 'New York No. 1 Lake Park, New York No. 1 Lake Park' },
    { key: '2', name: 'Jim Green', address: 'London No. 2 Lake Park, London No. 2 Lake Park, London No. 2 Lake Park' }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">ellipsis: one line, the whole text as a title</span>
    <Table
      aria-label="Addresses"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name', width: 140 },
        { title: 'Address', dataIndex: 'address', ellipsis: true }
      ]}
      pagination={false}
    />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
