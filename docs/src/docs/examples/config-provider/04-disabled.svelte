<script lang="ts">
  import { Button, Checkbox, ConfigProvider, Input, Select, Switch } from 'svelte-ant-design';

  let disabled = $state(true);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">componentDisabled</span>
    <Switch bind:checked={disabled} aria-label="Disable the fields" />
  </div>
  <ConfigProvider componentDisabled={disabled}>
    <div class="field">
      <span class="caption">Fields and buttons without disabled of their own</span>
      <Input placeholder="Name" aria-label="Name" />
      <Select value="draft" options={[{ label: 'Draft', value: 'draft' }]} aria-label="State" />
      <Checkbox>Send a copy</Checkbox>
      <Button type="primary">Save</Button>
    </div>
    <div class="field">
      <span class="caption">disabled={'{false}'} wins over the provider</span>
      <Button disabled={false}>Help</Button>
    </div>
  </ConfigProvider>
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
