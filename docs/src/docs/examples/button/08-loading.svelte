<script lang="ts">
  import { Button } from 'svelte-ant-design';
  import { DownloadOutlined, SyncOutlined } from 'svelte-ant-design/icons';

  let saving = $state(false);
  function save() {
    saving = true;
    setTimeout(() => (saving = false), 2000);
  }

  let downloading = $state(false);
  function download() {
    downloading = true;
    setTimeout(() => (downloading = false), 2000);
  }
</script>

{#snippet downloadIcon()}
  <DownloadOutlined />
{/snippet}

{#snippet syncIcon()}
  <SyncOutlined spin />
{/snippet}

<Button type="primary" loading={saving} onclick={save}>Click me</Button>
<Button icon={downloadIcon} loading={downloading} onclick={download}>Download</Button>
<Button loading>Loading</Button>
<Button loading={{ delay: 500 }}>Delayed</Button>
<Button loading={{ icon: syncIcon }}>Syncing</Button>
