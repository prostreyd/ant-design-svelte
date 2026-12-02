<script lang="ts">
  import { onMount } from 'svelte';
  import { Drawer, Modal, Select, type DrawerProps, type SelectValue } from '$lib';

  // The lab of the Drawer (specs/drawer.md). `window.__drawerLab` gives the tests the props of the Drawer (`set`), a log of what the callbacks
  // said, a Modal that can be opened over it, a nested Drawer, a place to render it in (`local`), and a long page with a scrollbar behind them.
  let props = $state<DrawerProps>({ open: false });
  let lines = $state(3);
  let withSelect = $state(false);
  let rtl = $state(false);
  let local = $state(false);
  let nestedOpen = $state(false);
  let nestedProps = $state<DrawerProps>({});
  let modalOpen = $state(false);
  let logResize = $state(false);
  let clicks = $state(0);
  let choice = $state<SelectValue | undefined>('one');
  let log = $state<string[]>([]);

  onMount(() => {
    (window as unknown as { __drawerLab: unknown }).__drawerLab = {
      set(patch: Record<string, unknown>) {
        const { lines: nextLines, withSelect: nextSelect, rtl: nextRtl, local: nextLocal, nestedOpen: nextNested, nestedProps: nextNestedProps, modalOpen: nextModal, logResize: nextLog, ...rest } = patch;
        if (nextLines !== undefined) lines = nextLines as number;
        if (nextSelect !== undefined) withSelect = nextSelect as boolean;
        if (nextRtl !== undefined) rtl = nextRtl as boolean;
        if (nextLocal !== undefined) local = nextLocal as boolean;
        if (nextNested !== undefined) nestedOpen = nextNested as boolean;
        if (nextNestedProps !== undefined) nestedProps = nextNestedProps as DrawerProps;
        if (nextModal !== undefined) modalOpen = nextModal as boolean;
        if (nextLog !== undefined) logResize = nextLog as boolean;
        props = { ...props, ...rest };
      },
      log: () => [...log],
      clicks: () => clicks,
      choice: () => choice
    };
  });

  const note = (text: string) => (log = [...log, text]);
  const resizable = $derived(
    logResize ? { onresizestart: () => note('resizestart'), onresize: (size: number) => note(`resize:${size}`), onresizeend: () => note('resizeend') } : props.resizable
  );
</script>

<svelte:head>
  <style>
    html { overflow-y: scroll; }
    ::-webkit-scrollbar { width: 15px; }
    ::-webkit-scrollbar-thumb { background: #888; }
  </style>
</svelte:head>

<main dir={rtl ? 'rtl' : 'ltr'} data-testid="page" style="padding: 24px; min-height: 2600px">
  <h1>Drawer lab</h1>
  <div data-testid="marker" style="width: 100%; height: 24px; background: #ccd"></div>
  <p>
    <button type="button" data-testid="open" onclick={() => (props = { ...props, open: true })}>Open Drawer</button>
    <button type="button" data-testid="page-button" onclick={() => clicks++}>Page button</button>
    <input data-testid="page-input" aria-label="Page input" />
  </p>
  <p data-testid="open-state">{props.open ? 'open' : 'closed'}</p>
  <div data-testid="local-host" style="position: relative; width: 640px; height: 320px; margin-top: 16px; border: 1px solid #aaa; background: #f6f6f6">
    Local region
    {#if local}{@render drawer()}{/if}
  </div>
</main>

{#snippet body()}
  <div data-testid="body">
    {#each Array.from({ length: lines }, (_, index) => index) as index (index)}
      <p>Body line {index + 1}</p>
    {/each}
    <input data-testid="field" aria-label="Field" />
    {#if withSelect}
      <Select aria-label="Choice" showSearch options={['one', 'two', 'three']} bind:value={choice} style="width: 160px" />
    {/if}
    <button type="button" data-testid="nested-opener" onclick={() => (nestedOpen = true)}>Open nested</button>
    <Drawer title="Nested Drawer" bind:open={nestedOpen} onclose={() => note('nested-close')} {...nestedProps}>
      <p>Nested body</p>
    </Drawer>
  </div>
{/snippet}

{#snippet drawer()}
  <Drawer
    title="Basic Drawer"
    {...props}
    container={local ? false : props.container}
    {resizable}
    bind:open={props.open}
    onclose={() => note('close')}
    onafteropenchange={(open) => note(`afteropenchange:${open}`)}
  >
    {@render body()}
  </Drawer>
{/snippet}

{#if !local}{@render drawer()}{/if}

<Modal title="A Modal" bind:open={modalOpen} oncancel={() => note('modal-cancel')} onok={() => (modalOpen = false)}>
  <p>Over the Drawer</p>
</Modal>
