<script lang="ts">
  import { DateRangePicker, Form, FormItem } from '../../src/lib/index';

  let { onfinish = undefined }: { onfinish?: (values: Record<string, unknown>) => void } = $props();
</script>

<Form initialValues={{}} {onfinish}>
  <FormItem name="stay" label="Stay" help="Nights are counted" rules={[{ required: true, message: 'Choose a stay' }]}>
    {#snippet children(field)}
      <DateRangePicker {...field.attrs as object} id={undefined} bind:value={field.value as never} />
    {/snippet}
  </FormItem>
  <button type="submit">Send</button>
</Form>
