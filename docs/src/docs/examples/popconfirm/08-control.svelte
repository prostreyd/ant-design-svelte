<script lang="ts">
  import { Button, Popconfirm } from 'svelte-ant-design';

  let open = $state(false);
  let log = $state('no change yet');
</script>

<!-- bind:open keeps the parent in step: the second button opens the question too. onopenchange reports only what the user
     does (the trigger, OK, Cancel, Escape, a press outside), not the parent. A press outside closes the question before the
     click of an outside button arrives, so that button sets a value: `open = !open` would open it again. -->
<div class="field">
  <span class="caption">bind:open, onopenchange</span>
  <div class="row">
    <Popconfirm
      title="Close the issue?"
      bind:open
      onopenchange={(next) => (log = `onopenchange(${next})`)}
    >
      <Button>Close issue</Button>
    </Popconfirm>
    <Button type="dashed" onclick={() => (open = true)}>Ask from the parent</Button>
  </div>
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
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .caption,
  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
