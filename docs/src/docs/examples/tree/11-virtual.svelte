<script lang="ts">
  import { Button, Tree } from 'svelte-ant-design';

  const treeData = Array.from({ length: 200 }, (_, group) => ({
    key: `g${group}`,
    title: `Group ${group}`,
    children: Array.from({ length: 50 }, (_, item) => ({ key: `g${group}-${item}`, title: `Item ${group}.${item}` }))
  }));

  let tree: Tree | undefined = $state();
</script>

<div class="stack">
  <div class="field">
    <span class="caption">10 200 nodes; only the rows in view are in the page</span>
    <div class="row">
      <Button
        size="small"
        onclick={() => tree!.scrollTo({ key: 'g100-25', align: 'top' })}
      >
        Scroll to item 100.25
      </Button>
      <Button
        size="small"
        onclick={() => tree!.scrollTo({ key: 'g0', align: 'top' })}
      >
        To the top
      </Button>
    </div>
    <Tree bind:this={tree} aria-label="Many nodes" {treeData} height={240} defaultExpandAll />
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

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
