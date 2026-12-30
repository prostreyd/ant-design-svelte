<script lang="ts">
  import { TimePicker, TimeRangePicker } from 'svelte-ant-design';
  import ru from 'svelte-ant-design/locales/ru';
  import zhCn from 'svelte-ant-design/locales/zh-cn';

  const moment = new Date(2026, 0, 1, 9, 5);
  const shift: [Date, Date] = [moment, new Date(2026, 0, 1, 18, 0)];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">ru, with the halves of the day in words</span>
    <TimePicker aria-label="Время" locale={ru} format="h:mm A" value={moment} />
  </div>
  <div class="field">
    <span class="caption">zh-cn</span>
    <TimePicker aria-label="时间" locale={zhCn} format="Ah:mm" value={moment} />
  </div>
  <div class="field">
    <span class="caption">ru, a range</span>
    <TimeRangePicker aria-label="Смена" locale={ru} format="h:mm A" value={shift} />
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
