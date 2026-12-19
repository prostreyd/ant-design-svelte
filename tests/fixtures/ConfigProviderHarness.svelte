<script lang="ts">
  // A provider around a probe, a nested provider around a second probe, and a probe outside every provider.
  import ConfigProvider from '../../src/lib/ConfigProvider/ConfigProvider.svelte';
  import type { ConfigProviderProps } from '../../src/lib/ConfigProvider/types.js';
  import ConfigProbe from './ConfigProbe.svelte';

  let {
    outer = {},
    inner = undefined,
    layout = 'flex'
  }: { outer?: ConfigProviderProps; inner?: ConfigProviderProps; layout?: 'flex' | 'grid' } = $props();
</script>

<ConfigProbe id="outside" />
<div data-testid="row" style={layout === 'flex' ? 'display: flex; gap: 10px' : 'display: grid; grid-template-columns: 50px 70px; gap: 10px'}>
  <ConfigProvider {...outer}>
    <span data-testid="a" style="width: 50px">A</span>
    <ConfigProbe id="outer" />
    {#if inner}
      <ConfigProvider {...inner}>
        <ConfigProbe id="inner" />
      </ConfigProvider>
    {/if}
  </ConfigProvider>
</div>
