<script lang="ts">
  import { DatePicker, type PickerType } from 'svelte-ant-design';

  const pickers: PickerType[] = ['week', 'month', 'quarter', 'year'];
</script>

<div class="stack">
  {#each pickers as picker (picker)}
    <div class="field">
      <span class="caption">picker="{picker}"</span>
      <DatePicker aria-label="Choose a {picker}" {picker} />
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
