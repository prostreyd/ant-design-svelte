<script lang="ts" generics="T">
  /**
   * A group of columns written as markup (React `Table.ColumnGroup`): its title spans the columns written inside it.
   */
  import { onDestroy, type Snippet } from 'svelte';
  import { isProduction } from '../internal/env.js';
  import { getColumnRegistry, getParentColumn, setParentColumn, type ColumnEntry } from './context.js';
  import type { TableColumnGroupType } from './types.js';

  let { children, ...props }: Omit<TableColumnGroupType<T>, 'children'> & { children?: Snippet } = $props();

  let node: HTMLElement | undefined = $state();
  const registry = getColumnRegistry();

  if (!registry) {
    if (!isProduction()) throw new Error('TableColumnGroup must be written inside a Table.');
  } else {
    const entry: ColumnEntry = {
      node: () => node ?? null,
      parent: getParentColumn(),
      group: true,
      props: () => ({ ...props })
    };
    setParentColumn(entry);
    onDestroy(registry.register(entry));
  }
</script>

<span hidden bind:this={node}>{@render children?.()}</span>
