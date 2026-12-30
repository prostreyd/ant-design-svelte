<script lang="ts">
  import Form from '../../src/lib/Form/Form.svelte';
  import FormItem from '../../src/lib/Form/FormItem.svelte';
  import Input from '../../src/lib/Input/Input.svelte';
  import type { FormInstance, FormItemProps } from '../../src/lib/Form/types.js';

  interface Person {
    id: string;
    name: string;
  }

  let {
    form,
    ids = [],
    model,
    itemProps = {},
    onfinish
  }: {
    form: FormInstance;
    /** The rows of a form without a model: the names are `['users', index]`. */
    ids?: string[];
    /** With it the rows are drawn from `model.users`, as an application does: a list of texts, or of objects with a `name`. */
    model?: { users: (Person | string)[] };
    itemProps?: Partial<FormItemProps>;
    onfinish?: (values: object) => void;
  } = $props();
</script>

<!-- A list of fields that drop their values when they leave. -->
{#snippet row(name: (string | number)[], id: string)}
  <FormItem {name} label={id} preserve={false} {...itemProps}>
    {#snippet children(field)}
      <Input bind:value={field.value} {...field.attrs} />
    {/snippet}
  </FormItem>
{/snippet}

<Form {form} {model} {onfinish} initialValues={model ? undefined : { users: ['Ann', 'Bob', 'Cid'] }}>
  {#if model}
    {#each model.users as person, index (typeof person === 'string' ? person : person.id)}
      {#if typeof person === 'string'}
        {@render row(['users', index], person)}
      {:else}
        {@render row(['users', index, 'name'], person.id)}
      {/if}
    {/each}
  {:else}
    {#each ids as id, index (id)}
      {@render row(['users', index], id)}
    {/each}
  {/if}
  <button type="submit">Submit</button>
</Form>
