<script lang="ts">
  import { Button, Drawer } from 'svelte-ant-design';

  let open = $state(false);
</script>

<!-- class and style go on the panel, rootClassName and rootStyle on the layer; classNames and styles reach each part (root, mask, wrapper, section, header, title, close, extra, body, footer, dragger). zIndex sets the level of the layer. -->
<div class="stack">
  <Button onclick={() => (open = true)}>Open a styled Drawer</Button>
  <Drawer
    bind:open
    title="Custom semantic styling"
    footer="Footer"
    class="styled-panel"
    style="border-radius: 12px 0 0 12px"
    rootClassName="styled-root"
    rootStyle="--demo-accent: #722ed1"
    zIndex={1010}
    classNames={{ title: 'styled-title', body: 'styled-body' }}
    styles={{
      header: { background: 'var(--demo-accent)' },
      mask: { 'background-color': 'rgba(114, 46, 209, 0.25)' },
      footer: { 'text-align': 'center' }
    }}
  >
    <p>A class on the panel, a style on the layer, a class and a style on three parts.</p>
  </Drawer>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  :global(.styled-title) {
    color: #ffffff;
  }

  :global(.styled-body) {
    font-style: italic;
  }
</style>
