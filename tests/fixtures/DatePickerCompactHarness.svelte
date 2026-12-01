<script lang="ts">
  import { Button, DatePicker, DateRangePicker, SpaceCompact } from '../../src/lib';

  let { range = false }: { range?: boolean } = $props();
</script>

<SpaceCompact size="large">
  {#if range}<DateRangePicker aria-label="Stay" />{:else}<DatePicker aria-label="From" />{/if}
  <Button>Go</Button>
</SpaceCompact>
