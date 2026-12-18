<script lang="ts">
  import { Button, DatePicker, Select, SpaceCompact } from 'svelte-ant-design';

  let kind = $state('Check-in');
</script>

<div class="stack">
  <div class="field">
    <SpaceCompact block>
      <Select
        aria-label="Kind of date"
        bind:value={kind}
        options={['Check-in', 'Check-out']}
        style="width: 120px"
      />
      <DatePicker aria-label="Date of the visit" />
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
