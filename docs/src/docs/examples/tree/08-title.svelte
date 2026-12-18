<script lang="ts">
  import { Tree, type TreeNodeInfo } from 'svelte-ant-design';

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
</script>

{#snippet withCount(node: TreeNodeInfo)}
  {node.title}
  {#if !node.isLeaf}
    <span class="count">{node.data.children?.length ?? 0} inside</span>
  {/if}
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">titleRender: a title of your own, told about its node</span>
    <Tree
      aria-label="Custom titles"
      treeData={parks}
      expandedKeys={['north']}
      titleRender={withCount}
    />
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

  .count {
    margin-inline-start: 8px;
    padding: 0 6px;
    border: 1px solid var(--ads-color-border);
    border-radius: 4px;
    font-size: 12px;
  }
</style>
