<script lang="ts">
  import { Button, Drawer } from 'svelte-ant-design';

  let open = $state(false);
  let clicks = $state(0);
</script>

<!-- container={false} leaves the Drawer where it is written: it covers its nearest positioned parent only and is a panel of that region, not a modal. The rest of the page works. -->
<div class="stack">
  <div class="field">
    <span class="caption">container={'{false}'}</span>
    <div class="region">
      <Button type="primary" onclick={() => (open = true)}>Open in this region</Button>
      <p>Render in current DOM</p>
      <Drawer bind:open container={false} title="Basic Drawer" size={240}>
        <p>Its layer covers the region only.</p>
      </Drawer>
    </div>
  </div>
  <div class="field">
    <span class="caption">a control of the page, outside the region</span>
    <Button onclick={() => clicks++}>Count a click</Button>
    <output class="caption">clicks while the panel is open: {clicks}</output>
  </div>
</div>

<style>
  .stack {
    display: grid;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .region {
    position: relative;
    box-sizing: border-box;
    justify-self: stretch;
    min-height: 260px;
    padding: 16px;
    border: 1px dashed var(--ads-color-border);
    border-radius: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
