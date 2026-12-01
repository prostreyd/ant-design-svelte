<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">classNames and styles</span>
    <DatePicker
      aria-label="Styled date"
      class="rounded"
      style="max-width: 240px"
      classNames={{ popup: 'soft', input: 'strong' }}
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
    width: min(280px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  :global(.rounded .strong) {
    font-weight: 600;
  }

  :global(.soft .ads-picker-header) {
    background: rgba(22, 119, 255, 0.08);
  }
</style>
