<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';
</script>

{#snippet content()}
  <p class="line">Content of the card.</p>
  <a href="#trigger">A link inside</a>
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">trigger="hover"</span>
    <Popover title="Title" {content} trigger="hover">
      <Button>Hover me</Button>
    </Popover>
  </div>

  <div class="field">
    <span class="caption">trigger="focus"</span>
    <Popover title="Title" {content} trigger="focus">
      <Button>Focus me</Button>
    </Popover>
  </div>

  <!-- A click moves focus into the card; Escape closes it and gives focus back to the button. -->
  <div class="field">
    <span class="caption">trigger="click"</span>
    <Popover title="Title" {content} trigger="click">
      <Button>Click me</Button>
    </Popover>
  </div>

  <div class="field">
    <span class="caption">trigger="contextMenu"</span>
    <Popover title="Title" {content} trigger="contextMenu">
      <Button>Right-click me</Button>
    </Popover>
  </div>
</div>

<style>
  .line {
    margin: 0 0 4px;
  }

  .stack {
    display: grid;
    justify-items: start;
    gap: 12px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  .caption {
    font-size: 12px;
    color: var(--ads-color-text-secondary);
  }
</style>
