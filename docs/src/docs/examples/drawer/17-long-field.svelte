<script lang="ts">
  import { Button, Drawer, Input } from 'svelte-ant-design';

  const groups = [
    { name: 'Sleeping', items: ['Tent', 'Sleeping bag', 'Sleeping mat', 'Inflatable pillow'] },
    { name: 'Cooking', items: ['Gas stove', 'Gas canister', 'Pot with a lid', 'Mug', 'Spoon'] },
    { name: 'Clothes', items: ['Rain jacket', 'Fleece', 'Warm hat', 'Gloves', 'Spare socks'] },
    { name: 'Safety', items: ['First aid kit', 'Whistle', 'Paper map', 'Compass', 'Head torch'] },
    { name: 'Documents', items: ['Passport', 'Insurance', 'Train tickets', 'Cash'] },
    { name: 'Water', items: ['Two bottles', 'Water filter', 'Purification tablets'] },
    { name: 'Small things', items: ['Matches', 'Knife', 'Sunscreen', 'Power bank', 'Rubbish bags'] }
  ];

  let open = $state(false);
  let extra = $state('');
</script>

<!-- The field is the last thing Tab reaches: Shift+Tab from the close button goes to it, and the body scrolls to show it. -->
<div class="stack">
  <div class="field">
    <Button onclick={() => (open = true)}>Packing list</Button>
    {#if extra}
      <output class="caption">Also take: {extra}</output>
    {/if}
  </div>
  <Drawer bind:open title="Packing list for the mountains">
    {#each groups as group (group.name)}
      <h4>{group.name}</h4>
      <ul>
        {#each group.items as item (item)}
          <li>{item}</li>
        {/each}
      </ul>
    {/each}
    <label class="field">
      <span class="caption">What else to take</span>
      <Input bind:value={extra} />
    </label>
  </Drawer>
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
    overflow-wrap: anywhere;
  }

  h4 {
    margin: 0 0 8px;
  }

  ul {
    margin: 0 0 20px;
    padding-inline-start: 20px;
  }
</style>
