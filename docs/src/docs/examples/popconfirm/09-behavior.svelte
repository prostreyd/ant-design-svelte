<script lang="ts">
  import { Button, Popconfirm } from 'svelte-ant-design';

  let label = $state<HTMLElement | null>(null);
  let box = $state<HTMLElement | null>(null);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">trigger=&#123;['click', 'contextMenu']&#125;: a click or the context menu</span>
    <Popconfirm title="Duplicate the row?" trigger={['click', 'contextMenu']}>
      <Button>Click or right-click</Button>
    </Popconfirm>
  </div>

  <div class="field">
    <span class="caption">trigger="hover", mouseEnterDelay=&#123;0.5&#125;, mouseLeaveDelay=&#123;0.3&#125;</span>
    <Popconfirm title="Pin the note?" trigger="hover" mouseEnterDelay={0.5} mouseLeaveDelay={0.3}>
      <Button>Hover me</Button>
    </Popconfirm>
  </div>

  <div class="field">
    <span class="caption">anchor: the question stands at the label</span>
    <span class="tag" bind:this={label}>Draft</span>
    <Popconfirm title="Publish the draft?" anchor={label} placement="right">
      <Button size="small">Publish</Button>
    </Popconfirm>
  </div>

  <div class="field">
    <span class="caption">container (the box below), zIndex, destroyOnHidden, autoAdjustOverflow=&#123;false&#125;</span>
    <div class="box" bind:this={box}>
      {#if box}
        <Popconfirm
          title="Clear the box?"
          container={box}
          zIndex={10}
          destroyOnHidden
          autoAdjustOverflow={false}
          placement="bottom"
        >
          <Button>Clear</Button>
        </Popconfirm>
      {/if}
    </div>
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

  .tag {
    padding: 0 7px;
    border: 1px solid var(--ads-color-border);
    border-radius: 4px;
    font-size: 12px;
    line-height: 20px;
  }

  /* The container of the question: it moves with the box. */
  .box {
    position: relative;
    box-sizing: border-box;
    justify-self: stretch;
    display: flex;
    justify-content: center;
    padding: 12px 12px 120px;
    border: 1px dashed var(--ads-color-border);
    border-radius: 8px;
  }
</style>
