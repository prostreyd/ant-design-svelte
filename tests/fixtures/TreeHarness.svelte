<script lang="ts">
  /** A tree whose state is bound, as an application does it: the test reads and changes it from outside. */
  import { untrack } from 'svelte';
  import DirectoryTree from '../../src/lib/Tree/DirectoryTree.svelte';
  import Tree from '../../src/lib/Tree/Tree.svelte';
  import type { DirectoryTreeProps, TreeCheckedKeys, TreeKey } from '../../src/lib/Tree/types';

  type Props = DirectoryTreeProps & {
    directory?: boolean;
    /** The application refuses every change of the open keys. */
    refuse?: boolean;
  };

  let props: Props = $props();

  const initial = untrack(() => props);
  let expandedKeys = $state<TreeKey[] | undefined>(initial.expandedKeys);
  let selectedKeys = $state<TreeKey[]>(initial.selectedKeys ?? []);
  let checkedKeys = $state<TreeKey[] | TreeCheckedKeys>(initial.checkedKeys ?? []);
  let loadedKeys = $state<TreeKey[]>(initial.loadedKeys ?? []);
  let treeData = $state.raw(initial.treeData);

  let tree: Tree | DirectoryTree | undefined = $state();

  export const values = () => $state.snapshot({ expandedKeys, selectedKeys, checkedKeys, loadedKeys });
  export const instance = () => tree!;

  /** The application changes its state. */
  export function set(patch: Partial<Props>): void {
    if ('expandedKeys' in patch) expandedKeys = patch.expandedKeys;
    if ('selectedKeys' in patch) selectedKeys = patch.selectedKeys!;
    if ('checkedKeys' in patch) checkedKeys = patch.checkedKeys!;
    if ('loadedKeys' in patch) loadedKeys = patch.loadedKeys!;
    if ('treeData' in patch) treeData = patch.treeData;
  }

  /** The application changes the list it bound in place. */
  export function open(key: TreeKey): void {
    expandedKeys!.push(key);
  }

  const OWN = ['directory', 'refuse', 'treeData', 'expandedKeys', 'selectedKeys', 'checkedKeys', 'loadedKeys'];
  const others = $derived(Object.fromEntries(Object.entries(props).filter(([name]) => !OWN.includes(name))));
</script>

{#if props.directory}
  <DirectoryTree bind:this={tree} {...others} {treeData} bind:expandedKeys bind:selectedKeys bind:checkedKeys bind:loadedKeys />
{:else if props.refuse}
  <Tree bind:this={tree} {...others} {treeData} bind:expandedKeys={() => expandedKeys, () => {}} />
{:else}
  <Tree bind:this={tree} {...others} {treeData} bind:expandedKeys bind:selectedKeys bind:checkedKeys bind:loadedKeys />
{/if}
