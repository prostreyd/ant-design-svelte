<script lang="ts">
  import { Button, Checkbox, DatePicker, Form, FormItem, Input, Select, createForm } from '../../src/lib/index';
  import type { FormInstance, FormProps } from '../../src/lib/Form/types.js';

  // A form with a native reset button and the kinds of controls a reset meets: of the library, and a native one.
  let { form = createForm(), formProps = {} }: { form?: FormInstance; formProps?: Partial<FormProps> } = $props();
</script>

<Form
  {form}
  name="reset"
  initialValues={{ name: 'Ann', native: 'start', day: new Date(2026, 0, 15), empty: null, agree: true, city: 'oslo' }}
  {...formProps}
>
  <FormItem name="name" label="Name" rules={[{ required: true, message: 'Needed' }]}>
    {#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}
  </FormItem>
  <FormItem name="native" label="Native">
    {#snippet children(field)}<input bind:value={field.value} {...field.attrs} />{/snippet}
  </FormItem>
  <FormItem name="day" label="Day">
    {#snippet children(field)}<DatePicker bind:value={field.value} {...field.attrs} />{/snippet}
  </FormItem>
  <FormItem name="empty" label="Empty day">
    {#snippet children(field)}<DatePicker bind:value={field.value} {...field.attrs} />{/snippet}
  </FormItem>
  <FormItem name="agree" label="Agree">
    {#snippet children(field)}<Checkbox bind:checked={field.value} {...field.attrs} />{/snippet}
  </FormItem>
  <FormItem name="city" label="City">
    {#snippet children(field)}<Select bind:value={field.value} options={['oslo', 'rome'].map((value) => ({ value, label: value }))} {...field.attrs} />{/snippet}
  </FormItem>
  <Button htmlType="reset">Reset</Button>
</Form>
