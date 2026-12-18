<script lang="ts">
  import { Button, Input, Tabs } from 'svelte-ant-design';

  const cities = ['Amsterdam', 'Berlin', 'Copenhagen', 'Dublin', 'Edinburgh', 'Florence', 'Geneva', 'Helsinki', 'Istanbul', 'Lisbon', 'Madrid', 'Oslo'];
  const items = cities.map((city) => ({ key: city, label: city, children: `The weather in ${city}.` }));
  let city = $state('Amsterdam');
  let query = $state('');
</script>

<Tabs
  {items}
  bind:activeKey={city}
  more={{ trigger: 'click', popupRender: search }}
  aria-label="Cities"
/>

{#snippet search({ restTabs, close }: import('svelte-ant-design').TabsPopupInfo)}
  <div class="search">
    <Input bind:value={query} placeholder="Find a city" aria-label="Find a city" />
    <div class="found">
      {#each restTabs.filter((tab) => tab.key.toLowerCase().includes(query.trim().toLowerCase())) as tab (tab.key)}
        <Button
          type="text"
          onclick={() => {
            city = tab.key;
            close();
          }}
        >
          {tab.key}
        </Button>
      {:else}
        <span>Nothing found</span>
      {/each}
    </div>
  </div>
{/snippet}

<style>
  .search {
    display: grid;
    gap: 8px;
    width: 220px;
    padding: 8px;
  }

  .found {
    display: grid;
    justify-items: start;
    height: 160px;
    align-content: start;
    overflow-y: auto;
  }
</style>
