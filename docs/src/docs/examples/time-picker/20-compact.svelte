<script lang="ts">
  import { Button, Select, SpaceCompact, TimePicker } from 'svelte-ant-design';

  let kind = $state('Departure');
</script>

<div class="stack">
  <div class="field">
    <SpaceCompact block>
      <Select
        aria-label="Kind of time"
        bind:value={kind}
        options={['Departure', 'Arrival']}
        style="width: 120px"
      />
      <TimePicker aria-label="Time of the trip" />
      <Button type="primary">Search</Button>
    </SpaceCompact>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 6px;
    width: min(420px, 100%);
  }
</style>
