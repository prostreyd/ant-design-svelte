<script lang="ts">
  import { TimePicker, type DisabledTimes } from 'svelte-ant-design';

  const range = (from: number, to: number) => Array.from({ length: to - from }, (_, index) => from + index);
  // Open from 9 to 18; in the last hour only the first half.
  const openingHours = (): DisabledTimes => ({
    disabledHours: () => [...range(0, 9), ...range(19, 24)],
    disabledMinutes: (hour) => (hour === 18 ? range(31, 60) : [])
  });
</script>

<div class="stack">
  <div class="field">
    <span class="caption">disabledTime: open from 9:00 to 18:30</span>
    <TimePicker aria-label="Visit" format="HH:mm" disabledTime={openingHours} />
  </div>
  <div class="field">
    <span class="caption">hideDisabledOptions: they are not shown</span>
    <TimePicker
      aria-label="Visit, short list"
      format="HH:mm"
      disabledTime={openingHours}
      hideDisabledOptions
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
    width: min(240px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
