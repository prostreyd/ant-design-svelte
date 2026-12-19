<script lang="ts">
  import { Button, Checkbox, ConfigProvider, Input, Pagination, RadioGroup, Switch } from 'svelte-ant-design';

  let colorPrimary = $state('#00b96b');
  let borderRadius = $state(2);
  let dark = $state(false);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">theme.token.colorPrimary</span>
    <RadioGroup
      bind:value={colorPrimary}
      optionType="button"
      options={[
        { label: 'Blue', value: '#1677ff' },
        { label: 'Green', value: '#00b96b' },
        { label: 'Purple', value: '#722ed1' }
      ]}
      aria-label="Primary color"
    />
  </div>
  <div class="field">
    <span class="caption">theme.token.borderRadius</span>
    <RadioGroup
      bind:value={borderRadius}
      optionType="button"
      options={[0, 2, 6, 12]}
      aria-label="Corner radius"
    />
  </div>
  <div class="field">
    <span class="caption">theme.algorithm: 'dark'</span>
    <Switch bind:checked={dark} aria-label="Dark" />
  </div>
  <!-- Without algorithm the part keeps the palette of the page: 'default' would make it light on a dark page. -->
  <ConfigProvider theme={{ token: { colorPrimary, borderRadius }, algorithm: dark ? 'dark' : undefined }}>
    <div class="panel">
      <div class="row">
        <Button type="primary">Save</Button>
        <Button>Cancel</Button>
        <Switch checked aria-label="Notifications" />
        <Checkbox checked>Remember me</Checkbox>
      </div>
      <Input placeholder="Search the catalog" aria-label="Search" />
      <Pagination total={50} aria-label="Pages of the catalog" />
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

  /* The panel takes the page color of the theme, so the dark palette shows. */
  .panel {
    display: grid;
    justify-items: start;
    gap: 12px;
    padding: 16px;
    border-radius: 8px;
    background: var(--ads-color-bg-container);
    color: var(--ads-color-text);
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
