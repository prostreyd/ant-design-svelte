<script lang="ts">
  import { Space, Switch, TypographyText } from 'svelte-ant-design';

  let { online = $bindable(true) } = $props();
</script>

<Space style="width: 100%; justify-content: space-between">
  <TypographyText>Public access</TypographyText>
  <Switch aria-label="Public access" bind:checked={online} />
</Space>
