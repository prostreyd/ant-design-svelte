<script lang="ts">
  import { Form, FormItem, Input, createForm } from '../../src/lib/index';

  interface Props {
    /** The controls bind an object of the page, not the field. */
    own?: boolean;
    onvalueschange?: (changed: object, all: object) => void;
  }
  let { own = false, onvalueschange }: Props = $props();

  const model = $state({ name: '', city: 'Oslo' });
  const form = createForm();
  const rules = [{ min: 3, message: 'too short' }];
  export const touched = () => ['name', 'city'].filter((name) => form.isFieldTouched(name));
</script>

{#if own}
  <Form {form} {model} {onvalueschange}>
    <FormItem name="name" label="Name" {rules}>
      {#snippet children(field)}<Input bind:value={model.name} {...field.attrs} />{/snippet}
    </FormItem>
    <FormItem name="city" label="City">
      {#snippet children(field)}<Input bind:value={model.city} {...field.attrs} />{/snippet}
    </FormItem>
  </Form>
{:else}
  <Form {form} initialValues={{ name: '', city: 'Oslo' }} {onvalueschange}>
    <FormItem name="name" label="Name" {rules}>
      {#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}
    </FormItem>
    <FormItem name="city" label="City">
      {#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}
    </FormItem>
  </Form>
{/if}
