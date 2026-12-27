<script lang="ts">
  // One component as a field of `Form`: the app gives and reads the value through the store of the form.
  import type { Component } from 'svelte';
  import * as library from '../../src/lib/index';

  let { of, prop, start, props, onfinish }: {
    of: string;
    prop: string;
    start: unknown;
    props: Record<string, unknown>;
    onfinish: (values: Record<string, unknown>) => void;
  } = $props();

  const { Form, FormItem, createForm } = library;
  const Drawn = $derived((library as unknown as Record<string, Component<Record<string, unknown>>>)[of]!);
  const form = createForm<{ v: unknown }>();
  const bound = (field: { value: unknown }) =>
    Object.defineProperty({}, prop, { enumerable: true, get: () => field.value, set: (next: unknown) => (field.value = next) });

  export function give(next: unknown) {
    form.setFieldsValue({ v: next });
  }
  export function held() {
    return form.getFieldsValue().v;
  }
</script>

<Form {form} initialValues={{ v: start }} {onfinish}>
  <FormItem name="v" label="Field">
    {#snippet children(field)}
      <Drawn {...props} {...field.attrs} {...bound(field)} />
    {/snippet}
  </FormItem>
  <button type="submit">Send</button>
</Form>
