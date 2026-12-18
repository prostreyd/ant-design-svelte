<script lang="ts">
  import { Divider } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">classNames and styles: rail and content</span>
    <Divider
      classNames={{ content: 'chapter' }}
      styles={{ rail: { 'border-color': 'var(--ads-color-primary)' } }}
    >
      Chapter 2
    </Divider>
  </div>
  <div class="field">
    <span class="caption">class and style; the token puts the title at the very start</span>
    <Divider
      class="compact"
      style="--ads-divider-orientation-margin: 0"
      titlePlacement="start"
    >
      Notes
    </Divider>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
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
  }

  .stack :global(.chapter) {
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .stack :global(.compact) {
    margin-block: 8px;
  }
</style>
