<script lang="ts">
  import { RadioGroup } from 'svelte-ant-design';

  let { mode = $bindable('Balanced') } = $props();
</script>

<RadioGroup aria-label="Compute mode" bind:value={mode}
  options={['Eco', 'Balanced', 'Turbo']} optionType="button" buttonStyle="solid" />
