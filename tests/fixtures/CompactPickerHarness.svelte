<script lang="ts">
  // A compact block with date and time fields, for what makes it take a column on a narrow screen (tests/SpaceCompact.test.ts).
  import { Button, DatePicker, DateRangePicker, Input, SpaceCompact, TimePicker, TimeRangePicker } from '../../src/lib';
  import type { SpaceCompactProps } from '../../src/lib';

  type Field = 'none' | 'date' | 'dates' | 'time' | 'times';
  let { field = 'date', buttons = 2, ...compact }: SpaceCompactProps & { field?: Field; buttons?: number } = $props();
</script>

<SpaceCompact data-testid="block" block {...compact}>
  {#if field === 'date'}
    <DatePicker aria-label="Date" />
  {:else if field === 'dates'}
    <DateRangePicker aria-label="Dates" />
  {:else if field === 'time'}
    <TimePicker aria-label="Time" />
  {:else if field === 'times'}
    <TimeRangePicker aria-label="Times" />
  {:else}
    <Input aria-label="Text" />
  {/if}
  {#each { length: buttons }, index (index)}
    <Button>Button {index}</Button>
  {/each}
</SpaceCompact>
