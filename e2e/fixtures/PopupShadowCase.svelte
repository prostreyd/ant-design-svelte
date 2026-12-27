<script lang="ts">
  // What an application mounted in a shadow root has (PopupCasesLab): the panels stay in the root, beside their triggers.
  import { Popover, Select } from '$lib';

  let box = $state<HTMLElement | null>(null);
  let value = $state<string | undefined>();
  const options = [{ value: 'a', label: 'Apple' }, { value: 'b', label: 'Pear' }];
</script>

<div style="position: relative; display: flex; gap: 60px" bind:this={box}>
  <Popover trigger="click" title="Card" placement="bottom" container={() => box!}>
    {#snippet content()}<button type="button" data-testid="shadow-button">In the card</button>{/snippet}
    <button type="button" data-testid="shadow-open">Open</button>
  </Popover>
  <Select {options} bind:value aria-label="In a root" style="width: 160px" container={() => box!} />
  <output data-testid="shadow-value">{value ?? 'none'}</output>
</div>
