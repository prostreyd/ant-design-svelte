<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';

  let open = $state(false);
  let log = $state('no change yet');
</script>

{#snippet content()}
  <p class="line">Close the card from inside it.</p>
  <Button size="small" onclick={() => (open = false)}>Close</Button>
{/snippet}

<!-- bind:open keeps the parent in step; onopenchange runs once per change the user causes, not for the Close button. -->
<div class="field">
  <span class="caption">bind:open, trigger="click"</span>
  <Popover
    bind:open
    title="Title"
    {content}
    trigger="click"
    onopenchange={(next) => (log = `onopenchange(${next})`)}
  >
    <Button type="primary">Click me</Button>
  </Popover>
  <span role="status">{log}</span>
</div>

<style>
  .line {
    margin: 0 0 8px;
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
