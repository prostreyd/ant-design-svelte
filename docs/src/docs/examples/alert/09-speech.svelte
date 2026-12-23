<script lang="ts">
  import { Alert } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">labels: the hidden word before the text</span>
    <Alert
      type="error"
      title="The photo is larger than 10 MB"
      labels={{ error: 'Upload failed' }}
    />
  </div>
  <div class="field">
    <span class="caption">role="note": a remark that is part of the page and is never announced</span>
    <Alert role="note" title="Prices include tax" />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
  }

  .field > :global(.ads-alert) {
    justify-self: stretch;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
