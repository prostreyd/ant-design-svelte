<script lang="ts">
  import { Button, Popover, type PopoverPlacement } from 'svelte-ant-design';

  // The buttons stand in a ring, and the middle is empty, so a card beside a button has room. The label is short; the card
  // names the placement.
  const top: Array<[PopoverPlacement, string]> = [['topLeft', 'TL'], ['top', 'Top'], ['topRight', 'TR']];
  const left: Array<[PopoverPlacement, string]> = [['leftTop', 'LT'], ['left', 'Left'], ['leftBottom', 'LB']];
  const right: Array<[PopoverPlacement, string]> = [['rightTop', 'RT'], ['right', 'Right'], ['rightBottom', 'RB']];
  const bottom: Array<[PopoverPlacement, string]> = [['bottomLeft', 'BL'], ['bottom', 'Bottom'], ['bottomRight', 'BR']];
</script>

{#snippet side(items: Array<[PopoverPlacement, string]>)}
  {#each items as [placement, label] (placement)}
    <Popover title={placement} content="Content" {placement}>
      <Button>{label}</Button>
    </Popover>
  {/each}
{/snippet}

<div class="ring">
  <div class="top">{@render side(top)}</div>
  <div class="left">{@render side(left)}</div>
  <div class="right">{@render side(right)}</div>
  <div class="bottom">{@render side(bottom)}</div>
</div>

<style>
  /* A ring: a row on top, a column on each side, a row at the bottom. It shrinks with the screen, so the page does not
     scroll sideways on a phone. */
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
    align-items: flex-start;
  }

  .right {
    align-items: flex-end;
  }

  .top {
    grid-area: top;
  }

  .left {
    grid-area: left;
  }

  .right {
    grid-area: right;
  }

  .bottom {
    grid-area: bottom;
  }
</style>
