<script lang="ts">
  import { Button, Input, SpaceAddon, SpaceCompact } from 'svelte-ant-design';

  let site = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">SpaceAddon before and after a field</span>
    <SpaceCompact block>
      <SpaceAddon>https://</SpaceAddon>
      <Input bind:value={site} aria-label="Site name" placeholder="my-site" />
      <SpaceAddon>.example.com</SpaceAddon>
    </SpaceCompact>
    <span role="status">{site ? `https://${site}.example.com` : ''}</span>
  </div>

  <div class="field">
    <span class="caption">with a button</span>
    <SpaceCompact>
      <SpaceAddon>$</SpaceAddon>
      <Input aria-label="Amount" inputmode="decimal" placeholder="0.00" style="width: 140px" />
      <Button type="primary">Pay</Button>
    </SpaceCompact>
  </div>
</div>

<style>
  .stack {
    display: grid;
    gap: 16px;
    width: 100%;
    max-width: 420px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 6px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
