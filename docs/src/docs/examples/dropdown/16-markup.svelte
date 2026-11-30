<script lang="ts">
  import { Button, Dropdown, Menu, MenuDivider, MenuItem, MenuSubMenu } from 'svelte-ant-design';

  let chosen = $state('');
  let beta = $state(false);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">menu as a snippet: write the Menu yourself; it behaves as the menu of the panel</span>
    <div class="row">
      <Dropdown>
        <Button>Account</Button>
        {#snippet menu()}
          <Menu onclick={({ key }) => (chosen = key)}>
            <MenuItem key="profile">Profile</MenuItem>
            <MenuSubMenu key="theme" label="Theme">
              <MenuItem key="light">Light</MenuItem>
              <MenuItem key="dark">Dark</MenuItem>
            </MenuSubMenu>
            {#if beta}
              <MenuItem key="labs">Labs</MenuItem>
            {/if}
            <MenuDivider />
            <MenuItem key="logout" danger>Log out</MenuItem>
          </Menu>
        {/snippet}
      </Dropdown>
      <label class="check"><input type="checkbox" bind:checked={beta} /> Labs</label>
    </div>
    <span role="status">{chosen ? `Chosen: ${chosen}` : 'Nothing chosen yet'}</span>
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

  .check {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
</style>
