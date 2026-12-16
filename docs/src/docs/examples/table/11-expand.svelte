<script lang="ts">
  import { Table, type TableKey } from 'svelte-ant-design';

  interface Person {
    key: string;
    name: string;
    age: number;
    description: string;
  }

  const dataSource: Person[] = [
    { key: '1', name: 'John Brown', age: 32, description: 'My name is John Brown, I live in New York.' },
    { key: '2', name: 'Jim Green', age: 42, description: 'My name is Jim Green, I live in London.' },
    { key: '3', name: 'Not expandable', age: 29, description: '' },
    { key: '4', name: 'Joe Black', age: 32, description: 'My name is Joe Black, I live in Sydney.' }
  ];

  let open = $state<TableKey[]>([]);
</script>

{#snippet details({ record }: { record: Person })}
  <p class="details">{record.description}</p>
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">expandedRowRender, rowExpandable, showExpandAll</span>
    <Table
      aria-label="People with details"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'Age', dataIndex: 'age' }
      ]}
      expandable={{
        expandedRowRender: details,
        rowExpandable: (record) => record.description !== '',
        showExpandAll: true,
        onexpandedrowschange: (keys) => (open = keys)
      }}
      pagination={false}
    />
    <span class="output" role="status">Open: {open.length ? open.join(', ') : 'none'}</span>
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
