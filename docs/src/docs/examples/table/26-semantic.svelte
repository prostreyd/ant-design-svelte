<script lang="ts">
  import { Table } from 'svelte-ant-design';

  const dataSource = [
    { key: '1', name: 'John Brown', age: 32 },
    { key: '2', name: 'Jim Green', age: 42 }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">classNames and styles of the parts</span>
    <Table
      aria-label="Styled parts"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'Age', dataIndex: 'age' }
      ]}
      title="Team"
      pagination={false}
      styles={{
        title: { 'font-weight': 600 },
        header: { cell: { 'text-transform': 'uppercase', 'letter-spacing': '0.04em' } },
        body: { cell: { 'font-variant-numeric': 'tabular-nums' } }
      }}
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
