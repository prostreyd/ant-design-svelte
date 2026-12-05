<script lang="ts">
  /** A tree that looks and behaves like the folders of a file manager (specs/tree.md, D1 to D4). */
  import FileOutlined from '../Icon/icons/FileOutlined.svelte';
  import FolderOpenOutlined from '../Icon/icons/FolderOpenOutlined.svelte';
  import FolderOutlined from '../Icon/icons/FolderOutlined.svelte';
  import Tree from './Tree.svelte';
  import type { DirectoryTreeProps, TreeNodeInfo, TreeScrollOptions } from './types.js';

  let {
    expandAction = 'click',
    expandedKeys = $bindable(),
    selectedKeys = $bindable([]),
    checkedKeys = $bindable([]),
    loadedKeys = $bindable([]),
    showIcon = true,
    blockNode = true,
    icon = undefined,
    ...rest
  }: DirectoryTreeProps = $props();

  let tree: Tree | undefined = $state();

  export function scrollTo(options: TreeScrollOptions): void {
    tree!.scrollTo(options);
  }

  export function getPath(key: TreeScrollOptions['key']): TreeNodeInfo[] {
    return tree!.getPath(key);
  }

  export function focus(options?: FocusOptions): void {
    tree!.focus(options);
  }

  export function blur(): void {
    tree!.blur();
  }
</script>

{#snippet folderOrFile(node: TreeNodeInfo)}
  {#if node.isLeaf}
    <FileOutlined label="" />
  {:else if node.expanded}
    <FolderOpenOutlined label="" />
  {:else}
    <FolderOutlined label="" />
  {/if}
{/snippet}

<Tree
  {...rest}
  bind:this={tree}
  bind:expandedKeys
  bind:selectedKeys
  bind:checkedKeys
  bind:loadedKeys
  {showIcon}
  {blockNode}
  icon={icon ?? folderOrFile}
  directory={{ expandAction }}
/>
