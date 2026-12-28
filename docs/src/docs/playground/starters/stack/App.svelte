<script lang="ts">
  import { Card, ConfigProvider, Divider, Tag } from 'svelte-ant-design';
  import Nested from './nested.svelte';
  import MyComponent from './my-component.svelte';

  let mode = $state('Balanced');
</script>

<ConfigProvider theme={{ token: { colorPrimary: '#7153dc' } }}>
  <Card title="Cloud Core"
    style="width: 100%; max-width: 360px; margin: auto">
    {#snippet extra()}<Tag color="purple">{mode}</Tag>{/snippet}
    <Nested {mode} />
    <Divider />
    <MyComponent bind:mode />
  </Card>
</ConfigProvider>
