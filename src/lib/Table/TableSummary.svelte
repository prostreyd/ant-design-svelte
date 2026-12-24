<script lang="ts">
  /**
   * Rows of a summary (React `Table.Summary`): written in the table's `summary` snippet. `fixed` keeps them at the top or
   * the bottom of a body that scrolls (`scroll.y`): there the top ones stand before the records.
   */
  import type { Snippet } from 'svelte';
  import { getSummaryTable, setSummaryPart } from './context.js';

  let { fixed = undefined, children }: { fixed?: boolean | 'top' | 'bottom'; children?: Snippet } = $props();

  setSummaryPart({
    get fixed() {
      return fixed === true || fixed === 'bottom' ? 'bottom' : fixed === 'top' ? 'top' : undefined;
    }
  });

  const table = getSummaryTable();
  /** The table draws the rows under its header. */
  let raised = $state(false);
  // After the mount: a server draws the rows where they are written, and the page has to begin with the same.
  $effect(() => {
    if (fixed !== 'top' || !children || !table?.raises) return;
    const lower = table.raise(children);
    raised = true;
    return () => {
      raised = false;
      lower();
    };
  });
</script>

{#if !raised}{@render children?.()}{/if}
