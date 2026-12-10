<script lang="ts">
  import { Button, Popconfirm, Switch } from 'svelte-ant-design';

  let open = $state(false);
  let log = $state('no change yet');
</script>

<!-- bind:open keeps the parent in step: the switch opens and closes the question too. onopenchange reports only what the
     user does (the button, OK, Cancel, Escape, a press outside), not the switch. -->
<div class="field">
  <span class="caption">bind:open, onopenchange</span>
  <label class="row"><Switch bind:checked={open} /> Open from the parent</label>
  <Popconfirm title="Close the issue?" bind:open onopenchange={(next) => (log = `onopenchange(${next})`)}>
    <Button>Close issue</Button>
  </Popconfirm>
  <span class="output" role="status">{log}</span>
</div>

<style>
  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .caption,
  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
