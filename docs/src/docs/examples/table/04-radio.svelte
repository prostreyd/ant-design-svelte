<script lang="ts">
  import { Table, type TableKey } from 'svelte-ant-design';

  const dataSource = [
    { key: 'basic', plan: 'Basic', price: '$5' },
    { key: 'team', plan: 'Team', price: '$20' },
    { key: 'company', plan: 'Company', price: '$90' }
  ];

  let chosen = $state<TableKey[]>(['team']);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">rowSelection type radio</span>
    <Table
      aria-label="Plans"
      {dataSource}
      columns={[
        { title: 'Plan', dataIndex: 'plan' },
        { title: 'Price', dataIndex: 'price', align: 'right' }
      ]}
      rowSelection={{ type: 'radio', selectedRowKeys: chosen, onchange: (keys) => (chosen = keys) }}
      pagination={false}
    />
    <span class="output" role="status">Plan: {chosen[0]}</span>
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
