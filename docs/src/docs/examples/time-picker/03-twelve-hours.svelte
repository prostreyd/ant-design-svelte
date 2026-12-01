<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';

  const moment = new Date(2026, 0, 1, 14, 5, 9);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">use12Hours: h:mm:ss a</span>
    <TimePicker aria-label="Twelve hours" use12Hours value={moment} />
  </div>
  <div class="field">
    <span class="caption">format="h:mm A"</span>
    <TimePicker aria-label="Twelve hours without seconds" format="h:mm A" />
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
