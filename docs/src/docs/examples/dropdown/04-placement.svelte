<script lang="ts">
  import { Button, Dropdown, type DropdownPlacement } from 'svelte-ant-design';

  const rows: DropdownPlacement[][] = [
    ['topLeft', 'top', 'topRight'],
    ['bottomLeft', 'bottom', 'bottomRight'],
    ['leftTop', 'left', 'leftBottom'],
    ['rightTop', 'right', 'rightBottom']
  ];
  const menu = { items: [{ key: 'a', label: 'A longer first entry' }, { key: 'b', label: 'Second' }] };
</script>

<div class="stack">
  <div class="field">
    <span class="caption">placement: the side and the alignment; at the edge of the window the panel flips or moves in</span>
    {#each rows as row (row[0])}
      <div class="row">
        {#each row as placement (placement)}
          <Dropdown {menu} {placement} trigger="click">
            <Button class="at">{placement}</Button>
          </Dropdown>
        {/each}
      </div>
    {/each}
  </div>

  <div class="field">
    <span class="caption">autoAdjustOverflow=&#123;false&#125;: the panel stays where placement says, also off the screen</span>
    <Dropdown {menu} placement="top" autoAdjustOverflow={false} trigger="click">
      <Button>Stays above</Button>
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

  .row :global(.at) {
    min-width: 108px;
  }
</style>
