<script lang="ts">
  import { TimeRangePicker, type DateRange } from 'svelte-ant-design';

  let shift = $state<DateRange | null>(null);
  let last = $state('');
  const clock = (time: Date | null) => (time ? time.toTimeString().slice(0, 5) : 'empty');
</script>

<div class="stack">
  <div class="field">
    <TimeRangePicker
      aria-label="Shift"
      format="HH:mm"
      bind:value={shift}
      oncalendarchange={(_, text, { range }) => (last = `${range}: ${text[range === 'start' ? 0 : 1]}`)}
    />
    <span role="status">{shift ? `${clock(shift[0])} – ${clock(shift[1])}` : 'No shift chosen'}</span>
    {#if last}
      <span role="status">Last end chosen, {last}</span>
    {/if}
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
