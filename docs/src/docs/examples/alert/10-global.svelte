<script lang="ts">
  import { Alert, ConfigProvider } from 'svelte-ant-design';
  import { BulbOutlined } from 'svelte-ant-design/icons';
</script>

{#snippet bulb()}
  <BulbOutlined label="" />
{/snippet}

<ConfigProvider alert={{ variant: 'filled', closable: true, infoIcon: bulb }}>
  <div class="stack">
    <Alert showIcon title="Press Ctrl and K to search from any page" />
    <Alert type="success" showIcon title="Your search is saved" />
    <Alert variant="outlined" closable={false} title="Its own variant and closable win" />
  </div>
</ConfigProvider>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }
</style>
