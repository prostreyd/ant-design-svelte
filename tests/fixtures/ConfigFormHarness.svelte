<script lang="ts">
  // A required field and an optional one inside a provider of a language, for the messages and the optional mark of
  // Form (specs/config-provider.md, C6).
  import ConfigProvider from '../../src/lib/ConfigProvider/ConfigProvider.svelte';
  import Form from '../../src/lib/Form/Form.svelte';
  import FormItem from '../../src/lib/Form/FormItem.svelte';
  import Input from '../../src/lib/Input/Input.svelte';
  import { createForm } from '../../src/lib/Form/store.svelte.js';
  import type { FormInstance } from '../../src/lib/Form/types.js';

  let {
    config = {},
    formProps = {},
    form = createForm()
  }: { config?: Record<string, unknown>; formProps?: Record<string, unknown>; form?: FormInstance } = $props();
</script>

<ConfigProvider {...config}>
  <Form {form} initialValues={{ city: '', note: '' }} {...formProps}>
    <FormItem name="city" label="City" rules={[{ required: true }]}>
      {#snippet children(field)}
        <Input bind:value={field.value} status={field.status} {...field.attrs} />
      {/snippet}
    </FormItem>
    <FormItem name="note" label="Note" tooltip="Any words">
      {#snippet children(field)}
        <Input bind:value={field.value} status={field.status} {...field.attrs} />
      {/snippet}
    </FormItem>
  </Form>
</ConfigProvider>
