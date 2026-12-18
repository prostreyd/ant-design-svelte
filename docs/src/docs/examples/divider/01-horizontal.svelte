<script lang="ts">
  import { Divider } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">A line between two paragraphs</span>
    <div class="sample">
      <p>Preheat the oven to 200 °C and line a tray with baking paper.</p>
      <Divider />
      <p>Cut the vegetables into pieces of the same size, so they are ready at the same time.</p>
    </div>
  </div>
  <div class="field">
    <span class="caption">dashed</span>
    <div class="sample">
      <p>Roast for 25 minutes, turning them once halfway through.</p>
      <Divider dashed />
      <p>Season with salt and lemon juice just before serving.</p>
    </div>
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

  /* The frame shows that the space above and below belongs to the line. */
  .sample {
    padding: 4px 12px;
    border: 1px dashed var(--ads-color-border);
    border-radius: 6px;
  }

  p {
    margin: 0;
  }
</style>
