<script lang="ts">
  import { Table, type TableKey } from 'svelte-ant-design';

  interface Unit {
    key: string;
    name: string;
    staff: number;
    children?: Unit[];
  }

  const dataSource: Unit[] = [
    {
      key: 'sales',
      name: 'Sales',
      staff: 12,
      children: [
        { key: 'north', name: 'North', staff: 5 },
        { key: 'south', name: 'South', staff: 7, children: [{ key: 'coast', name: 'Coast', staff: 2 }] }
      ]
    },
    { key: 'it', name: 'IT', staff: 8, children: [{ key: 'support', name: 'Support', staff: 3 }] }
  ];

  let checked = $state<TableKey[]>([]);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">children in the records; rowSelection with checkStrictly false</span>
    <Table
      aria-label="Departments"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'Staff', dataIndex: 'staff', align: 'right' }
      ]}
      rowSelection={{ checkStrictly: false, onchange: (keys) => (checked = keys) }}
      pagination={false}
    />
    <span
      class="output"
      role="status"
    >
      Selected: {checked.length ? checked.join(', ') : 'none'}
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
