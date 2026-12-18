<script lang="ts">
  import { Tree, type TreeCheckedKeys, type TreeKey } from 'svelte-ant-design';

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

  let together = $state<TreeKey[]>(['tower']);
  let strict = $state<TreeKey[] | TreeCheckedKeys>({ checked: ['hill'], halfChecked: [] });
</script>

<div class="stack">
  <div class="field">
    <span class="caption">parents and children go together</span>
    <Tree
      aria-label="Checks that go together"
      treeData={parks}
      checkable
      defaultExpandAll
      bind:checkedKeys={together}
    />
    <span class="output">{JSON.stringify(together)}</span>
  </div>

  <div class="field">
    <span class="caption">checkStrictly: each node on its own</span>
    <Tree
      aria-label="Strict checks"
      treeData={parks}
      checkable
      checkStrictly
      defaultExpandAll
      bind:checkedKeys={strict}
    />
    <span class="output">{JSON.stringify(strict)}</span>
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
