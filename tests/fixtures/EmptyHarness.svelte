<script lang="ts">
  // An Empty whose snippets can be asked for with plain data, which a render in another process needs.
  import type { ComponentProps } from 'svelte';
  import Empty from '$lib/Empty/Empty.svelte';

  interface Props extends Omit<ComponentProps<typeof Empty>, 'children'> {
    footer?: boolean;
    custom?: boolean;
  }

  let { footer = false, custom = false, image, ...rest }: Props = $props();
</script>

{#snippet actions()}<button type="button">Create</button>{/snippet}
{#snippet picture()}<span>★</span>{/snippet}

<Empty {...rest} image={custom ? picture : image} children={footer ? actions : undefined} />
