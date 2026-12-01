<script lang="ts">
  import { Button, Input, InputPassword, InputSearch, Select, SpaceCompact } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">block: Input and Button</span>
    <SpaceCompact block>
      <Input aria-label="Link" placeholder="Paste a link" />
      <Button type="primary">Shorten</Button>
    </SpaceCompact>
  </div>

  <div class="field">
    <span class="caption">Select and InputSearch</span>
    <SpaceCompact block>
      <Select aria-label="Section" value="Docs" options={['Docs', 'Blog']} style="width: 100px" />
      <InputSearch aria-label="Search" placeholder="Search" enterButton />
    </SpaceCompact>
  </div>

  <div class="field">
    <span class="caption">InputPassword and two buttons</span>
    <SpaceCompact block>
      <InputPassword aria-label="Token" value="secret" />
      <Button>Copy</Button>
      <Button danger>Revoke</Button>
    </SpaceCompact>
  </div>
</div>

<style>
  .stack {
    display: grid;
    gap: 16px;
    width: 100%;
    max-width: 420px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
