<script lang="ts">
  import { Tag } from 'svelte-ant-design';

  const presets = [
    'pink', 'magenta', 'red', 'volcano', 'orange', 'gold', 'yellow', 'lime', 'green', 'cyan', 'blue', 'geekblue', 'purple'
  ];
  // Any CSS color: the light fill is a tenth of it, the full fill carries black or white text.
  const custom = ['#f50', '#2db7f5', '#87d068', '#108ee9'];
  const variants = ['filled', 'solid', 'outlined'] as const;
</script>

<div class="stack">
  {#each variants as variant (variant)}
    <div class="field">
      <span class="caption">Presets, variant="{variant}"</span>
      <div class="row">
        {#each presets as color (color)}
          <Tag {color} {variant}>{color}</Tag>
        {/each}
      </div>
    </div>
  {/each}
  {#each variants as variant (variant)}
    <div class="field">
      <span class="caption">CSS colors, variant="{variant}"</span>
      <div class="row">
        {#each custom as color (color)}
          <Tag {color} {variant}>{color}</Tag>
        {/each}
      </div>
    </div>
  {/each}
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 20px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-width: 100%;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    max-width: 100%;
  }
</style>
