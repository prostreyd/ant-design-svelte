<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">every 2 hours, 15 minutes and 30 seconds</span>
    <TimePicker aria-label="In steps" hourStep={2} minuteStep={15} secondStep={30} />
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
</style>
