<script lang="ts">
  import { DateRangePicker } from 'svelte-ant-design';

  const booked: [Date, Date] = [new Date(2026, 0, 12), new Date(2026, 0, 16)];
  const dayLength = 24 * 60 * 60 * 1000;
  // Seven days at most, counting both ends: once one end is chosen, the other is six days from it or nearer. The days are
  // rounded, because a day on which the clocks change is not 24 hours long.
  const withinWeek = (date: Date, { from }: { from?: Date }) =>
    from !== undefined && Math.round(Math.abs(date.getTime() - from.getTime()) / dayLength) > 6;

  let changed = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">allowEmpty: the end may stay empty</span>
    <DateRangePicker
      aria-label="Contract"
      allowEmpty={[false, true]}
      placeholder={['Signed', 'Ends (optional)']}
      inputLabels={['Date of signing', 'Date of the end']}
      onchange={(value, text) => (changed = text.map((part) => part || 'open').join(' – '))}
    />
    {#if changed}
      <span role="status">{changed}</span>
    {/if}
  </div>
  <div class="field">
    <span class="caption">{'disabled={[true, false]}'}: the start is fixed</span>
    <DateRangePicker aria-label="Extension" disabled={[true, false]} value={booked} />
  </div>
  <div class="field">
    <span class="caption">disabledDate with from: seven days at most</span>
    <DateRangePicker aria-label="Short trip" disabledDate={withinWeek} />
  </div>
  <div class="field">
    <span class="caption">order=false, separator, id</span>
    <DateRangePicker
      aria-label="Night shift"
      order={false}
      separator="to"
      id={{ start: 'shift-from', end: 'shift-to' }}
    />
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

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
