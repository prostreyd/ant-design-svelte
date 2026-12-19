<script lang="ts">
  import { ConfigProvider, DatePicker, Empty, Pagination, Popconfirm, Button, RadioGroup } from 'svelte-ant-design';
  import en from 'svelte-ant-design/locales/en';
  import ru from 'svelte-ant-design/locales/ru';
  import zhCn from 'svelte-ant-design/locales/zh-cn';

  const languages = { en, ru, 'zh-cn': zhCn };
  let language = $state<keyof typeof languages>('ru');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">locale</span>
    <RadioGroup
      bind:value={language}
      optionType="button"
      options={[
        { label: 'English', value: 'en' },
        { label: 'Русский', value: 'ru' },
        { label: '中文', value: 'zh-cn' }
      ]}
      aria-label="Language"
    />
  </div>
  <ConfigProvider locale={languages[language]}>
    <div class="field">
      <span class="caption">Pagination</span>
      <Pagination total={85} showSizeChanger showQuickJumper />
    </div>
    <div class="field">
      <span class="caption">DatePicker</span>
      <DatePicker />
    </div>
    <div class="field">
      <span class="caption">Popconfirm</span>
      <Popconfirm title="Delete the draft?">
        <Button danger>Delete</Button>
      </Popconfirm>
    </div>
    <div class="field">
      <span class="caption">Empty</span>
      <Empty image="simple" />
    </div>
  </ConfigProvider>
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
