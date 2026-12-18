<script lang="ts">
  import { Button, Drawer } from 'svelte-ant-design';

  let withButtons = $state(false);
  let withText = $state(false);
  let log = $state('');
</script>

{#snippet actions()}
  <div class="actions">
    <Button
      onclick={() => {
        log = 'cancelled';
        withButtons = false;
      }}>Cancel</Button
    >
    <Button
      type="primary"
      onclick={() => {
        log = 'saved';
        withButtons = false;
      }}
    >Save</Button
    >
  </div>
{/snippet}

<!-- footer: a text, a number or a snippet. It stays at the bottom of the panel while the body scrolls. Without it there is no footer. -->
<div class="stack">
  <div class="field">
    <span class="caption">footer as a snippet</span>
    <Button onclick={() => (withButtons = true)}>Footer with buttons</Button>
  </div>
  <div class="field">
    <span class="caption">footer as a text</span>
    <Button onclick={() => (withText = true)}>Footer with a text</Button>
  </div>
  <Drawer bind:open={withButtons} title="Footer with buttons" footer={actions}>
    <p>Some contents...</p>
  </Drawer>
  <Drawer bind:open={withText} title="Footer with a text" footer="Footer text">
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

  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
