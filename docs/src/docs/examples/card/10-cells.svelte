<script lang="ts">
  import { Card, CardGrid } from 'svelte-ant-design';

  const places = ['Kitchen', 'Bedroom', 'Garden', 'Garage', 'Cellar'];
</script>

<div class="box">
  <Card title="Rooms">
    {#each places as place (place)}
      <CardGrid style="width: 50%">{place}</CardGrid>
    {/each}
    <CardGrid hoverable={false} style="width: 50%">Not raised</CardGrid>
  </Card>
</div>

<style>
  .box {
    width: 100%;
    max-width: 420px;
  }
</style>
