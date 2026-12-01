<script lang="ts">
  import { TimePicker } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">prefix</span>
    <TimePicker aria-label="Departure" prefix="From" />
  </div>
  <div class="field">
    <span class="caption">suffix replaces the clock</span>
    <TimePicker aria-label="Arrival" suffix="UTC" />
  </div>
  <div class="field">
    <span class="caption">{'suffix={null}'}: no icon</span>
    <TimePicker aria-label="Plain" suffix={null} />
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
