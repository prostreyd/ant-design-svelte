<script lang="ts">
  // A provider with a key for messages and notifications, and, when asked, the two hosts inside it.
  import ConfigProvider from '../../src/lib/ConfigProvider/ConfigProvider.svelte';
  import MessageHost from '../../src/lib/Message/MessageHost.svelte';
  import NotificationHost from '../../src/lib/Notification/NotificationHost.svelte';

  let {
    config = {},
    hosts = false,
    hostProps = {}
  }: { config?: Record<string, unknown>; hosts?: boolean; hostProps?: Record<string, unknown> } = $props();
</script>

<ConfigProvider {...config}>
  {#if hosts}
    <MessageHost {...hostProps} />
    <NotificationHost {...hostProps} />
  {/if}
</ConfigProvider>
