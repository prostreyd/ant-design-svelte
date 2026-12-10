<script lang="ts">
  import { Radio, RadioGroup, Table, type TablePaginationPlacement } from 'svelte-ant-design';

  const dataSource = Array.from({ length: 46 }, (_, index) => ({ key: index, name: `Edward ${index + 1}` }));
  let top = $state<TablePaginationPlacement>('topEnd');
  let bottom = $state<TablePaginationPlacement>('bottomEnd');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">top</span>
    <RadioGroup bind:value={top} aria-label="Top">
      <Radio value="topStart">topStart</Radio>
      <Radio value="topCenter">topCenter</Radio>
      <Radio value="topEnd">topEnd</Radio>
      <Radio value="none">none</Radio>
    </RadioGroup>
  </div>
  <div class="field">
    <span class="caption">bottom</span>
    <RadioGroup bind:value={bottom} aria-label="Bottom">
      <Radio value="bottomStart">bottomStart</Radio>
      <Radio value="bottomCenter">bottomCenter</Radio>
      <Radio value="bottomEnd">bottomEnd</Radio>
      <Radio value="none">none</Radio>
    </RadioGroup>
  </div>
  <div class="field">
    <Table
      aria-label="Pages"
      {dataSource}
      columns={[{ title: 'Name', dataIndex: 'name' }]}
      size="small"
      pagination={{ placement: [top, bottom], defaultPageSize: 5, showSizeChanger: true, pageSizeOptions: [5, 10, 20] }}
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
