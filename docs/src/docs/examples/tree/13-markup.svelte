<script lang="ts">
  import { Tree, TreeNode } from 'svelte-ant-design';

  const drinks = ['Tea', 'Coffee'];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">TreeNode: the nodes written as markup</span>
    <Tree aria-label="Menu of a cafe" defaultExpandAll>
      <TreeNode key="drinks" title="Drinks">
        {#each drinks as drink (drink)}
          <TreeNode key={drink} title={drink} />
        {/each}
      </TreeNode>
      <TreeNode key="food" title="Food">
        <TreeNode key="soup" title="Soup" />
        <TreeNode key="cake" title="Cake (sold out)" disabled />
      </TreeNode>
    </Tree>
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
</style>
