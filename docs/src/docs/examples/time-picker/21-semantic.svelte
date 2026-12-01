<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">classNames and styles</span>
    <TimePicker
      aria-label="Styled time"
      class="rounded"
      style="max-width: 240px"
      classNames={{ popup: 'soft', input: 'strong', cell: 'digit' }}
      styles={{ root: { 'border-radius': '16px' }, suffix: { color: 'var(--ads-color-primary)' } }}
    />
  </div>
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
    gap: 6px;
    width: min(240px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  :global(.rounded .strong) {
    font-weight: 600;
  }

  :global(.soft .digit) {
    font-variant-numeric: tabular-nums;
    font-weight: 500;
  }
</style>
