<script lang="ts">
  import { Button, Popconfirm } from 'svelte-ant-design';

  let said = $state('no answer yet');
</script>

<!-- A click opens the question with the focus on Cancel; Tab reaches OK. OK and Cancel answer and give the focus back. -->
<div class="field">
  <span class="caption">title, description, onconfirm, oncancel</span>
  <Popconfirm
    title="Delete the task"
    description="Are you sure to delete this task?"
    onconfirm={() => (said = 'onconfirm: deleted')}
    oncancel={() => (said = 'oncancel: kept')}
  >
    <Button danger>Delete</Button>
  </Popconfirm>
  <span class="output" role="status">{said}</span>
</div>

<style>
  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  .caption,
  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
