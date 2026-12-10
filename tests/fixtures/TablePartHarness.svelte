<script lang="ts">
  /** A part drawn by the app (`components`): it spreads the attributes the table gives and renders the content. */
  import type { Snippet } from 'svelte';

  let { children, tag = 'tr', ...rest }: { children?: Snippet; tag?: string; [name: string]: unknown } = $props();
</script>

<svelte:element this={tag} {...rest} data-custom="yes">{@render children?.()}</svelte:element>
