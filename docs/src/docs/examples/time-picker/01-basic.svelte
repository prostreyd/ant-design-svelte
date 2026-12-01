<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';

  let start = $state<Date | null>(null);
  const clock = (time: Date | null) => (time ? time.toTimeString().slice(0, 8) : 'nothing');
</script>

<div class="stack">
  <div class="field">
    <TimePicker aria-label="Start" bind:value={start} />
    <span role="status">Value: {clock(start)}</span>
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
