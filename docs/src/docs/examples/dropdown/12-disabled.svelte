<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';

  const menu = { items: [{ key: 'a', label: 'Action' }] };
  let off = $state(true);
</script>

<div class="stack">
  <div class="field">
    <span class="caption">disabled: nothing opens; the button itself is yours to disable</span>
    <div class="row">
      <Dropdown {menu} disabled={off} trigger="click">
        <Button disabled={off}>Actions</Button>
      </Dropdown>
      <label class="check"><input type="checkbox" bind:checked={off} /> disabled</label>
    </div>
  </div>

  <div class="field">
    <span class="caption">A menu with no items opens nothing</span>
    <Dropdown menu={{ items: [] }} trigger="click">
      <Button>Empty</Button>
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
