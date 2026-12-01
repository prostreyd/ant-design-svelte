<script lang="ts">
  import { DatePicker, DateRangePicker } from 'svelte-ant-design';

  const sizes = ['large', 'medium', 'small'] as const;
</script>

<div class="stack">
  {#each sizes as size (size)}
    <div class="field">
      <span class="caption">size="{size}"</span>
      <DatePicker aria-label="{size} date" {size} />
      <DateRangePicker aria-label="{size} range" {size} />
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
    width: min(340px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
