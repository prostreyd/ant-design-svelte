<script lang="ts">
  import { DatePicker, DateRangePicker } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">status="error"</span>
    <DatePicker aria-label="Birthday" status="error" />
    <span class="hint">Choose your birthday.</span>
  </div>
  <div class="field">
    <span class="caption">status="warning"</span>
    <DateRangePicker aria-label="Holiday" status="warning" />
    <span class="hint">These days are almost fully booked.</span>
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

  .hint {
    color: var(--ads-color-text-secondary);
  }
</style>
