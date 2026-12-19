<script lang="ts">
  import { Button, ConfigProvider, Divider, Input, Tag } from 'svelte-ant-design';
</script>

<!-- One key per component: its look and the defaults of some props, for every instance inside. -->
<ConfigProvider
  button={{ shape: 'round' }}
  tag={{ variant: 'outlined', classNames: { root: 'roomy' } }}
  input={{ variant: 'filled' }}
  divider={{ variant: 'dashed' }}
>
  <div class="stack">
    <div class="field">
      <span class="caption">button: shape round</span>
      <div class="row">
        <Button type="primary">Order</Button>
        <Button>Later</Button>
      </div>
    </div>
    <div class="field">
      <span class="caption">tag: outlined, with a class of the key</span>
      <div class="row">
        <Tag>Fresh</Tag>
        <Tag color="green">In stock</Tag>
      </div>
    </div>
    <div class="field">
      <span class="caption">input: filled</span>
      <Input placeholder="Address" aria-label="Address" />
    </div>
    <div class="field">
      <span class="caption">divider: dashed; its own variant="solid" wins</span>
      <div class="lines">
        <Divider />
        <Divider variant="solid" />
      </div>
    </div>
  </div>
</ConfigProvider>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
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
  }

  .lines {
    justify-self: stretch;
  }

  /* The class the tag key gives to every tag. */
  :global(.roomy) {
    padding-inline: 12px;
  }
</style>
