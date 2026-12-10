<script lang="ts">
  import { Button, Popconfirm } from 'svelte-ant-design';
</script>

<!-- Everything about the card itself is Popover's: color, arrow, trigger, container, zIndex and the others. -->
<div class="stack">
  <div class="field">
    <span class="caption">color="geekblue"</span>
    <Popconfirm title="Publish now?" color="geekblue">
      <Button>Publish</Button>
    </Popconfirm>
  </div>

  <div class="field">
    <span class="caption">arrow=&#123;false&#125;, placement="bottomLeft"</span>
    <Popconfirm title="Reset the filters?" arrow={false} placement="bottomLeft">
      <Button>Reset</Button>
    </Popconfirm>
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
