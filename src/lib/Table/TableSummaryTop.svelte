<script lang="ts">
  /** The rows of a `TableSummary fixed="top"`, drawn by the table under its header. Internal: not exported. */
  import type { Snippet } from 'svelte';
  import { setSummaryPart } from './context.js';

  let { content }: { content: Snippet } = $props();

  setSummaryPart({ fixed: 'top' });
</script>

{@render content()}
