<script lang="ts">
  import Button from '$lib/Button/Button.svelte';
  import { PRESET_COLORS } from '$lib/internal/presetColors.js';

  // Every color with every variant (specs/button.md, B5-B12), and the text color of an application.
  const COLORS = ['default', 'primary', 'danger', ...PRESET_COLORS] as const;
  const VARIANTS = ['solid', 'outlined', 'dashed', 'filled', 'text', 'link'] as const;
</script>

{#each COLORS as color (color)}
  <p>
    {#each VARIANTS as variant (variant)}
      <Button {color} {variant} data-testid="{color}-{variant}">{color}</Button>
    {/each}
    {#each ['solid', 'outlined', 'dashed'] as const as variant (variant)}
      <Button {color} {variant} ghost data-testid="{color}-{variant}-ghost">{color}</Button>
    {/each}
  </p>
{/each}

<p style="--ads-button-color: rgb(1, 2, 3)">
  <Button data-testid="one">One color</Button>
  <Button type="primary" style="--ads-button-color-hover: rgb(4, 5, 6); --ads-button-color-active: rgb(7, 8, 9)" data-testid="three">Three</Button>
  <Button disabled data-testid="off">Disabled</Button>
</p>
<p>
  {#each VARIANTS as variant (variant)}
    <Button color="green" {variant} disabled data-testid="disabled-{variant}">Disabled</Button>
  {/each}
</p>
