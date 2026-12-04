<script lang="ts">
  import { Empty } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">image="simple"</span>
    <div class="box">
      <Empty image="simple" />
    </div>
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

  /* The place of a table or a list: the simple picture keeps its own distance from the edges. */
  .box {
    border: 1px solid var(--ads-color-border-secondary);
    border-radius: 8px;
  }
</style>
