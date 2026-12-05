<script lang="ts">
  /** A tree whose nodes are written as markup, with a block that reorders and one that comes and goes. */
  import { untrack } from 'svelte';
  import DirectoryTree from '../../src/lib/Tree/DirectoryTree.svelte';
  import Tree from '../../src/lib/Tree/Tree.svelte';
  import TreeNode from '../../src/lib/Tree/TreeNode.svelte';
  import type { TreeDataNode, TreeNodeInfo, TreeProps } from '../../src/lib/Tree/types';

  let {
    directory = false,
    treeData = undefined,
    order = ['b', 'c'],
    extra = false,
    ...rest
  }: TreeProps & { directory?: boolean; treeData?: TreeDataNode[]; order?: string[]; extra?: boolean } = $props();

  let names = $state.raw(untrack(() => order));
  let more = $state(untrack(() => extra));
  let renamed = $state('Alpha');

  export function change(patch: { order?: string[]; extra?: boolean; renamed?: string }): void {
    if (patch.order) names = patch.order;
    if (patch.extra !== undefined) more = patch.extra;
    if (patch.renamed) renamed = patch.renamed;
  }

  const Kind = $derived(directory ? DirectoryTree : Tree);
</script>

{#snippet strong(node: TreeNodeInfo)}
  <strong>{node.key} title</strong>
{/snippet}

<Kind aria-label="Markup" defaultExpandAll {treeData} {...rest}>
  <TreeNode key="a" title={renamed} class="from-markup" style="color: red">
    {#each names as name (name)}
      <TreeNode key={name} title={name} />
    {/each}
    {#if more}
      <TreeNode key="m" title="middle" />
    {/if}
    <TreeNode key="z" title={strong} />
  </TreeNode>
  <TreeNode key="d" />
</Kind>
