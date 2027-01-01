<script lang="ts">
  // An app that draws its list of names as tags and removes a name when its tag is closed.
  import Tag from '$lib/Tag/Tag.svelte';

  let { mode }: { mode: 'key' | 'prevent' } = $props();

  let names = $state(['A', 'B', 'C']);
  const remove = (name: string) => (names = names.filter((other) => other !== name));
</script>

{#if mode === 'key'}
  {#each names as name (name)}
    <Tag closable onclose={() => remove(name)}>{name}</Tag>
  {/each}
{:else}
  <!-- The index as the key is no key: the tag is told not to hide itself. -->
  {#each names as name, index (index)}
    <Tag closable onclose={(event) => { event.preventDefault(); remove(name); }}>{name}</Tag>
  {/each}
{/if}
<output>{names.join()}</output>
