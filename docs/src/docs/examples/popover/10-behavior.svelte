<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';

  let host = $state<HTMLElement>();
  let target = $state<HTMLElement | null>(null);
  let anchorOpen = $state(false);
</script>

<div class="stack">
  <!-- Delays in seconds: the card waits before it shows and before it hides. -->
  <div class="field">
    <span class="caption">mouseEnterDelay: 0.5, mouseLeaveDelay: 1</span>
    <Popover
      title="Slow"
      content="Shows after half a second."
      mouseEnterDelay={0.5}
      mouseLeaveDelay={1}
      trigger="hover"
    >
      <Button>Delays</Button>
    </Popover>
  </div>

  <!-- anchor: the card stands at another element than its child (here, the tag next to the button). With trigger={[]} only
       the parent opens it, and a press outside does not close it. The button is the child, so it gets aria-expanded. -->
  <div class="field">
    <span class="caption">anchor</span>
    <div class="row">
      <Popover
        bind:open={anchorOpen}
        title="Anchored"
        content="Placed at the tag."
        anchor={target}
        trigger={[]}
        placement="bottom"
      >
        <Button onclick={() => (anchorOpen = !anchorOpen)}>{anchorOpen ? 'Hide' : 'Show'} at the tag</Button>
      </Popover>
      <span class="tag" bind:this={target}>Here</span>
    </div>
  </div>

  <!-- autoAdjustOverflow={false}: the card keeps its side even where there is no room. -->
  <div class="field">
    <span class="caption">autoAdjustOverflow: false</span>
    <Popover
      title="Stays on the left"
      content="Even off the screen."
      placement="left"
      autoAdjustOverflow={false}
    >
      <Button>Never flips</Button>
    </Popover>
  </div>

  <!-- container: the card is moved into this element instead of the end of the page (it scrolls with it). -->
  <div class="field" bind:this={host}>
    <span class="caption">container</span>
    <Popover
      title="In the container"
      content="A child of the box around the button."
      container={host}
    >
      <Button>In its container</Button>
    </Popover>
  </div>

  <!-- destroyOnHidden: the content is made again at every opening. -->
  <div class="field">
    <span class="caption">destroyOnHidden</span>
    <Popover title="Fresh" content="Removed when closed." destroyOnHidden>
      <Button>Removed on close</Button>
    </Popover>
  </div>

  <!-- zIndex: above or below other layers (the popover layer is 1030). -->
  <div class="field">
    <span class="caption">zIndex: 2000</span>
    <Popover title="On top" content="z-index 2000." zIndex={2000}>
      <Button>Higher layer</Button>
    </Popover>
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 12px;
  }

  .field {
    position: relative;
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

  .tag {
    padding: 1px 8px;
    border: 1px solid var(--ads-color-border);
    border-radius: 4px;
  }

  .caption {
    font-size: 12px;
    color: var(--ads-color-text-secondary);
  }
</style>
