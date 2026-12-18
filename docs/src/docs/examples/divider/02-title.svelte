<script lang="ts">
  import { Divider } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">titlePlacement="start"</span>
    <Divider titlePlacement="start">Shipping address</Divider>
  </div>
  <div class="field">
    <span class="caption">titlePlacement="center" (the default)</span>
    <Divider>Payment</Divider>
  </div>
  <div class="field">
    <span class="caption">titlePlacement="end"</span>
    <Divider titlePlacement="end">Order summary</Divider>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
