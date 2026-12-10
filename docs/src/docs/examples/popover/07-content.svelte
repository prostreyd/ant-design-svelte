<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';
</script>

{#snippet richTitle()}<strong>Order</strong> #1024{/snippet}
{#snippet details()}
  <dl class="details">
    <dt>Status</dt>
    <dd>Shipped</dd>
    <dt>Arrives</dt>
    <dd>Friday</dd>
  </dl>
{/snippet}

<div class="stack">
  <!-- Snippets for both parts: any markup. -->
  <div class="field">
    <span class="caption">title and content as snippets</span>
    <Popover title={richTitle} content={details}>
      <Button>Order details</Button>
    </Popover>
  </div>

  <!-- Only content: no title part. Give a title when the card has controls, so that the dialog has a name. -->
  <div class="field">
    <span class="caption">content only</span>
    <Popover content="A card without a title.">
      <Button>Content only</Button>
    </Popover>
  </div>

  <!-- A number is shown, 0 too. -->
  <div class="field">
    <span class="caption">numbers</span>
    <Popover title="Unread" content={0}>
      <Button>Messages</Button>
    </Popover>
  </div>

  <!-- Both empty: the popover never opens and puts nothing on the button. -->
  <div class="field">
    <span class="caption">empty title and content</span>
    <Popover title="" content="">
      <Button>Nothing to show</Button>
    </Popover>
  </div>
</div>

<style>
  .details {
    display: grid;
    grid-template-columns: max-content max-content;
    gap: 4px 12px;
    margin: 0;
  }

  .details dd {
    margin: 0;
  }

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
</style>
