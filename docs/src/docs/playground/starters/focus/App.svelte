<script lang="ts">
  import { Card, ConfigProvider, Divider, Tag } from 'svelte-ant-design';
  import Nested from './nested.svelte';
  import MyComponent from './my-component.svelte';

  let seconds = $state(25 * 60);
</script>

<ConfigProvider theme={{ algorithm: 'dark', token: { colorPrimary: '#da5732' } }}>
  <Card title="Focus" style="width: 100%; max-width: 360px; margin: auto">
    {#snippet extra()}
      <Tag color="volcano">25 min</Tag>
    {/snippet}
    <Nested {seconds} />
    <Divider />
    <MyComponent bind:seconds />
  </Card>
</ConfigProvider>
