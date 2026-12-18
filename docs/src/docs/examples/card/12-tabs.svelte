<script lang="ts">
  import { Card } from 'svelte-ant-design';

  const parts = [
    { key: 'ingredients', label: 'Ingredients' },
    { key: 'steps', label: 'Steps' },
    { key: 'reviews', label: 'Reviews', disabled: true }
  ];
  let part = $state('ingredients');
  let last = $state('');
</script>

<div class="field">
  <Card
    title="Pancakes"
    extra="20 min"
    tabList={parts}
    bind:activeTabKey={part}
    ontabchange={(key) => (last = `ontabchange("${key}")`)}
  >
    {#if part === 'ingredients'}
      Two eggs, half a litre of milk and 200 g of flour.
    {:else}
      Mix everything, wait ten minutes, fry on both sides.
    {/if}
  </Card>
  <span role="status">{last}</span>
</div>

<style>
  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    width: 100%;
  }

  [role='status'] {
    min-height: 22px;
  }
</style>
