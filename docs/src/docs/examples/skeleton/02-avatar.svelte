<script lang="ts">
  import { Skeleton } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">avatar and four lines</span>
    <Skeleton avatar paragraph={{ rows: 4 }} />
  </div>
  <div class="field">
    <span class="caption">avatar of 64 px, a square</span>
    <Skeleton avatar={{ size: 64, shape: 'square' }} />
  </div>
  <div class="field">
    <span class="caption">no paragraph</span>
    <Skeleton avatar paragraph={false} />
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
</style>
