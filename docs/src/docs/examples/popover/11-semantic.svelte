<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';
</script>

<div class="stack">
  <!-- root: the positioned element, which carries the shadow and holds the card and the arrow; then title and content.
       A border on the container would go round the card only: the arrow is next to the card, not inside it. To outline the
       whole shape, set the shadow token on the root: drop-shadows without blur draw a line round the card and the arrow. -->
  <div class="field">
    <span class="caption">classNames</span>
    <Popover
      title="With classes"
      content="The outline goes round the arrow too."
      classNames={{ root: 'po-demo-root', title: 'po-demo-title', content: 'po-demo-content' }}
    >
      <Button>classNames</Button>
    </Popover>
  </div>

  <!-- styles are inline styles per part; custom properties work too. A color set on the root reaches the arrow as well. -->
  <div class="field">
    <span class="caption">styles</span>
    <Popover
      title="With styles"
      content="A light blue card."
      styles={{
        root: { '--ads-popover-bg': '#f0f5ff', '--ads-popover-color': 'rgba(0, 0, 0, 0.88)', '--ads-popover-title-color': '#1d39c4' },
        content: { 'font-style': 'italic' }
      }}
    >
      <Button>styles</Button>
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
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  .caption {
    font-size: 12px;
    color: var(--ads-color-text-secondary);
  }

  /* The root has the filter in its inline style (the shadow token), so a class changes the token, not the filter. Four
     drop-shadows of 2 px without blur make the outline, the last one is the shadow. */
  :global(.po-demo-root) {
    --ads-popover-shadow: drop-shadow(2px 0 0 #faad14) drop-shadow(-2px 0 0 #faad14) drop-shadow(0 2px 0 #faad14)
      drop-shadow(0 -2px 0 #faad14) drop-shadow(0 6px 16px rgb(0 0 0 / 12%));
  }

  :global(.po-demo-title) {
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  :global(.po-demo-content) {
    padding-inline-start: 8px;
    border-inline-start: 2px solid #faad14;
  }
</style>
