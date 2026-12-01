<script lang="ts">
  import { Button, Space } from 'svelte-ant-design';

  const aligns = ['start', 'center', 'end', 'baseline'] as const;
</script>

<div class="stack">
  {#each aligns as align (align)}
    <div class="field">
      <span class="caption">align="{align}"</span>
      <Space {align} class="sample">
        <span>Text</span>
        <Button type="primary">Button</Button>
        <span class="block">Block</span>
      </Space>
    </div>
  {/each}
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

  .block {
    display: inline-block;
    padding: 24px 8px;
    background: rgba(150, 150, 150, 0.15);
  }
</style>
