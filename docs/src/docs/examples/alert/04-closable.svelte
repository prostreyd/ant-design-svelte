<script lang="ts">
  import { tick } from 'svelte';
  import { Alert, Button, Checkbox } from 'svelte-ant-design';

  let shown = $state(true);
  let restore = $state<HTMLElement>();

  // The alert has left with the focused button in it: the focus goes to a place that makes sense here.
  async function afterClose() {
    shown = false;
    await tick();
    restore?.querySelector('button')?.focus();
  }

  let read = $state(false);
  let reminder = $state('');

  function keepUntilRead(event: MouseEvent) {
    if (read) {
      reminder = '';
      return;
    }
    event.preventDefault();
    reminder = 'Tick the box first';
  }
</script>

<div class="stack">
  <div class="field">
    <span class="caption">onafterclose: the focus moves to the button that brings it back</span>
    {#if shown}
      <Alert title="The shop is closed on 1 January" closable onafterclose={afterClose} />
    {:else}
      <div bind:this={restore}>
        <Button size="small" onclick={() => (shown = true)}>Show the notice again</Button>
      </div>
    {/if}
  </div>
  <div class="field">
    <span class="caption">onclose with preventDefault: stays until the box is ticked</span>
    <Alert type="warning" title="Prices go up on Monday" closable onclose={keepUntilRead}>
      {#snippet description()}
        <Checkbox bind:checked={read}>I have read this</Checkbox>
      {/snippet}
    </Alert>
    <span class="caption" role="status">{reminder}</span>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
  }

  .field > :global(.ads-alert) {
    justify-self: stretch;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
