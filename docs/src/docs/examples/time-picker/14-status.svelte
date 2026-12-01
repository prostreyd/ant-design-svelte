<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <TimePicker aria-label="Time with an error" status="error" aria-describedby="time-error" />
    <span id="time-error">Choose a time during opening hours.</span>
  </div>
  <div class="field">
    <TimePicker aria-label="Time with a warning" status="warning" aria-describedby="time-warning" />
    <span id="time-warning">The office is busy at this hour.</span>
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
</style>
