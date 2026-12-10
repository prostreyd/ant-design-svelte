<script lang="ts" generics="T">
  /**
   * A column written as markup (specs/table.md, React `Table.Column`, Vue `a-table-column`): it draws nothing where it
   * stands; the table reads its props in the order of the markup. Ignored when the table has `columns`.
   */
  import { onDestroy } from 'svelte';
  import { isProduction } from '../internal/env.js';
  import { getColumnRegistry, getParentColumn, type ColumnEntry } from './context.js';
  import type { TableColumnType } from './types.js';

  let props: TableColumnType<T> = $props();

  let node: HTMLElement | undefined = $state();
  const registry = getColumnRegistry();

  if (!registry) {
    if (!isProduction()) throw new Error('TableColumn must be written inside a Table.');
  } else {
    const entry: ColumnEntry = {
      node: () => node ?? null,
      parent: getParentColumn(),
      group: false,
      props: () => ({ ...props })
    };
    // While the component is created, so that a server render has the columns too.
    onDestroy(registry.register(entry));
  }
</script>

<span hidden bind:this={node}></span>
