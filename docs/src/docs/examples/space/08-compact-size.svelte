<script lang="ts">
  import { Button, Input, Select, SpaceCompact } from 'svelte-ant-design';

  const sizes = ['large', 'medium', 'small'] as const;
</script>

<div class="stack">
  {#each sizes as size (size)}
    <div class="field">
      <span class="caption">size="{size}"</span>
      <!-- The controls take the size of the block; one with a size of its own keeps it. -->
      <SpaceCompact {size}>
        <Select aria-label="Kind, {size}" value="All" options={['All', 'New']} style="width: 90px" />
        <Input aria-label="Query, {size}" placeholder="Query" style="width: 150px" />
        <Button>Go</Button>
      </SpaceCompact>
    </div>
  {/each}
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 6px;
  }

  /* On a narrow screen the block is no wider than the column, and its controls shrink. */
  .field > :global(.ads-space-compact) {
    max-width: 100%;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
