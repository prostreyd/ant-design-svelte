<script lang="ts">
  /** The lab of the Tree (specs/tree.md), at `/#tree`. */
  import { DirectoryTree, Tree, TreeNode, type TreeDataNode, type TreeDropInfo, type TreeKey } from '$lib';

  type Node = { key: string; title: string; children?: Node[]; disabled?: boolean; disableCheckbox?: boolean; selectable?: boolean };

  const food: Node[] = [
    {
      key: 'fruit',
      title: 'fruit',
      children: [
        { key: 'apple', title: 'apple' },
        { key: 'banana', title: 'banana', disabled: true },
        { key: 'citrus', title: 'citrus', children: [{ key: 'lemon', title: 'lemon' }, { key: 'orange', title: 'orange' }] }
      ]
    },
    { key: 'grain', title: 'grain' },
    { key: 'herb', title: 'herb' }
  ];

  const groups = Array.from({ length: 100 }, (_, group) => ({
    key: `g${group}`,
    title: `group ${group}`,
    children: Array.from({ length: 20 }, (_, item) => ({ key: `g${group}-${item}`, title: `item ${group}.${item}` }))
  }));

  let virtual: Tree | undefined = $state();

  const copy = (list: Node[]): Node[] => list.map((node) => ({ ...node, children: node.children && copy(node.children) }));
  let movable = $state.raw(copy(food));
  let dropped = $state('');

  /** What an application does with a drop: take the node out and put it where it was dropped. */
  function drop({ node, dragNode, dropPosition, dropToGap }: TreeDropInfo): void {
    const next = copy(movable);
    const find = (list: Node[], key: TreeKey): { list: Node[]; index: number } | undefined => {
      for (const [index, item] of list.entries()) {
        if (item.key === key) return { list, index };
        const inner = item.children && find(item.children, key);
        if (inner) return inner;
      }
    };
    const from = find(next, dragNode.key)!;
    const [moved] = from.list.splice(from.index, 1);
    const to = find(next, node.key)!;
    const relative = dropPosition - Number(node.pos.split('-').pop());
    if (!dropToGap) (to.list[to.index].children ??= []).unshift(moved);
    else to.list.splice(relative < 0 ? to.index : to.index + 1, 0, moved);
    movable = next;
    dropped = `${dragNode.key} ${dropToGap ? (relative < 0 ? 'before' : 'after') : 'into'} ${node.key}`;
  }

  let lazy = $state.raw<TreeDataNode[]>([{ key: 'box', title: 'open me' }]);
  // The test ends the load itself (`window.__treeLab.finishLoad()`): a timer could end it before the spinner was looked for.
  const load = () =>
    new Promise<void>((resolve) => {
      (window as unknown as { __treeLab: { finishLoad(): void } }).__treeLab = {
        finishLoad: () => {
          lazy = [{ key: 'box', title: 'open me', children: [{ key: 'inside', title: 'inside', isLeaf: true }] }];
          resolve();
        }
      };
    });

  let selected = $state<TreeKey[]>([]);
  let checked = $state<TreeKey[]>(['lemon']);
</script>

<button data-testid="before">before</button>

<div class="box" data-testid="main">
  <Tree aria-label="Food" treeData={food} checkable defaultExpandAll bind:selectedKeys={selected} bind:checkedKeys={checked} />
</div>
<output data-testid="selected">{selected.join()}</output>
<output data-testid="checked">{checked.join()}</output>

<div class="box" data-testid="motion">
  <Tree aria-label="Motion" treeData={food} />
</div>

<div class="box" data-testid="lines">
  <Tree aria-label="Lines" treeData={food} showLine defaultExpandAll />
</div>

<div class="box" data-testid="files">
  <DirectoryTree aria-label="Files" treeData={food} multiple defaultExpandAll />
</div>

<div class="box" data-testid="virtual">
  <Tree bind:this={virtual} aria-label="Groups" treeData={groups} defaultExpandAll height={240} />
</div>
<button data-testid="scroll" onclick={() => virtual!.scrollTo({ key: 'g50-3', align: 'top' })}>to group 50</button>

<div class="box" data-testid="drag">
  <Tree aria-label="Movable" treeData={movable} draggable blockNode defaultExpandAll ondrop={drop} />
</div>
<output data-testid="dropped">{dropped}</output>

<div class="box" data-testid="rtl" dir="rtl">
  <Tree aria-label="Right to left" treeData={food} defaultExpandParent expandedKeys={['fruit']} />
</div>

<div class="box narrow" data-testid="long">
  <Tree
    aria-label="Long titles"
    checkable
    defaultExpandAll
    treeData={[{ key: 'a', title: 'a title that is much too long for the narrow box it stands in', children: [{ key: 'b', title: 'short' }] }]}
  />
</div>

<div class="box" data-testid="lazy">
  <Tree aria-label="Lazy" treeData={lazy} loadData={load} />
</div>

<div class="box" data-testid="markup">
  <Tree aria-label="Markup" defaultExpandAll>
    <TreeNode key="parent" title="written parent">
      <TreeNode key="child" title="written child" />
    </TreeNode>
  </Tree>
</div>

<button data-testid="after">after</button>
<div style="height: 900px"></div>

{#snippet longIcon()}A very long text in the place of an icon, longer than the tree{/snippet}
<div style="width: 240px" data-testid="long-icon">
  <Tree aria-label="long icon" treeData={[{ key: 'a', title: 'Alpha' }, { key: 'b', title: 'Beta' }]} showIcon icon={longIcon} />
</div>

<style>
  .box {
    width: 280px;
    margin: 8px;
  }

  .narrow {
    width: 200px;
  }
</style>
