<script lang="ts">
  // Content that fails while it is drawn, inside an AlertErrorBoundary; `ok` draws it whole, `late` fails on a press.
  import AlertErrorBoundary from '../../src/lib/Alert/AlertErrorBoundary.svelte';
  import type { AlertErrorBoundaryProps } from '../../src/lib/Alert/types.js';
  import ConfigProvider from '../../src/lib/ConfigProvider/ConfigProvider.svelte';

  let { thrown = new Error('Report failed'), ok = false, config = {}, props = {} }: {
    thrown?: unknown;
    ok?: boolean;
    config?: Record<string, unknown>;
    props?: AlertErrorBoundaryProps;
  } = $props();

  let late = $state(false);
  const draw = (fine: boolean): string => {
    if (!fine) throw thrown;
    return 'Report';
  };
</script>

<p>Page</p>
<ConfigProvider {...config}>
  <AlertErrorBoundary {...props}>
    <p data-testid="report">{draw(ok && !late)}</p>
    <button type="button" onclick={() => (late = true)}>Break</button>
  </AlertErrorBoundary>
</ConfigProvider>
