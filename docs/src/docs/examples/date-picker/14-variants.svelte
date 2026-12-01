<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';

  const variants = ['outlined', 'filled', 'borderless', 'underlined'] as const;
</script>

<div class="stack">
  {#each variants as variant (variant)}
    <div class="field">
      <span class="caption">variant="{variant}"</span>
      <DatePicker aria-label="{variant} date" {variant} />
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
    width: min(260px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
