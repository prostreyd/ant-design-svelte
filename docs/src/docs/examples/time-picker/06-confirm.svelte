<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';

  let taken = $state<Date | null>(null);
  let confirmed = $state('');
  const nine = new Date(2026, 0, 1, 9, 0);
  const clock = (time: Date | null) => (time ? time.toTimeString().slice(0, 8) : 'nothing');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">the value waits for OK; onok says it was confirmed</span>
    <TimePicker aria-label="Confirmed time" onok={(time) => (confirmed = clock(time))} />
    {#if confirmed}
      <span role="status">Confirmed: {confirmed}</span>
    {/if}
  </div>
  <div class="field">
    <span class="caption">needConfirm=false: every choice is taken</span>
    <TimePicker aria-label="Taken at once" needConfirm={false} bind:value={taken} />
    <span role="status">Value: {clock(taken)}</span>
  </div>
  <div class="field">
    <span class="caption">showNow=false, defaultOpenValue 09:00</span>
    <TimePicker aria-label="From nine" showNow={false} defaultOpenValue={nine} />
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

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
