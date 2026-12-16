<script lang="ts">
  import { Badge } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">medium</span>
    <div class="row">
      <Badge count={5}>
        <span class="box"></span>
      </Badge>
      <Badge count={25}>
        <span class="box"></span>
      </Badge>
      <Badge count={100}>
        <span class="box"></span>
      </Badge>
    </div>
  </div>
  <div class="field">
    <span class="caption">small</span>
    <div class="row">
      <Badge size="small" count={5}>
        <span class="box"></span>
      </Badge>
      <Badge size="small" count={25}>
        <span class="box"></span>
      </Badge>
      <Badge size="small" count={100}>
        <span class="box"></span>
      </Badge>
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
    gap: 32px;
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
