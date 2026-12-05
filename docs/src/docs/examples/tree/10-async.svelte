<script lang="ts">
  import { Tree, type TreeDataNode, type TreeNodeInfo } from 'svelte-ant-design';

  let treeData = $state.raw<TreeDataNode[]>([
    { key: '1', title: 'Open to load' },
    { key: '2', title: 'Open to load' },
    { key: '3', title: 'A leaf', isLeaf: true }
  ]);

  const withChildren = (nodes: readonly TreeDataNode[], key: string, children: TreeDataNode[]): TreeDataNode[] =>
    nodes.map((node) => {
      if (node.key === key) return { ...node, children };
      return node.children ? { ...node, children: withChildren(node.children, key, children) } : node;
    });

  /** Stands for a request to a server. */
  const loadData = (node: TreeNodeInfo) =>
    new Promise<void>((resolve) => {
      setTimeout(() => {
        const key = String(node.key);
        treeData = withChildren(treeData, key, [
          { key: `${key}-1`, title: 'Child' },
          { key: `${key}-2`, title: 'Child' }
        ]);
        resolve();
      }, 800);
    });
</script>

<div class="stack">
  <div class="field">
    <Tree aria-label="Loaded on demand" {treeData} {loadData} />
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
</style>
