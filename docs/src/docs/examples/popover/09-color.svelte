<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';

  const presets = ['pink', 'red', 'yellow', 'orange', 'cyan', 'green', 'blue', 'purple', 'geekblue', 'magenta', 'volcano', 'gold', 'lime'];
</script>

<div class="stack">
  <!-- The 13 presets of Tooltip; the text is black or white, whichever reads better on the color. -->
  <div class="field">
    <span class="caption">preset colors</span>
    <div class="row">
      {#each presets as color (color)}
        <Popover {color} title={color} content="Preset color">
          <Button>{color}</Button>
        </Popover>
      {/each}
    </div>
  </div>

  <!-- Any CSS color; the text color follows the same rule. -->
  <div class="field">
    <span class="caption">custom colors</span>
    <div class="row">
      <Popover color="#f50" title="#f50" content="Custom color">
        <Button>#f50</Button>
      </Popover>
      <Popover color="#87d068" title="#87d068" content="Custom color">
        <Button>#87d068</Button>
      </Popover>
    </div>
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 12px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .caption {
    font-size: 12px;
    color: var(--ads-color-text-secondary);
  }
</style>
