<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';

  let note = $state('');
</script>

{#snippet withFooter({ menu }: { menu: import('svelte').Snippet })}
  {@render menu()}
  <div class="footer">
    <Button
      type="primary"
      size="small"
      onclick={() => (note = 'Saved the view')}
    >
      Save the view
    </Button>
  </div>
{/snippet}

{#snippet card()}
  <div class="card">Content of your own, without a menu</div>
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">popupRender: content around the menu; Tab walks from the menu into it</span>
    <Dropdown
      trigger="click"
      popupRender={withFooter}
      menu={{ items: [{ key: 'list', label: 'List' }, { key: 'grid', label: 'Grid' }], onclick: ({ key }) => (note = `Chose ${key}`) }}
    >
      <Button>View</Button>
    </Dropdown>
    <span role="status">{note || 'Nothing yet'}</span>
  </div>

  <div class="field">
    <span class="caption">popupRender without a menu</span>
    <Dropdown trigger="click" popupRender={card}>
      <Button>About</Button>
    </Dropdown>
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

  .footer {
    display: flex;
    justify-content: flex-end;
    padding: 8px;
    border-top: 1px solid var(--ads-color-border-secondary);
  }

  .card {
    padding: 12px 16px;
  }
</style>
