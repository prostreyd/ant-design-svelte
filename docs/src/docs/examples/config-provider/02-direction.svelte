<script lang="ts">
  import { ConfigProvider, Input, Pagination, RadioGroup, Select, Tooltip, Button } from 'svelte-ant-design';

  let direction = $state<'ltr' | 'rtl'>('rtl');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">direction</span>
    <RadioGroup
      bind:value={direction}
      optionType="button"
      options={[
        { label: 'Left to right', value: 'ltr' },
        { label: 'Right to left', value: 'rtl' }
      ]}
      aria-label="Direction"
    />
  </div>
  <ConfigProvider {direction}>
    <div class="field">
      <span class="caption">Input with a prefix</span>
      <Input prefix="@" placeholder="User name" aria-label="User name" />
    </div>
    <div class="field">
      <span class="caption">Select: its list opens in the same direction</span>
      <Select
        value="tea"
        options={[
          { label: 'Tea', value: 'tea' },
          { label: 'Coffee', value: 'coffee' }
        ]}
        aria-label="Drink"
      />
    </div>
    <div class="field">
      <span class="caption">Tooltip: the tip moves to the body and keeps the direction</span>
      <Tooltip title="Saved two minutes ago">
        <Button>Status</Button>
      </Tooltip>
    </div>
    <div class="field">
      <span class="caption">Pagination: the arrows turn</span>
      <Pagination total={50} aria-label="Pages of the list" />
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
