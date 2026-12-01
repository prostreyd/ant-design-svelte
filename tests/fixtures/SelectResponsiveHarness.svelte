<script lang="ts">
  // A responsive row with real snippets, which follow the row as it is measured (tests/SelectResponsive.test.ts).
  import Select from '../../src/lib/Select/Select.svelte';
  import type { SelectOptionItem } from '../../src/lib/Select/types';

  let { value }: { value: string[] } = $props();
</script>

<Select aria-label="Letters" mode="multiple" maxTagCount="responsive" options={['Ada', 'Grace', 'Linus', 'Margaret']} {value}>
  {#snippet maxTagPlaceholder(omitted: SelectOptionItem[])}
    <b>{omitted.map((option) => option.value).join('+')}</b>
  {/snippet}
  {#snippet tagRender(tag)}
    <i>{tag.value}</i>
  {/snippet}
</Select>
