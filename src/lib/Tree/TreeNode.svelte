<script lang="ts">
  import { onDestroy } from 'svelte';
  import { isProduction } from '../internal/env.js';
  import { getParentNode, getTreeRegistry, setParentNode, type TreeNodeEntry } from './context.js';
  import type { TreeNodeProps } from './types.js';

  let {
    key,
    title = undefined,
    children = undefined,
    disabled = undefined,
    disableCheckbox = undefined,
    checkable = undefined,
    selectable = undefined,
    isLeaf = undefined,
    icon = undefined,
    switcherIcon = undefined,
    class: customClass = undefined,
    style = undefined
  }: TreeNodeProps = $props();

  let node: HTMLElement | undefined = $state();
  const registry = getTreeRegistry();

  if (!registry) {
    if (!isProduction()) throw new Error('TreeNode must be written inside a Tree.');
  } else {
    const entry: TreeNodeEntry = {
      node: () => node ?? null,
      parent: getParentNode(),
      props: () => ({
        key,
        title,
        disabled,
        disableCheckbox,
        checkable,
        selectable,
        isLeaf,
        icon,
        switcherIcon,
        class: customClass,
        style
      })
    };
    setParentNode(entry);
    // Registered while the component is created (not in an effect), so a server render has the nodes too.
    onDestroy(registry.register(entry));
  }
</script>

<!--
  A node draws nothing where it is written: the tree draws it in its list. This empty element marks the place in the markup,
  so that the tree can put the nodes in the order they were written; the nodes inside it are written inside the element.
-->
<span hidden bind:this={node}>{@render children?.()}</span>
