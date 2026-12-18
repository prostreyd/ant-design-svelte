<script lang="ts">
  import { Button, Drawer } from 'svelte-ant-design';

  type Variant = 'extra' | 'end' | 'disabled' | 'none' | 'icon';
  const variants: { id: Variant; label: string }[] = [
    { id: 'extra', label: 'extra' },
    { id: 'end', label: "closable.placement: 'end'" },
    { id: 'disabled', label: 'closable.disabled' },
    { id: 'none', label: 'closable: false' },
    { id: 'icon', label: 'closeIcon' }
  ];
  let open = $state(false);
  let variant = $state<Variant>('extra');
  let log = $state('');

  const closable = $derived(variant === 'end' ? { placement: 'end' as const } : variant === 'disabled' ? { disabled: true } : variant === 'none' ? false : true);

  function show(id: Variant) {
    variant = id;
    log = '';
    open = true;
  }
</script>

{#snippet actions()}
  <div class="row">
    <Button
      size="small"
      onclick={() => {
        log = 'Cancel pressed';
        open = false;
      }}
    >Cancel</Button
    >
    <Button
      size="small"
      type="primary"
      onclick={() => {
        log = 'OK pressed';
        open = false;
      }}
    >OK</Button
    >
  </div>
{/snippet}

{#snippet heart()}
  <span aria-hidden="true">♥</span>
{/snippet}

<!-- The header has the close button (at the start by default), the title, and the extra actions at the end. -->
<div class="stack">
  <div class="row">
    {#each variants as entry (entry.id)}
      <Button onclick={() => show(entry.id)}>{entry.label}</Button>
    {/each}
  </div>
  <Drawer
    bind:open
    title="Drawer with a header"
    extra={variant === 'extra' ? actions : undefined}
    {closable}
    closeIcon={variant === 'icon' ? heart : undefined}
  >
    <p>Some contents...</p>
    <p>{variant === 'disabled' ? 'The close button is shown but does nothing; the mask and Escape still close it.' : 'Some contents...'}</p>
  </Drawer>
  <output class="caption">{log}</output>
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

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
