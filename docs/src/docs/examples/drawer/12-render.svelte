<script lang="ts">
  import type { Snippet } from 'svelte';
  import { Button, Drawer } from 'svelte-ant-design';

  let open = $state(false);
</script>

{#snippet frame(content: Snippet)}
  <div class="frame">{@render content()}</div>
{/snippet}

<!-- drawerRender gets the content of the panel (header, body, footer) as a snippet and may wrap it. -->
<div class="stack">
  <Button onclick={() => (open = true)}>Open Drawer</Button>
  <Drawer bind:open title="Custom drawer content" footer="Footer" drawerRender={frame}>
    <p>The whole content of the panel sits inside a framed box.</p>
  </Drawer>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .frame {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-height: 0;
    border-inline-start: 4px solid var(--ads-color-primary);
  }
</style>
