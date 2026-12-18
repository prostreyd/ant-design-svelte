<script lang="ts">
  import { Tree, type TreeDropInfo, type TreeKey } from 'svelte-ant-design';

  type Node = { key: string; title: string; children?: Node[] };

  const copy = (nodes: Node[]): Node[] => nodes.map((node) => ({ ...node, children: node.children && copy(node.children) }));

  let treeData = $state.raw<Node[]>([
    { key: 'mon', title: 'Monday', children: [{ key: 'mail', title: 'Mail' }, { key: 'call', title: 'Calls' }] },
    { key: 'tue', title: 'Tuesday', children: [{ key: 'review', title: 'Review' }] },
    { key: 'later', title: 'Later' }
  ]);
  let said = $state('');

  /** The list that holds a node, and its place there. */
  function find(nodes: Node[], key: TreeKey): [Node[], number] | undefined {
    for (const [index, node] of nodes.entries()) {
      if (node.key === key) return [nodes, index];
      const inside = node.children && find(node.children, key);
      if (inside) return inside;
    }
  }

  /** The tree moves nothing itself: the application changes its data. */
  function drop({ node, dragNode, dropPosition, dropToGap }: TreeDropInfo) {
    const next = copy(treeData);
    const [from, at] = find(next, dragNode.key)!;
    const [moved] = from.splice(at, 1);
    const [list, index] = find(next, node.key)!;
    if (!dropToGap) (list[index].children ??= []).unshift(moved);
    else {
      const before = dropPosition < Number(node.pos.split('-').pop());
      list.splice(before ? index : index + 1, 0, moved);
    }
    treeData = next;
    said = `${dragNode.title} moved`;
  }
</script>

<div class="stack">
  <div class="field">
    <span class="caption">drag with the mouse, or focus a node and press Alt with an arrow</span>
    <Tree
      aria-label="A week of tasks"
      {treeData}
      draggable
      blockNode
      defaultExpandAll
      ondrop={drop}
    />
    <span class="output" role="status">{said}</span>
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
