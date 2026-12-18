<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';

  let controlled = $state(false);
  let staying = $state(false);
  let picked = $state(0);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">bind:open with trigger=&#123;[]&#125;: another button opens and closes it; a choice and Escape close it too</span>
    <div class="row">
      <Dropdown
        bind:open={controlled}
        trigger={[]}
        menu={{ items: [{ key: 'a', label: 'Action' }] }}
      >
        <Button>Controlled</Button>
      </Dropdown>
      <Button
        type="primary"
        onclick={() => (controlled = !controlled)}
      >
        {controlled ? 'Close' : 'Open'} it
      </Button>
    </div>
    <span role="status">open: {controlled}</span>
  </div>

  <div class="field">
    <span class="caption">Keep it open after a choice: with bind:open, set it back when source is 'menu'</span>
    <Dropdown
      trigger="click"
      bind:open={staying}
      onopenchange={(next, { source }) => {
        if (source === 'menu') staying = true;
      }}
      menu={{ items: [{ key: 'more', label: 'Add one more' }], onclick: () => picked++ }}
    >
      <Button>Stays open</Button>
    </Dropdown>
    <span role="status">chosen {picked} {picked === 1 ? 'time' : 'times'}</span>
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

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
