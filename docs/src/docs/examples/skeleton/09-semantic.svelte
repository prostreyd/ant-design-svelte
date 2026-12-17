<script lang="ts">
  import { Skeleton } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">classNames</span>
    <Skeleton avatar classNames={{ root: 'card' }} />
  </div>
  <div class="field">
    <span class="caption">styles</span>
    <Skeleton
      avatar
      paragraph={false}
      styles={{
        header: { padding: '4px' },
        avatar: { 'border-radius': '12px' },
        title: { 'background-color': '#91caff', height: '20px' }
      }}
    />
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
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  /* The class of a part is set on an element of the Skeleton, so the rule reaches it through :global. */
  .stack :global(.card) {
    padding: 16px;
    border: 1px solid var(--ads-color-border);
    border-radius: 8px;
  }
</style>
