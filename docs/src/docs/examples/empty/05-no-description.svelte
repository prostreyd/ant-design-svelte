<script lang="ts">
  import { Empty } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">description={'{false}'}: the picture is named "No data"</span>
    <Empty description={false} />
  </div>

  <div class="field">
    <span class="caption">imageAlt: another name for the picture</span>
    <Empty image="simple" description={false} imageAlt="Your inbox is empty" />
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
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    text-align: center;
  }
</style>
