<script lang="ts">
  import { Table } from 'svelte-ant-design';

  const dataSource = Array.from({ length: 30 }, (_, index) => ({
    key: index,
    name: `Edward ${index}`,
    age: 20 + (index % 30),
    address: `London Park no. ${index}`
  }));
</script>

<div class="stack">
  <div class="field">
    <span class="caption">sticky: the header stays at the top of the page while the table is in view</span>
    <Table
      aria-label="Long list"
      {dataSource}
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'Age', dataIndex: 'age' },
        { title: 'Address', dataIndex: 'address' }
      ]}
      sticky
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
