<script lang="ts">
  import { Button, SpaceCompact, TimePicker, TimeRangePicker } from '../../src/lib';

  let { range = false }: { range?: boolean } = $props();
</script>

<SpaceCompact size="small">
  {#if range}<TimeRangePicker aria-label="Shift" />{:else}<TimePicker aria-label="From" />{/if}
  <Button>Go</Button>
</SpaceCompact>
