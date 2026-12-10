<script lang="ts">
  import { Button, Popconfirm, Switch } from 'svelte-ant-design';

  let ask = $state(true);
  let said = $state('');
</script>

<!-- disabled: the button works as if there were no Popconfirm, so it can act at once when there is nothing to ask. -->
<div class="field">
  <span class="caption">disabled=&#123;!ask&#125;</span>
  <label class="row"><Switch bind:checked={ask} /> Ask before deleting</label>
  <Popconfirm
    title="Delete the draft?"
    disabled={!ask}
    onconfirm={() => (said = 'deleted after the question')}
    oncancel={() => (said = 'kept')}
  >
    <Button danger onclick={() => !ask && (said = 'deleted at once')}>Delete</Button>
  </Popconfirm>
  <span class="output" role="status">{said}</span>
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
