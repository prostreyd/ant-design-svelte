<script lang="ts">
  import { DatePicker, DateRangePicker } from 'svelte-ant-design';
  import ru from 'svelte-ant-design/locales/ru';
  import zh from 'svelte-ant-design/locales/zh-cn';

  const today = new Date();
</script>

<div class="stack">
  <div class="field" lang="ru">
    <span class="caption">{'locale={ru}'}</span>
    <DatePicker aria-label="Дата" locale={ru} format="D MMMM YYYY" value={today} />
    <DateRangePicker aria-label="Период" locale={ru} />
  </div>
  <div class="field" lang="zh-CN">
    <span class="caption">{'locale={zh}'}</span>
    <DatePicker aria-label="日期" locale={zh} />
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
    width: min(340px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
