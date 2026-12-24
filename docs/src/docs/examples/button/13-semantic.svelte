<script lang="ts">
  import { Button } from 'svelte-ant-design';
  import { HeartFilled } from 'svelte-ant-design/icons';
</script>

{#snippet heart()}
  <HeartFilled />
{/snippet}

<!-- classNames adds classes to the root, icon, content and loadingIcon parts. -->
<Button classNames={{ root: 'halo', content: 'spaced' }}>Subscribe</Button>

<!-- styles are inline styles per part. -->
<Button icon={heart} styles={{ icon: { color: '#cf1322' }, content: { 'font-weight': 600 } }}>
  Like
</Button>
<Button loading styles={{ loadingIcon: { color: '#1677ff' } }}>Loading</Button>

<style>
  :global(.halo) {
    box-shadow: 0 0 0 4px rgb(22 104 220 / 25%);
  }

  :global(.spaced) {
    letter-spacing: 1px;
  }
</style>
