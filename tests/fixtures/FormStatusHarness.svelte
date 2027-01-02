<script lang="ts">
  // One field in a FormItem that does not hand its status over by hand (specs/form.md, Revision S).
  import type { Component } from 'svelte';
  import Form from '../../src/lib/Form/Form.svelte';
  import FormItem from '../../src/lib/Form/FormItem.svelte';
  import type { FormItemProps } from '../../src/lib/Form/types.js';

  let {
    component: Shown,
    field = {},
    item = {},
    second = undefined
  }: {
    component: Component<Record<string, unknown>>;
    field?: Record<string, unknown>;
    item?: Partial<FormItemProps>;
    /** The props of a second field of the same kind in the same item. */
    second?: Record<string, unknown>;
  } = $props();
</script>

<Form>
  <FormItem {...item}>
    <div data-testid="first"><Shown {...field} /></div>
    {#if second}
      <div data-testid="second"><Shown {...second} /></div>
    {/if}
  </FormItem>
</Form>
