<script lang="ts">
  import { Button, Input, Space, SpaceItem } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">vertical</span>
    <!-- An element keeps its own width. -->
    <Space vertical>
      <Button>First</Button>
      <Button>The second one</Button>
    </Space>
  </div>

  <div class="field">
    <span class="caption">vertical with SpaceItem</span>
    <!-- A SpaceItem fills the width of the column. -->
    <Space vertical size="medium" style="width: 100%">
      <SpaceItem>
        <Input aria-label="Name" placeholder="Name" />
      </SpaceItem>
      <SpaceItem>
        <Button block type="primary">Send</Button>
      </SpaceItem>
    </Space>
  </div>
</div>

<style>
  .stack {
    display: grid;
    gap: 16px;
    width: 100%;
    max-width: 320px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 6px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
