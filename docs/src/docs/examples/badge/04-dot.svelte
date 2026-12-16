<script lang="ts">
  import { Badge } from 'svelte-ant-design';
  import { NotificationOutlined } from 'svelte-ant-design/icons';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">On an icon</span>
    <Badge dot title="New notifications">
      <NotificationOutlined />
    </Badge>
  </div>
  <div class="field">
    <span class="caption">On a text</span>
    <Badge dot>Release notes</Badge>
  </div>
  <div class="field">
    <span class="caption">On a box</span>
    <Badge dot>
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
