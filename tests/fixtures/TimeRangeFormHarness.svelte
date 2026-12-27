<script lang="ts">
  import { Form, FormItem, TimeRangePicker } from '../../src/lib/index';
</script>

<Form initialValues={{}}>
  <FormItem name="shift" label="Shift" help="Local time" rules={[{ required: true, message: 'Choose a shift' }]}>
    {#snippet children(field)}
      <TimeRangePicker {...field.attrs as object} id={undefined} bind:value={field.value as never} />
    {/snippet}
  </FormItem>
  <button type="submit">Send</button>
</Form>
