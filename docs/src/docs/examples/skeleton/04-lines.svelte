<script lang="ts">
  import { Skeleton } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">width of the title and of the last line</span>
    <Skeleton title={{ width: 120 }} paragraph={{ width: '40%' }} />
  </div>
  <div class="field">
    <span class="caption">width of every line</span>
    <Skeleton title={false} paragraph={{ rows: 4, width: ['100%', '90%', '95%', 160] }} />
  </div>
  <div class="field">
    <span class="caption">round</span>
    <Skeleton round paragraph={{ rows: 2 }} />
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
