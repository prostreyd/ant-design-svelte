<script lang="ts">
  import { Button, Tree, type TreeCheckedKeys, type TreeKey } from 'svelte-ant-design';

  const parks = [
    {
      key: 'north',
      title: 'North park',
      children: [
        { key: 'lake', title: 'Lake' },
        { key: 'hill', title: 'Hill', children: [{ key: 'tower', title: 'Tower' }, { key: 'bench', title: 'Bench' }] }
      ]
    },
    { key: 'south', title: 'South park', children: [{ key: 'garden', title: 'Rose garden' }] }
  ];

  let expandedKeys = $state<TreeKey[]>(['north']);
  let selectedKeys = $state<TreeKey[]>([]);
  // A list; with checkStrictly it would be an object.
  let checkedKeys = $state<TreeKey[] | TreeCheckedKeys>(['lake']);
</script>

<div class="stack">
  <div class="field">
    <div class="row">
      <Button
        size="small"
        onclick={() => (expandedKeys = ['north', 'hill', 'south'])}
      >
        Open all
      </Button>
      <Button size="small" onclick={() => (expandedKeys = [])}>Close all</Button>
      <Button size="small" onclick={() => (checkedKeys = [])}>Uncheck all</Button>
    </div>
    <Tree
      aria-label="Parks, controlled"
      treeData={parks}
      checkable
      multiple
      bind:expandedKeys
      bind:selectedKeys
      bind:checkedKeys
    />
    <span class="output">expandedKeys: {JSON.stringify(expandedKeys)}</span>
    <span class="output">selectedKeys: {JSON.stringify(selectedKeys)}</span>
    <span class="output">checkedKeys: {JSON.stringify(checkedKeys)}</span>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
    max-width: 360px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    overflow-wrap: anywhere;
  }
</style>
