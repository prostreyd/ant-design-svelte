<script lang="ts">
  import { Button } from 'svelte-ant-design';

  const variants = ['solid', 'outlined', 'dashed', 'filled', 'text', 'link'] as const;
  const main = ['default', 'primary', 'danger'] as const;
  const presets = [
    'red', 'volcano', 'orange', 'gold', 'yellow', 'lime', 'green',
    'cyan', 'blue', 'geekblue', 'purple', 'magenta', 'pink'
  ] as const;
</script>

<div class="stack">
  {#each variants as variant (variant)}
    <div class="field">
      <span class="caption">variant="{variant}"</span>
      <div class="row">
        {#each [...main, ...presets] as color (color)}
          <Button {color} {variant}>{color}</Button>
        {/each}
      </div>
    </div>
  {/each}
</div>

<style>
  .stack,
  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }

  .field {
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
</style>
