<script lang="ts">
  import { Alert } from 'svelte-ant-design';
  import { GiftOutlined, WifiOutlined } from 'svelte-ant-design/icons';
</script>

<div class="stack">
  <Alert type="success" showIcon title="A gift card is waiting for you">
    {#snippet icon()}
      <GiftOutlined label="" />
    {/snippet}
  </Alert>
  <Alert
    type="warning"
    showIcon
    title="You are offline"
    description="Changes stay on this device and are sent when the connection is back."
  >
    {#snippet icon()}
      <WifiOutlined label="" />
    {/snippet}
  </Alert>
  <Alert showIcon icon="§" title="The terms of delivery have changed" />
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }
</style>
