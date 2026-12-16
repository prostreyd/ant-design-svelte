<script lang="ts">
  import { Button, Popconfirm } from 'svelte-ant-design';
  import { QuestionCircleOutlined } from 'svelte-ant-design/icons';
</script>

{#snippet question()}
  <QuestionCircleOutlined style="color: #ff4d4f" />
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">icon: a snippet</span>
    <Popconfirm title="Delete the task?" icon={question}>
      <Button danger>Delete</Button>
    </Popconfirm>
  </div>

  <div class="field">
    <span class="caption">icon=&#123;null&#125;: no mark</span>
    <Popconfirm title="Leave the page?" icon={null}>
      <Button>Leave</Button>
    </Popconfirm>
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
    gap: 6px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
