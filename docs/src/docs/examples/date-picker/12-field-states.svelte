<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';

  const today = new Date();
</script>

<div class="stack">
  <div class="field">
    <span class="caption">disabled</span>
    <DatePicker aria-label="Disabled" disabled value={today} />
  </div>
  <div class="field">
    <span class="caption">inputReadOnly: no typing, no keyboard on a phone</span>
    <DatePicker aria-label="Read-only input" inputReadOnly placeholder="Pick on the calendar" />
  </div>
  <div class="field">
    <span class="caption">allowClear=false</span>
    <DatePicker aria-label="No clear button" allowClear={false} value={today} />
  </div>
  <div class="field">
    <span class="caption">allowClear with an icon and a name</span>
    <DatePicker
      aria-label="Own clear button"
      allowClear={{ clearIcon: '×', label: 'Forget the date' }}
      value={today}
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
