<script lang="ts">
  import { SELECTION_ALL, SELECTION_INVERT, SELECTION_NONE, Table, type TableKey } from 'svelte-ant-design';

  const dataSource = Array.from({ length: 23 }, (_, index) => ({
    key: String(index),
    name: `Edward King ${index}`,
    age: 32,
    address: `London, Park Lane no. ${index}`
  }));

  let selected = $state<TableKey[]>([]);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">rowSelection with selections; Edward King 3 is disabled</span>
    <Table
      aria-label="Guests"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'Age', dataIndex: 'age' },
        { title: 'Address', dataIndex: 'address' }
      ]}
      rowSelection={{
        selectedRowKeys: selected,
        onchange: (keys) => (selected = keys),
        getCheckboxProps: (record) => ({ disabled: record.key === '3' }),
        selections: [SELECTION_ALL, SELECTION_INVERT, SELECTION_NONE]
      }}
      pagination={{ pageSize: 5 }}
    />
    <span
      class="output"
      role="status"
    >
      Selected: {selected.length ? selected.join(', ') : 'none'}
    </span>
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

  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    overflow-wrap: anywhere;
  }
</style>
