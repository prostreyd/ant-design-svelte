<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';

  const today = new Date();
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const weekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;
  const officeHours = () => ({
    disabledHours: () => Array.from({ length: 24 }, (_, hour) => hour).filter((hour) => hour < 9 || hour > 17)
  });
</script>

<div class="stack">
  <div class="field">
    <span class="caption">disabledDate: working days only</span>
    <DatePicker
      aria-label="Working day"
      disabledDate={(date, { type }) => type === 'date' && weekend(date)}
    />
  </div>
  <div class="field">
    <span class="caption">minDate and maxDate: the rest of this month</span>
    <DatePicker aria-label="This month" minDate={today} maxDate={monthEnd} />
  </div>
  <div class="field">
    <span class="caption">disabledTime: 9:00 to 17:59</span>
    <DatePicker
      aria-label="Office hours"
      showTime={{ format: 'HH:mm', hideDisabledOptions: true }}
      disabledTime={officeHours}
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
    width: min(280px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
