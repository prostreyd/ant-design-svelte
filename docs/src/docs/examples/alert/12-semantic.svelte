<script lang="ts">
  import { Alert } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">classNames and styles: title and icon</span>
    <Alert
      type="success"
      showIcon
      title="Level 5 reached"
      description="Two new exercises are open."
      classNames={{ title: 'loud' }}
      styles={{ icon: { color: 'var(--ads-color-primary)' } }}
    />
  </div>
  <div class="field">
    <span class="caption">class and style; a token changes the corners</span>
    <Alert class="wide-text" style="--ads-alert-radius: 0" title="Doors open at 19:00" />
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

  .stack :global(.loud) {
    font-weight: 600;
  }

  .stack :global(.wide-text) {
    letter-spacing: 0.04em;
  }
</style>
