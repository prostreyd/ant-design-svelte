<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';

  let taken = $state<Date | null>(null);
  const clock = (time: Date | null) => (time ? time.toTimeString().slice(0, 8) : 'nothing');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">changeOnScroll with needConfirm=false: scroll a column</span>
    <TimePicker aria-label="Scrolled" changeOnScroll needConfirm={false} bind:value={taken} />
    <span role="status">Value: {clock(taken)}</span>
  </div>
  <div class="field">
    <span class="caption">changeOnScroll: the scrolled time waits for OK</span>
    <TimePicker aria-label="Scrolled and confirmed" changeOnScroll />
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
