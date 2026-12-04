<script lang="ts">
  import { Button, Empty } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">classNames: a class for each part (the CSS is in this example)</span>
    <Empty image="simple" classNames={{ root: 'demo-dashed', description: 'demo-strong' }}>
      <Button>Create</Button>
    </Empty>
  </div>

  <div class="field">
    <span class="caption">styles: inline styles, custom properties included</span>
    <Empty
      styles={{
        root: { '--ads-empty-image-line': '#91caff', '--ads-empty-image-strong': '#4096ff' },
        image: { height: '60px' },
        description: { color: 'var(--ads-color-text)', 'font-style': 'italic' },
        footer: { 'margin-top': '8px' }
      }}
    >
      <Button>Create</Button>
    </Empty>
  </div>

  <div class="field">
    <span class="caption">class and style go to the root</span>
    <Empty image="simple" class="demo-root" style="margin-block: 0" />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    text-align: center;
  }

  :global(.demo-dashed) {
    padding: 16px 0;
    border: 1px dashed var(--ads-color-border);
    border-radius: 8px;
  }

  :global(.demo-strong) {
    font-weight: 700;
  }

  :global(.demo-root) {
    padding: 12px 0;
    border-radius: 8px;
    background: var(--ads-color-bg-container-disabled);
  }
</style>
