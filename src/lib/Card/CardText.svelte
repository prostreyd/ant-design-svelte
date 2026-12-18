<script lang="ts">
  /** What a part of a card shows: a text, a number or a snippet. */
  import type { CardContent } from './types.js';

  let { value }: { value: CardContent } = $props();
</script>

{#if typeof value === 'function'}{@render value()}{:else}{value}{/if}
