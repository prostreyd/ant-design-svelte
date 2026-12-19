<script lang="ts">
  import { Button, ConfigProvider, DatePicker, Input, RadioGroup, Select } from 'svelte-ant-design';

  let size = $state<'small' | 'medium' | 'large'>('small');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">componentSize</span>
    <RadioGroup
      bind:value={size}
      optionType="button"
      options={['small', 'medium', 'large']}
      aria-label="Size"
    />
  </div>
  <ConfigProvider componentSize={size}>
    <div class="field">
      <span class="caption">Button, Input, Select and DatePicker without a size of their own</span>
      <div class="row">
        <Button type="primary">Search</Button>
        <Input placeholder="City" aria-label="City" />
        <Select
          value="all"
          options={[{ label: 'All countries', value: 'all' }]}
          aria-label="Country"
        />
        <DatePicker />
      </div>
    </div>
    <div class="field">
      <span class="caption">A button with size="large" keeps its own</span>
      <Button size="large">Large</Button>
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

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
