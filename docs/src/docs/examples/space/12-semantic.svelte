<script lang="ts">
  import { Space, SpaceItem } from 'svelte-ant-design';
</script>

<Space
  separator="/"
  classNames={{ root: 'trail', item: 'step' }}
  styles={{ item: { padding: '4px 8px', 'border-radius': '6px' }, separator: { opacity: 0.5 } }}
>
  <SpaceItem>Home</SpaceItem>
  <SpaceItem>Library</SpaceItem>
  <SpaceItem>Space</SpaceItem>
</Space>

<style>
  :global(.trail .step) {
    background: rgba(22, 119, 255, 0.1);
  }
</style>
