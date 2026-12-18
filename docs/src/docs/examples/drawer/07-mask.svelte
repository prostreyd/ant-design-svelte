<script lang="ts">
  import { Button, Drawer } from 'svelte-ant-design';

  type Kind = 'dimmed' | 'fixed' | 'none' | 'keys';
  const kinds: { id: Kind; label: string }[] = [
    { id: 'dimmed', label: 'Dimmed mask' },
    { id: 'fixed', label: 'mask.closable: false' },
    { id: 'none', label: 'No mask' },
    { id: 'keys', label: 'keyboard: false' }
  ];
  let open = $state(false);
  let kind = $state<Kind>('dimmed');
  let clicks = $state(0);

  const mask = $derived(kind === 'fixed' ? { closable: false } : kind === 'none' ? false : true);

  function show(id: Kind) {
    kind = id;
    open = true;
  }
</script>

<!-- A mask dims the page and makes the Drawer modal (the page is locked and out of reach). With no mask it is a panel beside the page: the page works, scrolls, and Escape closes it only while focus is inside. -->
<div class="stack">
  <div class="row">
    {#each kinds as entry (entry.id)}
      <Button onclick={() => show(entry.id)}>{entry.label}</Button>
    {/each}
  </div>
  <div class="field">
    <span class="caption">a control of the page</span>
    <Button onclick={() => clicks++}>Count a click</Button>
    <output class="caption">clicks: {clicks}</output>
  </div>
  <Drawer
    bind:open
    title="Drawer: {kinds.find((entry) => entry.id === kind)?.label}"
    {mask}
    keyboard={kind !== 'keys'}
  >
    <p>{kind === 'none' ? 'The page behind is not dimmed: press "Count a click" while this panel is open.' : 'Press the mask, or Escape.'}</p>
    <p>{kind === 'fixed' ? 'The mask does not close it; the close button and Escape do.' : ''}</p>
    <p>{kind === 'keys' ? 'Escape does nothing here; the mask and the close button close it.' : ''}</p>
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

  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
