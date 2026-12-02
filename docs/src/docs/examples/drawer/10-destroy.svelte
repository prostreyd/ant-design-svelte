<script lang="ts">
  import { onMount } from 'svelte';
  import { Button, Drawer } from 'svelte-ant-design';

  let kept = $state(false);
  let destroyed = $state(false);
  let forced = $state(false);
  let present = $state('');

  // forceRender: the content is in the page, hidden, before the first opening.
  onMount(() => {
    present = document.querySelector('[data-forced-content]') ? 'yes' : 'no';
  });
</script>

<!-- destroyOnHidden removes the content on every close (what was typed is gone); forceRender puts it in the page before the first opening. -->
<div class="stack">
  <div class="field">
    <span class="caption">default: the content stays after a close</span>
    <Button onclick={() => (kept = true)}>Keep the content</Button>
  </div>
  <div class="field">
    <span class="caption">destroyOnHidden</span>
    <Button onclick={() => (destroyed = true)}>Remove the content</Button>
  </div>
  <div class="field">
    <span class="caption">forceRender</span>
    <Button onclick={() => (forced = true)}>Pre-rendered</Button>
    <output class="caption">its content is in the page before the first opening: {present}</output>
  </div>
  <Drawer bind:open={kept} title="Keeps its content">
    <input aria-label="Note" placeholder="Type, close, open again" />
  </Drawer>
  <Drawer bind:open={destroyed} destroyOnHidden title="Removes its content">
    <input aria-label="Note" placeholder="Type, close, open again" />
  </Drawer>
  <Drawer bind:open={forced} forceRender title="Pre-rendered">
    <p data-forced-content>This paragraph was in the page from the start.</p>
  </Drawer>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
