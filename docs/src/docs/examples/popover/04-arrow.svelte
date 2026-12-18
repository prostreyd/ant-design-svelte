<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';
</script>

<!-- pointAtCenter matters only for a card aligned to an edge of its trigger (topLeft, bottomRight, leftTop, …): the card stays
     where it is, and the arrow moves from near the corner of the card to the middle of the trigger. With top, bottom, left or
     right the card is centered anyway, so it changes nothing. A wide trigger shows the difference. -->
<div class="stack">
  <div class="field wide">
    <span class="caption">placement="topLeft", the arrow by default: near the corner of the card</span>
    <Popover
      title="Title"
      content="The arrow points at the left part of the button."
      placement="topLeft"
    >
      <Button block>A wide trigger</Button>
    </Popover>
  </div>

  <div class="field wide">
    <span class="caption">placement="topLeft", arrow: pointAtCenter: at the middle of the trigger</span>
    <Popover
      title="Title"
      content="The arrow points at the middle of the button."
      placement="topLeft"
      arrow={{ pointAtCenter: true }}
    >
      <Button block>A wide trigger</Button>
    </Popover>
  </div>

  <div class="field">
    <span class="caption">arrow: false</span>
    <Popover title="Title" content="A card without an arrow." arrow={false}>
      <Button>No arrow</Button>
    </Popover>
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 12px;
    width: 100%;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  /* The trigger is as wide as the field, so that its edge and its middle are far apart. */
  .wide {
    justify-items: stretch;
    width: min(100%, 320px);
  }

  .caption {
    font-size: 12px;
    color: var(--ads-color-text-secondary);
  }
</style>
