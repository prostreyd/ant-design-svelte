<script lang="ts">
  import { Alert } from 'svelte-ant-design';
  import { CheckOutlined } from 'svelte-ant-design/icons';
</script>

{#snippet check()}
  <CheckOutlined label="" />
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">A text: it is the name of the button too</span>
    <Alert title="We use cookies to keep your cart" closable={{ closeIcon: 'Got it' }} />
  </div>
  <div class="field">
    <span class="caption">An icon of your own needs aria-label</span>
    <Alert
      type="success"
      title="Three photos are uploaded"
      closable={{ closeIcon: check, 'aria-label': 'Mark as read' }}
    />
  </div>
  <div class="field">
    <span class="caption">disabled</span>
    <Alert type="warning" title="The backup is still running" closable={{ disabled: true }} />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
  }

  .field > :global(.ads-alert) {
    justify-self: stretch;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
