<script lang="ts">
  import { Button, Popconfirm } from 'svelte-ant-design';

  let saidTexts = $state('');
  let saidDanger = $state('');
  let saidSingle = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">okText, cancelText, cancelButtonProps</span>
    <Popconfirm
      title="Archive the project?"
      okText="Yes"
      cancelText="No"
      cancelButtonProps={{ type: 'text' }}
      onconfirm={() => (saidTexts = 'Yes')}
      oncancel={() => (saidTexts = 'No')}
    >
      <Button>Archive</Button>
    </Popconfirm>
    <span class="output" role="status">{saidTexts}</span>
  </div>

  <div class="field">
    <span class="caption">okButtonProps: danger; okType</span>
    <Popconfirm
      title="Remove the member?"
      okText="Remove"
      okType="primary"
      okButtonProps={{ danger: true }}
      onconfirm={() => (saidDanger = 'removed')}
    >
      <Button danger>Remove</Button>
    </Popconfirm>
    <span class="output" role="status">{saidDanger}</span>
  </div>

  <div class="field">
    <span class="caption">showCancel=&#123;false&#125;: one button, which takes the focus</span>
    <Popconfirm
      title="The file is saved."
      okText="Got it"
      showCancel={false}
      onconfirm={() => (saidSingle = 'read')}
    >
      <Button>Save</Button>
    </Popconfirm>
    <span class="output" role="status">{saidSingle}</span>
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

  .caption,
  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
