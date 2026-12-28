<script lang="ts">
  import { CardMeta } from 'svelte-ant-design';
  import { CloudTwoTone } from 'svelte-ant-design/icons';

  let { mode }: { mode: string } = $props();
  let cores = $derived(mode === 'Eco' ? 2 : mode === 'Balanced' ? 4 : 8);
</script>

<CardMeta description="${cores * 6} / month">
  {#snippet title()}{cores} vCPU · {cores * 2} GB RAM{/snippet}
  {#snippet avatar()}
    <CloudTwoTone twoToneColor="#7153dc" style="font-size: 40px" />
  {/snippet}
</CardMeta>
