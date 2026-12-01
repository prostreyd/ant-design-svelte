<script lang="ts">
  import { TimeRangePicker } from 'svelte-ant-design';

  const at = (hour: number, minute = 0) => new Date(2026, 0, 1, hour, minute);
  const presets = [
    { label: 'Morning', value: [at(9), at(13)] as [Date, Date] },
    { label: 'Evening', value: [at(14), at(18)] as [Date, Date] }
  ];
</script>

<div class="stack">
  <div class="field">
    <TimeRangePicker aria-label="Meeting hours" format="HH:mm" {presets} />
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
    width: min(320px, 100%);
  }
</style>
