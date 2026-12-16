<script lang="ts">
  import { Tag } from 'svelte-ant-design';
  import {
    CheckCircleOutlined,
    ClockCircleOutlined,
    CloseCircleOutlined,
    ExclamationCircleOutlined,
    MinusCircleOutlined,
    SyncOutlined
  } from 'svelte-ant-design/icons';

  const statuses = ['success', 'processing', 'error', 'warning', 'default'];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">Without an icon</span>
    <div class="row">
      {#each statuses as color (color)}
        <Tag {color}>{color}</Tag>
      {/each}
    </div>
  </div>
  <div class="field">
    <span class="caption">With an icon</span>
    <div class="row">
      <Tag color="success">
        {#snippet icon()}
          <CheckCircleOutlined />
        {/snippet}
        success
      </Tag>
      <Tag color="processing">
        {#snippet icon()}
          <SyncOutlined spin />
        {/snippet}
        processing
      </Tag>
      <Tag color="error">
        {#snippet icon()}
          <CloseCircleOutlined />
        {/snippet}
        error
      </Tag>
      <Tag color="warning">
        {#snippet icon()}
          <ExclamationCircleOutlined />
        {/snippet}
        warning
      </Tag>
      <Tag color="default">
        {#snippet icon()}
          <ClockCircleOutlined />
        {/snippet}
        waiting
      </Tag>
      <Tag color="default">
        {#snippet icon()}
          <MinusCircleOutlined />
        {/snippet}
        stop
      </Tag>
    </div>
  </div>
  <div class="field">
    <span class="caption">variant="solid"</span>
    <div class="row">
      {#each statuses as color (color)}
        <Tag {color} variant="solid">{color}</Tag>
      {/each}
    </div>
  </div>
  <div class="field">
    <span class="caption">variant="outlined"</span>
    <div class="row">
      {#each statuses as color (color)}
        <Tag {color} variant="outlined">{color}</Tag>
      {/each}
    </div>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 20px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-width: 100%;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    max-width: 100%;
  }
</style>
