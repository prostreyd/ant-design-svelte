<script lang="ts">
  import { Button, Drawer, Select, type SelectValue } from 'svelte-ant-design';

  let open = $state(false);
  let city = $state<SelectValue | undefined>('lisbon');
</script>

<!-- The list of a Select opens above the Drawer and takes typing, Escape closes the list first and the Drawer on the second press. -->
<div class="stack">
  <Button onclick={() => (open = true)}>A Drawer with a Select</Button>
  <Drawer bind:open title="Where to?">
    <div class="field">
      <span class="caption">City</span>
      <Select
        aria-label="City"
        showSearch
        options={['lisbon', 'porto', 'faro']}
        bind:value={city}
        style="width: 200px"
      />
    </div>
  </Drawer>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
