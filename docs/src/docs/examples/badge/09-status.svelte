<script lang="ts">
  import { Badge } from 'svelte-ant-design';

  const statuses = ['success', 'processing', 'default', 'error', 'warning'] as const;
</script>

<div class="stack">
  <div class="field">
    <span class="caption">With a text</span>
    {#each statuses as status (status)}
      <Badge {status} text={status} />
    {/each}
  </div>
  <!-- A color alone says nothing to a screen reader: the title does. -->
  <div class="field">
    <span class="caption">Without a text</span>
    <div class="row">
      {#each statuses as status (status)}
        <Badge {status} title={status} />
      {/each}
    </div>
  </div>
  <div class="field">
    <span class="caption">On an element</span>
    <div class="row">
      {#each statuses as status (status)}
        <Badge {status}>
          <span class="box"></span>
        </Badge>
      {/each}
    </div>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 24px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 14px;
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
    gap: 16px;
    max-width: 100%;
  }

  /* Stands for an avatar or a picture. */
  .box {
    display: block;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: var(--ads-color-border);
  }
</style>
