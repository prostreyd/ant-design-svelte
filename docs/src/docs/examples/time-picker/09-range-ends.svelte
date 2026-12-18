<script lang="ts">
  import { TimeRangePicker, type DisabledTimes, type RangeEnd } from 'svelte-ant-design';

  const opening: [Date, Date] = [new Date(2026, 0, 1, 9, 0), new Date(2026, 0, 1, 18, 0)];
  // A start in the morning, an end in the afternoon.
  const halves = (_: Date | null, end: RangeEnd): DisabledTimes => ({
    disabledHours: () => Array.from({ length: 12 }, (_, hour) => (end === 'start' ? hour + 12 : hour))
  });

  let open = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">order=false: a night shift ends before it starts</span>
    <TimeRangePicker
      aria-label="Night shift"
      format="HH:mm"
      order={false}
      separator="to"
      id={{ start: 'night-from', end: 'night-to' }}
    />
  </div>
  <div class="field">
    <span class="caption">allowEmpty: the end may stay empty</span>
    <TimeRangePicker
      aria-label="Opening"
      format="HH:mm"
      allowEmpty={[false, true]}
      placeholder={['Opens', 'Closes (optional)']}
      inputLabels={['Opening time', 'Closing time']}
      onchange={(_, text) => (open = text.map((part) => part || 'open').join(' – '))}
    />
    {#if open}
      <span role="status">{open}</span>
    {/if}
  </div>
  <div class="field">
    <span class="caption">{'disabled={[true, false]}'}: the start is fixed</span>
    <TimeRangePicker
      aria-label="Longer day"
      format="HH:mm"
      disabled={[true, false]}
      value={opening}
    />
  </div>
  <div class="field">
    <span class="caption">disabledTime is told which end it is asked for</span>
    <TimeRangePicker aria-label="Two halves" format="HH:mm" disabledTime={halves} />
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

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
