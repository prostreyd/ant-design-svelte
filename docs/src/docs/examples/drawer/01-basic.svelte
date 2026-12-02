<script lang="ts">
  import { Button, Drawer } from 'svelte-ant-design';

  let open = $state(false);
  let log = $state('');

  // Every opening starts with an empty log, so that the last way to close is the only thing it says.
  function show() {
    log = '';
    open = true;
  }
</script>

<!-- bind:open: the close button, the mask and Escape close it by themselves; onclose hears each of them first. -->
<div class="stack">
  <Button type="primary" onclick={show}>Open Drawer</Button>
  <Drawer
    bind:open
    title="Basic Drawer"
    onclose={() => (log = 'asked to close')}
    onafteropenchange={(opened) => {
      if (!opened) log = `${log}, then gone`;
    }}
  >
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </Drawer>
  <output class="caption">{log}</output>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
