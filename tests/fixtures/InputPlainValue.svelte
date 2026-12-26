<script lang="ts">
  import { Input, InputOTP, InputPassword, InputSearch, InputTextArea } from '../../src/lib/index';

  const FIELDS = { Input, InputTextArea, InputPassword, InputSearch, InputOTP } as const;

  let { which }: { which: keyof typeof FIELDS } = $props();

  const Field = $derived(FIELDS[which]);
  let record = $state({ id: 'first', code: '' });
  // The prop beside the value that changes, inside of a spread object.
  let title = $state('one');
  const rest = $derived({ title });
  let bound = $state('');

  export const api = {
    nextRecord: () => (record = { id: 'second', code: '' }),
    changeTitle: () => (title = 'two'),
    getBound: () => bound
  };
</script>

<Field aria-label="plain" value={record.code} />
<Field aria-label="plain named" title={record.id} value={record.code} />
<Field aria-label="bound" bind:value={bound} {...rest} />
