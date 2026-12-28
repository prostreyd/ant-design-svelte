<script lang="ts">
  import { Button, Space } from 'svelte-ant-design';
  import { CaretRightOutlined, PauseOutlined, ReloadOutlined } from 'svelte-ant-design/icons';

  let { seconds = $bindable(1500) } = $props();
  let end = $state(0);

  function toggle() {
    if (!seconds) seconds = 1500;
    end = end ? 0 : Date.now() + seconds * 1000;
  }

  $effect(() => {
    if (!end) return;
    const timer = setInterval(() => {
      seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      if (!seconds) end = 0;
    }, 250);
    return () => clearInterval(timer);
  });
</script>

<Space>
  <Button type="primary" onclick={toggle}>
    {#if end}<PauseOutlined /> Pause{:else}<CaretRightOutlined /> Start{/if}
  </Button>
  <Button aria-label="Reset timer" onclick={() => { end = 0; seconds = 1500; }}>
    <ReloadOutlined /> Reset
  </Button>
</Space>
