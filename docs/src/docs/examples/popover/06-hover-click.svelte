<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';

  let clicked = $state(false);
  let hovered = $state(false);
  // A tap also sends the mouse events of a hover. On a touch screen a tap is the click: only the click card opens.
  let touch = false;
</script>

<!-- Two popovers on one button: a hover card with a hint, and a click card with the actions. While the click card is open,
     the hover card stays closed. -->
<Popover
  title="Hover title"
  content="Click the button for the actions."
  trigger="hover"
  bind:open={() => hovered, (next) => (hovered = next && !clicked && !touch)}
>
  <Popover
    title="Click title"
    trigger="click"
    bind:open={
      () => clicked,
      (next) => {
        clicked = next;
        if (next) hovered = false;
      }
    }
  >
    {#snippet content()}
      <Button size="small" onclick={() => (clicked = false)}>Close</Button>
    {/snippet}
    <Button onpointerenter={(event: PointerEvent) => (touch = event.pointerType === 'touch')}>Hover and click</Button>
  </Popover>
</Popover>
