<script lang="ts">
  import { Badge } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">99, the limit</span>
    <Badge count={99}>
      <span class="box"></span>
    </Badge>
  </div>
  <div class="field">
    <span class="caption">100</span>
    <Badge count={100}>
      <span class="box"></span>
    </Badge>
  </div>
  <div class="field">
    <span class="caption">99, overflowCount is 10</span>
    <Badge count={99} overflowCount={10}>
      <span class="box"></span>
    </Badge>
  </div>
  <div class="field">
    <span class="caption">1000, overflowCount is 999</span>
    <Badge count={1000} overflowCount={999}>
      <span class="box"></span>
    </Badge>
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

  /* Stands for an avatar or a picture. */
  .box {
    display: block;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: var(--ads-color-border);
  }
</style>
