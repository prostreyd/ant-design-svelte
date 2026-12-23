<script lang="ts">
  import { Alert, Button } from 'svelte-ant-design';

  let archived = $state(true);
</script>

<div class="stack">
  <div class="field">
    <Alert
      type="success"
      showIcon
      title={archived ? 'The letter is archived' : 'The letter is back in the inbox'}
    >
      {#snippet action()}
        <Button size="small" type="text" onclick={() => (archived = !archived)}>
          {archived ? 'Undo' : 'Archive'}
        </Button>
      {/snippet}
    </Alert>
  </div>
  <div class="field">
    <span class="caption">A long title: the button and the cross stay at its first line</span>
    <Alert
      type="warning"
      showIcon
      title="Your storage is almost full: new photos will stop syncing when the last 200 MB are used"
      closable
    >
      {#snippet action()}
        <Button size="small">Get more</Button>
      {/snippet}
    </Alert>
  </div>
  <div class="field">
    <span class="caption">Several buttons wrap in at most half of the width</span>
    <Alert
      title="Anna invites you to a shared folder"
      description="You will see 14 files and can comment on them."
    >
      {#snippet action()}
        <Button size="small" type="primary">Accept</Button>
        <Button size="small">Decline</Button>
      {/snippet}
    </Alert>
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
