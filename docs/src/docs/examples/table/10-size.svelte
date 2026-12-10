<script lang="ts">
  import { Checkbox, Radio, RadioGroup, Table, type TableSize } from 'svelte-ant-design';

  const dataSource = [
    { key: '1', name: 'John Brown', age: 32 },
    { key: '2', name: 'Jim Green', age: 42 }
  ];
  let size = $state<TableSize>('large');
  let bordered = $state(true);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">size</span>
    <RadioGroup bind:value={size} aria-label="Size">
      <Radio value="large">large</Radio>
      <Radio value="medium">medium</Radio>
      <Radio value="small">small</Radio>
    </RadioGroup>
  </div>
  <div class="field">
    <span class="caption">bordered, title and footer</span>
    <Checkbox bind:checked={bordered}>bordered</Checkbox>
    <Table
      {dataSource}
      {size}
      {bordered}
      title="Team"
      footer="Two people"
      columns={[
        { title: 'Name', dataIndex: 'name' },
        { title: 'Age', dataIndex: 'age' }
      ]}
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
