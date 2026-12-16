<script lang="ts">
  import { Badge } from 'svelte-ant-design';
  import { ClockCircleOutlined } from 'svelte-ant-design/icons';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">count</span>
    <Badge count={5}>
      <span class="box"></span>
    </Badge>
  </div>
  <div class="field">
    <span class="caption">count is 0: nothing is shown</span>
    <Badge count={0}>
      <span class="box"></span>
    </Badge>
  </div>
  <div class="field">
    <span class="caption">count is 0, showZero</span>
    <Badge count={0} showZero>
      <span class="box"></span>
    </Badge>
  </div>
  <!-- A snippet replaces the red mark. -->
  <div class="field">
    <span class="caption">count is a snippet</span>
    <Badge>
      {#snippet count()}
        <span class="icon">
          <ClockCircleOutlined />
        </span>
      {/snippet}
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

  .icon {
    display: inline-flex;
    border-radius: 50%;
    background: var(--ads-color-bg-container);
    color: var(--ads-color-danger-text);
    font-size: 14px;
  }
</style>
