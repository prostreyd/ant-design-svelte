<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';

  const moment = new Date(2026, 0, 1, 14, 5, 9);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">format="HH:mm": two columns</span>
    <TimePicker aria-label="Hours and minutes" format="HH:mm" value={moment} />
  </div>
  <div class="field">
    <span class="caption">format="HH": the hour alone</span>
    <TimePicker aria-label="Hour" format="HH" />
  </div>
  <div class="field">
    <span class="caption">a list: the first writes, each reads (try 7.30)</span>
    <TimePicker aria-label="Either way" format={['HH:mm', 'H.mm']} />
  </div>
  <div class="field">
    <span class="caption">a function writes; nothing typed is read</span>
    <TimePicker
      aria-label="In words"
      format={(time) => `${time.getHours()} h ${time.getMinutes()} min`}
      value={moment}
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
