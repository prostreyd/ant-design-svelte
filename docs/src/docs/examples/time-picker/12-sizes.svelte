<script lang="ts">
  import { TimePicker, TimeRangePicker } from 'svelte-ant-design';

  const sizes = ['large', 'medium', 'small'] as const;
</script>

<div class="stack">
  {#each sizes as size (size)}
    <div class="field">
      <span class="caption">{size}</span>
      <TimePicker aria-label="Time, {size}" {size} />
      <TimeRangePicker aria-label="Range, {size}" {size} />
    </div>
  {/each}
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
    width: min(320px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
