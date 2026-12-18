<script lang="ts">
  import { Button, Card, CardMeta } from 'svelte-ant-design';
  import { DeleteOutlined, EditOutlined, ShareAltOutlined } from 'svelte-ant-design/icons';
</script>

{#snippet edit()}
  <Button type="text" block aria-label="Edit">
    {#snippet icon()}
      <EditOutlined />
    {/snippet}
  </Button>
{/snippet}
{#snippet share()}
  <Button type="text" block aria-label="Share">
    {#snippet icon()}
      <ShareAltOutlined />
    {/snippet}
  </Button>
{/snippet}
{#snippet remove()}
  <Button type="text" block aria-label="Delete">
    {#snippet icon()}
      <DeleteOutlined />
    {/snippet}
  </Button>
{/snippet}

<div class="box">
  <Card actions={[edit, share, remove]}>
    <CardMeta title="Anna Novak" description="Designer, Prague">
      {#snippet avatar()}
        <span class="avatar" aria-hidden="true">AN</span>
      {/snippet}
    </CardMeta>
  </Card>
</div>

<style>
  .box {
    width: 100%;
    max-width: 300px;
  }

  .avatar {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #531dab;
    color: #fff;
  }
</style>
