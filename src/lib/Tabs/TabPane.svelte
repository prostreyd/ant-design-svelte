<script lang="ts">
  import { onDestroy } from 'svelte';
  import { isProduction } from '../internal/env.js';
  import { getTabsRegistry } from './context.js';
  import type { TabPaneProps } from './types.js';

  let {
    key,
    label = undefined,
    icon = undefined,
    children = undefined,
    disabled = undefined,
    closable = undefined,
    closeIcon = undefined,
    forceRender = undefined,
    destroyOnHidden = undefined,
    class: customClass = undefined,
    style = undefined
  }: TabPaneProps = $props();

  let node: HTMLElement | undefined = $state();
  const registry = getTabsRegistry();

  if (!registry) {
    if (!isProduction()) throw new Error('TabPane must be written inside Tabs.');
  } else {
    // Registered while the component is created (not in an effect), so a server render has the tabs too.
    onDestroy(
      registry.register({
        node: () => node ?? null,
        item: () => ({
          key,
          label,
          icon,
          children,
          disabled,
          closable,
          closeIcon,
          forceRender,
          destroyOnHidden,
          class: customClass,
          style
        })
      })
    );
  }
</script>

<!-- A pane draws nothing where it is written: Tabs draws it. This empty element marks its place in the markup. -->
<span hidden bind:this={node}></span>
