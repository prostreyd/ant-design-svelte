<script lang="ts">
  // Dividers where an application writes them: a vertical one inside a paragraph, a titled one with a heading and a link.
  import Divider from '../../src/lib/Divider/Divider.svelte';

  let { scene = 'paragraph' }: { scene?: 'paragraph' | 'heading' } = $props();
</script>

{#if scene === 'paragraph'}
  <p>
    <a href="#edit">Edit</a>
    <Divider vertical />
    <a href="#delete">Delete</a>
  </p>
{:else}
  <Divider titlePlacement="start">
    <h3>Delivery <a href="#terms">terms</a></h3>
  </Divider>
{/if}
