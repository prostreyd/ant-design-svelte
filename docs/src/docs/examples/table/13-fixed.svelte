<script lang="ts">
  import { Table, type TableColumnsType } from 'svelte-ant-design';

  interface Row {
    key: number;
    name: string;
    age: number;
    address: string;
  }

  const dataSource: Row[] = Array.from({ length: 40 }, (_, index) => ({
    key: index,
    name: `Edward ${index}`,
    age: 20 + (index % 30),
    address: `London Park no. ${index}`
  }));

  const columns: TableColumnsType<Row> = [
    { title: 'Name', dataIndex: 'name', width: 120, fixed: 'start' },
    { title: 'Age', dataIndex: 'age', width: 80, fixed: 'start' },
    ...[1, 2, 3, 4, 5, 6].map((column) => ({ title: `Column ${column}`, key: `c${column}`, dataIndex: 'address', width: 180 })),
    { title: 'Action', key: 'action', width: 90, fixed: 'end', render: edit }
  ];

  let said = $state('');
</script>

{#snippet edit({ record }: { record: Row })}
  <button
    type="button"
    class="link"
    aria-label={`Edit ${record.name}`}
    onclick={() => (said = `Edit ${record.name}`)}
  >
    Edit
  </button>
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">fixed columns, scroll.x 1400, scroll.y 300</span>
    <Table
      aria-label="Wide list"
      {dataSource}
      {columns}
      scroll={{ x: 1400, y: 300 }}
      pagination={false}
      bordered
    />
    <span class="output" role="status">{said}</span>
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
  }

  .link {
    padding: 0;
    color: var(--ads-color-link);
    font: inherit;
    cursor: pointer;
    background: none;
    border: 0;
  }
</style>
