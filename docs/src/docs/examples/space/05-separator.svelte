<script lang="ts">
  import { Checkbox, Space, SpaceItem } from 'svelte-ant-design';

  let archive = $state(false);
</script>

{#snippet dot()}
  <span aria-hidden="true">•</span>
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">separator="|"</span>
    <!-- Each SpaceItem draws the separator before itself; the first one shows none. -->
    <Space separator="|">
      <SpaceItem>
        <a href="#api">Profile</a>
      </SpaceItem>
      <SpaceItem>
        <a href="#api">Settings</a>
      </SpaceItem>
      {#if archive}
        <SpaceItem>
          <a href="#api">Archive</a>
        </SpaceItem>
      {/if}
      <SpaceItem>
        <a href="#api">Sign out</a>
      </SpaceItem>
    </Space>
    <Checkbox bind:checked={archive}>Show the archive link</Checkbox>
  </div>

  <div class="field">
    <span class="caption">separator as a snippet</span>
    <Space separator={dot} size="medium">
      <SpaceItem>Draft</SpaceItem>
      <SpaceItem>3 pages</SpaceItem>
      <SpaceItem>Updated today</SpaceItem>
    </Space>
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
