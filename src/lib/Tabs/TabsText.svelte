<script lang="ts">
  /** What a tab shows: a text, a number or a snippet. */
  import type { TabsContent } from './types.js';

  let { value }: { value: TabsContent | undefined | null | false } = $props();
</script>

{#if typeof value === 'function'}{@render value()}{:else if value || value === 0}{value}{/if}
