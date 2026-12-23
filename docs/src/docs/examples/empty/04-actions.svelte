<script lang="ts">
  import { Button, Empty } from 'svelte-ant-design';

  let pressed = $state(0);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">description: text with a link; children: actions</span>
    <Empty>
      {#snippet description()}
        No projects yet. <a href="#api">Read what a project is</a>
      {/snippet}
      <Button type="primary" onclick={() => (pressed += 1)}>Create a project</Button>
    </Empty>
    <span
      class="status"
      role="status"
    >
      {pressed === 0 ? '' : `Create was pressed ${pressed} ${pressed === 1 ? 'time' : 'times'}`}
    </span>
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
</style>
