<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';

  const inDays = (days: number) => () => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
  };
  const presets = [
    { label: 'Tomorrow', value: inDays(1) },
    { label: 'In a week', value: inDays(7) },
    { label: 'In a month', value: inDays(30) }
  ];

  let date = $state<Date | null>(null);
</script>

<div class="stack">
  <div class="field">
    <DatePicker aria-label="Due date" {presets} bind:value={date} />
    <span role="status">Due: {date ? date.toDateString() : 'not set'}</span>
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
    width: min(260px, 100%);
  }
</style>
