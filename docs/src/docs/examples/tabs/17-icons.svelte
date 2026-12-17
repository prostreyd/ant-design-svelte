<script lang="ts">
  import { Switch, TabPane, Tabs } from 'svelte-ant-design';
  import { DeleteOutlined, FileAddOutlined, LockOutlined } from 'svelte-ant-design/icons';

  let hideAdd = $state(false);
</script>

<div class="stack">
  <label>
    <Switch bind:checked={hideAdd} />
    hideAdd
  </label>
  <Tabs type="editable-card" {hideAdd} {addIcon} {removeIcon} aria-label="Reports">
    <TabPane key="a" label="May">The report of May.</TabPane>
    <TabPane key="b" label="June" {closeIcon}>This tab has an icon of its own.</TabPane>
    <TabPane key="c" label="Year" closeIcon={null}>This tab has no close button.</TabPane>
  </Tabs>
</div>

{#snippet addIcon()}
  <FileAddOutlined />
{/snippet}

{#snippet removeIcon()}
  <DeleteOutlined />
{/snippet}

{#snippet closeIcon()}
  <LockOutlined />
{/snippet}

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }
</style>
