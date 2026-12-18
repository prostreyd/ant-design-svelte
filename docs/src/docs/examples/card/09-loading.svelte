<script lang="ts">
  import { Card, CardMeta, Switch } from 'svelte-ant-design';

  let loaded = $state(false);
</script>

<div class="field">
  <Switch bind:checked={loaded} aria-label="Show the content" />
  <Card title="Weather" loading={!loaded}>
    <CardMeta
      title="18 °C, light rain"
      description="It clears up in the evening. Tomorrow is dry and a little warmer, with wind from the west."
    />
  </Card>
</div>

<style>
  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 12px;
    width: 100%;
    max-width: 360px;
  }

  .field > :global(.ads-card) {
    width: 100%;
  }
</style>
