<script lang="ts">
  import { Card, TypographyLink } from 'svelte-ant-design';
</script>

<div class="stack">
  {#each ['medium', 'small'] as const as size (size)}
    <div class="field">
      <span class="caption">{size}</span>
      <Card title="Opening hours" {size}>
        {#snippet extra()}
          <TypographyLink href="#api">All shops</TypographyLink>
        {/snippet}
        Monday to Friday from 9 to 18, Saturday from 10 to 15.
      </Card>
    </div>
  {/each}
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
    max-width: 360px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
