<script lang="ts">
  import { ConfigProvider, DatePicker, Input, Select, Tree } from 'svelte-ant-design';

  // 500 nodes: with a virtual list only the visible rows are in the page; virtual={false} draws all of them.
  const treeData = Array.from({ length: 50 }, (_, i) => ({
    key: `team-${i}`,
    title: `Team ${i + 1}`,
    children: Array.from({ length: 9 }, (_, j) => ({ key: `team-${i}-${j}`, title: `Member ${j + 1} of team ${i + 1}` }))
  }));
</script>

<ConfigProvider variant="filled" popupMatchSelectWidth={false} virtual={false}>
  <div class="stack">
    <div class="field">
      <span class="caption">variant="filled": the fields without a variant of their own</span>
      <Input placeholder="Street" aria-label="Street" />
      <DatePicker />
    </div>
    <div class="field">
      <span class="caption">popupMatchSelectWidth={'{false}'}: the list is as wide as its longest option</span>
      <Select
        value="s"
        options={[
          { label: 'S', value: 's' },
          { label: 'Extra large, with a long sleeve and a hood', value: 'xl' }
        ]}
        aria-label="Size of the shirt"
      />
    </div>
    <div class="field">
      <span class="caption">virtual={'{false}'}: every row of the tree is in the page</span>
      <div class="box">
        <Tree {treeData} height={160} defaultExpandAll aria-label="Teams" />
      </div>
    </div>
  </div>
</ConfigProvider>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .box {
    width: 260px;
    max-width: 100%;
  }
</style>
