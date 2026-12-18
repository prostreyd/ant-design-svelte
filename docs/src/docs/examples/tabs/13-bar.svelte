<script lang="ts">
  import { TabPane, Tabs } from 'svelte-ant-design';

  const ingredients = ['250 g flour', '125 g cold butter', '1 egg', 'A pinch of salt', '1 kg apples', '80 g sugar', '1 lemon', '1 tsp cinnamon', '50 g raisins', '1 tbsp breadcrumbs'];
  const steps = [
    'Rub the butter into the flour and salt.',
    'Add the egg, knead and chill for 30 minutes.',
    'Peel and slice the apples.',
    'Mix them with the sugar, lemon juice, cinnamon and raisins.',
    'Line the tin with two thirds of the dough.',
    'Sprinkle the breadcrumbs over it and fill in the apples.',
    'Cover with strips of the remaining dough.',
    'Bake for 50 minutes at 180 °C.'
  ];
  const items = [
    { key: 'a', label: 'First', children: 'First' },
    { key: 'b', label: 'Second', children: 'Second' }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">renderTabBar: scroll the box, the bar stops at its top</span>
    <div class="scroll">
      <strong>Apple pie</strong>
      <p>Eight slices, about an hour and a half.</p>
      <Tabs aria-label="Apple pie">
        {#snippet renderTabBar({ tabBar })}
          <div class="sticky">
            {@render tabBar()}
          </div>
        {/snippet}
        <TabPane key="ingredients" label="Ingredients">
          <ul>
            {#each ingredients as ingredient (ingredient)}
              <li>{ingredient}</li>
            {/each}
          </ul>
        </TabPane>
        <TabPane key="method" label="Method">
          <ol>
            {#each steps as step (step)}
              <li>{step}</li>
            {/each}
          </ol>
        </TabPane>
      </Tabs>
    </div>
  </div>
  <div class="field">
    <span class="caption">tabBarStyle: no gray line</span>
    <Tabs
      tabBarStyle="border-bottom: none; margin-bottom: 4px"
      {items}
      aria-label="Bar without a line"
    />
  </div>
  <div class="field">
    <span class="caption">tabBarGutter: 12 px between the tabs</span>
    <Tabs tabBarGutter={12} {items} aria-label="Close tabs" />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .scroll {
    height: 240px;
    padding: 12px 16px;
    overflow-y: auto;
    border: 1px solid var(--ads-color-border);
    border-radius: 8px;
  }

  .scroll p {
    margin: 4px 0 8px;
  }

  .scroll :is(ul, ol) {
    display: grid;
    gap: 8px;
    margin: 0;
    padding-inline-start: 20px;
  }

  /* Over the padding of the box too, so that no line shows above the bar. */
  .sticky {
    position: sticky;
    top: -12px;
    z-index: 1;
    padding-top: 4px;
    background: var(--ads-color-bg-container);
  }
</style>
