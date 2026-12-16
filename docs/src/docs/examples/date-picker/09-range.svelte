<script lang="ts">
  import { DateRangePicker, type DateRange } from 'svelte-ant-design';

  let stay = $state<DateRange | null>(null);
  let last = $state('');
  const day = (date: Date | null) => (date ? date.toDateString() : 'empty');
</script>

<div class="stack">
  <div class="field">
    <DateRangePicker
      aria-label="Stay"
      bind:value={stay}
      oncalendarchange={(value, text, { range }) => (last = `${range}: ${text[range === 'start' ? 0 : 1]}`)}
    />
    <span role="status">{stay ? `${day(stay[0])} – ${day(stay[1])}` : 'No stay chosen'}</span>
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
    width: min(360px, 100%);
  }
</style>
