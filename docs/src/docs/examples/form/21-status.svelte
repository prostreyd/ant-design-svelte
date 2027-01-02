<script lang="ts">
  import { Button, Form, FormItem, Input, Select, SpaceCompact, createForm } from 'svelte-ant-design';

  const form = createForm();
  let code = $state('+47');
</script>

<div class="stage">
  <div class="sheet">
    <Form
      {form}
      name="status"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      initialValues={{ nick: '', phone: '', pin: '' }}
    >
      <FormItem
        name="nick"
        label="Warning"
        rules={[{ min: 5, warningOnly: true, message: 'Short names are easy to guess' }]}
      >
        {#snippet children(field)}
          <Input bind:value={field.value} {...field.attrs} />
        {/snippet}
      </FormItem>
      <FormItem
        name="phone"
        label="One field of two"
        rules={[{ required: true, message: 'Please input a phone number' }]}
      >
        {#snippet children(field)}
          <SpaceCompact block>
            <Select
              bind:value={code}
              status=""
              options={[
                { value: '+47', label: '+47' },
                { value: '+371', label: '+371' }
              ]}
              aria-label="Country code"
              style="width: 90px"
            />
            <Input bind:value={field.value} {...field.attrs} />
          </SpaceCompact>
        {/snippet}
      </FormItem>
      <FormItem
        name="pin"
        label="Native input"
        rules={[{ required: true, message: 'Please input a PIN' }]}
      >
        {#snippet children(field)}
          <input
            bind:value={field.value}
            class="native"
            style:border-color={field.status === 'error' ? 'var(--ads-color-danger)' : undefined}
            {...field.attrs}
          />
        {/snippet}
      </FormItem>
      <FormItem wrapperCol={{ offset: 8, span: 16 }}>
        <Button type="primary" htmlType="submit">Submit</Button>
      </FormItem>
    </Form>
  </div>
</div>

<style>
  .stage {
    display: grid;
    /* The column is as wide as the stage, so a part that cannot shrink does not push the whole form out of the demo. */
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    width: 100%;
    max-width: 660px;
    margin-inline: auto;
  }

  .sheet {
    padding: 28px 24px 4px;
    border: 1px solid var(--ads-color-border-secondary);
    border-radius: 12px;
    background: var(--ads-color-bg-container);
    box-shadow:
      0 1px 2px rgba(16, 36, 94, 0.06),
      0 6px 18px rgba(16, 36, 94, 0.05);
  }

  .native {
    box-sizing: border-box;
    width: 100%;
    height: 32px;
    padding: 0 11px;
    border: 1px solid var(--ads-color-border);
    border-radius: 6px;
    background: var(--ads-color-bg-container);
    color: var(--ads-color-text);
    font: inherit;
  }
</style>
