<script lang="ts">
  /** A row of the summary (React `Table.Summary.Row`). */
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { classList } from '../internal/semantic.js';

  let {
    children,
    class: customClass = undefined,
    ...rest
  }: Omit<HTMLAttributes<HTMLTableRowElement>, 'children'> & { children?: Snippet; class?: string } = $props();
</script>

<tr {...rest} class={classList('ads-table-summary-row', customClass)}>{@render children?.()}</tr>
