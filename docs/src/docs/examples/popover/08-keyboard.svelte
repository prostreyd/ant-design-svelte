<script lang="ts">
  import { Button, Input, Popover } from 'svelte-ant-design';

  let open = $state(false);
  let name = $state('');
  let saved = $state('nothing saved yet');
</script>

{#snippet form()}
  <div class="form">
    <!-- autofocus: the field gets focus when the card opens by a click or a key. -->
    <Input bind:value={name} placeholder="New name" aria-label="New name" autofocus />
    <div class="actions">
      <Button size="small" onclick={() => (open = false)}>Cancel</Button>
      <Button
        size="small"
        type="primary"
        onclick={() => {
          saved = `saved: ${name || '(empty)'}`;
          open = false;
        }}
      >
        Save
      </Button>
    </div>
  </div>
{/snippet}

<!-- Press Enter on the button: focus goes into the card (to the field), Tab walks through it and leaves it after the button,
     Escape closes it and gives focus back to the button. -->
<div class="field">
  <span class="caption">trigger="click", a field with autofocus</span>
  <Popover bind:open title="Rename" content={form} trigger="click">
    <Button>Rename</Button>
  </Popover>
  <span role="status">{saved}</span>
</div>

<style>
  .form {
    display: grid;
    gap: 8px;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  .caption {
    font-size: 12px;
    color: var(--ads-color-text-secondary);
  }
</style>
