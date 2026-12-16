<script lang="ts">
  import { Badge } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">[10, 10]: pixels</span>
    <Badge count={5} offset={[10, 10]}>
      <span class="box"></span>
    </Badge>
  </div>
  <div class="field">
    <span class="caption">-50%, 50%: the middle of the box</span>
    <Badge count={5} offset={['-50%', '50%']}>
      <span class="box"></span>
    </Badge>
  </div>
  <div class="field">
    <span class="caption">dir is rtl: to the left</span>
    <div dir="rtl" class="rtl">
      <Badge count={5} offset={[10, 10]}>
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

  /* Stands for an avatar or a picture. */
  .box {
    display: block;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: var(--ads-color-border);
  }

  /* Room for the mark on the left. */
  .rtl {
    padding-left: 20px;
  }
</style>
