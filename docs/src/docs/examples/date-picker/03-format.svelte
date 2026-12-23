<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';

  const today = new Date();
  const long = (date: Date) => date.toLocaleDateString('en-GB', { dateStyle: 'full' });
</script>

<div class="stack">
  <div class="field">
    <span class="caption">format="DD.MM.YYYY"</span>
    <DatePicker aria-label="Day, month, year" format="DD.MM.YYYY" value={today} />
  </div>
  <div class="field">
    <span class="caption">format as a list: the first writes, each one reads</span>
    <DatePicker
      aria-label="Several formats"
      format={['D MMM YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD']}
      value={today}
    />
  </div>
  <div class="field">
    <span class="caption">format as a function</span>
    <DatePicker aria-label="Long date" format={long} value={today} inputReadOnly />
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
    width: min(300px, 100%);
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
