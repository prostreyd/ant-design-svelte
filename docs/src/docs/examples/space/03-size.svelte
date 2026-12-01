<script lang="ts">
  import { Button, Space } from 'svelte-ant-design';

  const sizes = ['small', 'medium', 'large'] as const;
</script>

<div class="stack">
  {#each sizes as size (size)}
    <div class="field">
      <span class="caption">size="{size}"</span>
      <Space {size}>
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </Space>
    </div>
  {/each}

  <div class="field">
    <span class="caption">size={'{40}'}</span>
    <Space size={40}>
      <Button>One</Button>
      <Button>Two</Button>
    </Space>
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
