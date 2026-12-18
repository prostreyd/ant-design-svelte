<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';

  let moment = $state<Date | null>(null);
  let instant = $state<Date | null>(null);
  const nine = new Date(2026, 0, 1, 9, 0);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">showTime: the value waits for OK</span>
    <DatePicker aria-label="Date and time" showTime bind:value={moment} />
    <span role="status">Value: {moment ? moment.toString().slice(0, 24) : 'nothing'}</span>
  </div>
  <div class="field">
    <span class="caption">12 hours, steps of 15 minutes, no seconds</span>
    <DatePicker
      aria-label="Meeting"
      showTime={{ use12Hours: true, minuteStep: 15, showSecond: false, defaultOpenValue: nine }}
    />
  </div>
  <div class="field">
    <span class="caption">needConfirm=false, showNow=false</span>
    <DatePicker
      aria-label="Taken at once"
      showTime={{ format: 'HH:mm:ss', hourStep: 2, secondStep: 30 }}
      needConfirm={false}
      showNow={false}
      bind:value={instant}
    />
    <span role="status">Value: {instant ? instant.toString().slice(0, 24) : 'nothing'}</span>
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
    width: min(280px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
