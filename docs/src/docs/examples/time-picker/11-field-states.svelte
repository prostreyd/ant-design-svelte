<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';

  const moment = new Date(2026, 0, 1, 14, 30);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">disabled</span>
    <TimePicker aria-label="Disabled time" disabled value={moment} />
  </div>
  <div class="field">
    <span class="caption">inputReadOnly: chosen in the panel only</span>
    <TimePicker aria-label="Chosen only" inputReadOnly value={moment} />
  </div>
  <div class="field">
    <span class="caption">allowClear=false</span>
    <TimePicker aria-label="Always set" allowClear={false} value={moment} />
  </div>
  <div class="field">
    <span class="caption">allowClear with its own icon and name</span>
    <TimePicker
      aria-label="Reset"
      allowClear={{ label: 'Reset the time', clearIcon: '↺' }}
      value={moment}
    />
  </div>
  <div class="field">
    <span class="caption">placeholder</span>
    <TimePicker aria-label="Alarm" placeholder="Wake me at" />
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
