<script lang="ts">
  import { Button, Empty } from 'svelte-ant-design';

  let tasks = $state(['Write the report']);
  let added = 0;

  function add() {
    added += 1;
    tasks = [...tasks, `Task ${added}`];
  }
</script>

<div class="stack">
  <div class="field">
    <span class="caption">A list that becomes empty</span>
    {#if tasks.length > 0}
      <ul>
        {#each tasks as task, index (task)}
          <li>
            <span>{task}</span>
            <Button
              size="small"
              onclick={() => (tasks = tasks.filter((_, i) => i !== index))}
            >
              Remove
            </Button>
          </li>
        {/each}
      </ul>
      <div class="row">
        <Button onclick={add}>Add a task</Button>
      </div>
    {:else}
      <Empty image="simple" description="No tasks">
        <Button type="primary" onclick={add}>Add a task</Button>
      </Empty>
    {/if}
    <!-- The Empty is not a live region: the page says that the list became empty. -->
    <span class="status" role="status">{tasks.length === 0 ? 'The list is empty' : ''}</span>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption,
  .status {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    text-align: center;
  }

  .status {
    min-height: 18px;
  }

  ul {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .row {
    display: flex;
    justify-content: center;
  }
</style>
