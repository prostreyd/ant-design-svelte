<script lang="ts">
  import { Table } from 'svelte-ant-design';

  const dataSource = [
    { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
    { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">responsive: Age from md, Address from lg</span>
    <Table
      aria-label="Responsive columns"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'Age', dataIndex: 'age', responsive: ['md'] },
        { title: 'Address', dataIndex: 'address', responsive: ['lg'] }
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
