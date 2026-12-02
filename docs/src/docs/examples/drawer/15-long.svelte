<script lang="ts">
  import { Button, Drawer } from 'svelte-ant-design';

  let open = $state(false);
  const lines = Array.from({ length: 40 }, (_, index) => index + 1);
</script>

<!-- A long body scrolls on its own: the header and the footer stay in place, and the page behind does not scroll. -->
<div class="stack">
  <Button onclick={() => (open = true)}>Open a long Drawer</Button>
  <Drawer bind:open title="A long body" footer="The footer stays at the bottom">
    {#each lines as line (line)}
      <p>Line {line}</p>
    {/each}
  </Drawer>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }
</style>
