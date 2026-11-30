<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';

  const languages = [
    { key: 'en', label: 'English' },
    { key: 'ru', label: 'Русский' },
    { key: 'zh', label: '中文' }
  ];

  let language = $state(['en']);
  let shown = $state(['en', 'zh']);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">menu.selectable: one choice, shown in the menu; the panel closes</span>
    <Dropdown
      trigger="click"
      menu={{ items: languages, selectable: true, selectedKeys: language, onselect: ({ selectedKeys }) => (language = selectedKeys) }}
    >
      <Button>Language</Button>
    </Dropdown>
    <span role="status">selected: {language.join(', ')}</span>
  </div>

  <div class="field">
    <span class="caption">selectable and multiple: the panel stays open while you choose</span>
    <Dropdown
      trigger="click"
      menu={{
        items: languages,
        selectable: true,
        multiple: true,
        selectedKeys: shown,
        onselect: ({ selectedKeys }) => (shown = selectedKeys),
        ondeselect: ({ selectedKeys }) => (shown = selectedKeys)
      }}
    >
      <Button>Show columns</Button>
    </Dropdown>
    <span role="status">selected: {shown.join(', ') || '(none)'}</span>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 6px;
    width: 100%;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
