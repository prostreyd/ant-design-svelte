<script lang="ts">
  import { TimePicker, TimeRangePicker } from 'svelte-ant-design';

  const variants = ['outlined', 'filled', 'borderless', 'underlined'] as const;
</script>

<div class="stack">
  {#each variants as variant (variant)}
    <div class="field">
      <span class="caption">{variant}</span>
      <TimePicker aria-label="Time, {variant}" {variant} />
      <TimeRangePicker aria-label="Range, {variant}" {variant} />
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
