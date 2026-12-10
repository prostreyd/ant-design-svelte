<script lang="ts">
  import { Table } from 'svelte-ant-design';

  const dataSource = Array.from({ length: 10000 }, (_, index) => ({
    key: index,
    name: `Row ${index + 1}`,
    value: (index * 37) % 1000,
    note: index % 9 === 0 ? 'A longer note that wraps on a narrow screen and makes this row taller than the others' : ''
  }));
</script>

<div class="stack">
  <div class="field">
    <span class="caption">virtual with scroll.y 400 (and scroll.x 640 for a narrow screen): 10 000 rows, a few in the page</span>
    <Table
      aria-label="Ten thousand rows"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name', width: 120 },
        { title: 'Value', dataIndex: 'value', width: 90, sorter: (a, b) => a.value - b.value },
        { title: 'Note', dataIndex: 'note' }
      ]}
      virtual
      scroll={{ x: 640, y: 400 }}
      pagination={false}
      rowSelection={{}}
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
