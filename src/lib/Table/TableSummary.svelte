<script lang="ts">
  /**
   * Rows of a summary (React `Table.Summary`): written in the table's `summary` snippet. `fixed` keeps them at the top or
   * the bottom of a body that scrolls (`scroll.y`).
   */
  import type { Snippet } from 'svelte';
  import { setSummaryPart } from './context.js';

  let { fixed = undefined, children }: { fixed?: boolean | 'top' | 'bottom'; children?: Snippet } = $props();

  setSummaryPart({
    get fixed() {
      return fixed === true || fixed === 'bottom' ? 'bottom' : fixed === 'top' ? 'top' : undefined;
    }
  });
</script>

{@render children?.()}
