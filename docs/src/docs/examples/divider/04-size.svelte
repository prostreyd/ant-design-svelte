<script lang="ts">
  import { Divider } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">size="small": 8 px above and below</span>
    <div class="sample">
      <p>Monday: team meeting at 10:00.</p>
      <Divider size="small" />
      <p>Tuesday: release of version 2.4.</p>
    </div>
  </div>
  <div class="field">
    <span class="caption">size="medium": 16 px</span>
    <div class="sample">
      <p>Monday: team meeting at 10:00.</p>
      <Divider size="medium" />
      <p>Tuesday: release of version 2.4.</p>
    </div>
  </div>
  <div class="field">
    <span class="caption">size="large": 24 px, as a line without a size</span>
    <div class="sample">
      <p>Monday: team meeting at 10:00.</p>
      <Divider size="large" />
      <p>Tuesday: release of version 2.4.</p>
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
