<script lang="ts">
  import { Table, type TableColumnsType } from 'svelte-ant-design';

  interface Person {
    key: string;
    name: string;
    age: number;
    address: string;
  }

  const dataSource: Person[] = [
    { key: '1', name: 'John Brown', age: 32, address: 'New York No. 1 Lake Park' },
    { key: '2', name: 'Jim Green', age: 42, address: 'London No. 1 Lake Park' }
  ];

  let widths = $state({ name: 180, age: 100 });
  const columns = $derived<TableColumnsType<Person>>([
    { title: 'Name', dataIndex: 'name', width: widths.name, resizable: true, minWidth: 100, maxWidth: 320 },
    { title: 'Age', dataIndex: 'age', width: widths.age, resizable: true },
    { title: 'Address', dataIndex: 'address' }
  ]);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">resizable: drag the end of a header, or focus it and press the arrows</span>
    <Table
      aria-label="Resizable columns"
      {dataSource}
      {columns}
      bordered
      pagination={false}
      onresizecolumn={(width, column) => (widths = { ...widths, [String(column.dataIndex)]: width })}
    />
    <span class="output" role="status">Name {widths.name} px, Age {widths.age} px</span>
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
