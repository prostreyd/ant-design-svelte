<script lang="ts">
  import { Button, Space } from 'svelte-ant-design';

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">wrap, size={'{[8, 16]}'}</span>
    <!-- The row goes on in the next line: 8px between columns, 16px between rows. -->
    <Space wrap size={[8, 16]}>
      {#each days as day (day)}
        <Button>{day}</Button>
      {/each}
    </Space>
  </div>
</div>

<style>
  .stack {
    display: grid;
    gap: 16px;
    width: 100%;
    max-width: 360px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 6px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
