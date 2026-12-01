<script lang="ts">
  import { DatePicker } from 'svelte-ant-design';

  let date = $state<Date | null>(null);
</script>

<div class="stack">
  <div class="field">
    <DatePicker aria-label="Date" bind:value={date} />
    <span role="status">Chosen: {date ? date.toDateString() : 'nothing'}</span>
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
