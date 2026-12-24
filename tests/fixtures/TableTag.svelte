<script lang="ts">
  /** A `<table>` drawn by the app (`components.table`). */
  import type { Snippet } from 'svelte';

  let { children, ...rest }: { children?: Snippet; [name: string]: unknown } = $props();
</script>

<table {...rest}>{@render children?.()}</table>
