<script lang="ts">
  /** A row of the app that drops the attributes the table gives (`components.body.row`). */
  import type { Snippet } from 'svelte';

  let { children }: { children?: Snippet } = $props();
</script>

<tr>{@render children?.()}</tr>
