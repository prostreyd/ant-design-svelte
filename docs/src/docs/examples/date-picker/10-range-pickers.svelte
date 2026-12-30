<script lang="ts">
  import { DateRangePicker, type DateRange } from 'svelte-ant-design';

  let shift = $state<DateRange | null>(null);
  let confirmed = $state('');

  const lastDays = (days: number) => (): [Date, Date] => {
    const end = new Date();
    return [new Date(end.getFullYear(), end.getMonth(), end.getDate() - days + 1), end];
  };
  const presets = [
    { label: 'Last 7 days', value: lastDays(7) },
    { label: 'Last 30 days', value: lastDays(30) }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">picker="month"</span>
    <DateRangePicker aria-label="Months of the report" picker="month" />
  </div>
  <div class="field">
    <span class="caption">showTime: each end waits for OK</span>
    <DateRangePicker
      aria-label="Shift"
      showTime
      format="D MMM HH:mm"
      bind:value={shift}
      onok={(value) => (confirmed = `${value[0]?.getHours()}:00 to ${value[1]?.getHours()}:00`)}
    />
    {#if confirmed}
      <span role="status">Hours confirmed: {confirmed}</span>
    {/if}
  </div>
  <div class="field">
    <span class="caption">presets</span>
    <DateRangePicker aria-label="Period" {presets} />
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
    width: min(380px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
