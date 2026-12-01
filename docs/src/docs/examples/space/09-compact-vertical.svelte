<script lang="ts">
  import { Button, SpaceCompact } from 'svelte-ant-design';
</script>

<div class="row">
  <SpaceCompact vertical>
    <Button>Top</Button>
    <Button>Middle</Button>
    <Button>Bottom</Button>
  </SpaceCompact>

  <!-- Solid buttons side by side keep a line between them. `orientation` is the long form of `vertical`. -->
  <SpaceCompact orientation="vertical">
    <Button type="primary">Accept</Button>
    <Button type="primary">Accept all</Button>
  </SpaceCompact>
</div>

<style>
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 24px;
  }
</style>
