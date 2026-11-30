<script lang="ts">
  import { Button, Dropdown, type DropdownOpenChangeInfo } from 'svelte-ant-design';

  let log = $state<string[]>([]);
  const write = (line: string) => (log = [...log.slice(-3), line]);
  const changed = (open: boolean, { source }: DropdownOpenChangeInfo) =>
    write(`onopenchange(${open}, { source: '${source}' })`);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">menu.onclick gets the item; onopenchange says whether a choice or the trigger changed the panel</span>
    <Dropdown
      trigger="click"
      onopenchange={changed}
      menu={{
        items: [{ key: 'yes', label: 'Yes' }, { key: 'no', label: 'No' }],
        onclick: ({ key }) => write(`menu.onclick: ${key}`)
      }}
    >
      <Button>Answer</Button>
    </Dropdown>
    <div class="log" role="status">
      {#each log as line, index (index)}
        <div>{line}</div>
      {:else}
        <div>Open the menu to see the calls</div>
      {/each}
    </div>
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

  .log {
    font-family: ui-monospace, monospace;
    font-size: 12px;
  }
</style>
