<script lang="ts">
  import { Button, ConfigProvider, Input } from 'svelte-ant-design';
</script>

<ConfigProvider theme={{ token: { colorPrimary: '#722ed1' } }} componentSize="large">
  <div class="stack">
    <div class="field">
      <span class="caption">Outer provider: purple, large</span>
      <div class="row">
        <Button type="primary">Publish</Button>
        <Input placeholder="Title" aria-label="Title" />
      </div>
    </div>
    <ConfigProvider theme={{ algorithm: 'dark' }} componentSize="small">
      <div class="field panel">
        <span class="caption">Inner provider: dark and small; the purple comes from the outer one</span>
        <div class="row">
          <Button type="primary">Publish</Button>
          <Input placeholder="Title" aria-label="Title in the dark part" />
        </div>
      </div>
    </ConfigProvider>
  </div>
</ConfigProvider>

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

  .panel {
    padding: 16px;
    border-radius: 8px;
    background: var(--ads-color-bg-container);
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
