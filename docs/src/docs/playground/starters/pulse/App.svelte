<script lang="ts">
  import { Badge, Card, Divider } from 'svelte-ant-design';
  import Nested from './nested.svelte';
  import MyComponent from './my-component.svelte';

  let online = $state(true);
</script>

<Card title="API Gateway"
    style="width: 100%; max-width: 360px; margin: auto">
  {#snippet extra()}
    <Badge
      status={online ? 'success' : 'default'}
      text={online ? 'Online' : 'Offline'}
    />
  {/snippet}

  <Nested {online} />
  <Divider />
  <MyComponent bind:online />
</Card>
