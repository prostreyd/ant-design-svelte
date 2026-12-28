<script lang="ts">
  import { CardMeta, Tag } from 'svelte-ant-design';
  import { RocketTwoTone } from 'svelte-ant-design/icons';

  let { online }: { online: boolean } = $props();
</script>

<CardMeta title="Production">
  {#snippet avatar()}
    <RocketTwoTone style="font-size: 44px" />
  {/snippet}
  {#snippet description()}
    <Tag color="blue">v2.4.0</Tag>
    <Tag color={online ? 'green' : 'default'}>{online ? 'Healthy' : 'Stopped'}</Tag>
  {/snippet}
</CardMeta>
