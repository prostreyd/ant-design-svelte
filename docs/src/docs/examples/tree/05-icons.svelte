<script lang="ts">
  import { Tree, type TreeNodeInfo } from 'svelte-ant-design';
  import { DownOutlined, FrownOutlined, MehOutlined, SmileOutlined } from 'svelte-ant-design/icons';
</script>

{#snippet smile()}
  <SmileOutlined label="" />
{/snippet}
{#snippet face(node: TreeNodeInfo)}
  {#if node.selected}
    <FrownOutlined label="" />
  {:else}
    <MehOutlined label="" />
  {/if}
{/snippet}
{#snippet down()}
  <DownOutlined label="" />
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">showIcon: icons of nodes; switcherIcon: your own expand mark</span>
    <Tree
      aria-label="Moods"
      showIcon
      switcherIcon={down}
      defaultExpandAll
      selectedKeys={['two']}
      icon={face}
      treeData={[
        {
          key: 'all',
          title: 'Moods',
          icon: smile,
          children: [
            { key: 'one', title: 'first' },
            { key: 'two', title: 'second' }
          ]
        }
      ]}
    />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
    max-width: 360px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
