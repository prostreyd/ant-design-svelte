<script lang="ts">
  import { ConfigProvider, Select, Tooltip, Button } from 'svelte-ant-design';

  let box = $state<HTMLElement>();
</script>

<div class="field">
  <span class="caption">container: the popups stay inside the scrolled box</span>
  <div class="box" bind:this={box}>
    <ConfigProvider container={box}>
      <div class="tall">
        <Select
          value="north"
          options={[
            { label: 'North', value: 'north' },
            { label: 'South', value: 'south' }
          ]}
          aria-label="Region"
        />
        <Tooltip placement="bottomLeft" title="Scroll to move the tip">
          <Button>Hint</Button>
        </Tooltip>
      </div>
    </ConfigProvider>
  </div>
</div>

<style>
  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  /* A popup moved into this box is placed against it: the box needs a position. */
  .box {
    position: relative;
    width: 260px;
    max-width: 100%;
    height: 160px;
    overflow: auto;
    border: 1px solid var(--ads-color-border);
    border-radius: 6px;
  }

  .tall {
    align-content: start;
    display: grid;
    justify-items: start;
    gap: 12px;
    padding: 16px;
    height: 320px;
  }
</style>
