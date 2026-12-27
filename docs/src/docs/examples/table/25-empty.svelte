<script lang="ts">
  import { Checkbox, Table } from 'svelte-ant-design';

  const columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Age', dataIndex: 'age' }
  ];
  let loading = $state(true);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">no data</span>
    <Table aria-label="Nobody yet" dataSource={[]} {columns} />
  </div>
  <div class="field">
    <span class="caption">locale.emptyText</span>
    <Table
      aria-label="Nobody found"
      dataSource={[]}
      {columns}
      locale={{ emptyText: 'Nobody matches your search' }}
    />
  </div>
  <div class="field">
    <span class="caption">loading</span>
    <Checkbox bind:checked={loading}>loading</Checkbox>
    <Table
      aria-label="Loading people"
      dataSource={[{ key: 1, name: 'John Brown', age: 32 }]}
      {columns}
      {loading}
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
