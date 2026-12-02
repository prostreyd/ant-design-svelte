<script lang="ts">
  import { Button, Drawer } from 'svelte-ant-design';

  type Kind = 'default' | 'free' | 'stay';
  let open = $state(false);
  let kind = $state<Kind>('default');

  const focusable = $derived(kind === 'free' ? { trap: false } : kind === 'stay' ? { focusTriggerAfterClose: false } : undefined);

  function show(next: Kind) {
    kind = next;
    open = true;
  }
</script>

<!-- By default focus goes to the panel, Tab stays inside and focus goes back to the button that opened it. focusable turns the trap or the return off. -->
<div class="stack">
  <div class="row">
    <Button onclick={() => show('default')}>Default</Button>
    <Button onclick={() => show('free')}>trap: false</Button>
    <Button onclick={() => show('stay')}>focusTriggerAfterClose: false</Button>
  </div>
  <Drawer bind:open title="focusable: {kind}" {focusable}>
    <p>Press Tab: {kind === 'free' ? 'it leaves the Drawer for the page.' : 'it goes around inside.'}</p>
    <input aria-label="A field" placeholder="A field" />
  </Drawer>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
