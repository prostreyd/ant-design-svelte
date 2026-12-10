<script lang="ts">
  import { Button, Popconfirm, type PopoverPlacement } from 'svelte-ant-design';

  // The buttons stand in a ring with an empty middle, so a question beside a button has room. The question names its
  // placement.
  const top: Array<[PopoverPlacement, string]> = [['topLeft', 'TL'], ['top', 'Top'], ['topRight', 'TR']];
  const left: Array<[PopoverPlacement, string]> = [['leftTop', 'LT'], ['left', 'Left'], ['leftBottom', 'LB']];
  const right: Array<[PopoverPlacement, string]> = [['rightTop', 'RT'], ['right', 'Right'], ['rightBottom', 'RB']];
  const bottom: Array<[PopoverPlacement, string]> = [['bottomLeft', 'BL'], ['bottom', 'Bottom'], ['bottomRight', 'BR']];
</script>

{#snippet side(items: Array<[PopoverPlacement, string]>)}
  {#each items as [placement, label] (placement)}
    <Popconfirm title="Delete it? ({placement})" description="It cannot be undone." {placement}>
      <Button>{label}</Button>
    </Popconfirm>
  {/each}
{/snippet}

<div class="ring">
  <div class="top">{@render side(top)}</div>
  <div class="left">{@render side(left)}</div>
  <div class="right">{@render side(right)}</div>
  <div class="bottom">{@render side(bottom)}</div>
</div>

<style>
  /* A ring: a row on top, a column on each side, a row at the bottom. It shrinks with the screen. */
  .ring {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr) max-content;
    grid-template-areas:
      '. top .'
      'left . right'
      '. bottom .';
    gap: 12px;
    width: min(100%, 420px);
    margin-inline: auto;
    padding: 40px 0;
  }

  .top,
  .bottom {
    display: flex;
    justify-content: center;
    gap: 8px;
  }

  .left,
  .right {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .left {
    grid-area: left;
    align-items: flex-start;
  }

  .right {
    grid-area: right;
    align-items: flex-end;
  }

  .top {
    grid-area: top;
  }

  .bottom {
    grid-area: bottom;
  }
</style>
