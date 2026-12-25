<script lang="ts">
  import RadioGroup from '$lib/Radio/RadioGroup.svelte';

  interface Props {
    optionType?: 'default' | 'button';
    /** The parent keeps the first choice. */
    refuses?: boolean;
    onchange?: (value: unknown) => void;
  }

  let { optionType = 'default', refuses = false, onchange }: Props = $props();
  let value = $state('a');
</script>

<RadioGroup
  bind:value={() => value, (next) => {
    if (!refuses) value = String(next);
  }}
  options={['a', 'b']}
  {optionType}
  {onchange}
/>
