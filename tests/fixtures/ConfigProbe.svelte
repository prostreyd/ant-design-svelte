<script lang="ts">
  // Shows the settings in force where it stands: the public getConfig() and the internal reader.
  import { getConfig } from '../../src/lib/ConfigProvider/getConfig.js';
  import { readConfig } from '../../src/lib/internal/config/context.svelte.js';

  let { id = 'probe' }: { id?: string } = $props();
  const info = getConfig();
  const reader = readConfig();
  const tag = $derived(JSON.stringify(reader.current.components.tag ?? null));
  const okText = $derived(info.locale?.modal?.okText ?? '');
</script>

<output
  data-testid={id}
  data-size={info.componentSize ?? ''}
  data-disabled={String(info.componentDisabled ?? '')}
  data-direction={info.direction ?? ''}
  data-ok={okText}
  data-tag={tag}
  data-virtual={String(reader.current.virtual ?? '')}
  data-variant={reader.current.variant ?? ''}
  data-dark={String(reader.current.theme.dark ?? '')}
></output>
