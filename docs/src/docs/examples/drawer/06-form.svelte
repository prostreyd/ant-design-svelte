<script lang="ts">
  import { Button, Drawer, Form, FormItem, Input, createForm } from 'svelte-ant-design';

  interface Account {
    name: string;
    email: string;
  }

  const form = createForm<Account>();
  let open = $state(false);
  let result = $state('');

  // The footer is outside the <Form> in the page, so it asks the form to validate and reads the values from it.
  async function save() {
    try {
      const values = await form.validateFields();
      result = `Saved: ${JSON.stringify(values)}`;
      open = false;
    } catch {
      result = '';
    }
  }
</script>

{#snippet actions()}
  <div class="actions">
    <Button onclick={() => (open = false)}>Cancel</Button>
    <Button type="primary" onclick={save}>Submit</Button>
  </div>
{/snippet}

<!-- A form in a Drawer: the task stays in the context of the page. Validation keeps the Drawer open while a field is wrong. -->
<div class="stack">
  <Button type="primary" onclick={() => (open = true)}>New account</Button>
  <Drawer bind:open title="Create a new account" size="large" footer={actions}>
    <Form {form} layout="vertical" initialValues={{ name: '', email: '' }}>
      <FormItem
        name="name"
        label="Name"
        rules={[{ required: true, message: 'Please enter a name' }]}
      >
        {#snippet children(field)}
          <Input
            bind:value={field.value}
            status={field.status}
            placeholder="Please enter a name"
            {...field.attrs}
          />
        {/snippet}
      </FormItem>
      <FormItem
        name="email"
        label="Email"
        rules={[{ required: true, message: 'Please enter an email' }]}
      >
        {#snippet children(field)}
          <Input
            bind:value={field.value}
            status={field.status}
            placeholder="Please enter an email"
            {...field.attrs}
          />
        {/snippet}
      </FormItem>
    </Form>
  </Drawer>
  {#if result}
    <output class="caption">{result}</output>
  {/if}
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
